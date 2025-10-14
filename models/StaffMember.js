const mongoose = require("mongoose");

const StaffSchema = new mongoose.Schema({
	name: { type: String, required: true },
	firstname: { type: String, required: true },
	section: {
		type: String,
		enum: ["cuisine", "bar", "service", "plonge"], // ✅ seules ces valeurs sont autorisées
		required: true, // facultatif mais conseillé
	},
	role: { type: String, default: "staff" },
	telephone: { type: String },
	email: { type: String },
	managerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

module.exports = mongoose.model("StaffMember", StaffSchema);
