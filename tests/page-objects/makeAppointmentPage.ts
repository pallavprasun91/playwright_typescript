import {type Page, type Locator, expect} from '@playwright/test'
import {log} from '../helpers/logger'
import BasePage from './basePage';

export default class MakeAppointmentPage extends BasePage
{
    constructor(page:Page) {
        super(page);
    }
    get facilitySelect():Locator {
        return this._page.locator('#combo_facility');
    }
    get hospitalReadmissionCheckbox():Locator {
        return this._page.locator('#chk_hospotal_readmission');
    }
    get buttonBookAppointment():Locator {
        return this._page.locator('#btn-book-appointment');
    }
    get radioHealthcareProgram():Locator {
        return this._page.locator('input[name="programs"]');
    }

     async makeAppointment(url:string, facility:string, hospitalReadmission:boolean) {
        await this.navigateTo(url);
        await this.selectByText(this.facilitySelect, facility);
        await this.setCheckbox(this.hospitalReadmissionCheckbox, hospitalReadmission);
        expect(this.facilitySelect).toHaveValue(facility);
        await this.setRadioButton(this.radioHealthcareProgram, "Medicare");
        await this.click(this.buttonBookAppointment);
     }
}