import mongoose from "mongoose";
import Task from "../models/task.model.js";

export const createTask = async (req, res) => {
  try {
    const { taskName, deadLine, priority, list } = req.body;
    if (typeof taskName !== "string" || !taskName.trim() || !priority) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Please provide a task name and priority.",
        });
    }

    const normalizedPriority = String(priority).toLowerCase();
    if (!["low", "medium", "high"].includes(normalizedPriority)) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Priority must be low, medium, or high.",
        });
    }

    let parsedDeadline = null;
    if (deadLine) {
      parsedDeadline = new Date(deadLine);
      if (Number.isNaN(parsedDeadline.valueOf())) {
        return res
          .status(400)
          .json({
            success: false,
            message: "Please provide a valid due date.",
          });
      }
      const dueDay = new Date(parsedDeadline);
      dueDay.setUTCHours(0, 0, 0, 0);
      const today = new Date();
      today.setUTCHours(0, 0, 0, 0);
      if (dueDay < today) {
        return res
          .status(409)
          .json({ success: false, message: "Due date cannot be in the past." });
      }
    }

    const task = await Task.create({
      taskName: taskName.trim(),
      deadLine: parsedDeadline,
      priority: normalizedPriority,
      list: list || "Work",
      isCompleted: false,
    });
    return res
      .status(201)
      .json({
        success: true,
        message: "Task created successfully.",
        data: task,
      });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ success: false, message: error.message });
    }
    return res
      .status(500)
      .json({ success: false, message: "Could not create task." });
  }
};

export const getAllTasks = async (req, res) => {
  try {
    const isCompleted = req.query.status === "completed";
    const filter = { isCompleted };
    if (req.query.list) filter.list = req.query.list;
    const tasks = await Task.find(filter).sort({ deadLine: 1, createdAt: -1 });
    return res
      .status(200)
      .json({
        success: true,
        message: "Tasks fetched successfully.",
        data: tasks,
      });
  } catch {
    return res
      .status(500)
      .json({ success: false, message: "Could not load tasks." });
  }
};

export const completeTask = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res
        .status(400)
        .json({ success: false, message: "Task id is invalid." });
    }
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { isCompleted: true },
      { new: true, runValidators: true },
    );
    if (!task)
      return res
        .status(404)
        .json({ success: false, message: "Task was not found." });
    return res
      .status(200)
      .json({ success: true, message: "Task completed.", data: task });
  } catch {
    return res
      .status(500)
      .json({ success: false, message: "Could not update task." });
  }
};
