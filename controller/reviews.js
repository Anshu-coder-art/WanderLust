const Review = require("../models/review.js");
const Listing = require("../models/listing.js");

module.exports.createReview = async (req, res) => {
  let List = await Listing.findById(req.params.id);
  let newReview = new Review(req.body.review);
  // newReview.author = req.user._id;         //declared it in middleware
  List.reviews.push(newReview);

  await newReview.save();
  await List.save();
  req.flash("success", "New Review Created!");
  res.redirect(`/listings/${List._id}`);
};

module.exports.destroyReview = async (req, res) => {
  let { id, reviewId } = req.params;

  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);
  req.flash("success", "Review Deleted");
  res.redirect(`/listings/${id}`);
};
