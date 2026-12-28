export interface TestCase{
    id: number
    title: string
    status: "passed" | "failed" | "skipped" | ""
    duration: number
}

export interface TestRunResponse{
    status: number
    suite: string
    data: TestCase[]
    pagination: {
        page: number
        totalPages: number        
    }
}

function fetchTestRunReport(): TestRunResponse{
    return{
        status: 200,
        suite: "Smoke Test Suite",
        data:[
            {
                id: 101,
                title: "Valid User should be able to login",
                status: "passed",
                duration: 820
            },
            {
                id: 102,
                title: "Incorrect Password show an error message",
                //status: "passed",
                status: "failed",
                duration: 640
            }
        ],
        pagination: { page: 1, totalPages: 5}
    }
}

const lineas: string = "--------------------------------------------------------------"
const report = fetchTestRunReport()
// console.log(lineas)
// report.data.forEach((testCase) => {    
//     console.log(`ID: ${testCase.id}`)
//     console.log(`Title: ${testCase.title}`)
//     console.log(`Status: ${testCase.status}`)
//     console.log(`Duration: ${testCase.duration}ms`)
//     console.log(lineas)
//     }
// )

const failedTest = report.data.filter(
    (testCase) => testCase.status === "failed"
)

console.table(report.data)
console.log(lineas)
console.table(failedTest)

const testCase = report.data.find(
    (testCase) => testCase.id === 101
)

console.table(testCase)

const allPassed = report.data.every(
    (testCase) => testCase.status === "passed"
)
console.log(`All test passed? ${allPassed}`)

const hasFailures = report.data.some(
    (testCase) => testCase.status ==="failed"
)
console.log(`Has Failures? ${hasFailures}`)

const totalDuration = report.data.reduce(
    (total, testCase) => total + testCase.duration,0
)

const averageDuration = totalDuration / report.data.length

console.log(`Total: ${totalDuration} ms`)
console.log(`Avegrage: ${averageDuration} ms`)