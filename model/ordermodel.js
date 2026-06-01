import mongoose from "mongoose";


const orderSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  orderItems: [
    {
      book: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
        required: true
      },
      quantity: {
        type: Number,
        required: true
      }
    }
  ],

  shippingAddress: {
    address: String,
    city: String,
    pincode: String,
    country: String,
},

  paymentMethod: {
    type: String,
    default: "COD"
  },

  totalprice: {
    type: Number,
    required: true
  },

  delivered: {
    type: Boolean,
    default: false
  },

  status: {
    type: String,
    enum: ["Pending", "Shipped","confirmed" , "Out for Delivery", "Delivered"],
    default: ""
  },

  deliveredAt: Date

}, { timestamps: true });

const Order = mongoose.model("Order", orderSchema);

export default Order;