import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default {
  ...defineCloudflareConfig(),
  // Plain `next build`: `pnpm build` runs OpenNext itself, so it must not call it again.
  buildCommand: "pnpm build:next",
};
