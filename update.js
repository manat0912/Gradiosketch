module.exports = {
  run: [
    {
      method: "log",
      params: {
        text: "🔄 Starting Gradio update..."
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app",
        message: "git pull"
      }
    },
    {
      method: "log",
      params: {
        text: "Updating Node.js dependencies..."
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app",
        message: "pnpm i --frozen-lockfile",
        env: {
          "NODE_OPTIONS": "--experimental-require-module"
        }
      }
    },
    {
      method: "log",
      params: {
        text: "Rebuilding JavaScript/Svelte frontend..."
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app",
        message: "pnpm build",
        env: {
          "NODE_OPTIONS": "--experimental-require-module --max-old-space-size=8192"
        },
        on: [{
          "event": "/(built in|Build complete)/",
          "done": true
        }]
      }
    },
    {
      method: "log",
      params: {
        text: "✅ Update complete! Click 'Start' to run the latest version."
      }
    }
  ]
}