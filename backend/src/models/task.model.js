import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        taskName: {
            type: String,
            required: true,
            trim: true
        },
        deadLine: {
            type: Date,
            default: null
        },
        priority: {
            type: String,
            enum: ["low", "medium", "high"],
            required: true
        },
        list: {
            type: String,
            enum: ["Work", "Personal", "Errands", "Reading list"],
            default: "Work"
        },
        isCompleted: {
            type: Boolean,
            default: false
        }
    },
    { timestamps: true }
);

const Task = mongoose.model("Task", taskSchema);

export default Task;
