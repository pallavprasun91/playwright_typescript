import {test, expect} from '@playwright/test'


test.describe("Check the different options on product",()=>{
    test.beforeEach("Login to the application",async({page},testInfo)=>{
        const envConfig=testInfo.project.use as any;
        await page.goto("https://www.saucedemo.com/");
        await page.locator("#user-name").fill("standard_user");
        await page.getByRole("textbox",{name:"password"}).fill("secret_sauce");
        await page.locator("#login-button").click();
    })
    test("Should check the product and list its price",async({page})=>{
        await page.locator("#add-to-cart-sauce-labs-backpack").click();
        await page.locator(".shopping_cart_link").click();
        await page.getByRole("button",{name:"checkout"}).click();
        await page.locator("#first-name").fill("Pallav");
        await page.locator("#last-name").fill("Prasun");
        await page.locator("#postal-code").fill("813205");
        await page.locator("#continue").click();
        //await expect(page).toHaveURL(endConfig.appUrl+"checkout-step-two.html");
    })
})