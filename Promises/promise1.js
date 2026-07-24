const tatkalBook = new Promise((resolve, reject) => {
    let bookingStatus = true; // Simulating booking status

    if (bookingStatus) {
        resolve();
    } else {
        reject();
    }
});
tatkalBook.then(() => console.log('Booking Confirmed'))
        .catch(() => console.log('Booking Failed'));