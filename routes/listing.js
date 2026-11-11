const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const { populate } = require("../models/review.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
// const upload = multer({ dest: 'uploads/' }); //this is temp after we store in the cloud
const upload = multer({ storage }); //the all files will now load on the cloud storage


// index route (show all listings)
// router.get("/", wrapAsync(async (req, res) => {
//   // Listing.find({}).then(res => {
//   //     console.log(res);
//   // })

//   const allListings = await Listing.find({});
//   res.render("listings/index.ejs", { allListings });
// }));

//Index Route  // we can also write the smae path in the router.route so see below
// router.get("/", wrapAsync(listingController.index));

//New Route
// router.get("/new", isLoggedIn, (req, res) => {
//   res.render("listings/new.ejs");
// });

// //New Route
// router.get("/new", isLoggedIn, listingController.renderNewForm);

// Show Route (show particular list)
// router.get(
//   "/:id",
//   wrapAsync(async (req, res) => {
//     let { id } = req.params;
//     const listing = await Listing.findById(id)
//       .populate({ path: "reviews", populate: { path: "author" } })
//       .populate("owner");
//     if (!listing) {
//       req.flash("error", "Listing you reqested for does not exists!");
//       return res.redirect("/listings");
//     }
//     console.log(listing);
//     res.render("listings/show.ejs", { listing });
//   }),
// );
// router.get("/:id", wrapAsync(listingController.showListing));

//create routes
// router.post(
//   "/",
//   isLoggedIn,
//   validateListing,
//   wrapAsync(async (req, res) => {
//     // let {title, description, image , price, country, location} = req.body;  another approch
//     // let listing = req.body;
//     // try{
//     // if(!req.body.listing){ // it only says that if not listing then throw the err what if we sent the listing but inside the listing some values are missed (test in hoppscotach in body write listing[title] ...)
//     //     throw new ExpressError(400, "Send valid data for listing");
//     // } // this handle the client error so when we run this without send the data then this error will occure and handle by this
//     // const newListing = new Listing(req.body.listing); // instant creation

//     // two solution for the err occures
//     // first way
//     // if(!newListing.title){
//     //     throw new ExpressError(400, "Title is missing");
//     // }
//     // if(!newListing.description){
//     //     throw new ExpressError(400, "Descrition is missing");
//     // }
//     // if(!newListing.price){
//     //     throw new ExpressError(400, "price is missing");
//     // }
//     // if(!newListing.location){
//     //     throw new ExpressError(400, "location is missing");
//     // }

//     // if(!newListing.country){
//     //     throw new ExpressError(400, "country is missing");
//     // }

//     // 2nd way using joi tool

//     // let result = listingSchema.validate(req.body);  // check that my defined schema is followed
//     // console.log(result); // it added in the page but in console we can see what the error
//     // if(result.error){
//     //     throw new ExpressError(400, result.error);
//     // } // it throw the error for all individul and whole listing
//     const newListing = new Listing(req.body.listing);
//     console.log(req.user);
//     newListing.owner = req.user._id; //this is used to add the user to newly created listing
//     await newListing.save();
//     req.flash("success", "New Listing Created!");
//     res.redirect("/listings"); // thorw hoppscotch when i try to run this api without posting any obj with it (client error will occur)
//     // }catch(err) {
//     //     next(err);
//     // console.log(err);
//     // res.render(err);
//     // }
//     // console.log(listing);
//   }),
// );

//Create Route
// router.post(
//   "/",
//   isLoggedIn,
//   validateListing,
//   wrapAsync(listingController.createListing),
// );

// //Edit Route
// router.get(
//   "/:id/edit",
//   isLoggedIn,
//   isOwner,
//   wrapAsync(async (req, res) => {
//     let { id } = req.params;
//     const listing = await Listing.findById(id);
//     if (!listing) {
//       req.flash("error", "Listing you reqested for does not exists!");
//       return res.redirect("/listings");
//     }
//     res.render("listings/edit.ejs", { listing });
//   }),
// );
// router.get(
//   "/:id/edit",
//   isLoggedIn,
//   isOwner,
//   wrapAsync(listingController.renderEditForm),
// );

//Upadte Route

// router.put(
//   "/:id/",
//   isLoggedIn,
//   isOwner,
//   validateListing,
//   wrapAsync(async (req, res) => {
//     // if(!req.body.listing){
//     //     throw new ExpressError(400, "Send valid data for listing");
//     // }
//     let { id } = req.params;
//     await Listing.findByIdAndUpdate(id, { ...req.body.listing });
//     req.flash("success", "Listing Updated!");
//     res.redirect(`/listings/${id}`);
//   }),
// );

// router.put(
//   "/:id/",
//   isLoggedIn,
//   isOwner,
//   validateListing,
//   wrapAsync(listingController.updateListing),
// );

//Delete Route
// router.delete(
//   "/:id",
//   isLoggedIn,
//   isOwner,
//   wrapAsync(listingController.destoryListing),
// );

// router.route

// if the for path "/" get and post req come then here they come 
router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingController.createListing),
  );
  // .post(upload.single('listing[image]'),(req, res) => {
  //   res.send(req.file);
  // });

//New Route
router.get("/new", isLoggedIn, listingController.renderNewForm);


router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingController.updateListing),
  )
  .delete(
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.destoryListing),
  );

router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm),
);

module.exports = router;
