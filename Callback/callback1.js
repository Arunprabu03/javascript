function downloadFile(callback) {

    console.log("Downloading file...");

    setTimeout(function () {

        console.log("Download Complete");

        callback();

    }, 3000);

}

function openFile() {
    console.log("Opening file...");
}

downloadFile(openFile);