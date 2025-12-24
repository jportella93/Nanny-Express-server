const mongoose = require('mongoose');

const schema = new mongoose.Schema(
  {
    fbId: { type: String, index: true },
    name: String,
    email: String,
    photo: String,
    friends: { type: [String], default: [] },
    references: { type: [mongoose.Schema.Types.Mixed], default: [] },
    nannies: { type: [mongoose.Schema.Types.Mixed], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', schema);