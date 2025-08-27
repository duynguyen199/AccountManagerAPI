const express = require("express");
const { getPosts, createPost } = require("../controllers/post.controller");
const { updateAccount, deleteAccount } = require("../controllers/account.controller");
const postRouter = express.Router();

// postRouter.route("/").get(getPosts).post(createPost);

// postRouter.route("/:id").patch(updateAccount).delete(deleteAccount)
module.exports = postRouter;