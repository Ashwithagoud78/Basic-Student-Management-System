const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");
const studentRoutes = require("./routes/studentRoutes");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/students", studentRoutes);

app.listen(5000,()=>{
    console.log("Server is running on the port 5000")
});
app.get('/', (req, res) => {
  res.send("API is working");
});