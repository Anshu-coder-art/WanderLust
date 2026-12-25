const Joi = require("joi");

module.exports.listingSchema = Joi.object({
  listings: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    country: Joi.string().required(),
    location: Joi.string().required(),
    price: Joi.number().required().min(0),
    image: Joi.string().allow("", null),
    category: Joi.string()
      .valid(
        "rooms",
        "iconic_cities",
        "mountains",
        "castles",
        "amazing_pool",
        "camping",
        "farms",
        "arctic",
        "domes",
        "boats",
      )
      .required(),
  }).required(),
});

module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().required().min(1).max(5),
    author: Joi.object().required(),
    comment: Joi.string().required(),
  }).required(),
});
