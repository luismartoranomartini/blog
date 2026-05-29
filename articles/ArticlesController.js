// Controller

const express = require("express");
const router = express.Router();

router.get("/admin/articles", (req, res) => {
    res.render("ROTA DE ARTIGOS");
})

router.get("/admin/articles/new", (req, res) => {
    res.send("ROTA PARA CRIAR UM NOVO ARTIGO")
})

module.exports = router;