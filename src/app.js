import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Welcome to Smart Mess" });
});

app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        service: "smart-mess"
    });
});
export default app;