// Model

const Sequelize = require("sequelize");
const connection = require("../database/database");
const Category = require("../categories/category");

const Article = connection.define("articles", {
  titulo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  slug: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  body: {
    type: Sequelize.TEXT,
    allowNull: false,
  },
});


Article.belongsTo(Category);
Category.hasMany(Article);

// Article.sync({force: false});

module.exports = Article;
