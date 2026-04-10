import mongoose from "mongoose";

interface ITask {
    name: string;
    status: string;
    projectId: string;
    members: string[];
}

const taskSchema = new mongoose.Schema({
  name: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['TODO', 'IN_PROGRESS', 'DONE'], 
    default: 'TODO',
  },
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', }],
}, { timestamps: true });

const Task = mongoose.model<ITask>('Task', taskSchema);

export default Task;



