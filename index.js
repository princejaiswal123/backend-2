const factorial = require('./factorial')

    const numbers = [5, 7, 10, 0, -3, "hello"]
       numbers.forEach(n => {
    const result = factorial(n)
    if (typeof result === 'number') {
        console.log(`Factorial of ${n} is: ${result}`)
           } else {
        console.log(`Error for input "${n}": ${result}`)
    }
})
