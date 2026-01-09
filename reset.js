module.exports = {
  run: [
    {
      method: "log",
      params: {
        text: "🗑️  Resetting Gradio installation..."
      }
    },
    {
      method: "fs.rm",
      params: {
        path: "app"
      }
    },
    {
      method: "log",
      params: {
        text: "Removing Python environment..."
      }
    },
    {
      method: "fs.rm",
      params: {
        path: "env"
      }
    },
    {
      method: "log",
      params: {
        text: "✅ Reset complete! Click 'Install' to do a fresh installation."
      }
    }
  ]
}