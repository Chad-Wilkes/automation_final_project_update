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

    async loginTest (username, password) {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
    }

    async login (username, password) {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();

        if (!(await this.dashboardExpect.waitForExist({ timeout: 10000 }).catch(() => false))) {
            await browser.refresh();
        }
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

    homePage () {
        return super.loginPage();
    }
}

export default new LoginPage();
