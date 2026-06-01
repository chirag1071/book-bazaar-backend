import mongoose from "mongoose";
import Order from "../model/ordermodel.js";


export const createOrder = async(req , res) => {
    try {
        
        const {orderItems , shippingAddress , totalprice, paymentMethod } = req.body;

        // Filter only items with valid MongoDB ObjectIds
        const validItems = (orderItems || []).filter(item => {
            return item.book && mongoose.Types.ObjectId.isValid(item.book);
        });

        if (validItems.length === 0) {
            return res.status(400).json({ message: "No valid books in order" });
        }

        const order = new Order ({
            user: req.user._id,
            orderItems: validItems,
            shippingAddress,
            totalprice: totalprice || 0,
            paymentMethod: paymentMethod || "COD",
            status: "Pending"
        });

        const saveOrder = await order.save();

        res.status(201).json({message: "Order Placed Successfully" ,order: saveOrder});
    } catch (error) {
          console.log(error);
         res.status(500).json({ message: "Server Error" });
    }
}


export const confirmOrder = async (req, res) => {
  try {
    const { id } = req.params;  // order ID from URL

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = "confirmed";

    const updatedOrder = await order.save();

    res.status(200).json({
      message: "Order confirmed successfully",
      order: updatedOrder,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const getMyorder = async (req , res) => {
    try {
        const order = await Order.find({ user: req.user._id})
        .populate("orderItems.book");

        res.json(order);
    } catch (error) {
        console.log(error);
    res.status(500).json({ message: "Server Error" });
    }
}


export const getSingleOrder = async (req , res) => {
    try {
        
        const order = await Order.findById(req.params.id)
          .populate("user" , "name email")
          .populate("orderItems.book");

          if(!order){
            return res.status(404).json({ message: "order Not Found"});
          }

          res.json(order);
    } catch (error) {
        console.log(error);
    res.status(500).json({ message: "Server Error" });
    }
}




export const getAllOrders = async (req, res) => {
  try {

    const orders = await Order.find()
      .populate("user", "name email")
      .populate("orderItems.book");

    res.json(orders);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};



export const deliveredOrder = async(req , res) => {
   try {
    
      const order  = await Order.findById(req.params.id);

      if(!order){
          return res.status(404).json({ message: "Order Not Found"});

      }

      order.delivered = true;
      order.deliveredAt =  Date.now();

      const updatedOrder = await order.save();

      return res.json({ message: "Order delivered Succesfully",
        order: updatedOrder
      })
   } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Server Error'});
   }
};


export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order Not Found" });
    }

    order.status = status;

    const updatedOrder = await order.save();

    res.json({
      message: "Order status updated",
      order: updatedOrder,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};