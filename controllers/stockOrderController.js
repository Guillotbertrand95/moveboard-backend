const mongoose = require("mongoose");
const Order = require("../models/StockOrder");

// ------------------- CREATE -------------------
exports.createOrder = async (req, res) => {
  try {
    const { serviceDate, title, note, supplier, createdBy } = req.body;

    if (!serviceDate || !title?.trim() || !createdBy) {
      return res.status(400).json({
        message: "serviceDate, title et createdBy sont requis",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(createdBy)) {
      return res.status(400).json({
        message: "createdBy invalide",
      });
    }

    if (supplier && !mongoose.Types.ObjectId.isValid(supplier)) {
      return res.status(400).json({
        message: "supplier invalide",
      });
    }

    const newOrder = new Order({
      serviceDate: new Date(serviceDate),
      title: title.trim(),
      note: note?.trim() || "",
      supplier: supplier || null,
      createdBy,
    });

    await newOrder.save();

    const populatedOrder = await Order.findById(newOrder._id)
      .populate("createdBy", "username firstname lastname role")
      .populate("supplier", "name");

    res.status(201).json(populatedOrder);
  } catch (error) {
    console.error("Erreur création commande stock :", error);
    res.status(500).json({
      message: "Erreur lors de la création de la commande stock",
      error: error.message,
    });
  }
};

// ------------------- READ -------------------
exports.getOrders = async (req, res) => {
  try {
    const { staffId, date, status, supplierId } = req.query;

    const filter = {};

    if (staffId) {
      filter.createdBy = staffId;
    }

    if (supplierId) {
      filter.supplier = supplierId;
    }

    if (status) {
      filter.status = status;
    }

    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);

      const end = new Date(date);
      end.setHours(23, 59, 59, 999);

      filter.serviceDate = { $gte: start, $lte: end };
    }

    const orders = await Order.find(filter)
      .populate("createdBy", "username firstname lastname role")
      .populate("supplier", "name")
      .sort({ serviceDate: 1, createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    console.error("Erreur récupération commandes stock :", error);
    res.status(500).json({
      message: "Erreur lors de la récupération des commandes stock",
      error: error.message,
    });
  }
};

// ------------------- UPDATE -------------------
exports.updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, note, supplier, status, serviceDate } = req.body;

    const updatedOrder = await Order.findByIdAndUpdate(
      id,
      {
        ...(title !== undefined && { title: title.trim() }),
        ...(note !== undefined && { note: note.trim() }),
        ...(supplier !== undefined && { supplier: supplier || null }),
        ...(status !== undefined && { status }),
        ...(serviceDate !== undefined && { serviceDate: new Date(serviceDate) }),
      },
      { new: true, runValidators: true }
    )
      .populate("createdBy", "username firstname lastname role")
      .populate("supplier", "name");

    if (!updatedOrder) {
      return res.status(404).json({
        message: "Commande stock introuvable",
      });
    }

    res.status(200).json(updatedOrder);
  } catch (error) {
    console.error("Erreur mise à jour commande stock :", error);
    res.status(500).json({
      message: "Erreur lors de la mise à jour de la commande stock",
      error: error.message,
    });
  }
};

// ------------------- DELETE -------------------
exports.deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedOrder = await Order.findByIdAndDelete(id);

    if (!deletedOrder) {
      return res.status(404).json({
        message: "Commande stock introuvable",
      });
    }

    res.status(200).json({
      message: "Commande stock supprimée avec succès",
    });
  } catch (error) {
    console.error("Erreur suppression commande stock :", error);
    res.status(500).json({
      message: "Erreur lors de la suppression de la commande stock",
      error: error.message,
    });
  }
};