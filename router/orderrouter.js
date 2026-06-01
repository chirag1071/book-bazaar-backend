import express from "express";
import { 
  confirmOrder,
  createOrder,
  deliveredOrder,
  getAllOrders,
  getMyorder,
  getSingleOrder,
  updateOrderStatus
} from "../controller/ordercontroller.js";

import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/addminMiddleware.js";
import { checkout } from "../controller/cartcontroller.js";

const router = express.Router();

router.post("/create", protect, createOrder);
router.get("/myorder", protect, getMyorder);
router.get("/allorders", protect, isAdmin , getAllOrders);   
router.get("/:id", protect, getSingleOrder);   
router.put("/deliver/:id", protect, deliveredOrder);
router.put("/status/:id", protect, isAdmin , updateOrderStatus);
router.post("/checkout", protect, checkout);

router.put("/confirm/:id", protect, confirmOrder);
export default router;