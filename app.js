if(process.env.NODE_ENV!="production"){

    require("dotenv").config();
    console.log(process.env.SECRET);
    
}

const express=require("express");
const app=express();
const path=require("path");
app.set("views",path.join(__dirname,"views"))
app.set("view engine","ejs")
const ejsMate=require("ejs-mate");
app.engine("ejs",ejsMate)
const port =8080;

const joi=require("./schema.js")
const reviewJoi=require("./schema.js")
const wrapAsync=require("./utils/wrapAsync.js")
const ExpressError=require("./utils/ExpressError.js")
const methodOverride=require("method-override");
app.use(methodOverride("_method"));
const mongoose=require("mongoose");
const Listing = require("./models/listings.js");
const {ListingSchema} = require("./schema.js");
const Review = require("./models/review.js");

const URL=process.env.ATLASDB_URL


// const URL="mongodb://127.0.0.1:27017/wanderlust"
app.use(express.urlencoded({ extended: true })); // for parsing form data
app.use(express.json()); // for parsing JSON

app.use(express.static(path.join(__dirname,"/public")))
const session=require("express-session")

const MongoStore=require('connect-mongo').default;
const flash=require("connect-flash")
const listings=require("./router/listing.js")
const reviews=require("./router/review.js")
const signUp=require("./router/userSignUp.js")

const passport=require("passport");
const localStrategy=require("passport-local")
const User=require("./models/User.js")
async function main(){

await mongoose.connect(URL)

}


main().then(()=>{
    console.log("connected to db");
    
})
.catch((err)=>console.log(err));

const store=MongoStore.create({
    mongoUrl:URL,
    crypto:{
        secret:process.env.SECRET
    },
    touchAfter:24*3600
})
const sessionOptions={
    store,
secret:process.env.SECRET,
resave:false,
saveUninitialized:true,
cookies:{

    expires:Date.now()+7 *24*60*60*1000,
    maxAge:7 *24*60*60*1000,
    httpOnly:true
}

}

store.on("error",()=>{
    console.log("error in mongo session store",err);
    
})





// app.get("/",(req,res)=>{
//     res.send("working fine")
// })
app.use(session(sessionOptions))

app.use(flash());

app.use(passport.initialize());
app.use(passport.session())

passport.use(new localStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser())
passport.deserializeUser(User.deserializeUser())

app.use((req,res,next)=>{

    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currentUser=req.user;
    next();
})


app.get("/registerUser",async(req,res)=>{
// let fakeUser=new User({
//     email:"aaru@gmail.com",
//     username:"student 1",

// })

// let registeredUser=await User.register(fakeUser,"12345")   //register static method jo mongoose se hai
// res.send(registeredUser);
})









app.use("/listings",listings)

app.use("/listing/:id/review",reviews)

 app.use("/signup",signUp)
 

app.all(/.*/,(req,res,next)=>{
    next(new ExpressError(404,"Page not found"))
})



app.use((err,req,res,next)=>{
let {statusCode=500,message}=err;
res.render("Errors.ejs",{
    statusCode,message
})
next();

})



app.listen(port,()=>{
    console.log(`listening to port`,port);
    
})



