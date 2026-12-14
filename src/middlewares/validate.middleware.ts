import { z } from "zod";
import { zValidator } from "@hono/zod-validator";

export function validate<T extends z.ZodType>(schema: T) {
  return zValidator("json", schema, (result, c) => {
    if (!result.success) {
      const { fieldErrors, formErrors } = z.flattenError(result.error);
      return c.json({
        success: false,
        message: "Validation failed",
        fieldErrors,
        formErrors,
      }, 400);
    }
  })
}