import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'
import login from '../pageobjects/login.js'

describe('My Login application', () => {
    beforeEach(async () => {
        await LoginPage.homePage ()
    })

    it('should take user to forgot password page', async () => {
        await LoginPage.clickForgotPassword()
        await expect(LoginPage.forgotPasswordExpect).toBeExisting()
        await expect(LoginPage.forgotPasswordExpect).toHaveText(
            expect.stringContaining('Forgot Password?'))
        await browser.back()
    })

    it('should take user to terms of service page', async () => {
        await LoginPage.clickTermsOfService()
        await expect(LoginPage.termsOfServiceExpect).toBeExisting()
        await expect(LoginPage.termsOfServiceExpect).toHaveText(
            expect.stringContaining('Terms of Service'))
        await LoginPage.clickTermsOfServiceCloseButton()
    })

    it('should login with invalid password', async () => {
        await LoginPage.login(TEST_USER, 'InvalidPassword')
        await expect(LoginPage.invalidLoginExpect).toBeExisting()
        await expect(LoginPage.invalidLoginExpect).toHaveText(
            expect.stringContaining('The username or password you entered is incorrect.'))
    })

    it('should login with invalid email', async () => {
        await LoginPage.login('fake@email.com', TEST_PASS)
        await expect(LoginPage.invalidLoginExpect).toBeExisting()
        await expect(LoginPage .invalidLoginExpect).toHaveText(
            expect.stringContaining('The username or password you entered is incorrect.'))
    })

    it('should disable the login button when both fields are blank', async () => {
        await LoginPage.login('', '')
        await expect(LoginPage.btnSubmit).toBeDisabled()
    })

    it('should disable the login button when username field is blank', async () => {
        await LoginPage.login('', TEST_PASS)
        await expect(LoginPage.btnSubmit).toBeDisabled()
    })

    it('should disable the login button when password field is blank', async () => {
        await LoginPage.login(TEST_USER, '')
        await expect(LoginPage.btnSubmit).toBeDisabled()
    })

    it('should login with valid credentials', async () => {
        await LoginPage.login(TEST_USER, TEST_PASS)
        await expect(LoginPage.dashboardExpect).toBeExisting()
        await expect(LoginPage.dashboardExpect).toHaveText(
            expect.stringContaining('Dashboard'))
    })
})
