import { $ } from '@wdio/globals'
import BasePage from './base.js';

class LoginPage extends BasePage {

    get inputUsername () {
        return $('[name="username"]');
    }

    get inputPassword () {
        return $('[name="password"]');
    }

    get btnSubmit () {
        return $('[data-testid="login-submit"]');
    }

    get linkForgotPassword () {
        return $('[data-testid="login-forgot-password-link"]');
    }

    get linkTermsOfService () {
        return $('[data-testid="login-terms-of-service-link"]');
    }

    async login (username, password) {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
    }

    async clickForgotPassword () {
        await this.linkForgotPassword.click();
    }

    async clickTermsOfService () {
        await this.linkTermsOfService.click();
    }

    get dashboardExpect () {
        return $('[data-testid="vert-nav-dashboard"]');
    }

    get forgotPasswordExpect () {
        return $('.fui-Subtitle1');
    }

    get termsOfServiceExpect () {
        return $('.___5d8ji20');
    }

    get termsOfServiceCloseButton () {
        return $('[data-testid="login-tos-close"]');
    }

    async clickTermsOfServiceCloseButton () {
        await this.termsOfServiceCloseButton.click();
    }

    get invalidLoginExpect () {
        return $('[data-testid="login-error-text"]');
    }

    get logoutButton () {
        return $('[data-testid="menu-logout-button"]');
    }

    async logout () {
        await this.logoutButton.click();
    }

    get accountSettingsLink () {
        return $('[data-testid="vert-nav-account-settings"]');
    }

    async clickAccountSettingsLink () {
        await this.accountSettingsLink.click();
    }

    get dataTypesLink () {
        return $('[data-testid="account-settings-case-data-tab"]');
    }

    async clickDataTypesLink () {
        await this.dataTypesLink.click();
    }

    get logOutLinkVisible () {
        return $('[data-testid="vert-nav-logout"]');
    }

    get auditHistoryTab () {
        return $('span.fui-Tab__content=Audit History')
    }

    homePage () {
        return super.loginPage();
    }
}

export default new LoginPage();
