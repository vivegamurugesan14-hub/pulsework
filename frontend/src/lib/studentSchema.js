import { z } from "zod";
const clean = (text) => text.replace(/[<>]/g,"");
const studentSchema = z.object({
    name:z.coerce
    .string()
    .trim()
    .min(4, "required 4 characters")
    .max(20, "max 20 characters")
    .transform(clean),

  email: z
     .string()
      .trim()
     .toLowerCase()
     .email("invalid email"),

  age: z.coerce
    .number()
    .int()
    .max(60, "max age is 60")
    .min(18, "minimun age must be 18"),

  course: z.enum(["CSE", "IT", "ECE", "MECH"], { message: "Select a course" }),

 
});
export default studentSchema;
