const express = require("express");
const db = require("./config/database");
let mongoose = require("mongoose");
const adminTbl = require("./config/adminSchema ");

const port = 9000;

const app = express();
app.set("view engine", "ejs");
app.use(express.urlencoded());

app.get("/", (req, res) => {
  adminTbl
    .find({})
    .then((allData) => {
      return res.render("home", {
        record: allData,
      });
    })
    .catch((err) => {
      console.log(err);
      return false;
    });
});

app.post("/createData", (req, res) => {
  let { name, author, year, price, barcode } = req.body;

  adminTbl
    .create({
      name: name,
      author: author,
      year: year,
      price: price,
      barcode: barcode,
    })
    .then((i) => {
      console.log("record added...");
      return res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
      return false;
    });
});

app.get("/deleteData", (req, res) => {
  let id = req.query.id;

  adminTbl
    .findByIdAndDelete(id)
    .then(()=>{
        return res.redirect("/")
    })
    .catch((err) => {
      console.log(err);
      return false;
    });
});

app.get("/editData", (req,res)=>{
    let id = req.query.id;
    
    adminTbl.findByIdAndUpdate()
})

app.listen(port, (err) => {
  if (err) {
    console.log("Server is not connected...");
    return false;
  }
  console.log("Server is connected successfully on port", port);
  console.log(`http://localhost:${port}`);
});