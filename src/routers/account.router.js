const express  = require("express")

const accountRouter = express.Router()

const{getAllAccounts,getAccountByID,updateAccount,deleteAccount}= require ("../controllers/account.controller")


accountRouter.route("/").get(getAllAccounts)
accountRouter.route("/:id").get(getAccountByID).put(updateAccount).delete(deleteAccount)
module.exports = accountRouter