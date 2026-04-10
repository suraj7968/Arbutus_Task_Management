import Joi from "joi";

export const userSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
});

export const projectSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  userId: Joi.string().required(),
})

export const taskSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  status: Joi.string().valid('TODO', 'IN_PROGRESS', 'DONE'),
  projectId: Joi.string().required(),
  members: Joi.array(),
})

export const assignSchema = Joi.object({
  taskId: Joi.string().required(),
  userId: Joi.string().required(),
})

export const updateTaskSchema = Joi.object({
  status: Joi.string().valid('TODO', 'IN_PROGRESS', 'DONE'),
})

export const getTaskSchema = Joi.object({
  user: Joi.string(),
  project: Joi.string(),
  status: Joi.string().valid('TODO', 'IN_PROGRESS', 'DONE'),
})
