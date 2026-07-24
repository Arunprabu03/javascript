//Promise.race() Method resolves or rejects as soon as the first promise settles.

Promise.race([
    new Promise((resolve) =>
        setTimeout(() =>
            resolve("Task 1 finished"), 1000)),
    new Promise((resolve) =>
        setTimeout(() =>
            resolve("Task 2 finished"), 5000)),
]).then((result) =>console.log(result))
    .catch((err) => console.error(err));