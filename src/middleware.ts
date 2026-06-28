import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware((context, next) => {
  // Set a new value to the request context
  context.locals.hue = 274;

  return next();
});
