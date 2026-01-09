module.exports = {
  daemon: true,
  run: [
    {
      method: "log",
      params: {
        text: "🚀 Starting Gradio Sketchpad Demo..."
      }
    },
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: "python demo/image_editor_sketchpad/run.py",
        on: [{
          "event": "/(http:\\/\\/\\S+)/",
          "done": true
        }]
      }
    },
    {
      method: "local.set",
      params: {
        url: "{{input.event[1]}}"
      }
    },
    {
      method: "log",
      params: {
        text: "✅ Gradio is running! Opening web UI..."
      }
    }
  ]
}