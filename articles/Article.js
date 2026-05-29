const Sequelize = require("sequelize");
const connection = require("../database/database");
const Category = require("../categories/Category")

const Articles = connection.define("articles", {
    title: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    slug: {
        type: Sequelize.STRING,
        allowNull: false
    },
    body: {
        type: Sequelize.TEXT,
        allowNull: false
    }
});

Articles.belongsTo(Category); // Pertence
Category.hasMany(Articles); // um para muitos

// Articles.sync({force: true});

module.exports = Articles;