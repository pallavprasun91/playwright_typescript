import { test } from "../helpers/config-fixture";
import loginPageKatalon from "../page-objects/loginPageKatalon";
import makeAppointmentPage from "../page-objects/makeAppointmentPage";

test.beforeEach("Login functionality katalon", async ({ page, envConfig }) => {
  const loginKatalon = new loginPageKatalon(page);
  await loginKatalon.LoginKatalon(
    envConfig.katalonURL,
    process.env.USERNAME_Katalon,
    process.env.PASSWORD_Katalon,
  );
})

test("Make Appointment", async ({page, envConfig})=>{
    const makeAppointment = new makeAppointmentPage(page);
    await makeAppointment.makeAppointment(
        envConfig.katalonURL,
        "Hongkong CURA Healthcare Center",true
    );
});