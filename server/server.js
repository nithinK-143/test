const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Count = require("./models/count");

const app = express();
app.use(express.json());
app.use(cors());

mongoose
    // .connect("mongodb://localhost:27017/testdb")
    .connect("mongodb://mongo:27017/testdb")
    .then(() => console.log("Mongo connected"))
    .catch((err) => console.error(err));


// ---------- GET CURRENT COUNT ----------
app.get("/count", async (req, res) => {
    let doc = await Count.findOne();

    if (!doc) {
        doc = await Count.create({ count: 0 });
    }

    res.json({ count: doc.count });
});


// ---------- UPDATE COUNT ----------
app.post("/count", async (req, res) => {
    const { count } = req.body;
    let doc = await Count.findOne();
    if (!doc) {
        doc = await Count.create({ count });
    } else {
        doc.count = count;
        await doc.save();
    }
    console.log(doc)

    res.json({ updated: true, count: doc.count });
});


app.listen(5000, () => console.log("Backend running on :5000"));
