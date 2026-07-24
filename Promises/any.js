//Promise.any() Method resolves with the first fulfilled promise.
//If all are rejected, it rejects with an AggregateError.

Promise.any([
    Promise.reject("Task 1 failed"),
    Promise.resolve("Task 2 completed"),
    Promise.resolve("Task 3 completed")
])
    .then((result) => console.log(result))
    .catch((error) => console.error(error));