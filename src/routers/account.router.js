const express  = require("express")

const accountRouter = express.Router()

const{createAccount,deleteAccount,updateAccount,getAccounts,getAccountByID}= require ("../controllers/account.controller")


accountRouter.route("/").get(getAccounts).post(createAccount)
accountRouter.route("/:id").patch(updateAccount).delete(deleteAccount).get(getAccountByID)

module.exports = accountRouter