import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/addminMiddleware.js";
import { addBook, adminLogin, deleteBook, getAllBooks, getAllOrders, getAllUsers, makeAdmin, updateBook, updateOrderStatus } from "../controller/addmincontroller.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();
router.get("/users" , protect , isAdmin ,getAllUsers);
router.get("/orders" , protect , isAdmin ,getAllOrders);
router.get("/books" , protect , isAdmin , getAllBooks);
router.get("/makeAdmin/:id" , protect , isAdmin , makeAdmin);


router.post("/login" , adminLogin)

router.post("/addbook" , protect , isAdmin , upload.single("image"), addBook);
router.put("/updatebook/:id" , protect , isAdmin , upload.single("image") , updateBook);
router.delete("/deletebook/:id" , protect , isAdmin , deleteBook);
router.put("/order/status/:id" , protect  , isAdmin , updateOrderStatus);


export default router;