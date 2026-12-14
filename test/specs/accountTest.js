import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import AccountDropdownPage from '../pageobjects/accounts.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'

describe('My Login application', () => {
    it('should login with valid credentials', async () => {
        await LoginPage.homePage()
        await LoginPage.login(TEST_USER, TEST_PASS)
        await browser.pause(5000)

        if (await AccountDropdownPage.dashboardExpect.isExisting() === false) {
            await browser.refresh()
        }

        await expect(AccountDropdownPage.dashboardExpect).toBeExisting()
        await expect(AccountDropdownPage.dashboardExpect).toHaveText(
            expect.stringContaining('Dashboard'))
    })

    it('should open and close account dropdown', async () => {
        await AccountDropdownPage.accountDropdown.click()
        await expect(AccountDropdownPage.accountDropdownOpen).toBeExisting()
        await expect(AccountDropdownPage.accountDropdownOpen).toHaveText(
            expect.stringContaining('Accounts'))
        await AccountDropdownPage.accountDropdown.click()
        await expect(AccountDropdownPage.accountDropdownOpen).not.toBeExisting()
        await AccountDropdownPage.accountDropdown.click()
        await expect(AccountDropdownPage.accountDropdownOpen).toBeExisting()
        await expect(AccountDropdownPage.accountDropdownOpen).toHaveText(
            expect.stringContaining('Accounts'))
        await (AccountDropdownPage.dashboardExpect).click()
        await expect(AccountDropdownPage.accountDropdownOpen).not.toBeExisting()
    })

    it('should open account dropdown and click on settings', async () => {
        await AccountDropdownPage.accountDropdown.click()
        await expect(AccountDropdownPage.accountDropdownOpen).toBeExisting()
        await expect(AccountDropdownPage.accountDropdownOpen).toHaveText(
            expect.stringContaining('Accounts'))
        await AccountDropdownPage.clickSettingsLink()
        await expect(AccountDropdownPage.accountSettings).toBeExisting()
    })

    it('should switch from MTECH QA - Scale to MTECH QA - Growth', async () => {
        await AccountDropdownPage.accountDropdown.click()
        await AccountDropdownPage.switchToScale.click()
        await AccountDropdownPage.accountDropdown.click()
        await AccountDropdownPage.switchToGrowth.click()
        await expect(AccountDropdownPage.currentAccountGrowth).toBeExisting()
    })

    it('should verify that Terms of Service, Privacy Policy, and Data Agreement links work', async () => {
        await AccountDropdownPage.accountDropdown.click()
        await AccountDropdownPage.termsOfServiceLink.click()
        await expect(AccountDropdownPage.termsOfServiceExpect).toBeExisting()
        await browser.keys('Escape')
        await AccountDropdownPage.accountDropdown.click()
        await AccountDropdownPage.privacyPolicyLink.click()
        await expect(AccountDropdownPage.privacyPolicyExpect).toBeExisting()
        await browser.keys('Escape')
        await AccountDropdownPage.accountDropdown.click()
        await AccountDropdownPage.dataAgreementLink.click()
        await expect(AccountDropdownPage.dataAgreementExpect).toBeExisting()
        await browser.keys('Escape')
    })
})
