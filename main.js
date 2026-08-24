const { app, BrowserWindow, Menu } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 720,
    minHeight: 480,
    backgroundColor: "#0b0d10",
    autoHideMenuBar: true,
    icon: path.join(__dirname, "icon.ico"),
    title: "Depthscope",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  Menu.setApplicationMenu(null);
  win.loadFile("index.html");

  // F11 = native fullscreen toggle (the in-page F key also works)
  win.webContents.on("before-input-event", (event, input) => {
    if (input.type === "keyDown" && input.key === "F11") {
      win.setFullScreen(!win.isFullScreen());
      event.preventDefault();
    }
  });
  // keep the page's fullscreen state in sync with native fullscreen
  win.on("leave-full-screen", () => {
    win.webContents.executeJavaScript(
      "if (document.fullscreenElement) document.exitFullscreen();", true
    ).catch(() => {});
  });
}

app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
