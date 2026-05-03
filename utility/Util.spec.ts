//This file contains utility functions
import { Page } from '@playwright/test';


/****Methods******/
export async function WaitforPageToLoad(page : Page) {
    console.log('Waiting for the page to load...');
    await page.waitForLoadState('load');
    console.log('Page loaded successfully.');
}

export async function WaitforElementToBeVisible(page : Page, element : string) {
    console.log(`Waiting for the element ${element} to be visible...`);
    await page.locator(element).waitFor({state:'visible'});
    console.log(`Element ${element} is now visible.`);
}