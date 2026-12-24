import {login_page} from "../login/login_page";
import {Page} from "@playwright/test";

export class PageManager{
    readonly loginpage : login_page
    readonly page : Page
    constructor(page : Page){
        this.loginpage = new login_page(page)
        this.page = page
    }
}
