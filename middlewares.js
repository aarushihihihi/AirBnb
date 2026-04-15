const Listing = require("./models/listings");
const review = require("./models/review");
const { findById } = require("./models/review");
const { ListingSchema, reviewSchema } = require("./schema");
const ExpressError = require("./utils/ExpressError");

module.exports.isLoggedIn=((req,res,next)=>{
    
    // console.log(req.user);
    
    if(!req.isAuthenticated()){
        //redirectUrl save

        console.log(req.path,"..",req.originalUrl);
        req.session.redirectUrl=req.originalUrl;
        req.flash("error","You must be logged in");
     return   res.redirect("/signup/login")
    }
    next();
})


module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
        next();
    }
}


module.exports.isOwner=async(req,res,next)=>{
    let {id}=req.params;

let listing=await Listing.findById(id);

if(!listing.owner.equals(res.locals.currentUser._id)){
    req.flash("error","You don't have permission");
    return res.redirect(`/listings/${id}`)
}
next();
}




module.exports.validateListing=(req,res,next)=>{
let {error}=ListingSchema.validate(req.body);
if(error){
    let errMsg=error.details.map((el)=>el.message).join("")
    throw new ExpressError(400,errMsg)
}
    next()
}



module.exports.isREviewAuthor=async(req,res,next)=>{
    let {id,reviewId}=req.params;
    let rev=await review.findById(reviewId);
    if(!rev.author.equals(res.locals.currentUser._id)){
req.flash("error","You are not author of this listing");
return res.redirect(`/listing/${id}`)
    }
    next();
}