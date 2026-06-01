import express from "express";
import { addToCart, checkout,  getCart, removeFromCart, updateCartItem } from "../controller/cartcontroller.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.post("/add", protect  , addToCart);
router.post("/checkout" , protect , checkout);
router.get("/" ,protect , getCart);
router.delete("/remove/:bookId" , protect ,removeFromCart);
router.patch("/update/:bookId" , protect , updateCartItem);




export default router;