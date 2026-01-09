# Pollen-CSS Build Error Fix

## Problem
When running `pnpm build`, the build fails with:
```
Error: Could not dynamically require "C:\pinokio\api\Gradiosketch\app\js\theme\src\pollen.config.cjs"
```

## Root Cause
- Pollen-CSS v5.0.2 has compatibility issues with Node.js v24.x on Windows
- The dynamic require of CommonJS config files fails due to ESM/CommonJS interop issues
- This is a known issue with the pollen-css library when used with newer Node versions

## Solution Implemented

### Changes Made to Scripts
All Pinokio scripts (`install.js`, `update.js`, `start.js`) now include:

```javascript
env: {
  "NODE_OPTIONS": "--experimental-require-module --max-old-space-size=8192"
}
```

### What This Does
- `--experimental-require-module`: Enables Node.js experimental support for requiring ES modules
- `--max-old-space-size=8192`: Allocates more memory for the build process (default is often insufficient for Gradio's large build)

## Build Process with Fix

1. **install.js** - pnpm install with NODE_OPTIONS set
2. **install.js** - pnpm build with both NODE_OPTIONS flags
3. **update.js** - Updates dependencies with NODE_OPTIONS set
4. **update.js** - Rebuilds with NODE_OPTIONS set
5. **start.js** - Rebuilds if needed with NODE_OPTIONS set

## Testing the Fix

To manually test the build with these settings:

```bash
cd C:\pinokio\api\Gradiosketch\app
set NODE_OPTIONS=--experimental-require-module --max-old-space-size=8192
pnpm build
```

## Alternative Solutions

If the build still fails, you can try:

### Option 1: Clean pnpm cache
```bash
cd C:\pinokio\api\Gradiosketch\app
pnpm store prune
pnpm i --frozen-lockfile
pnpm build
```

### Option 2: Use npm instead of pnpm
```bash
npm ci
npm run build
```

### Option 3: Check Node version
- Current: v24.9.0
- Recommended: v20.x or v22.x LTS versions
- To downgrade Node (if needed): Update Node.js to an LTS version

## Environment Variables Explained

### NODE_OPTIONS
Set globally before running build commands:
- Windows PowerShell: `$env:NODE_OPTIONS = "--experimental-require-module --max-old-space-size=8192"`
- Windows CMD: `set NODE_OPTIONS=--experimental-require-module --max-old-space-size=8192`
- Linux/Mac: `export NODE_OPTIONS="--experimental-require-module --max-old-space-size=8192"`

### Memory Allocation
- `--max-old-space-size=8192`: Allocates 8GB of heap memory
- Gradio build requires significant memory due to:
  - Large number of components
  - TypeScript compilation
  - Svelte component processing
  - Bundle optimization

## Pinokio Launcher Behavior

With these changes:

1. **Install Button**
   - Automatically sets NODE_OPTIONS during pnpm install
   - Automatically sets NODE_OPTIONS during pnpm build
   - No manual intervention needed

2. **Update Button**
   - Sets NODE_OPTIONS during dependency update
   - Sets NODE_OPTIONS during rebuild

3. **Start Button**
   - If frontend not built, automatically rebuilds with NODE_OPTIONS
   - Otherwise just starts the server

## Logs to Check

If build still fails, check these logs:
- `logs/api/install.js/latest` - Installation log
- `logs/api/start.js/latest` - Startup log
- `logs/api/update.js/latest` - Update log

Look for the actual error message after the NODE_OPTIONS output.

## Related Files
- `install.js` - Contains build steps with NODE_OPTIONS
- `update.js` - Contains update/rebuild steps with NODE_OPTIONS
- `start.js` - Contains startup validation with NODE_OPTIONS
- `requirements.txt` - Python dependencies
- `app/package.json` - Build scripts definition
- `app/js/theme/src/pollen.config.cjs` - Theme configuration
