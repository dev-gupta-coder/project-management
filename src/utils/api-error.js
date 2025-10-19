class ApiError extends Error{
    constructor(statusCode ,error=[] , message="something is wrong" , stack="" ){
        super(message)
        this.statusCode =statusCode
        this.error = error
        this.data = data 
        this.message = message
        this.success = false

        if(stack){
            this.stack = stack
        }else{
            Error.captureStackTrace(this, this.constructor)
        }
    }
}

export {ApiError}