import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import CaseDataPage from '../pageobjects/caseDataTypes.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'

const NAME_MAX = 75
const MAX_A = 'a'.repeat(NAME_MAX)
const MAX_B = 'b'.repeat(NAME_MAX)
const OVER_B = 'b'.repeat(NAME_MAX + 1)

describe('My Login application', () => {
    it('should login with valid credentials and navigate to case data types page', async () => {
        await LoginPage.homePage()
        await LoginPage.login(TEST_USER, TEST_PASS)
        await browser.pause(3000)
        await browser.refresh()
        await browser.pause(3000)
        await LoginPage.accountSettingsLink.click()
        await LoginPage.dataTypesLink.click()
        await expect(CaseDataPage.caseDataTypesExpect).toBeExisting()
        await expect(CaseDataPage.caseDataTypesExpect).toHaveText(
            expect.stringContaining('Case Data Types'))
    })

    it('should add check for empty string', async () => {
        await CaseDataPage.addCaseDataType('')
        await expect(CaseDataPage.btnAddCase).toBeDisabled()
    })

    it('should add check for empty space', async () => {
        await CaseDataPage.addCaseDataType(' ')
        await expect(CaseDataPage.validationMessage).toHaveText('Cannot be blank')
    })

    it('should add a valid new case data type', async () => {
        await CaseDataPage.addCaseDataType('valid new Case Type')
        await expect(CaseDataPage.newValidCaseTypeExpect).toBeExisting()
        await expect(CaseDataPage.newValidCaseTypeExpect).toHaveText(
            expect.stringContaining('valid new Case Type'))
    })

    it('should add a valid duplicate case-insensitive case data type', async () => {
        await CaseDataPage.addCaseDataType('Valid New case type')
        await expect(CaseDataPage.duplicateCaseInsensitiveExpect).toBeExisting()
        await expect(CaseDataPage.duplicateCaseInsensitiveExpect).toHaveText(
            expect.stringContaining('Valid New case type'))
    })

    it('saves a name at exactly 75 characters', async () => {
        await CaseDataPage.addCaseDataType(MAX_A)
        await expect(CaseDataPage.savedCaseType(MAX_A)).toBeDisplayed()
    })

    it('saves only the first 75 characters when 76 are entered', async () => {
        await CaseDataPage.inputAddCase.setValue(OVER_B)
        await CaseDataPage.btnAddCase.click()
        await expect(CaseDataPage.savedCaseType(MAX_B)).toBeDisplayed()
    })

    it('should reject special characters', async () => {
        await CaseDataPage.inputAddCase.setValue('!@#$%^&*()_+')
        await expect(CaseDataPage.validationMessage).toHaveText('Contains invalid characters')
    })
})
