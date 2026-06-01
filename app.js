import express from "express";
import dotenv from "dotenv";
import dbconnection from "./dbconnection.js";
import adminrouter from "./router/adminrouter.js";
import userRouter from "./router/userrouter.js";
import bookRouter from "./router/bookrouter.js";
import orderrouter from "./router/orderrouter.js";
import cartRouter from "./router/cartrouter.js";
import contactRouter from "./router/contactrouter.js";
import cors from "cors";





dotenv.config({ path: "./config/config.env"})
dbconnection();



const app = express();
app.use(cors());
app.use(express.json());
app.use('/upload', express.static('upload'));
app.use(express.urlencoded({ extended: true }));

app.use('/api/v1/admin',adminrouter);
app.use('/api/v1/user',userRouter);
app.use('/api/book' ,bookRouter);
app.use('/api/order' ,orderrouter);
app.use('/api/cart' ,cartRouter);
app.use('/api/contact' ,contactRouter);

app.listen(process.env.PORT , () => {
    console.log(`server run on PORT http://localhost:${process.env.PORT}`);
})