const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());

// Replace this with your OpenWeatherMap API key
const API_KEY = "5f5b0529ef7e685a4a0799fbdcb68125";

// Weather route with debug logging
app.get("/weather/:city", async (req, res) => {
  const city = req.params.city.trim();
  if (!city) return res.status(400).json({ error: "City name is required" });

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    console.log(`Success: Fetched weather for ${city}`);
    res.json(response.data);
  } catch (error) {
    // Show detailed error in terminal
    console.error("Error details:", error.response ? error.response.data : error.message);

    if (error.response && error.response.status === 404) {
      res.status(404).json({ error: "City not found" });
    } else if (error.response && error.response.status === 401) {
      res.status(401).json({ error: "Invalid API key" });
    } else {
      res.status(500).json({ error: "API error or server issue" });
    }
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
