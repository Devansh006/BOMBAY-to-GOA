@echo off
echo Setting up Goa Trip 2026 Website...
echo.

set "NODE_DIR=%~dp0.node\node-v22.14.0-win-x64"
set "PATH=%NODE_DIR%;%PATH%"

echo Using Node.js from: %NODE_DIR%
node --version
npm --version
echo.

echo Installing dependencies...
npm install
echo.

echo Starting dev server...
npm run dev
