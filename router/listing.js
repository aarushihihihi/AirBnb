const express=require("express");
const wrapAsync=require("../utils/wrapAsync")
const {ListingSchema} = require("../schema.js");
const Review = require("../models/review.js");
const ExpressError=require("../utils/ExpressError.js")
const Listing = require("../models/listings.js");
const {isLoggedIn, isOwner, validateListing}=require("../middlewares.js")
const router=express.Router({mergeParams:true});

const listingController=require("../controllers/listing.js")
const multer=require("multer")
const {storage}=require("../cloudConfig.js")
const upload=multer({storage})

// Index Route -- to get all listings 

router.get("/",wrapAsync(listingController.index))

// to get listing -- when creating :

router.get("/new",isLoggedIn,listingController.renderNewForm)

//To post listing ;


router.post("/new",
   isLoggedIn, validateListing,upload.single('listing[image]'),
  wrapAsync(listingController.createNewForm))


  //res.send(req.file)

//show route : get by id


// router.get("/:id",isLoggedIn,listingController.showForm)


router.route("/:id")
.get(isLoggedIn,listingController.showForm)
.delete(isLoggedIn,isOwner,listingController.deleteListing)



//to get : to update post
router.get("/:id/edit",isLoggedIn,listingController.renderUpdateForm)

//update post

router.put("/:id/edit",isLoggedIn,isOwner,upload.single('listing[image]'),listingController.updateForm)

//delete listing

// router.delete("/:id",isLoggedIn,isOwner,listingController.deleteListing)



module.exports=router;
