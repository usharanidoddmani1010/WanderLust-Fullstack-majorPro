const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.createReview = async(req, res) => {
    console.log(req.params.id);
    let listing = await Listing.findById(req.params.id);  // here we never get the id beause the path with contain the id is in other (app) file so to make the id to send here we use the mergeparms
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    // console.log(newReview);
    listing.reviews.push(newReview);  // reviews is the array where i am pushing my data

    await newReview.save();
    await listing.save();

    // console.log("new review saved");
    // res.send("new review saved");
    req.flash("success", "New Review Created");
    res.redirect(`/listings/${listing._id}`);
}

module.exports.destoryReview = async (req, res) => {
    let { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { review: reviewId }); // the revmoed review must also removed by the reviews of the listing so we use this
    // means in id reviewid mathching review from the id get deleted
    await Review.findByIdAndDelete(reviewId); // this is the remvoing the reviews from the reviews by the id
    req.flash("success", "Review Deleted!");
    res.redirect(`/listings/${id}`);
  }