import { test, expect } from "@playwright/test";
import { log } from "../helpers/logger";
import loginPage from "../page-objects/loginPage";
import loginPageKatalon from "../page-objects/loginPageKatalon";

test("Login functionality", async ({ page },testInfo) => {
    const envConfig = testInfo.project.use as any;
    const login = new loginPage(page);
    await login.login(
      envConfig.appURL,
      process.env.USERNAME_Sauce,
      process.env.PASSWORD_Sauce,
    );
  });

  test("Login functionality katalon", async ({ page },testInfo) => {
    const envConfig1 = testInfo.project.use as any;
    const loginKatalon = new loginPageKatalon(page);
    await loginKatalon.LoginKatalon(
      envConfig1.katalonURL,
      process.env.USERNAME_Katalon,
      process.env.PASSWORD_Katalon,
    );
  });