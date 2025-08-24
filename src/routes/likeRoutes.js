const express = require("express");
const router = express.Router();
const likeController = require("../controllers/likeController");

// ✅ Gọi đúng tên function
router.post("/like", likeController.addLike);
router.delete("/unlike", likeController.removeLike);
router.get("/restaurant/:restaurantId", likeController.getLikesByRestaurant);

module.exports = router;
