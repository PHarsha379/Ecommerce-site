const mongoose = require("mongoose")

const OrderSchema = new mongoose.Schema({

fullname:String,
phone:String,
address:String,
pincode:String,
product:String,
price:String,
date:{
type:Date,
default:Date.now
}

})

module.exports = mongoose.model("Order",OrderSchema)