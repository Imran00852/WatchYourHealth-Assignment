import { assessments } from "../data/data.js";
import { reportConfig } from "../config/config.js";
import { generatePDF } from "../utils/generatePDF.js";
import { getNestedValue } from "../utils/helper.js";

export const generateReport = async (req, res) => {
  try {
    const { session_id } = req.body;

    if (!session_id) {
      return res
        .status(400)
        .json({ success: false, msg: "session_id is required!" });
    }

    // 1. Find assessment data
    const assessment = assessments.find((a) => a.session_id === session_id);
    if (!assessment) {
      return res
        .status(404)
        .json({ success: false, msg: "Assessment not found!" });
    }

    // 2. Load config
    const config = reportConfig[assessment.assessment_id];
    if (!config) {
      return res
        .status(400)
        .json({ success: false, msg: "No config for this assessment_id" });
    }

    // 3. Extract mapped fields + apply classifications
    const extractedData = {};
    for (const [label, path] of Object.entries(config.fieldMappings)) {
      const value = getNestedValue(assessment, path);

      // default value
      let finalValue = value;

      // apply classification if exists
      if (config.classifications[label] && typeof value === "number") {
        const rangeMatch = config.classifications[label].find(
          (r) => value >= r.range[0] && value <= r.range[1]
        );
        if (rangeMatch) {
          finalValue = `${value} (${rangeMatch.label})`;
        }
      }

      extractedData[label] = finalValue;
    }

    // 4. Build HTML dynamically
    const html = `
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            h1 { color: #2c3e50; }
            table { border-collapse: collapse; width: 100%; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background: #f4f4f4; }
          </style>
        </head>
        <body>
          <h1>${config.title}</h1>
          <p><b>Session ID:</b> ${assessment.session_id}</p>
          <p><b>Overall Score:</b> ${assessment.accuracy}%</p>
          <hr />

          <h2>Extracted Data</h2>
          <table>
            <tr><th>Field</th><th>Value</th></tr>
            ${Object.entries(extractedData)
              .map(
                ([key, value]) => `
              <tr>
                <td>${key}</td>
                <td>${value !== null ? value : "N/A"}</td>
              </tr>
            `
              )
              .join("")}
          </table>

          <h2>Sections</h2>
          <ul>
            ${config.sections.map((sec) => `<li>${sec}</li>`).join("")}
          </ul>
        </body>
      </html>
    `;

    // 5. Generate PDF
    const fileName = `${assessment.session_id}_${Date.now()}.pdf`;
    const filePath = `reports/${fileName}`;
    await generatePDF(html, filePath);

    return res.status(200).json({
      success: true,
      msg: "Report generated successfully!",
      file: filePath,
      extractedData,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      msg: err.message || "Internal Server Error",
    });
  }
};
