// server.js
import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Your LicenseSpring Management API base URL
const BASE_URL = "https://api.licensespring.com/api/v1";

// Proxy ANY request to LicenseSpring
app.use("/ls", async (req, res) => {
    const apiKey = process.env.LS_API_KEY;

    if (!apiKey) {
        return res.status(500).json({ error: "LS_API_KEY not set" });
    }

    const url = BASE_URL + req.url.replace("/ls", "");
    const method = req.method;

    try {
        const response = await fetch(url, {
            method,
            headers: {
                "Authorization": `Api-Key ${apiKey}`,
                "Accept": "application/json",
                "Content-Type": "application/json"
            },
            body: ["POST", "PUT", "PATCH"].includes(method)
                ? JSON.stringify(req.body)
                : undefined
        });

        const data = await response.text();
        res.status(response.status).send(data);
    } catch (e) {
        res.status(500).json({ error: e.toString() });
    }
});

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`Proxy running at http://localhost:${PORT}`));
