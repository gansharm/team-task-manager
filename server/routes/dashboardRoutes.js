const express = require("express");
 const router = express.Router();

const Task = require("../models/Task");
const Project = require("../models/Project");

const authMiddleware = require(
  "../middleware/authMiddleware"
);

module.exports = router;

router.get(
  "/stats",
  authMiddleware,
  async (req, res) => {

    try {

      // Total projects
      const totalProjects =
      await Project.countDocuments();

      // Total tasks
      const totalTasks =
      await Task.countDocuments();

      // Completed tasks
      const completedTasks =
      await Task.countDocuments({
        status: "Completed"
      });

      // Pending tasks
      const pendingTasks =
      await Task.countDocuments({
        status: "Pending"
      });

      // Overdue tasks
      const overdueTasks =
      await Task.countDocuments({

        dueDate: {
          $lt: new Date()
        },

        status: {
          $ne: "Completed"
        }

      });

      res.json({

        totalProjects,
        totalTasks,
        completedTasks,
        pendingTasks,
        overdueTasks

      });

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }

});

module.exports = router;