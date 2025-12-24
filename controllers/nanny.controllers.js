const User = require('../models/user.model');

// Receive an array of nannies from the user and update them.
// For demo purposes we accept either `fbId` or `_id` in the request body.
const putNannies = async (ctx) => {
  const { fbId, _id, nannies } = ctx.request.body || {};

  if (!Array.isArray(nannies)) {
    ctx.throw(400, '`nannies` must be an array');
  }

  const query = fbId ? { fbId } : _id ? { _id } : null;
  if (!query) {
    ctx.throw(400, 'Provide `fbId` or `_id` to identify the user');
  }

  const user = await User.findOneAndUpdate(query, { nannies }, { new: true });
  if (!user) ctx.throw(404, 'User not found');

  ctx.body = user;
};

module.exports = {
  putNannies,
}
