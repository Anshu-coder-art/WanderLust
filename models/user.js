const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default;

const userSchema = new Schema({
  email: {
    type: String,
    required: true,
  },
}); //passport-local-mongoose automatically stores the username and hashed password in our database by their own, so need to declare it!

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);
