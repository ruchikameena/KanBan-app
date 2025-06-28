// backend/index.js
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const admin = require("firebase-admin");
require("dotenv").config();
const app = express();

app.use(cors());
app.use(express.json());

// Initialize Firebase Admin SDK
const serviceAccount = require("./kanban-app-314b4-firebase-adminsdk-fbsvc-e00a4c977b.json");
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
});

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
    },
});

// Route for custom email verification
app.post("/send-verification-email", async (req, res) => {
    const { email, displayName } = req.body;
    try {
        const link = await admin.auth().generateEmailVerificationLink(email);
        const mailOptions = {
            from: process.env.MAIL_USER,
            to: email,
            subject: "Welcome to Our App - Verify Your Email",
            html: `
        <h2>Hello ${displayName || "User"},</h2>
        <p>Please click the link below to verify your email address:</p>
        <a href="${link}" style="padding:10px 15px;background:#008CBA;color:white;text-decoration:none;border-radius:5px">Verify Email</a>
      `,
        };
        await transporter.sendMail(mailOptions);
        res.status(200).json({ message: "Verification email sent." });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Route for custom password reset
app.post("/send-password-reset", async (req, res) => {
    const { email } = req.body;
    try {
        const link = await admin.auth().generatePasswordResetLink(email);
        const mailOptions = {
            from: process.env.MAIL_USER,
            to: email,
            subject: "Reset Your Password",
            html: `
        <h2>Password Reset Requested</h2>
        <p>Click below to reset your password:</p>
        <a href="${link}" style="padding:10px 15px;background:#e74c3c;color:white;text-decoration:none;border-radius:5px">Reset Password</a>
      `,
        };
        await transporter.sendMail(mailOptions);
        res.status(200).json({ message: "Password reset email sent." });
    } catch (err) {
        console.error("Error sending verification email:", err);
        res.status(500).json({ error: err.message });
    }
});

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});
