import puppeteer from "puppeteer";

export const generatePDF = async (html, filePath) => {
  const browser = await puppeteer.launch({
    headless: "new", // ensures proper headless mode in latest Puppeteer
  });
  const page = await browser.newPage();

  await page.setContent(html, { waitUntil: "networkidle0" });

  await page.pdf({
    path: filePath,
    format: "A4",
    printBackground: true,
  });

  await browser.close();
};
