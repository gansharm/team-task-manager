const express = require("express");

const router = express.Router();

const Task = require("../models/Task");
module.exports = router;
const authMiddleware = require(
  "../middleware/authMiddleware"
);

const adminMiddleware = require(
  "../middleware/adminMiddleware"
);

router.post(
  "/create",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {

    try {

      const {
        title,
        description,
        priority,
        dueDate,
        assignedTo,
        project
      } = req.body;

      // Validation
      if (!title || !description) {

        return res.status(400).json({
          message: "All fields required"
        });

      }

      const task = await Task.create({

        title,
        description,
        priority,
        dueDate,
        assignedTo,
        project

      });

      res.status(201).json({

        message: "Task created successfully",
        task

      });

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }

});

router.get(
  "/all",
  authMiddleware,
  async (req, res) => {

    try {

      const tasks = await Task.find()

      .populate(
        "assignedTo",
        "name email"
      )

      .populate(
        "project",
        "title"
      );

      res.json(tasks);

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }

});

router.put(
  "/update-status/:id",
  authMiddleware,
  async (req, res) => {

    try {

      const { status } = req.body;

      const task =
      await Task.findById(req.params.id);

      if (!task) {

        return res.status(404).json({
          message: "Task not found"
        });

      }

      // Optional security:
      // only assigned user can update

      if (
        task.assignedTo.toString()
        !== req.user.id
        &&
        req.user.role !== "Admin"
      ) {

        return res.status(403).json({
          message: "Access denied"
        });

      }

      task.status = status;

      await task.save();

      res.json({
        message: "Task status updated",
        task
      });

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }

});

module.exports = router;