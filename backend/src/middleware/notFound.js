const notFound = (req,res,next) => {
const err = new Error("Page/Resources Does not Exist!");
err.status = 404;
next (err);
};


export default notFound;
