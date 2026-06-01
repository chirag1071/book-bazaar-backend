import Book from "../model/bookmodel.js";
import Order from "../model/ordermodel.js";
import User from "../model/usermodel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

export const getAllUsers = async(req , res) => {
    const users = await User.find();
    res.json(users);
};

export const getAllOrders = async(req , res) => {
    const orders = await Order.find().populate("user").populate("orderItems.book");
    res.json(orders);
};

export const getAllBooks = async (req, res) => {
    const books = await Book.find();
    res.json(books);
}

export const makeAdmin = async(req , res) => {
    const user = await  User.findByIdAndUpdate(req.params.id , {
        role: "admin",
    });
    res.json({ message: "User Promoted to admin " , user});
};


export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await User.findOne({ email });

    if (!admin || admin.role !== "admin") {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      token: generateToken(admin._id),
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const addBook = async (req, res) => {
  try {
    const { title, author, price, category, subcategory } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!title || !author || !price || !category || !image) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newBook = new Book({
      title,
      author,
      price,
      category,
      subcategory: subcategory || "",
      image,
    });

    await newBook.save();

    res.status(201).json({
      message: "Book Added Successfully",
      book: newBook,
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};



export const updateBook = async (req, res) => {
  try {
    const { title, author, price, category, subcategory } = req.body;
    const image = req.file ? req.file.filename : undefined;

    const updatedData = { title, author, price, category, subcategory };
    if (image) updatedData.image = image;

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json({
      message: "Book Updated Successfully",
      book,
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};




export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json({ message: "Book Deleted Successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};



export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({
      message: "Order Status Updated Successfully",
      order,
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};