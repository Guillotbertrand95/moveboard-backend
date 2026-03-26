const Task = require("../models/Task");

// Récupérer les tâches par collaborateur et par date
exports.getTasksByStaffAndDate = async (req, res) => {
	try {
		const { staffId, date } = req.query;

		const filter = {};

		// Filtre par collaborateur si fourni
		if (staffId) {
			filter.staffId = staffId;
		}

		// Filtre par journée complète si date fournie
		if (date) {
			const start = new Date(date);
			start.setHours(0, 0, 0, 0);

			const end = new Date(date);
			end.setHours(23, 59, 59, 999);

			filter.date = { $gte: start, $lte: end };
		}

		const tasks = await Task.find(filter).sort({ date: 1, createdAt: -1 });

		res.status(200).json(tasks);
	} catch (err) {
		console.error("🔥 ERREUR getTasksByStaffAndDate:", err);
		res.status(500).json({ error: err.message });
	}
};

// Ajouter une tâche
exports.addTask = async (req, res) => {
	try {
		console.log("💡 POST /tasks - req.body:", req.body);

		const { staffId, date, title, description, status } = req.body;

		if (!staffId || !date || !title?.trim()) {
			return res.status(400).json({
				error: "staffId, date et title sont obligatoires",
			});
		}

		const newTask = await Task.create({
			staffId,
			date: new Date(date),
			title: title.trim(),
			description: description?.trim() || "",
			status: status || "À faire",
		});

		console.log("✅ Tâche créée:", newTask);
		res.status(201).json(newTask);
	} catch (err) {
		console.error("🔥 ERREUR addTask:", err);
		res.status(500).json({ error: err.message });
	}
};

// Mettre à jour une tâche
exports.updateTask = async (req, res) => {
	try {
		console.log("💡 PUT /tasks/:id - req.body:", req.body);

		const { title, description, status, date, staffId } = req.body;

		const updateData = {
			...(title !== undefined && { title: title.trim() }),
			...(description !== undefined && {
				description: description.trim(),
			}),
			...(status !== undefined && { status }),
			...(date !== undefined && { date: new Date(date) }),
			...(staffId !== undefined && { staffId }),
		};

		const updatedTask = await Task.findByIdAndUpdate(
			req.params.id,
			updateData,
			{ new: true, runValidators: true }
		);

		if (!updatedTask) {
			return res.status(404).json({ error: "Tâche introuvable" });
		}

		res.status(200).json(updatedTask);
	} catch (err) {
		console.error("🔥 ERREUR updateTask:", err);
		res.status(500).json({ error: err.message });
	}
};

// Supprimer une tâche
exports.deleteTask = async (req, res) => {
	try {
		console.log("💡 DELETE /tasks/:id - id:", req.params.id);

		const deletedTask = await Task.findByIdAndDelete(req.params.id);

		if (!deletedTask) {
			return res.status(404).json({ error: "Tâche introuvable" });
		}

		res.status(200).json({ message: "Tâche supprimée" });
	} catch (err) {
		console.error("🔥 ERREUR deleteTask:", err);
		res.status(500).json({ error: err.message });
	}
};