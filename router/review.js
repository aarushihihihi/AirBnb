const express=require("express");

const router=express.Router({mergeParams:true});
const {ListingSchema} = require("../schema.js");
const Review = require("../models/review.js");
const ExpressError=require("../utils/ExpressError.js")
const wrapAsync=require("../utils/wrapAsync")
const Listing = require("../models/listings.js");
const joi=require("../schema.js")
const reviewJoi=require("../schema.js");
const { isLoggedIn, isOwner, isREviewAuthor } = require("../middlewares.js");
const { postReview, deleteReview } = require("../controllers/reviews.js");

const validateReview=(req,res,next)=>{
let {error}=joi.reviewSchema.validate(req.body);
if(error){
    let errMsg=error.details.map((el)=>el.message).join("")
    throw new ExpressError(400,errMsg)
}
    next()
}



//post review route

router.post("/",isLoggedIn,validateReview,wrapAsync(postReview))


//delete review route :
router.delete("/:reviewId",isLoggedIn,isREviewAuthor,wrapAsync(deleteReview))





module.exports=router;