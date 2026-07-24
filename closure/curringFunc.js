//currying using functions

function add(a) {
    return function(b) {
        return a + b;
    }
}

const addTwo = add(10);  // First function call with 5
console.log(addTwo(4));

// currying with arrow functions
const addition = a => b => a + b;
console.log(addition(5)(4));