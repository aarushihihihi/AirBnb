const User = require("../models/User");


module.exports.getSignUp=(req,res)=>{
    console.log("signed up successful");
    
res.render("../views/SignUp/signup.ejs")}


module.exports.postSignUp=async(req,res)=>{


    try{
let {username,email,password}=req.body;

let user=new User({email,username})
let registeredUser=await User.register(user,password);
console.log(registeredUser);
req.login(registeredUser,(err)=>{
    if(err){
        return next(err);
    }
    req.flash("success","User signed up successfully")
    
res.redirect("/listings")
})

    }catch(e){
req.  flash("error",e.message)  ;
res.redirect("/signup")    
    }
}




module.exports.getLogin=(req,res)=>{
    res.render("../views/Login/login.ejs")
}



module.exports.postLogin=async(req,res)=>{
req.flash("success","Welcome to wanderlust! Logged in successful");

let redirect=res.locals.redirectUrl || '/listings'
res.redirect(redirect)
    
}


module.exports.logout=(req,res,next)=>{
    req.logout((err)=>{
        if(err){
          return  next(err)
        }
        req.flash("error","You are logged out")
        res.redirect("/signup/login")
    })
}
