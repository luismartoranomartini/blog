const express = require("express");
const app = express();
const PORT = 3000;
const connection = require("./database/database");

// Importar Controller
const categoriesController = require("./categories/CategoriesController");
const articlesController = require("./articles/ArticlesController");

// Importar Models
const Article = require("./articles/Article");
const Category = require("./categories/Category");

// view engine
app.set("view engine", "ejs");

// Static
app.use(express.static("public"));

// parseamento
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Banco de dados
connection
  .authenticate()
  .then(() => {
    console.log("Conexão feita com sucesso");
  })
  .catch((error) => {
    console.log(error);
  });

// Middlewares
app.use("/", categoriesController);
app.use("/", articlesController);

// Página principal
app.get("/", (req, res) => {
  Article.findAll({
    order: [["id", "DESC"]],
    limit: 4,
  }).then((articles) => {
    Category.findAll().then((categories) => {
      res.render("index", { articles: articles, categories: categories });
    });
  });
});

app.get("/:slug", (req, res) => {
  let slug = req.params.slug.toLowerCase();
  Article.findOne({
    where: {
      slug: slug,
    },
  })
    .then((article) => {
      if (article != undefined) {
        Category.findAll().then((categories) => {
          res.render("article", { article: article, categories: categories });
        });
      } else {
        res.redirect("/");
      }
    })
    .catch((error) => {
      res.redirect("/");
    });
});

app.get("/category/:slug", (req, res) => {
  let slug = req.params.slug;

  Category.findOne({
    where: {
      slug: slug,
    },
    include: [{ model: Article }],
  })
    .then((category) => {
      if (category != undefined) {
        Category.findAll().then((categories) => {
          res.render("index", {
            articles: category.articles,
            categories: categories,
          });
        });
      } else {
        res.redirect("/");
      }
    })
    .catch((error) => {
      res.redirect("/");
    });
});

app.listen(PORT, () => {
  console.log("Servidor rodando na PORT 3000");
});
