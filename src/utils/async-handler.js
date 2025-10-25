const asyncHandler = (requestHandler) => {
    return (req,res,next) =>{
        Promise
        .resolve(requestHandler(req, res, next))
        .catch((err) => {
            // --- NEW DEBUGGING LINE ---
      console.error("ERROR CAUGHT BY ASYNC_HANDLER:", err);
            next(err) }
        )
    }

}


export  {asyncHandler};