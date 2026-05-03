import { Page, expect } from '@playwright/test';
import { WaitforElementToBeVisible, WaitforPageToLoad } from '../utility/Util.spec.ts';

/*****Loctors******/
const Welcome_To_Login_Page = "//*[contains(text(), 'Welcome, please sign in!')]";




export class LoginPage {
    
    readonly page: Page;  //Why readonly -> Once this variable is assigned a value, it can never be changed again.
    /*
    You can also use
    private page:Page; OR # page:Page; (# indicates private)
    private readonly page:Page;  -> More safe
    */

    //constructor
    constructor(page : Page) {
        this.page = page;
    }

    /*****Functions******/

    async LoginToApplication() {   //We should not use the function keyword inside class.
        await this.page.goto('https://admin-demo.nopcommerce.com/login?returnUrl=%2Fadmin%2F');
        await WaitforPageToLoad(this.page);
        await WaitforElementToBeVisible(this.page, Welcome_To_Login_Page);
        await expect(this.page).toHaveTitle('nopCommerce demo store. Login');
    }
}