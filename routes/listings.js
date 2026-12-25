const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListings } = require("../middleware.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

const listingController = require("../controller/listings.js");

router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    upload.single("listings[image]"),
    validateListings,
    wrapAsync(listingController.createNewListing),
  );

//new route
router.get("/new", isLoggedIn, listingController.renderNewForm);

//find route
router.get("/search", listingController.findListing);

router
  .route("/:id")
  .get(wrapAsync(listingController.showNewListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listings[image]"),
    validateListings,
    wrapAsync(listingController.updateListing),
  )
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));

//edit route
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm),
);

//filter route
router.get("/filter/:category", listingController.filterListings);

module.exports = router;
