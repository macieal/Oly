const wv = document.getElementById("webview-container");

function goBack() {
    wv.goBack();
}

function goForward() {
    wv.goForward();
}

function refreshPage() {
    wv.reload();
}

function exitApp() {
    window.close();
}