const express = require("express");
const Project = require("../models/Project");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.post(
  "/create",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {

    try {

      const { title, description } = req.body;

      // Validation
      if (!title || !description) {

        return res.status(400).json({
          message: "All fields are required"
        });

      }

      // Create project
      const project = await Project.create({

        title,
        description,

        createdBy: req.user.id

      });

      res.status(201).json({

        message: "Project created successfully",
        project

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

      const projects = await Project.find()
      .populate("createdBy", "name email role");

      res.json(projects);

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }

});
router.put(
  "/update/:id",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {

    try {

      const { title, description } = req.body;

      const updatedProject =
      await Project.findByIdAndUpdate(

        req.params.id,

        {
          title,
          description
        },

        {
          new: true
        }

      );

      res.json({
        message: "Project updated",
        updatedProject
      });

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }

});
router.delete(
  "/delete/:id",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {

    try {

      await Project.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message: "Project deleted"
      });

    } catch (error) {

      res.status(500).json({
        message: error.message
      });

    }

});
module.exports = router;