import { ApiResponse } from "../utils//api-response.js"
import { asyncHandler } from "../utils/async-handler.js";

//below is also a method to try and catch 
// export  const healthCheck= async (req,res,next) => {     //next use in middleware
//     try {
//         const user = await getUserFromDB(); //sometimes we can take user data from databse and it can get data from other continent or throw error 
//         res
//         .status(200)
//         .json(new ApiResponse (200, {message : "server is running from healthCheck"}));
//     } catch (error) {
//         next(err)
//     }
// }

const healthCheck= asyncHandler(async(req, res) =>{
    res.status(200).json(new ApiResponse (200 , {message : "Server is running in health checkcontroller"}))
})


export default healthCheck; 