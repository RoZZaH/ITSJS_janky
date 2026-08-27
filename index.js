import express from "express";

const app = express();
const port = 3000;

app.use(express.static("public"));

app.get("/", (req,res) =>
{
  res.render("index.ejs");
});

app.get("/cart", (req,res) =>
{
  res.render("cart.ejs");
});

app.get("/soundproofing", (req,res) =>
{
  res.render("soundproofing.ejs");
});

app.get("/tuningkits", (req,res) =>
{
  res.render("tuningkits.ejs");
});

app.get("/practice", (req,res) =>
{
    res.render("practice.ejs");
});

app.get("/products", (req,res) =>
{
    res.render("products.ejs");
});

app.get("/jukebox", (req,res) =>
{
    res.render("jukebox.ejs");
});

app.get("/comparison", (req,res) =>
{
    res.render("comparison.ejs");
});

app.get("/contact", (req,res) =>
{
    res.render("contact.ejs");
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});