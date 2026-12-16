const router = require("express").Router();
const c = require("../controllers/productController");

router.route("/").post(c.createProduct).get(c.getProducts);
router.route("/:id").get(c.getProductById).put(c.updateProduct).delete(c.deleteProduct);

module.exports = router;
