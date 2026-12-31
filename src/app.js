import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Welcome to Smart Mess" });
});

export default app;