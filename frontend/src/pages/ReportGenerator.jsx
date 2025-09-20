import { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { server } from "../constants/config";

const ReportGenerator = () => {
  const [sessionId, setSessionId] = useState("");
  const [reportLink, setReportLink] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!sessionId.trim()) {
      toast.error("Please enter a session ID!");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        `${server}/api/v1/generate-report`,
        { session_id: sessionId },
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success("Report generated successfully!");
        setReportLink(`${server}/${res.data.file}`);
      } else {
        toast.error(res.data.msg || "Failed to generate report");
      }
    } catch (err) {
      toast.error(err.response?.data?.msg || "Server error, try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-lg text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Generate Assessment Report
        </h2>

        <input
          type="text"
          placeholder="Enter Session ID"
          value={sessionId}
          onChange={(e) => setSessionId(e.target.value)}
          className="w-full p-3 border rounded-md focus:ring-2 focus:ring-green-400 mb-4"
        />

        <button
          onClick={handleGenerate}
          disabled={loading}
          className={`w-full py-3 rounded-md text-white font-medium transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {loading ? "Generating..." : "Generate Report"}
        </button>

        {reportLink && (
          <div className="mt-6">
            <a
              href={reportLink}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 font-medium underline"
            >
              📄 Download Report
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportGenerator;
