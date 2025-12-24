const User = require('../models/user.model');

const putUser = async (ctx) => {
  const { fbId, nannies } = ctx.request.body || {};
  if (!fbId) ctx.throw(400, '`fbId` is required');

  const user = await User.findOneAndUpdate({ fbId }, { nannies }, { new: true });
  if (!user) ctx.throw(404, 'User not found');

  user.friends = await attachFriends(user.friends);
  ctx.body = user;
} 

const postUser = async (ctx) => {
  const { id, name, friends, nannies } = ctx.request.body || {};
  if (!id) ctx.throw(400, '`id` is required');

  let user = await findUser(id);
  if (!user) {
    user = await User.create({
      fbId: id,
      name,
      photo: `https://graph.facebook.com/${id}/picture?type=normal`,
      friends,
      nannies,
    })
    user.friends = await attachFriends(user.friends);
    ctx.body = user;
  } else {
    user.friends = await attachFriends(user.friends);
    ctx.body = user;
  }
}

const findUser = async (userID) => {
  const user = await User.findOne({fbId: userID});
  if (user) return user;
  else return null;
}

const attachFriends = async (friends) => {
  if (!Array.isArray(friends)) return [];
  return await Promise.all(friends.map(friendID => {
    return findUser(friendID);
  }))
}

module.exports = {
  putUser,
  postUser
}