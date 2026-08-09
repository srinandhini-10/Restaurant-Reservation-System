const express = require("express");
const router = express.Router();

const menuController = require("../controllers/menuController");


// Get all menu items
router.get("/", menuController.getAllMenuItems);


// Add menu item
router.post("/", menuController.addMenuItem);


// Update menu item
router.put("/:id", menuController.updateMenuItem);


// Delete menu item
router.delete("/:id", menuController.deleteMenuItem);


module.exports = router;