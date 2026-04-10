import User from "../models/userModel.js";
import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import Project from "../models/projectModel.js";
import Task from "../models/taskModel.js";
import {
  userSchema,
  projectSchema,
  taskSchema,
  updateTaskSchema,
} from "../validation/userValidation.ts";

interface IUser {
  name: string;
}

export const createUser = asyncHandler(
  async (req: Request<IUser>, res: Response) => {
    const { body } = req;
    const { error } = userSchema.validate(body);
    if (error) {
      throw new ApiError(400, "invalid data", error as any);
    } else {
      const { name } = req.body;
      const user = await User.create({ name });
      return res
        .status(201)
        .json(new ApiResponse(201, "user create success", user as any));
    }
  },
);

interface IProject {
  name: string;
  userId: string;
}

export const createProject = asyncHandler(
  async (req: Request<IProject>, res: Response) => {
    const { body } = req;

    const { error } = projectSchema.validate(body);
    if (error) {
      throw new ApiError(400, "invalid data", error as any);
    } else {
      const userId = req.params.userId;
      const { name } = req.body;

      if (!name) {
        throw new ApiError(400, "name is required");
      }
      const user = await User.findById(userId);
      if (!user) {
        throw new ApiError(404, "user not exist");
      }
      const project = await Project.create({
        name,
        userId,
      });

      return res
        .status(201)
        .json(new ApiResponse(201, "project created", project as any));
    }
  },
);

interface ITask {
  name: string;
  status: string;
  projectId: string;
  members: string[];
}

export const createTask = asyncHandler(
  async (req: Request<ITask>, res: Response) => {
    const { body } = req;
    const { error } = taskSchema.validate(body);
    if (error) {
      throw new ApiError(400, "invalid data", error as any);
    } else {
      const projectId = req.params.projectId;
      const { name, status, members } = req.body;
      if (!name) {
        throw new ApiError(400, "name is required");
      }
      const task = await Task.create({
        name,
        status,
        projectId,
        members,
      });

      return res
        .status(201)
        .json(new ApiResponse(201, "task created", task as any));
    }
  },
);

interface IAssignTask {
  taskId: string;
  userId: string;
}

export const assignTask = asyncHandler(
  async (req: Request<IAssignTask>, res: Response) => {
    const { body } = req;
    const { error } = taskSchema.validate(body);
    if (error) {
      throw new ApiError(400, "invalid data", error as any);
    } else {
      const { taskId, userId } = req.body;
      const task = await Task.findById(taskId);
      if (!task) {
        throw new ApiError(404, "task not exist");
      }
      task.members.push(userId);
      await task.save();

      return res
        .status(200)
        .json(new ApiResponse(200, "task assign", task as any));
    }
  },
);

interface IUpdateTask {
  taskId: string;
  status: string;
}

export const updateTaskStatus = asyncHandler(
  async (req: Request<IUpdateTask>, res: Response) => {
    const { body } = req;
    const { error } = updateTaskSchema.validate(body);
    if (error) {
      throw new ApiError(400, "invalid data", error as any);
    } else {
      const { taskId } = req.params;
      const { status } = req.body;
      const task = await Task.findById(taskId);
      if (!task) {
        throw new ApiError(404, "task not exist");
      }
      task.status = status;
      await task.save();
      return res
        .status(200)
        .json(new ApiResponse(200, "task updated", task as any));
    }
  },
);

export const getTasks = asyncHandler(async (req: Request, res: Response) => {
  const { query } = req;
  const { error } = updateTaskSchema.validate(query);
  if (error) {
    throw new ApiError(400, "invalid data", error as any);
  } else {
    const { status, user, project } = req.query;
    const filters: any = {};
    if (status) {
      filters.status = status;
    }
    if (project) {
      filters.projectId = project;
    }
    if (user) {
      filters.members = user;
    }
    const tasks = await Task.find(filters)
      .populate("projectId", "_id, name")
      .populate("members", "name");
    if (tasks.length === 0) {
      throw new ApiError(404, "tasks not exist");
    }
    return res
      .status(200)
      .json(new ApiResponse(200, "tasks fetched", tasks as any));
  }
});

export const getTaskCounts = asyncHandler(
  async (req: Request, res: Response) => {
    const taskCounts = await Task.aggregate([
      {
        $group: {
          _id: "$projectId",
          taskCount: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: "projects",
          localField: "_id",
          foreignField: "_id",
          as: "projectDetails",
        },
      },
    ]);

    if (taskCounts.length === 0) {
      throw new ApiError(404, "tasks not exist");
    }

    return res
      .status(200)
      .json(new ApiResponse(200, "project task counts", taskCounts as any));
  },
);

