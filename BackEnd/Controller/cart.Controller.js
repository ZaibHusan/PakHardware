import mongoose from "mongoose";
import Cart from "../Models/Cart.schema.js";



export const getCart = async (req, res) => {

  try {
    const cart = await Cart.findOne({ user: req.user.id })
      .populate("items.product");

    if (!cart) {
      return res.json({ success: true, items: [] });
    }

    res.json({
      success: true,
      items: cart.items.map(i => ({
        _id: i.product._id,
        name: i.product.name,
        price: i.product.price,
        image: i.product.image[0].url,
        quantity: i.quantity
      }))
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Failed to get cart" });
  }
};


export const addToCart = async (req, res) => {
  try {
    const { productId } = req.body;
    const user = req.user.id;

    if (!user) {
      return res.send({
        success: false,
        message: "user is not login"
      })
    }


    if (!productId) {
      return res.send({
        success: false,
        message: "please provide product Id"
      })
    }

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [] });
    }

    const existing = cart.items.find(
      item => item.product.toString() === productId
    );

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.items.push({ product: productId, quantity: 1 });
    }

    await cart.save();

    res.json({ success: true, message: "Product added to cart" });

  } catch (error) {
    console.log(error);
    return res.send({
      success: false,
      message: error.message || "something went wrong in add to cart section",
    })
  }
};

export const updateCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart not found" });
    }

    const item = cart.items.find(
      item => item.product.toString() === productId
    );

    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    item.quantity = quantity;

    await cart.save();

    res.json({ success: true, message: "Cart updated" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Failed to update cart" });
  }
};


export const removeFromCart = async (req, res) => {
  try {
    const productId = req.params.id;

    if (!productId) {
      return res.send({
        success: false,
        message: "please give a product id"
      })
    }

    if(!mongoose.Types.ObjectId.isValid(productId)){
      return res.send({
        success: false,
        message: "invalid id"
      })
    }

    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      item => item.product.toString() !== productId
    );

    await cart.save();

    res.json({ success: true, message: "Item removed from cart" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Failed to remove item" });
  }
};


export const mergeCart = async (req, res) => {
  try {
    const { items } = req.body;

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [] });
    }

    items.forEach(localItem => {
      const existing = cart.items.find(
        item => item.product.toString() === localItem._id
      );

      if (existing) {
        existing.quantity += localItem.quantity;
      } else {
        cart.items.push({
          product: localItem._id,
          quantity: localItem.quantity
        });
      }
    });

    await cart.save();

    res.json({ success: true, message: "Cart merged successfully" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Failed to merge cart" });
  }
};
