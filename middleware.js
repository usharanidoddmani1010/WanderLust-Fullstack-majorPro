const Listing = require("./models/listing");
const Review = require("./models/review");
const ExpressError = require("./ExpressError");
const { listingSchema, reviewSchema } = require("./schema.js"); 
module.exports.isLoggedIn = (req, res, next) => {
    // console.log(req.user);
    // console.log(req.path, "..", req.originalUrl); // this give me orginal url of the clicked so from this we can credirect to the requested path
    // console.log(req);
    if(!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error","you must be logged");
        return res.redirect("/login");
    } 
    next();
}

module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

// this is used to check wedther the owner is in ths is the listings owner or not

module.exports.isOwner = async (req, res, next) => {
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner.equals(res.locals.curUser._id)) {
      req.flash("error", "You are not the owner of this listing");
      return res.redirect(`listings/${id}`)
    }

    next();
}

// validation middleware
module.exports.validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body); // validate this if error throw this below
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(","); // the err come in obj so we can exptra that using errordtatils and map with each el with the messg and send with join by sperated by ,
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

// validation for review
module.exports.validateReview = (req, res, next) => {
    let {error} = reviewSchema.validate(req.body);  
    if(error){
        let errMsg = error.details.map((el) => el.message).join(","); // the err come in obj so we can exptra that using errordtatils and map with each el with the messg and send with join by sperated by ,
        throw new ExpressError(400, errMsg);
    }else{
        next();
    }
}

module.exports.isReviewAuthor = async (req, res, next) =>{
    let {id, reviewId} = req.params;
    let review = await Review.findById(reviewId);
    if (!review.author.equals(res.locals.curUser._id)) {
        req.flash("error", "You are not the author of this review");
        return res.redirect(`/listings/${id}`);
    }
    next();
};
