const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");


dotenv.config();
const app = express();


app.use(express.json());
app.use(cors({
     origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

const authRoutes = require("./routes/auth.routes");

app.use("/api/auth",authRoutes);
const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>{
    console.log("Server is runing on port: ", PORT , "✅")
})