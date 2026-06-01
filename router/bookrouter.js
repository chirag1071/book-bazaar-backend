import express from "express" ; 
import { upload } from "../middleware/upload.js";
import { addBook, deleteBook, getAllBooks, getBook, updateBook, } from "../controller/bookcontroller.js";
import { isAdmin } from "../middleware/addminMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";


const router = express.Router();
router.post("/addBook", upload.single("image"), protect , isAdmin , addBook);
router.get("/all" , getAllBooks);
router.get("/:id" , getBook);
router.put("/update/:id" , upload.single("image"), protect , isAdmin , updateBook);
router.delete("/delete/:id" , protect , isAdmin , deleteBook);


export default router;
