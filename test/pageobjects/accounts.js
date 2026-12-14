import { $ } from '@wdio/globals'
import BasePage from './base.js'    

class AccountsPage extends BasePage {

    get accountDropdown () {
        return $('[data-testid="menu-account-popover-button"]');
    }

    get settingsLink () {
        return $('[data-testid="account-control-settings-button"');
    }

    async clickSettingsLink () {
        await this.settingsLink.click();
    }

    get switchToScale () {
        return $('span.fui-Text=MTECH QA - Scale')
    }

    get switchToGrowth () {
        return $('span.fui-Text=MTECH QA - Growth')
    }

    get termsOfServiceLink () {
        return $('[data-testid="menu-terms-of-service-link"]')
    }

    get privacyPolicyLink () {
        return $('[data-testid="menu-privacy-policy-link"]')
    }
    
    get dataAgreementLink () {
        return $('[data-testid="menu-data-processing-agreement-link"]')
    }

    get dashboardExpect () {
        return $('[data-testid="vert-nav-dashboard"]');
    }
    
    get accountDropdownOpen () {
        return $('span.fui-Subtitle1=Accounts');
    }

    get accountSettings () {
        return $('span.fui-Subtitle1=Account Settings')
    }

    get currentAccountGrowth () {
        return $('span.fui-Persona__primaryText=MTECH QA - Growth')
    }

    get termsOfServiceExpect () {
        return $('div=Terms of Service')
    }

    get privacyPolicyExpect () {
        return $('div=Privacy Policy')
    }

    get dataAgreementExpect () {
        return $('div=Data Processing Agreement')
    }
}

export default new AccountsPage();