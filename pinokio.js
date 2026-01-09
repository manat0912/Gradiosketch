module.exports = {
  menu: (kernel, info) => {
    let installed = info.exists("app")
    let running = info.running("start.js")
    let local = info.local("start.js")
    let url = local ? local.url : null
    let menu = []

    if (installed) {
      if (running) {
        menu.push({
          icon: "icon.png",
          text: "Running",
          href: "start.js",
          params: { fullscreen: true, run: true },
          default: true
        })
        if (url) {
          menu.push({
            icon: "fa-solid fa-rocket",
            text: "Open Web UI",
            href: url,
            target: "_blank"
          })
        }
      } else {
        menu.push({
          icon: "fa-solid fa-power-off",
          text: "Start",
          href: "start.js",
          params: { fullscreen: true, run: true },
          default: true
        })
      }
      menu.push({
        icon: "fa-solid fa-arrows-rotate",
        text: "Update",
        href: "update.js",
        params: { fullscreen: true, run: true }
      })
      menu.push({
        icon: "fa-solid fa-plug-circle-xmark",
        text: "Reset",
        href: "reset.js",
        params: { fullscreen: true, run: true }
      })
    } else {
      menu.push({
        icon: "fa-solid fa-plug",
        text: "Install",
        href: "install.js",
        params: { fullscreen: true, run: true },
        default: true
      })
    }
    return menu
  }
}