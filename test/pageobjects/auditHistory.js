import { $ } from '@wdio/globals'
import BasePage from './base.js';

class AuditHistoryPage extends BasePage {

    get auditHistoryTab () {
        return $('span.fui-Tab__content=Audit History')
    }

    async clickAuditHistoryTab () {
        await this.auditHistoryTab.click()
    }

    get accountSettingsLink () {
        return $('[data-testid="vert-nav-account-settings"]');
    }

    async clickAccountSettingsLink () {
        await this.accountSettingsLink.click();
    }

    async clickAccountSettingsLink () {
        await this.accountSettingsLink.click();
    }

    get expectedHeaders () {
        return ['When', 'Actor', 'Action', 'Object', 'Detail']
    }

    headerCell (headerName) {
        return $(`.fui-TableHeaderCell__button=${headerName}`)
    }

    get pdfViewer () {
        return $('span.fui-Tab__content=PDF')
    }

    async clickPdfViewer () {
        await this.pdfViewer.click()
    }

    get tableTab () {
        return $('span.fui-Tab__content=Table')
    }

    async clickTableTab () {
        await this.tableTab.click()
    }

    get closeAuditHistory () {
        return $('[data-testid="audit-history-dialog-close-button"]') 
    }

    async clickCloseAuditHistory () {
        await this.closeAuditHistory.click()
    }

    get auditHistoryExpect () {
        return $('div=Account Audit History')
    }

    headerCell (headerName) {
        return $(`.fui-TableHeaderCell__button=${headerName}`)
    }

    get pdfDownloadButton () {
        return $('[data-testid="audit-history-dialog-download-pdf-button"]')
    }

    get tableView () {
        return $('[role="tab"][value="table"]')
    }
}

export default new AuditHistoryPage();