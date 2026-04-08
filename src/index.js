const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const { connectDB } = require("./db/db");
const schoolsRouter = require("./routes/schools")

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/", schoolsRouter);


(async () => {
	await connectDB();
	app.listen(PORT, () => console.log("Server runnig on port: " + PORT))
})();
