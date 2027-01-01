const mongoose = require("mongoose");
const Product = require("./models/Product");

const updatePrices = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/ecommerceDB");

    const products = await Product.find();

    for (const product of products) {
      let originalPrice;

      if (product.name === "iPhone 16") {
        originalPrice = Math.ceil(product.price / 0.8);
      } else if (product.name === "Running Shoes") {
        originalPrice = product.price * 2;
      } else {
        continue;
      }

      await Product.updateOne(
        { _id: product._id },
        { $set: { originalPrice } }
      );
    }

    console.log("Prices updated successfully");

    await mongoose.disconnect();
  } catch (error) {
    console.log(error);
  }
};

updatePrices();