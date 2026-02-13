const { z } = require("zod");

const idParamsSchema = z.object({
  id: z.string().transform((val) => parseInt(val)).refine((val) => !isNaN(val), {
    message: "ID harus berupa angka",
  }),
});

module.exports = {
  idParamsSchema,
};
