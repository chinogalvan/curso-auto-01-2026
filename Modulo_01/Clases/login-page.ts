import { BasePage } from "./base-page"

export class LoginPage extends BasePage{

    constructor(baseURL: string){
        super(baseURL)
    }

    private usernameInput: string = "#username"
    private passwordInput: string = "#password"
    private submitButton: string = ".login-btn"

    enterCredentials(username: string, password: string): void{
        console.log(`Typing ${username} in ${this.usernameInput}`)
        console.log(`Typing ${password} in ${this.passwordInput}`)
    }

    typeUsername(username: string){
        console.log(`Typing ${username} in ${this.usernameInput}`)        
    }

    typePassword(password: string){
        console.log(`Typing ${password} in ${this.passwordInput}`)
    }

    clickLogin(): void{
        console.log(`Clicking on ${this.submitButton}`)
    }

    performLogin(username: string, password: string){
        this.navigate("/login")
        this.waitForLoad()
        this.enterCredentials(username, password)
        this.clickLogin()
        console.log("Login action completed")
    }

}

const pathURL: string = "https://omnipizza-frontend.onrender.com"
const loginPageDemo = new LoginPage(pathURL)
loginPageDemo.performLogin("admin", "Test123!")