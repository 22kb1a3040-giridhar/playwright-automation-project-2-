import { test, expect } from "@playwright/test";

test('end to end test', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await page.getByText('Log in', { expect: true }).click();
    await page.locator('#Email').fill('giridhargiri464@gmail.com');
    await page.locator('#Password').fill('giridhar@123G');
    await page.locator('#RememberMe').check();
    await page.locator('input[class="button-1 login-button"]').click();
    let logout = await page.getByText('Log out', { expect: true });
    expect(logout).toBeVisible();
    await page.waitForTimeout(3000);
    await page.locator('a[href="/books"]').nth(0).click();
    await page.locator('img[src="https://demowebshop.tricentis.com/content/images/thumbs/0000130_computing-and-internet_125.jpeg"]').click();
    await page.locator('#add-to-cart-button-13').click();
    let message = await page.locator('.content');
    await expect(message).toContainText('The product has been added to your ');
    await page.locator('#topcartlink').click();
    await page.locator('#CountryId').selectOption('India');
    await page.locator('.state-input').selectOption('Other (Non US)');
    await page.locator('#termsofservice').check();
    await page.locator('#checkout').click();
    await page.locator('#billing-address-select').selectOption('GUTHA GIRIDHAR, RSR P.G,6TH CROSS ROAD, MARATHAHALLI, Marathahalli, karnataka 560037, India');
    await page.getByRole('button',{name:'Continue'}).click();
    await page.locator('#PickUpInStore').check();
    await page.getByRole('button',{name:'Continue'}).click();
    await page.locator('#paymentmethod_0').check();
    await page.getByRole('button',{name:'Continue'}).click();
    await page.waitForTimeout(5000);
    await page.getByRole('button',{name:'Continue'}).click();
    await page.waitForTimeout(3000);
    await page.getByRole('button',{name:'Confirm'}).click();
    await page.waitForTimeout(4000);
    let processed = await page.locator('.title');
    expect(processed).toHaveText('Your order has been successfully processed!');
    await page.getByRole('button',{name:'Continue'}).click();
    // await page.waitForTimeout(3000);
    // let home = await page.locator('a[href="https://academy.tricentis.com"]');
    // expect(home).toBeChecked();
    // await page.waitForTimeout(4000);
    // await page.locator('#paymentmethod_0').check();
    // await page.getByRole('button',{name:'Continue'}).click();
    // await page.getByRole('button',{name:'Confirm'}).click();

    // await page.waitForTimeout(5000);



});