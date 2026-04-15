const { isLoggedIn } = require("../middlewares");
const Listing = require("../models/listings");
const ExpressError = require("../utils/ExpressError");
const wrapAsync = require("../utils/wrapAsync");



module.exports.index=async(req,res)=>{


  const allListings=  await Listing.find({});

  res.render("listings/index.ejs",{allListings})
}


module.exports.renderNewForm=async(req,res)=>{
  
    res.render("listings/new.ejs");
}

module.exports.createNewForm = async (req, res) => {
    let url = req.file.path;
    let filename = req.file.filename;

    if (!req.body.listing) {
        throw new ExpressError(400, "Send valid data for listing");
    }

    let location = req.body.listing.location;

    const geoRes = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location)}`
    );
    const geoData = await geoRes.json();

    if (!geoData || geoData.length === 0) {
        req.flash("error", "Invalid location");
        return res.redirect("/listings/new");
    }
    const lat = geoData[0].lat;
    const lng = geoData[0].lon;

    let listing = new Listing(req.body.listing);
    listing.owner = req.user._id;
    listing.image = { url, filename };

    listing.geometry = {
        type: "Point",
        coordinates: [lng, lat] 
    };
console.log(lat,lng);

    await listing.save();

    req.flash("success", "New Listing created");
    res.redirect("/listings");
};

module.exports.showForm=async(req,res)=>{
    let {id}= req.params;
const listing =await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner")
console.log(listing);

if(!listing){
    req.flash("error","Listing you are trying to request does not exist")
    res.redirect("/listings")
}
res.render("show.ejs",{listing})
}


module.exports.renderUpdateForm=async(req,res)=>{


let {id} =req.params;

const listing =await Listing.findById(id);
if(!listing){
    req.flash("error","Listing you are trying to request does not exist")
}
let originalImage=listing.image.url;
originalImage=originalImage.replace("/upload","/upload/h_300,w_250,e_blur:250")
res.render("listings/edit.ejs",{
    listing,originalImage
})
}


module.exports.updateForm=async(req,res)=>{
     let {id} =req.params;


    const listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing }, { new: true });

    if(typeof req.file!=="undefined"){
           let url=req.file.path;
let filename=req.file.filename;
listing.image={url,filename}

await listing.save();
    }
  
     console.log(listing);
         req.flash("success","Listing Updated successfully")

     res.redirect("/listings")
     
}


module.exports.deleteListing=async(req,res)=>{
    let {id}=req.params;

    await Listing.findByIdAndDelete(id);
    req.flash("success","Listing Deleted successfully")
    res.redirect("/listings")
}