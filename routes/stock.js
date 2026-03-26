const express = require("express");
const router = express.Router();

const {
  createOrder,
  getOrders,
  updateOrder,
  deleteOrder,
} = require("../controllers/stockOrderController");

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

router.post(
  "/",
  authMiddleware,
  roleMiddleware(["staff", "manager"]),
  createOrder
);

router.get(
  "/",
  authMiddleware,
  roleMiddleware(["staff", "manager"]),
  getOrders
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware(["staff", "manager"]),
  updateOrder
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(["staff", "manager"]),
  deleteOrder
);

module.exports = router;