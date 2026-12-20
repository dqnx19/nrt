const express = require("express");
const fs = require("fs");
const { homedir } = require("os");
const crypto = require("crypto");
const path = require('path');

const home = homedir();
const directory = process.argv[2] || `${home}/.nrt`;
const port = process.argv[3] || 3000;

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const hashText = (text) => {
    const hash = crypto.createHash("sha256").update(text).digest("hex");

    return hash;
}

const generateToken = () => {
    return crypto.randomBytes(32).toString("hex");
};

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/api/status", (req, res) => {
    const token = req.body.token;

    const sessions = JSON.parse(fs.readFileSync(`${directory}/database/sessions.json`));
    const validSession = !!sessions[token];

    return res.status(200).json({ status: "active", validSession: validSession })
});

app.post("/api/register", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const user = {
        password_HASH: hashText(password),
        tickets: [],
    }


    fs.mkdirSync(`${directory}/database/users`, { recursive: true });

    const userPath = `${directory}/database/users/${username}.json`;
    if (fs.existsSync(userPath)) {
        return res.status(409).json({
            error: "User already exists"
        });
    }
    fs.writeFileSync(userPath, JSON.stringify(user));

    return res.status(200).json({ success: true })
});

app.post("/api/login", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const userPath = `${directory}/database/users/${username}.json`;
    if (!fs.existsSync(userPath)) {
        return res.status(409).json({
            error: "User does not exists"
        });
    }

    if (!fs.existsSync(`${directory}/database/sessions.json`)) {
        fs.writeFileSync(`${directory}/database/sessions.json`, "{}");
    };

    const user = JSON.parse(fs.readFileSync(userPath))

    if (hashText(password) !== user.password_HASH) {
        return res.status(409).json({
            error: "Wrong password"
        })
    }

    const sessions = JSON.parse(fs.readFileSync(`${directory}/database/sessions.json`));
    const key = generateToken();
    sessions[key] = username;
    fs.writeFileSync(`${directory}/database/sessions.json`, JSON.stringify(sessions))

    res.status(200).json({
        key: key
    });
});

app.post("/api/logout", (req, res) => {
    const token = req.body.token;

    const sessions = JSON.parse(fs.readFileSync(`${directory}/database/sessions.json`));

    if (!sessions[token]) {
        return res.status(409).json({
            error: "Invalid session token"
        })
    }

    delete sessions[token]

    fs.writeFileSync(
        `${directory}/database/sessions.json`,
        JSON.stringify(sessions, null, 4)
    );

    return res.status(200).json({
        success: true
    });
});

app.post("/api/buy-ticket", (req, res) => {
    const token = req.body.token;
    const zones = req.body.zones;
    const zone_marked = req.body.zone_marked;
    const date_marked = req.body.date_marked;
    const time_marked = req.body.time_marked;

    const sessions = JSON.parse(fs.readFileSync(`${directory}/database/sessions.json`));

    if (!sessions[token]) {
        return res.status(409).json({
            error: "Invalid session token"
        })
    }

    const username = sessions[token];

    const userPath = `${directory}/database/users/${username}.json`;

    const ticket = {
        zones: zones,
        zone_marked: zone_marked,
        date_marked: date_marked,
        time_marked: time_marked
    };

    const user = JSON.parse(fs.readFileSync(userPath));

    user.tickets.push(ticket);

    fs.writeFileSync(userPath, JSON.stringify(user));
    res.status(200).json({ success: true });
});

app.post("/api/get-tickets", (req, res) => {
    const token = req.body.token;

    const sessions = JSON.parse(fs.readFileSync(`${directory}/database/sessions.json`));
    if (!sessions[token]) {
        return res.status(409).json({
            error: "Invalid session token"
        })
    }
    const username = sessions[token];
    const userPath = `${directory}/database/users/${username}.json`;

    const user = JSON.parse(fs.readFileSync(userPath));
    const tickets = user.tickets;

    return res.status(200).json(tickets);
});

app.listen(port, () => {
    console.log("NRT Server");
    console.log("Working directory: " + directory);
    console.log("Listening on:");
    console.log("  127.0.0.1:" + port);
    console.log("  0.0.0.0:" + port);
});