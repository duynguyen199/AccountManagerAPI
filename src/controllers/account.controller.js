const { PER_PAGE } = require("../constants/common");
const accountModel = require("../models/account.model");

module.exports = {
  // createAccount: async(req,res)=>{
  //     console.log("ABCD")

  //     const body = req.body
  //     const newAccount =await accountModel.create(body)

  //     return res.status(201).json(newAccount)
  // },
  getAllAccounts: async (req, res) => {
    const { page = 1, limit = 10, skip = 0 } = req.query;

    const account = await accountModel
      .find()
      .skip(PER_PAGE * page - PER_PAGE)
      .limit(PER_PAGE);

    return res.status(200).json({
      page: parseInt(page),
      totalPage: Math.ceil(account.length / PER_PAGE),
      data: account,
    });
  },
  updateAccount: async (req, res) => {
    const { id } = req.params;
    const body = req.body;
    const accountNeed = await accountModel.findByIdAndUpdate(id, body, {
      new: true,
    });
    return res.status(200).json(accountNeed);
  },
  deleteAccount: async (req, res) => {
    const { id } = req.params;
    await accountModel.findByIdAndDelete(id);
    return res.status(200).json({ message: "Delete Successfully" });
  },
  getAccountByID: async (req, res) => {
    const { id } = req.params;
    const accounts = await accountModel.findById(id);
    return res.status(200).json(accounts);
  },
};
