const globalErrorHandler = (err,req,res,next) => {
console.log(err.message);
res.status(err.status || 500).json({
    success:false,
    message:err.message || "Oops Something went wrong!",
    status:err.status || 500,
});

};

export default globalErrorHandler;
