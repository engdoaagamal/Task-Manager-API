const Task = require("../models/Task");

const createTask = async (req, res) => {
  const { title } = req.body;
  if (!title)
    return res.status(400).json({ success: false, msg: "Title is required" });
  try {
    const task = await Task.create({ title });
    res.status(201).json({ success: true, msg: "Task Created", data: task });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Failed to create task", error: error.message });

  }

};

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
    res.status(200).json({ success: true, msg: "Tasks list", data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Failed to fetch tasks", error: error.message });
  }
  
};

const createTaskWithCheck = async (req, res) => {
  try {
    const { title } = req.body;
    if (!title)
      return res.status(400).json({ success: false, msg: "Title is required" });

    const exist = await Task.findOne({ title });
    if (exist)
      return res.status(400).json({ success: false, msg: "Task already exists" });


    const task = await Task.create({ title });
    res.status(201).json({ success: true, msg: "Task Created", data: task });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Failed to create task", error: error.message });

  }




};

module.exports = {
  createTask,
  getTasks,
  createTaskWithCheck,
};
