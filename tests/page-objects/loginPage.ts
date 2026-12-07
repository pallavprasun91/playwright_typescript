import basePage from './basePage'
import {type Page, type Locator, expect} from '@playwright/test'

export default class LoginPage extends basePage {
    constructor(page:Page) {
        super(page);
    }
     get usernameInput():Locator {
        return this._page.locator('#user-name');
    }
    get passwordInput():Locator {
        return this._page.locator('#password');
    }
    get loginButton():Locator {
        return this._page.locator('#login-button');
    }
    async login(url:string,username:string, password:string) {
        await this.navigateTo(url);
        await this.fill(this.usernameInput, username);
        await this.fill(this.passwordInput, password);
        await this.click(this.loginButton);
        await expect(this._page).toHaveURL(`${url}inventory.html`);
    }
}