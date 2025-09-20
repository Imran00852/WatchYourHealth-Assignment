import express from "express";
import { config } from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";

import userRoutes from "./routes/user.js";
import reportRoutes from "./routes/report.js";

config({
  path: "./.env",
});

const app = express();
app.use("/reports", express.static(path.join(process.cwd(), "reports")));

app.use(
  cors({
    origin: [process.env.FRONTEND_URI],
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());

//apis
app.use("/api/v1/users", userRoutes);
app.use("/api/v1", reportRoutes);

//home route
app.get("/", (req, res) => {
  res.json({
    msg: "Welcome to backend API's",
  });
});

app.listen(process.env.PORT, () => {
  console.log(`server is running on port ${process.env.PORT}`);
});
