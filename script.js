let calc = {
    num1: null,
    num2: null,
    read() {
        this.num1 = +prompt("First number: ", 0)
        this.num2 = +prompt("Second number: ", 0)
    },
    sum() {
        return(this.num1 + this.num2)
    },

    mul() {
        return(this.num1 * this.num2)
    },
}

calc.read()
console.log(calc.sum())
console.log(calc.mul())

