import { defineConfig, devices } from "@playwright/test";
import { baseConfig } from "../playwright.config";
import { EnvConfig } from "../tests/helpers/config-fixture";
import path from "node:path";

export default defineConfig<EnvConfig>({
  ...baseConfig,
  testDir: path.resolve(process.cwd(), "./tests"),

  use: {
    ...baseConfig.use,
    envName: "test",
    appURL: "https://www.saucedemo.com/",
    katalonURL: "https://katalon-demo-cura.herokuapp.com/",
    nopCommerceURL: "https://admin-demo.nopcommerce.com/",
    dbConfig: {},
  },
});