import { z } from "zod";

const createReelsDtoSchema = z.object({
  video_url: z.string().url(),
  caption: z.string().nullable().optional(), 
});

const reelsSchema = z.object({
  id: z.number(),
  video_url: z.string().url(),
  caption: z.string().nullable(),
  views: z.number()
});

const postsSchema = z.array(reelsSchema);

type CreateReelsDto = z.infer<typeof createReelsDtoSchema>;
type Reel = z.infer<typeof reelsSchema>;

export { createReelsDtoSchema, reelsSchema, postsSchema, CreateReelsDto, Reel };