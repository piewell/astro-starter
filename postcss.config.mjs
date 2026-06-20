import pxToRem from "./postcss/pxToRem.js";
import fluid from "./postcss/fluid.js";

export default {
  plugins: {
    "postcss-functions": {
      functions: {
        "--fluid": fluid,
        "--pxToRem": pxToRem,
      },
    },
    "@tailwindcss/postcss": {},
  },
};
