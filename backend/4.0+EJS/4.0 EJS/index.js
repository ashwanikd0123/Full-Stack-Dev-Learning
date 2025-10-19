import express from "express";

import { dirname } from "path";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

app.get("/", (req, res) => {
    var today = new Date().getDay();
    var message = "Time to work hard";
    if (today === 0 || today === 6) {
        message = "Yay! It's the weekend. Have some fun.";
    }
    res.render(__dirname + "/public/index.ejs", {
        dayName: days[today],
        message: message,
    });
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});