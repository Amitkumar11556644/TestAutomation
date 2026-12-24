import { BasePage } from "../common/basepage";
import {Page} from '@playwright/test'

export class login_locator extends BasePage{
    constructor(page :Page){
        super(page)
    }

    get username_field(){
        return this.page.getByTestId('username')
    }

    get password_field(){
        return this.page.getByTestId('password')
    }
    get submit_field(){
        return this,this.page.getByTestId('login-submit')
    }
    get logout_field(){
        return this.page.getByTestId('logout')
    }
}