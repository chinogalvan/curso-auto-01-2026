const baseURL: string = "TBD"
console.log(`* Base URL: ${baseURL}`)

// enum es una lista cerrada
enum MarketCode{
    MX = "MX",
    US = "US",
    CH = "CH",
    JP = "JP",
    SA = "SA"
}

const selectedMarket: MarketCode = MarketCode.JP
console.log(`* Mercado: ${selectedMarket}`)

const pizzaPrice: number = 1200
const qty: number = 2
const subtotal: number = pizzaPrice * qty

const isCheckOutReady: boolean = subtotal > 0

console.log(`* Subtotal: ${subtotal}`)
console.log(`* Listo para checkout?: ${isCheckOutReady}`)

const marketCode: string[] = ["MX", "US", "CH", "JP", "SA"]

console.log(`* Mercados: ${marketCode.length} --- Primer Mercado: ${marketCode[0]}`)

let j = 0
for(let i = 0; i < marketCode.length; i++){
    j = i + 1 
    console.log(`* Mercado ${j}: ${marketCode[i]}`)
}

let httpResponse: [number, string, boolean] = [404, "Not Found", true]
let loginResults: [boolean, string] = [true, "Login Successful"]

console.log(`HTTP Response: ${httpResponse[0]} - ${httpResponse[1]}`)

let httpResponses: [number, string][] = [
    [200, "Ok"],
    [201, "Created"],
    [400, "Bad Request"],
    [404, "Not Found"],
    [500, "Internal Server Error"],
]

httpResponses.forEach(([code,message], index) =>{
        console.log(`Case #${index + 1 }: ${code} -> ${message}`)
    }
)