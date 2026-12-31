import app from "./app.js";

const PORT = process.env.PORT || 4000;

const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Smart Mess is running on port ${PORT}`);
});

server.on("error", (error) => {
    console.error("Server startup failed:", error);
    process.exit(1);
});