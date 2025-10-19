import express from "express";
import bodyParser from "body-parser";
import morgan from "morgan";

import { dirname } from "path";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;
const secret = "ILoveProgramming";
var correct = false;

app.use(bodyParser.urlencoded({extended : true}));
app.use(morgan("tiny"));
app.use((req, res, next) => {
    correct = false;
    if ("password" in req.body) {
        correct = (req.body["password"] === secret);
    }
    next();
});

app.post("/check", (req, res) => {
    if (correct) {
        res.sendFile(__dirname + "/public/secret.html");
    } else {
        res.sendFile(__dirname + "/public/index.html");
    }
});

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});