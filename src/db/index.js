import mongoose from "mongoose";

// mongoose.connect(process.env.MONGO_URL) //it can give error sometime
const connectDB = async () => {
    try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅MongoDB has connected from db/index")
} catch (error) {
    console.error("❌Some error found from db/index" , error);
}
}

export default connectDB;            