import { test } from "../helpers/config-fixture";
import loginPage from "../page-objects/loginPage";

test("Login functionality", async ({ page, envConfig }) => {
  const login = new loginPage(page);
  await login.login(
    envConfig.appURL,
    process.env.USERNAME_Sauce,
    process.env.PASSWORD_Sauce,
  );
});

test("Make Appointment", async ({page, envConfig})=>{

})