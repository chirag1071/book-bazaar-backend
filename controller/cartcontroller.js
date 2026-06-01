import mongoose from "mongoose";
import Book from "../model/bookmodel.js";
import Cart from "../model/cartmodel.js";
import Order from "../model/ordermodel.js";


export const addToCart = async(req , res) => {
    try {
        const userId = req.user._id;
        const { bookId , quantity} = req.body;

        const book = await Book.findById(bookId);
        if(!book) 
            return res.status(404).json({ message: "Book Not Found"});

        let  cart = await Cart.findOne({ user: userId});

        if(!cart) cart = new Cart ({ user: userId , items: []});

        const itemIndex = cart.items.findIndex( i => i.book.toString() === bookId);
        if(itemIndex > -1){
            cart.items[itemIndex].quantity  += quantity;
        }else {
            cart.items.push({ book: book._id, quantity, price: book.price });

        }

        await cart.save();
        res.status(200).json(cart);
    } catch (err) {
           res.status(500).json({ message: err.message});
    };
};


export const getCart = async (req , res) => {
    try {
        const cart = await Cart.findOne({ user: req.user._id})
          .populate("items.book")
        
        if(!cart) 
            return res.status(404).json({ message: "Cart is empty "});
            res.status(200).json(cart);
    } catch (err) {
        res.status(500).json({ message: err.message});
    }
};


export const removeFromCart = async (req, res) => {
  try {
    const { bookId } = req.params;

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const itemIndex = cart.items.findIndex(
      (i) => i.book.toString() === bookId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: "Book not in cart" });
    }

    // Remove item
    cart.items.splice(itemIndex, 1);

    await cart.save();

    return res.status(200).json({
      message: "Item removed successfully",
      cart,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const updateCartItem = async (req, res) => {
  try {

    const { bookId } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findOne({ user: req.user._id });

    const itemIndex = cart.items.findIndex(
      (i) => i.book.toString() === bookId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: "Book not in cart" });
    }

    cart.items[itemIndex].quantity = quantity;

    await cart.save();

    res.status(200).json({
      message: "Cart updated successfully",
      cart
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const checkout = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate("items.book");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const totalprice = cart.items.reduce(
      (acc, item) => acc + item.quantity * item.price,
      0
    );

    const order = new Order({
      user: req.user._id,
      orderItems: cart.items,
      totalprice
    });

    await order.save();

    // Clear cart
    cart.items = [];
    await cart.save();

    return res.status(201).json({
      message: "Order placed successfully",
      order
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



