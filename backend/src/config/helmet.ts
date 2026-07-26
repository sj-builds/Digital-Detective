import type { HelmetOptions } from "helmet";

import { env } from "./env";

export const helmetOptions: HelmetOptions = {
  contentSecurityPolicy:
    env.NODE_ENV === "production"
      ? {
          directives: {
            defaultSrc: ["'self'"],
            connectSrc: ["'self'"],
            scriptSrc: ["'self'"],
            styleSrc: ["'self'"],
            imgSrc: ["'self'", "data:"],
            fontSrc: ["'self'"],
            objectSrc: ["'none'"],
            baseUri: ["'self'"],
            formAction: ["'self'"],
            frameAncestors: ["'none'"],
          },
        }
      : false,

  hsts:
    env.NODE_ENV === "production"
      ? {
          maxAge: 31536000,
          includeSubDomains: true,
        }
      : false,

  frameguard: {
    action: "deny",
  },

  referrerPolicy: {
    policy: "strict-origin-when-cross-origin",
  },

  crossOriginEmbedderPolicy: false,

  crossOriginResourcePolicy: {
    policy: "same-site",
  },

  dnsPrefetchControl: {
    allow: false,
  },

  noSniff: true,
};