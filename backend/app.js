import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import standardizeResponse from "./middlewares/responseMiddleware.js";

import userRoutes from "./routes/userRoutes.js";
import departmentRoutes from "./routes/departmentRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
import complaintRoutes from "./routes/complaintRoutes.js";
import contactRouter from "./routes/contact.js";

dotenv.config();

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },

    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],

    allowedHeaders: [
      "Content-Type",
      "Authorization",
    ],

    credentials: true,
  })
);

app.use(express.json());

app.use(standardizeResponse);


// USER ROUTES
app.use("/api/user", userRoutes);


// DEPARTMENT ROUTES
app.use("/api/department", departmentRoutes);


// COMMENT ROUTES
app.use("/api/comment", commentRoutes);


// COMPLAINT ROUTES
app.use("/api/complaint", complaintRoutes);


// CONTACT ROUTES
app.use("/api", contactRouter);


// ERROR HANDLER
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    message: "Something went wrong!",
    error:
      process.env.NODE_ENV === "development"
        ? err.message
        : "Internal server error",
  });
});


// 404 HANDLER
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

export default app;