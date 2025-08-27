const express = require("express");
const { getAllProducts, addProduct, deleteProductById, updateProductById } = require("../controllers/product.controller");

const productRouter = express.Router();


productRouter.route("/").get(getAllProducts).post(addProduct);
productRouter.route("/:id").patch(updateProductById).delete(deleteProductById);
module.exports = productRouter;