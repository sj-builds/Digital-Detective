import type { CorsOptions } from "cors";

import { allowedOrigins, env } from "./env";

export const corsOptions: CorsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error("CORS_ORIGIN_NOT_ALLOWED"));
  },

  credentials: true,

  methods: [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
    "OPTIONS",
  ],

  allowedHeaders: [
    "Content-Type",
    "Authorization",
    env.REQUEST_ID_HEADER,
  ],

  exposedHeaders: [
    env.REQUEST_ID_HEADER,
  ],

  maxAge: 86400,
};