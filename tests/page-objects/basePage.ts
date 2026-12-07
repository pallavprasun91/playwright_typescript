import {type Page, type Locator, expect} from '@playwright/test'
import {log} from '../helpers/logger'

export default class BasePage
{
    protected readonly _page:Page;

    constructor(page:Page)
    {
        this._page=page;
    }
    async click(ele:Locator)
    {
        try
        {
            await expect(ele).toBeVisible({timeout:10_000});
            await ele.click();
        }
        catch (error)
        {
            await log("error" , `failed to click elements at: ${ele.toString()}, with error ${error}`);
        }
    }

    async fill(ele:Locator, text:string)
    {
        try
        {
            await expect(ele).toBeVisible({timeout:10_000});
            await ele.fill(text);
        }
        catch (error)
        {
            await log("error" , `failed to fill element at: ${ele.toString()}, with error ${error}`);
        }
    }

    async navigateTo(url:string)
    {
        try
        {
            await this._page.goto(url,{timeout:10_000});
        }
        catch (error)
        {
            await log("error" , `failed to navigate to url: ${url}, with error ${error}`);
        }
    }
}