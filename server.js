require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { sequelize } = require("./models");
const userRoutes = require('./routes/user');
const { swaggerUi, swaggerSpec } = require('./config/swagger');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/auth", require("./routes/auth"));
app.use("/menstrual", require("./routes/menstrual"));
app.use('/users', userRoutes);

sequelize.authenticate().then(() => console.log("DB connected"));

app.listen(3000, () => console.log("Server running on port 3000"));
