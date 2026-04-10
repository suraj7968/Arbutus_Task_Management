import mongoose from "mongoose";

interface IProject {
    name: string;
    userId: string;
}

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);

const Project = mongoose.model<IProject>("Project", projectSchema);
export default Project;
