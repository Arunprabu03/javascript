//It is combination of a function and its lexical environment.
// It allows inner functions to access variables from outer functions even after the outer function has finished executing.
function outer(){
    let outVar = "I am in the outer function";
    function inner(){
        console.log(outVar);
    }
    return inner;
}
const closureFunc = outer();
closureFunc(); 