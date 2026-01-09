# Gradio Development Launcher

This is a Pinokio launcher for building and running Gradio from source.

## Overview

Gradio is a Python library for easily interacting with trained machine learning models. This launcher provides a convenient way to install, run, and update Gradio from the source code.

## Features

- **One-click installation**: Clone the Gradio repository and install all dependencies
- **Frontend build**: Automatically builds the frontend JavaScript/Svelte code when installing or updating
- **Easy startup**: Launch the Gradio server with a single click
- **Update support**: Pull the latest changes from the repository and rebuild as needed
- **Reset capability**: Clean up the installation to start fresh

## How It Works

### Installation

The `Install` button will:
1. Clone the Gradio repository from GitHub
2. Install Python dependencies using `uv pip` (which is pre-installed with Pinokio)
3. Generate theme configuration
4. Install Node.js dependencies with `pnpm` 
5. Build the frontend code (JavaScript/Svelte) using `pnpm build`

**Important:** The frontend build step creates the `gradio/templates/frontend` folder which is required for the application to run. This can take several minutes to complete.

### Starting the Server

The `Start` button will:
1. Check if the frontend has been built (if not, rebuild it automatically)
2. Start the Gradio development server on `http://localhost:7860`
3. Automatically open the web interface when ready

### Updating

The `Update` button will:
1. Pull the latest changes from the GitHub repository
2. Install any new dependencies
3. Rebuild the frontend code

### Resetting

The `Reset` button will:
1. Remove the cloned `app` folder
2. Remove the `env` folder (Python virtual environment)
3. Allow you to do a fresh installation

## Troubleshooting

### "TemplateNotFound: 'frontend/share.html'" Error

This error occurs when the frontend hasn't been built. The solution is:
1. Re-run the `Install` button to complete the build process
2. Or manually run `pnpm build` from the `app` directory

### Frontend Build Takes Too Long

The initial frontend build can take 5-10 minutes depending on your system. This is normal for the first build. Subsequent builds and updates will be faster due to caching.

### Port Already in Use

If port 7860 is already in use, you can specify a different port by editing `app/start_gradio.py` before starting the server.

## Requirements

- Windows, macOS, or Linux
- Pinokio (which provides pnpm and Node.js)
- Python 3.10+ (installed by Pinokio)
- Internet connection for initial download and installation

## Development

For more information about Gradio development, see the [Gradio GitHub repository](https://github.com/gradio-app/gradio).

## License

Gradio is licensed under the Apache License 2.0. See the LICENSE file in the cloned repository for details.
