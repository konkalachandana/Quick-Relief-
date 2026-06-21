const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/quickrelief")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
    res.send("QuickRelief Backend Running");
});

app.get("/api/products", (req, res) => {
    res.json([
        {
            name: "Paracetamol",
            description: "Used for fever and pain relief",
            image: "product1.jpg"
        },
        {
            name: "First Aid Kit",
            description: "Emergency medical essentials",
            image: "product2.jpg"
        },
        {
            name: "Health Monitor",
            description: "Track your health easily",
            image: "product3.jpg"
        },
        {
            name: "Blood Pressure Monitor",
            description: "Check blood pressure at home",
            image: "product4.jpg"
        },
        {
            name: "Digital Thermometer",
            description: "Fast and accurate temperature readings",
            image: "product5.jpg"
        },
        {
            name: "Pulse Oximeter",
            description: "Monitor oxygen levels and pulse rate",
            image: "product6.jpg"
        },
        {
            name: "Vitamin Supplements",
            description: "Daily health and immunity support",
            image: "product7.jpg"
        },
        {
            name: "Diabetes Management",
            description: "For regulating blood sugar",
            image: "product8.jpg"
        }
    ]);
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
app.post("/api/contacts", (req, res) => {
    console.log("Contact Form Data:", req.body);

    res.json({
        success: true,
        message: "Contact form submitted successfully"
    });
});