// Model

const Sequelize = require("sequelize");
const connection = require("../database/database");

// aqui eu crio a connexão com o banco de dados
const Category = connection.define("categories", {
    title: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    slug: {
        type: Sequelize.STRING,
        allowNull: false
    }
})

// Category.sync({force: true});

module.exports = Category;