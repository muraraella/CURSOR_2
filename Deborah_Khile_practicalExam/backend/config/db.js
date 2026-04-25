const mongoose = require("mongoose")
const connectDB = async() =>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/DEBDB")
        console.log("DB is connected!!")

    }catch(error){
        console.error(error)
    }
}
module.exports = connectDB