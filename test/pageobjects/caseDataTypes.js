import { $ } from '@wdio/globals'
import BasePage from './base.js'    

class CaseDataPage extends BasePage {

    get inputAddCase () {
        return $('input[data-testid="case-type-panel-type-input"]');
    }

    get btnAddCase () {
        return $('[data-testid="case-type-panel-add-button"]');
    }

    async clickbtnAddCase () {
        await this.btnAddCase.click();
    }

    async addCaseDataType (caseDataType) {
        await this.inputAddCase.setValue(caseDataType);
        await this.btnAddCase.click();
    }

    get caseDataTypesExpect () {
        return $('span.fui-Subtitle1=Case Data Types');
    }

    get newValidCaseTypeExpect () {
        return $('span[title="valid new Case Type"]');
    }

    get duplicateCaseInsensitiveExpect () {
        return $('span[title="Valid New case type"]');
    }

    get validationMessage () {
    return $('.fui-Field__validationMessage')
    }

    savedCaseType (name) {
    return $(`span[title="${name}"]`)
    }
}

export default new CaseDataPage();