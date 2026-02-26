# Faaahhhhh Error Sound

A fun and lighthearted VS Code extension that plays an iconic **"Faaahhhhh"** sound effect whenever you encounter an error during your development workflow!

## 🛠️ How It Works

The extension automatically listens to your VS Code environment and triggers the "Faaahhhhh" sound under the following conditions:

- **Terminal Command Failures:** If you run a script or command in the integrated terminal (like `npm run build`) and it fails by returning a non-zero exit code.
- **Task Failures:** If a built-in VS Code build task or test runner fails.
- **Code Errors (Problems Panel):** Whenever new syntax or code errors are detected in your workspace (e.g., you type something wrong and get a red squiggly line).

To protect your ears and your sanity, it includes a built-in "debounce" failsafe. If 50 errors pop up simultaneously, the sound will only play once and won't trigger again for at least 4 seconds.

## 🚀 Installation

### Option 1: Install from the VS Code Marketplace
*(Once the extension is published)*
1. Open VS Code.
2. Go to the **Extensions** view (`Cmd+Shift+X` on macOS or `Ctrl+Shift+X` on Windows/Linux).
3. Search for **Faaahhhhh Error Sound**.
4. Click **Install**.

### Option 2: Install from a `.vsix` File (Manual Install)
If you have been given the `faaahhhhh-0.0.1.vsix` file directly:
1. Open VS Code.
2. Go to the **Extensions** view.
3. Click the `...` (Views and More Actions) menu button at the top right of the extensions panel.
4. Select **Install from VSIX...**
5. Find and select the `faaahhhhh-0.0.1.vsix` file on your computer.

## 🎮 Commands

- **Test Command:** Want to make sure your speakers are working (or just want to hear the sound right now)? 
  - Open the Command Palette (`Cmd+Shift+P` or `Ctrl+Shift+P`).
  - Search for and run **`Faaahhhhh: Test Sound`**.

## 💻 For Developers (Modifying the Extension)

Want to tweak the extension or add your own sounds?

1. Clone the repository and open the folder in VS Code.
2. Run `npm install` to install the required Node.js dependencies.
3. Press `F5` to open a new **Extension Development Host** window.
4. In the new development window, intentionally trigger an error (like running `ls fake_folder` in the terminal) or run the `Faaahhhhh: Test Sound` command to test your working changes.

## 📄 License

This extension is open-sourced and licensed under the MIT License.
