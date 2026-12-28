import { imprimirLinea } from "./00-mensages"
import { formatCurrency } from "./00-mensages"
import { numeroRandom } from "./00-mensages"

export const isSuccessCode = (code: number): boolean => code >= 200 && code < 300

const getStatusMessage = (code: number): string => {
    let oracion01: string = `${code} - `
    let oracion02: string = `${code} - `
    if (code >= 200 && code < 300){
        oracion02 = `Success`
    }
    
    if (code >= 300 && code < 400){
        oracion02 = `Redirection`
    }

    if (code >= 400 && code < 500){
        oracion02 = `Client Error`
    }

    if(code >= 500){
        oracion02 = `Server Error`
    }

    let oracionFinal: string = oracion01.concat(oracion02.toString())

    return oracionFinal
}

console.log(`200 is success ${isSuccessCode(200)}`)
const validar02: string = getStatusMessage(450)
console.log(validar02)

imprimirLinea()
imprimirLinea()

export function validarNum(numero: number, validacion: boolean): string{
    let oracion: string
    if(validacion){
        oracion = `El numero ${numero} si es valido. ${validacion}`
    }
    else{
        oracion = `El numero ${numero} no es valido. ${validacion}`
    }
    return oracion
}

let min : number = 150
let max: number = 350
let divisor: number = 1
let numero: number = numeroRandom(min, max, divisor)

const validacion: boolean = isSuccessCode(numero)
const validar: string = validarNum(numero, validacion)
console.log(validar)


