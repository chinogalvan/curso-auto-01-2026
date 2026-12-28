export class BasePage{
    protected _baseURL: string
    private _timeout: number = 30000

    constructor(baserURL: string){
        this._baseURL = baserURL        
    }

    // get y set ---- accesors y mutators

    get baseURL(): string{
        return this._baseURL
    }
    get timeout(): number{
        return this._timeout
    }
    
    set timeout(timeValue: number){
        if(timeValue < 0){
            console.log("Error: Time can't be negative. Keeping previous value")
        }

        this._timeout = timeValue
        console.log(`Timeout set to: ${timeValue} ms`)
    }

    navigate(path: string): void{
        console.log(`Navigating to ${this.baseURL}${path}`)        
    }

    navigateArrow = (path:string): void => {
        console.log(`Navigating to ${this.baseURL}${path}`)
    }

    waitForLoad(): void{
        console.log(`Waiting up to: ${this.timeout}ms for the page to load`)
    }
}

// const basePageDemo = new BasePage("https://omnipizza-frontend.onrender.com")
// console.log(`BaseURL (getter): ${basePageDemo.baseURL}`)
// basePageDemo.navigate("/shorts")
// basePageDemo.navigateArrow("/shorts")
// basePageDemo.waitForLoad()