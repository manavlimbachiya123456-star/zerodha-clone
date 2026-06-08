const { Schema } = require("mongoose");

const HoldingSchema = new Schema({
  name:   String,
  qty:    Number,
  avg:    Number,
  price:  Number,
  net:    String,
  day:    String,
  userId: { type: Schema.Types.ObjectId, ref: "User" },  // ← ADD THIS
});

module.exports = { HoldingSchema };