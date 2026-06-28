import { defineAction } from "astro:actions";
import { z } from "astro/zod";

const setHue = defineAction({
  input: z.object({
    hue: z.number(),
  }),
  handler: async (input, context) => {
    console.debug({ input });
    // Doesn't do what you expect
    context.locals.hue = input.hue;
    // No effect?
    sessionStorage.setItem("astro-zen-hue", `${input.hue}`);

    return {
      success: true,
      data: { hue: input.hue },
      message: `Hue updated to ${context.locals.hue}`,
    };
  },
});

export default setHue;
