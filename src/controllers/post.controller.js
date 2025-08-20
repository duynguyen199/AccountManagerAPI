const { PER_PAGE } = require("../constants/common");
const accountModel = require("../models/account.model");
const postModel = require("../models/post.model");
const { createPostValid } = require("../valid/post.valid");

module.exports = {
  createPost: async (req, res) => {
    const body = req.body;

    const { error, value } = createPostValid(body);

    if (error) {
      return res.status(400).json({
        statusCode: 400,
        message: error.message,
      });
    }
    const account = await accountModel.findById(value.accountId);
    if(!account){
      return res.status(400).json({
        statusCode: 400,
        message: "Account not found",
      });
    }
    const newPost = await postModel.create(value);
    return res.status(201).json(newPost);
  },
  getAllPosts: async (req, res) => {
    const post = postModel.find();
    return res.status(200).json(post);
  },
  getPosts: async (req, res) => {
    const {
      title,
      content,
      page = 1,
      accountId,
      sort_title = 1,
      sort_content = 1,
    } = req.query;

    const bodyQuery = {};
    if (title) {
      bodyQuery.$or = [
        {
          title: {
            $regex: `.*${title}.*`,
            $options: "i",
          },
        },
        {
          content: {
            $regex: `.*${content}.*`,
            $options: "i",
          },
        },
      ];
    }
    // if (accountId) {
    //   bodyQuery.accountId = accountId;
    // }
    const newPost = await postModel
      .find(bodyQuery)
      .sort({
        title: +sort_title,
        content: +sort_content,
      })
      .populate("accountId")
      .skip(PER_PAGE * page - PER_PAGE)
      .limit(PER_PAGE);
    const count = await postModel.countDocuments(bodyQuery);

    return res.status(200).json({
      page: page,
      total_page: Math.ceil(count / PER_PAGE),
      data: newPost,
    });
  },

  deletePost: async () => {
    const { id } = req.params;
    await postModel.findByIdAndDelete(id);
    return res.status(200).json({ message: "Delete Successfully" });
  },
  updatePost: async () => {
    const post = await postModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    return res.status(200).json(post);
  },
};
