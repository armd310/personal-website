import { defineCollection, z } from "astro:content";

const projects = defineCollection({
  type: "content",
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      result: z.string().optional(),
      date: z.date(),
      featured: z.boolean().default(false),
      heroImage: image(),
      heroAlt: z.string(),
      heroLayout: z.enum(["wide", "split"]).default("split"),
      tags: z.array(z.string()).default([]),
      tools: z.array(z.string()).default([]),
      repo: z.string().url(),
      notebook: z.string().url().optional(),
    }),
});

export const collections = {
  projects,
};
