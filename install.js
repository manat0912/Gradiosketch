module.exports = {
  run: [
    {
      method: "log",
      params: {
        text: "🚀 Starting Gradio Installation..."
      }
    },
    {
      method: "log",
      params: {
        text: "Removing old installation..."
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
        text: "Cloning Gradio repository from GitHub..."
      }
    },
    {
      method: "shell.run",
      params: {
        message: "git clone https://github.com/gradio-app/gradio.git app"
      }
    },
    {
      method: "log",
      params: {
        text: "Installing Python dependencies (this may take several minutes)..."
      }
    },
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: "uv pip install -r ../requirements.txt"
      }
    },
    {
      method: "log",
      params: {
        text: "✅ Installation complete! Click 'Start' to launch Gradio."
      }
    }
  ]
}