const { get } = require("mongoose");

module.exports = {
  addProduct: async (req, res) => {
    const body = req.body;
    const newProduct = await productModel.create(body);

    return res.status(201).json(newProduct);
  },
  getAllProducts: async (req, res) => {
    const {
      name,
      fromPrice,
      toPrice,
      category,
      sortName = 1,
      sortPrice = 1,
      page = 1,
    } = req.query;
    const bodyQUERY = {};
    if (name) {
      bodyQUERY.$or = [
        {
          name: {
            $regex: `.*${name}.*`,
            $options: "i",
          },
          category: {
            $regex: `.*${name}.*`,
            $options: "i",
          },
        },
      ];
    }
    if (fromPrice && toPrice) {
      bodyQUERY.$and = [
        {
          price: {
            $gte: Number(fromPrice),
          },
        },
        {
          price: {
            $lte: Number(toPrice),
          },
        },
      ];
    }

    const products = await productModel
      .find(bodyQUERY)
      .sort({ price: +sortPrice, name: +sortName })
      .skip(PER_PAGE * page - PER_PAGE)
      .limit(PER_PAGE);
    const count = await ProductModel.countDocuments(bodyQUERY);

    return res.status(200).json({
      page: page,
      total_page: Math.ceil(count / PER_PAGE),
      data: products,
    });
  },
  getProductById: async (req, res) => {
    const { id } = req.params;
    const product = await productModel.findById(id);
    return res.status(200).json(product);
  },
  updateProductById: async (req, res) => {
    const { id } = req.params;
    const body = req.body;
    const updatedProduct = await productModel.findByIdAndUpdate(id, body, {
      new: true,
    });

    return res.status(200).json(updatedProduct);
  },
  deleteProductById: async (req, res) => {
    const { id } = req.params;
    await productModel.findByIdAndDelete(id);

    return res.status(204).json();
  },
};
