import type { NextConfig } from "next";

const config: NextConfig = {
  // The site has no server code, so it exports to plain files any host can serve.
  output: "export",
};

export default config;
