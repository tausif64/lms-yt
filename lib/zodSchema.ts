import { z } from "zod";

export const courseLevel = ["Beginner", "Intermediate", "Advance"] as const;
export const courseStatus = ["Draft", "Published", "Archived"] as const;

export const courseCategory = [
    'Development',
    'Business',
    'Finance',
    'It & Software',
    'Office productivity',
    'Personal development',
    'Design',
    'Marketing',
    'Lifestyle',
    'Health & Fitness',
    'Music',
    'Teaching & Academics'
] as const;

export const courseSchema = z.object({
  title: z
    .string()
    .min(3, { message: "Title must be at least 3 characters" })
    .max(100, { message: "Title must be at most 100 characters long...." }),
  description: z
    .string()
    .min(3, { message: "Description must be at least 3 characters" }),
  fileKey: z.string().min(1, { message: "File key is required" }),

  price: z.coerce
    .number()
    .min(1, { message: "Price must be a positive number" }),
  duration: z.coerce
    .number()
    .min(1, { message: "Duration must be at least 1 hour" })
    .max(500, { message: "Duration must be at most 500 hours" }),

  level: z.enum(courseLevel, { message: "Level is required" }),
    
  category: z.enum(courseCategory, { message: "Category is required" }),

  smallDescription: z
    .string()
    .min(3, { message: "Small Description must be at least 3 characters" })
    .max(200, {
      message: "Small Description must be at most 200 characters long",
    }),

  slug: z.string().min(3, { message: "Slug must be at least 3 characters" }),
  status: z.enum(courseStatus, { message: "Status is required" }),
});

export type CourseSchemaType = z.infer<typeof courseSchema>;
export type CourseLevelType = (typeof courseLevel)[number];
export type CourseStatusType = (typeof courseStatus)[number];


