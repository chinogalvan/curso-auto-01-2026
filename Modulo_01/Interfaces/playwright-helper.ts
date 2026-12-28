import type{ WebActions } from "./web-actions"

export class PlaywrightHelper implements WebActions{
    click(element: string):void{
        console.log(`[Playwright] page.locator ${element}.click()`)
    }

    getText(element: string): string {
        console.log(`[Playwright] page.locator ${element}.innerText()`)
        const elementString: string = `Text of ${element}`
        return elementString        
    }

    isVisible(element: string): boolean {
        console.log(`[Playwright] page.locator ${element}.isVisible()`)
        const elementBoolean: boolean = true
        return elementBoolean          
    }
}