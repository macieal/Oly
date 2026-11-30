const { app, BrowserWindow } = require('electron')

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    autoHideMenuBar: true,
    frame: false,
    icon: "Icons/hexagon.png",
    fullscreen: false,
    webPreferences: {
      webviewTag: true,
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  win.loadFile('index.html')

  /*win.webContents.openDevTools()*/

  win.maximize()
}

app.whenReady().then(() => {
  createWindow()
})
