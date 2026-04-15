

const express=require("express");
const User = require("../models/User");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middlewares");
const { getSignUp, postSignUp, getLogin, postLogin, logout } = require("../controllers/users");
const router=express.Router({mergeParams:true});


//get signup page
router.get("/",getSignUp)

//post sign up
router.post("/",  wrapAsync(postSignUp));



router.get("/login",getLogin)


router.post("/login",saveRedirectUrl,passport.authenticate("local",{failureRedirect:'/login',failureFlash:true}),wrapAsync(postLogin))


router.get("/logout",logout)

module.exports=router