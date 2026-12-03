class ApiError extends Error{
    constructor(message , statusCodeNow){
        super(message);
        this.statusCode = statusCodeNow;
        this.status = `${statusCodeNow}`.startsWith(4)? "fail" : "error";
        this.isOperational = true ;
    }
}


module.exports = ApiError;