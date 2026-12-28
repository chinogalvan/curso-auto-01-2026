import { imprimirLinea } from "./00-mensages"
import { formatCurrency } from "./00-mensages"
import { numeroRandom } from "./00-mensages"

const VALID_USER = "admin"
const VALID_PASS = "Test123!"

function login(username: string, password: string): boolean{
    if(username === VALID_USER && password === VALID_PASS){
        console.log(`Login Successful for user "${username}"`)
        return true
    }
    
    else{
        console.log(`Login failed for user "${username}"`)
        return false
    }
}

function loginTernary(username: string, password: string): boolean{
    const isSuccess = username === VALID_USER && password === VALID_PASS

    console.log(isSuccess ? `Ternary Login Successful: ${username}` : `Ternary Login Failed: ${username}`)
    return isSuccess
}

function loginEarlyReturn(username: string, password: string) : boolean{
    let validacion: boolean
    if(username !== VALID_USER && password !== VALID_PASS){
        console.log(`Login failed for user ${username} - loginEarlyReturn`)
        validacion = false
    }
    else{
        console.log(`Login Successful for user ${username} - loginEarlyReturn`)
        validacion = true
    }       
    return validacion
}

function loginGuardClause(username: string, password: string) : boolean{
    if(username !== VALID_USER){
        console.log(`Invalid username`)
        return false
    }

    if(password !== VALID_PASS){
        console.log(`Invalid password`)
        return false
    }

    console.log(`Login Early successful`)
    return true
}

let usuario01: string = "admin"
let contrasena01: string = "Test123!"
let usuario02: string = "guest"
let contrasena02: string = "wrong"

const loginDemo = login(usuario01, contrasena01)

imprimirLinea()
const loginTernaryDemo = loginTernary(usuario02, contrasena01)

imprimirLinea()
const loginEarlyReturnDemo = loginEarlyReturn(usuario01, contrasena01)

imprimirLinea()
const loginGuardDemo = loginGuardClause(usuario01, contrasena02)

imprimirLinea()
console.log(`Result fron login: ${loginDemo}`)
console.log(`Result from login Ternary: ${loginTernaryDemo}`)
console.log(`Result from login Early: ${loginEarlyReturnDemo}`)
console.log(`Result from login Guard: ${loginGuardDemo}`)

// imprimirLinea()
// let min : number = 1000
// let max: number = 1000000
// let divisor: number = 650
// let cantidad: number = numeroRandom(min, max, divisor)
// let redondeado : string = formatCurrency(cantidad)
// console.log(`numero ${cantidad}`)
// console.log(`${redondeado}`)