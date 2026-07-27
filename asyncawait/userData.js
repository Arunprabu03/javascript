function getUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: 1,
                name: "Arun",
                age: 22
            });
        }, 2000);
    });
}

async function displayUser() {
    console.log("Fetching user...");

    let user = await getUser();

    console.log(user);
}

displayUser();