const router = require("express").Router();
const c = require("../controllers/cartController");

router.post("/", c.addToCart);
router.get("/:userName", c.getUserCart);
router.put("/:id", c.updateCartItem);
router.delete("/:id", c.removeCartItem);

module.exports = router;
