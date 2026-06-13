const express = require("express");
const cors = require("cors");
const { createRemoteJWKSet, jwtVerify } = require("jose");

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Authorization", "Content-Type"],
    credentials: true
}));

const JWKS = createRemoteJWKSet(
    new URL(
        "http://localhost:9000/application/o/frontend-app/jwks/"
    )
);

async function checkJwt(req, res, next) {
    try {
        const auth = req.headers.authorization;

        if (!auth)
            return res.status(401).json({ error: "No token" });

        const token = auth.split(" ")[1];

        const { payload } = await jwtVerify(token, JWKS, {
            issuer:
                "http://localhost:9000/application/o/frontend-app/"
        });

        req.user = payload;

        next();
    } catch (err) {
        console.error(err);

        res.status(401).json({
            error: "Invalid token"
        });
    }
}

app.get("/hello", checkJwt, (req, res) => {
    res.json({
        message: "Hello from API",
        username: req.user.preferred_username
    });
});

app.listen(3000, () => {
    console.log("API running on port 3000");
});