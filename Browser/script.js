const wv = document.getElementById("webview-container");

function goBack() {
  wv.goBack();
  console.log("[Voltou a pagina]");
}

function goForward() {
  wv.goForward();
  console.log("[Voltou para frente]");
}

function refreshPage() {
  wv.reload();
  console.log("[Reniciou]");
}

function exitApp() {
  window.close();
  console.log("[Fim da aplicação]");
}

function exitmenu() {
  document.getElementById("menu").style.display = "none";
  console.log("[Menu fechou]");
}

function openmenu() {
  setTimeout(() => {
    document.getElementById("menu").style.display = "block";
  }, 100);
  console.log("[Menu abriu]");
}
