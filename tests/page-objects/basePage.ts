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

    async selectByText(ele:Locator, text:string)
    {
        try
        {
            await expect(ele).toBeVisible({timeout:10_000});
            await ele.selectOption({ label: text });
        }
        catch (error)
        {
            await log("error" , `failed to select option at: ${ele.toString()}, with error ${error}`);
        }
    }

    async selectByLabel(ele:Locator, label:string)
    {
        try
        {
            await expect(ele).toBeVisible({timeout:10_000});
            await ele.selectOption({ label: label });
        }
        catch (error)
        {
            await log("error" , `failed to select option at: ${ele.toString()}, with error ${error}`);
        }
    }

    async selectByValue(ele:Locator, value:string)
    {
        try
        {
            await expect(ele).toBeVisible({timeout:10_000});
            await ele.selectOption({ value: value });
        }
        catch (error)
        {
            await log("error" , `failed to select option at: ${ele.toString()}, with error ${error}`);
        }
    }
    async setCheckbox(ele:Locator, checked:boolean)
    {
        try
        {
            await expect(ele).toBeVisible({timeout:10_000});
            const isChecked = await ele.isChecked();
            if (isChecked !== checked) {
                await ele.click();
            }
        }
        catch (error)
        {
            await log("error" , `failed to set checkbox at: ${ele.toString()}, with error ${error}`);
        }
    }

    async setRadioButton(ele:Locator, value:string)
    {
        try
        {
            await expect(ele).toBeVisible({timeout:10_000});
            const radioButton = this._page.locator(`input[type="radio"][value="${value}"]`);
            await radioButton.check();
        }
        catch (error)
        {
            await log("error" , `failed to set radio button at: ${ele.toString()}, with error ${error}`);
        }
    }
}