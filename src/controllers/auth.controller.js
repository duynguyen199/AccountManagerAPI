
module.exports = {
  login: async (req, res) => {
    const { username, password } = req.body;
    const account = await accountModel.findOne(username);
    if (!account) {
      throw new errorHandle(401, "Inccorect username or password");
    }
    const checkPadssword = await bcrypt.compareSync(password, account.password);
    if (!checkPadssword) {
      throw new errorHandle(401, "Inccorect username or password");
    }

    return res.status(200).json({ message: "Login Successfully" }, account);
  },
  register: async (req, res) => {
    const body = req.body;
    const { error, value } = registerValid(body);
    if (error) {
      throw new errorHandle(400, error.message);
    }

    const newAccount = await accountModel.create(value);
    return res.status(201).json({ message: "Register Successfully" }, newAccount);
  },
};
