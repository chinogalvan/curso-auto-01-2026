export function imprimirLinea(): void {
    console.log(`-------------------------------`)
}

export function formatCurrency(amount: number): string {
    return `$${amount.toFixed(2)}`
}

export function numeroRandom(min: number, max: number, divisor: number): number {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    let numero01: number = Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
    let numero02: number = numero01 / divisor
    return numero02
}