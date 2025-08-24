const { Like } = require("../models");

// Thêm like
const addLike = async (req, res) => {
  try {
    const like = await Like.create(req.body);
    res.json(like);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Xóa like
const removeLike = async (req, res) => {
  try {
    const { userId, restaurantId } = req.body;
    await Like.destroy({ where: { userId, restaurantId } });
    res.json({ message: "Unliked successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Lấy like theo restaurant
const getLikesByRestaurant = async (req, res) => {
  try {
    const likes = await Like.findAll({ where: { restaurantId: req.params.restaurantId } });
    res.json(likes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Export tất cả function đúng tên
module.exports = { addLike, removeLike, getLikesByRestaurant };
