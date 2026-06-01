import express from "express";
import { submitContact } from "../controller/contactcontroller.js";

const router = express.Router();

router.post("/", submitContact);

export default router;
