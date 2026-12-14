import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'
import AuditHistoryPage from '../pageobjects/auditHistory.js'

describe('My Login application', () => {
    it('should login with valid credentials and navigate to audit history', async () => {
        await LoginPage.homePage()
        await LoginPage.login(TEST_USER, TEST_PASS)
        await browser.pause(3000)
        await browser.refresh()
        await LoginPage.accountSettingsLink.click()
        await LoginPage.auditHistoryTab.click()
        await expect(AuditHistoryPage.auditHistoryExpect).toBeExisting()
        await expect(AuditHistoryPage.auditHistoryExpect).toHaveText(
            expect.stringContaining('Account Audit History'))
    })

    it('should have all the expected headers present', async () => {
        const headers = AuditHistoryPage.expectedHeaders
        for (let i = 0; i < headers.length; i++) {
            await expect(AuditHistoryPage.headerCell(headers[i])).toBeDisplayed()
        }
    })

    it('should open the PDF viewer and show the download button', async () => {
        await AuditHistoryPage.clickPdfViewer()
        await expect(AuditHistoryPage.pdfDownloadButton).toBeDisplayed()
        await expect(AuditHistoryPage.pdfDownloadButton).toHaveText(
            expect.stringContaining('Download PDF'))
    })

    it('should return to the table view', async () => {
        await AuditHistoryPage.clickTableTab()
        await expect(AuditHistoryPage.tableView).toHaveText(
            expect.stringContaining('Table'))
    })

    it('should close the account audit history table', async () => {
        await AuditHistoryPage.clickCloseAuditHistory()
        await expect(LoginPage.auditHistoryTab).toBeDisplayed()
        await expect(LoginPage.auditHistoryTab).toHaveText(
                expect.stringContaining('Audit History'))
    })
})
