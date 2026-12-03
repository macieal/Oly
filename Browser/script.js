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

function compilerwindowhtml() {
  document.getElementById("sde").style.display = "block";
  document.getElementById("compilerwindowhtml").style.display = "grid";
}

function compilerwindowcss() {
  document.getElementById("sde").style.display = "block";
  document.getElementById("compilerwindowcss").style.display = "grid";
}

function editorsair() {
  document.getElementById("compilerwindowcss").style.display = "none";
  document.getElementById("compilerwindowhtml").style.display = "none";
  document.getElementById("sde").style.display = "none";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const url = input.value.trim();

  if (url) {
    wv.loadURL(url);
  }
});
