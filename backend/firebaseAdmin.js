const admin = require("firebase-admin")
const serviceAccount = require("./kanban-app-314b4-firebase-adminsdk-fbsvc-e00a4c977b.json");
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
});

module.exports = admin;