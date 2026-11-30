const wv = document.getElementById("webview-container");
const form = document.getElementById("searchForm");
const input = document.getElementById("search");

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
  console.log("[Fim da aplicação]");
  window.close();
}

function exitmenu() {
  document.getElementById("menu").style.display = "none";
  console.log("[Menu fechou]");
}

function openmenu() {
  setTimeout(() => {
    document.getElementById("menu").style.display = "grid";
  }, 100);
  console.log("[Menu abriu]");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const url = input.value.trim();

  if (url) {
    wv.loadURL(url);
  }
});
