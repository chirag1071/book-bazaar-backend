import express from "express"
import { changePassword, deleteUser, getAllUsers, getProfile, getUsers, login, register, UpdateProfile, } from "../controller/usercontroller.js";
import { upload } from "../middleware/upload.js";
import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/addminMiddleware.js";


const router = express.Router();
router.post("/register" ,upload.single("image") , register);
router.post("/login" ,login);


router.get("/getusers" , protect , isAdmin ,getUsers);
router.delete("/delete/:id" , protect , isAdmin , deleteUser);
router.get("/getAllUsers" , protect , isAdmin , getAllUsers);


router.get("/profile" , protect , getProfile);
router.put("/updateprofile" , protect ,  upload.single("image") , UpdateProfile);
router.put("/changepassword" , protect , changePassword);



export default router;