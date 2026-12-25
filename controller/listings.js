const Listing = require("../models/listing");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index = async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings, currentFilter: "trending" });
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.showNewListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");
  if (!listing) {
    req.flash("error", "Listing for your requested doesn't exist!");
    res.redirect("/listings");
  } else {
    res.render("listings/show.ejs", { listing });
  }
};

module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing for your requested doesn't exist!");
    return res.redirect("/listings");
  }
  res.render("listings/edit.ejs", { listing });
};

module.exports.updateListing = async (req, res) => {
  // if (!req.body.listings) {
  //   throw new ExpressError(400, "Send valid data for listing");
  // }
  let response = await geocodingClient
    .forwardGeocode({
      query: req.body.listings.location,
      limit: 1,
    })
    .send();
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(
    id,
    { ...req.body.listings },
    { runValidators: true, new: true },
  );

  listing.geometry = response.body.features[0].geometry;

  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
  }
  await listing.save();
  req.flash("success", "Listing Updated!");
  res.redirect(`/listings/${id}`);
};

module.exports.createNewListing = async (req, res, next) => {
  let response = await geocodingClient
    .forwardGeocode({
      query: req.body.listings.location,
      limit: 1,
    })
    .send();

  let url = req.file.path;
  let filename = req.file.filename;
  const newListing = new Listing(req.body.listings);
  newListing.owner = req.user._id;
  newListing.image = { url, filename };

  newListing.geometry = response.body.features[0].geometry;

  await newListing.save();
  // console.log(savedListing);
  req.flash("success", "New Listing Created!");
  res.redirect("/listings");
};

module.exports.deleteListing = async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndDelete(id);
  req.flash("success", "Listing Deleted!");
  res.redirect("/listings");
};

module.exports.findListing = async (req, res) => {
  let { search } = req.query;
  let allListings = await Listing.find({
    title: { $regex: `^${search}$`, $options: "i" },
  });
  if (allListings.length > 0) {
    return res.render("listings/index.ejs", {
      allListings,
      currentFilter: "all",
    });
  }
  req.flash("error", "No listings exist according to your search");
  res.redirect("/listings");
};

module.exports.filterListings = async (req, res) => {
  let { category } = req.params;

  if (category === "trending") {
    let allListings = await Listing.find({}); // Your trending query can go here
    return res.render("listings/index.ejs", {
      allListings,
      currentFilter: category,
    });
    // return res.redirect("/listings");
  }
  let allListings = await Listing.find({ category: category });
  if (allListings.length > 0) {
    return res.render("listings/index.ejs", {
      allListings,
      currentFilter: category,
    });
  }
  req.flash("error", "No listings exist according to your filter");
  res.redirect("/listings");
};
