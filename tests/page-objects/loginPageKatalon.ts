import basePage from "./basePage";
import { type Page, type Locator, expect } from "@playwright/test";

export default class LoginPageKatalon extends basePage {
  constructor(page: Page) {
    super(page);
  }
  get btnMakeApt(): Locator {
    return this._page.locator("#btn-make-appointment");
  }
  get usernameInput(): Locator {
    return this._page.locator("#txt-username");
  }

  get passwordInput(): Locator {
    return this._page.locator("#txt-password");
  }
  get loginButton(): Locator {
    return this._page.getByRole("button", { name: "Login" });
  }

  async LoginKatalon(url: string, username: string, password: string) {
    await this.navigateTo(url);
    await this.click(this.btnMakeApt);
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
    await expect(this._page).toHaveURL(`${url}#appointment`);
  }
}
