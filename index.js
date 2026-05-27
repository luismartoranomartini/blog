const express = require("express");
const app = express(); // instância
const PORT = 3000;
const connection = require("./database/database");
const categoriresController = require("./categories/categoriesController");
const articlesController = require("./articles/aticlesControllers");

const Article = require("./articles/articles");
const Category = require("./categories/category");

connection
  .authenticate()
  .then(() => {
    console.log("Conexão feita com O BANCO DE DADOS"); 
  })
  .catch((msgError) => {
    console.log(msgError);
  });

app.use("/", categoriresController);
app.use("/", articlesController);

app.set("view engine", "ejs");

app.use(express.static("public"));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.get("/", (req, res) => {
  res.render("index");
});

app.listen(PORT, () => {
  console.log("O servidor está rodando! http://localhost:3000/");
});
