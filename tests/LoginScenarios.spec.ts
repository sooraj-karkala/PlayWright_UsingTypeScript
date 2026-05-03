import { test } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage.spec.ts';

let login : LoginPage;

test.beforeEach('To Initialize the LoginPage class', async({page})=> {
    login = new LoginPage(page);
})

test('Login with valid credentials', async({page})=> {
    await login.LoginToApplication();
})