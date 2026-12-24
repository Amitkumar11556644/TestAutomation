import { login_locator } from "./login_locator";
import { Page } from "@playwright/test";

export class login_page extends login_locator {
    constructor (page :Page){
        super(page)
    }
    async login(username :string,password : string){
        await this.username_field.fill(username)
        await this.password_field.fill(password)
        await this.submit_field.click()


    }
    async logout(){
        await this.logout_field.click()
    }

}