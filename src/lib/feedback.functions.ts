import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

const feedbackSchema = z.object({
  name: z.string().trim().max(100),
  email: z.union([z.literal(""), z.email().max(255)]),
  topic: z.string().trim().min(1).max(60),
  rating: z.number().int().min(1).max(5),
  message: z.string().trim().min(5).max(2000),
});

export const submitFeedback = createServerFn({ method: "POST" })
  .inputValidator((d) => feedbackSchema.parse(d))
  .handler(async ({ data }) => {
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
    const supabasePublic = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
      auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
      // Opaque sb_ keys aren't JWTs; send only apikey, not the default Authorization bearer.
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
            h.delete("Authorization");
          }
          h.set("apikey", key);
          return fetch(input, { ...init, headers: h });
        },
      },
    });
    const { error } = await supabasePublic.from("feedback").insert({
      name: data.name || null,
      email: data.email || null,
      topic: data.topic,
      rating: data.rating,
      message: data.message,
    });
    if (error) {
      console.error("feedback insert failed", error.message);
      return { ok: false as const };
    }
    return { ok: true as const };
  });
