import {test, expect} from '@playwright/test'

test.beforeEach("Login to the application",async({page})=>{
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    await expect(page).toHaveTitle("CURA Healthcare Service");
    await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");
})

test("should make appointment",{tag:"@smoke"}, async({page})=>{
await page.locator("#btn-make-appointment").press("Enter");
await expect(page.locator("//h2")).toHaveText("Login");
await page.locator("#txt-username").fill("John Doe");
await page.locator("#txt-password").fill("ThisIsNotAPassword");
await page.getByRole("button",{name:"Login"}).click();
await expect(page.locator("//h2")).toHaveText("Make Appointment");
await page.screenshot({path:""})
})