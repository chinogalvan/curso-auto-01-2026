console.log("Hello QA World")

const environment: string = "QA"

console.log("Hello Automation " + environment)

//string interpolation
console.log(`Hello Automation ${environment} version 2.0`)

let testRun: number = 2;
let suma = testRun + testRun;
console.log("suma #1: " + suma)

testRun = suma * 5;
suma = suma + testRun;
console.log("suma #2: " + suma)

console.log("Test ejecutados: " + testRun)


// 
console.log(`Node ${process.version}`)