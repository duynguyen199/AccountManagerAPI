const Joi = require("joi");
const createPostSchema = Joi.object({
  title: Joi.string().required(),
  content: Joi.string()
    .min(100)
    .message ("Title must be at least 100 character")
    .required(),
  accountId: Joi.string().required(),
});
module.exports = {
  createPostValid: (body) => createPostSchema.validate(body),
};
