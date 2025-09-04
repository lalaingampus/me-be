require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { sequelize } = require("./models");
const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const app = express();
app.use(cors());
app.use(express.json());

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Fiqha API",
      version: "1.0.0",
      description: "API Dokumentasi FiQha App",
    },
    servers: [
      { url: "https://fiqha-be-production.up.railway.app" }, // server deploy
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Masukkan token JWT dengan format: Bearer <token>",
        },
      },
    },
  },
  apis: ["./routes/*.js"],
};
const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

app.use("/auth", require("./routes/auth"));
app.use("/menstrual", require("./routes/menstrual"));
app.use("/profile", require("./routes/profile"));
// app.use("/users", require("./routes/user"));

sequelize.authenticate().then(() => console.log("DB connected"));

app.listen(3000, () => console.log("Server running on port 3000"));
