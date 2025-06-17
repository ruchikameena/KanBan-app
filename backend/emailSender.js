const nodemailer = require("nodemailer");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const transporter = nodemailer.createTransport({
    service:"gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

const sendCustomEmail = async(email, subject, htmlPath, link) => {
    const html = fs.readFileSync(path.join(__dirname, "templates",htmlPath),"utf8");
    const finalHTML = html.replace("{{ACTION_LINK}}",link);//konsi action ink here

    await transporter.sendMail({
        from: `"KanBan App" <${process.env.EMAIL_USER}>`,
        to: email,
        subject,
        html: finalHTML,
    });
};

module.exports = sendCustomEmail;