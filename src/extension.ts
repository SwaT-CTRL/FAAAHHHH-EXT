import * as vscode from 'vscode';
import * as path from 'path';
const player = require('play-sound')({});

let isPlaying = false;

export function activate(context: vscode.ExtensionContext) {
    console.log('Faaahhhhh extension is now active!');

    // Play sound function with debounce
    const playErrorSound = () => {
        if (isPlaying) return;
        isPlaying = true;

        const soundPath = path.join(context.extensionPath, 'media', 'fahhhhh.mp3');
        player.play(soundPath, function (err: any) {
            isPlaying = false;
            if (err) {
                console.error("Could not play sound:", err);
            }
        });

        // Failsafe: Release lock after 4 seconds so the sound can play again later
        setTimeout(() => { isPlaying = false; }, 4000);
    };

    // Listen for terminal command failures
    // This API is available in newer VS Code versions to track shell command execution
    const terminalDisposable = vscode.window.onDidEndTerminalShellExecution((event: any) => {
        if (event.exitCode !== undefined && event.exitCode !== 0) {
            playErrorSound();
        }
    });

    // Listen for task failures (e.g. build tasks, test tasks run via VS Code tasks)
    const taskDisposable = vscode.tasks.onDidEndTaskProcess((event: any) => {
        if (event.exitCode !== undefined && event.exitCode !== 0) {
            playErrorSound();
        }
    });

    // Listen for Code/Syntax errors in the workspace (Problems panel)
    let lastErrorCount = 0;
    const diagnosticsDisposable = vscode.languages.onDidChangeDiagnostics((event: any) => {
        const allDiagnostics = vscode.languages.getDiagnostics();
        let currentErrorCount = 0;

        // Count all errors currently known in the workspace
        for (const [uri, diags] of allDiagnostics) {
            currentErrorCount += diags.filter((d: any) => d.severity === vscode.DiagnosticSeverity.Error).length;
        }

        // If the number of errors INCREASED, play the sound
        if (currentErrorCount > lastErrorCount) {
            playErrorSound();
        }
        lastErrorCount = currentErrorCount;
    });

    // A command to manually test the sound
    const commandDisposable = vscode.commands.registerCommand('faaahhhhh.testSound', () => {
        vscode.window.showInformationMessage('Playing Faaahhhhh sound!');
        playErrorSound();
    });

    context.subscriptions.push(terminalDisposable, taskDisposable, diagnosticsDisposable, commandDisposable);
}

export function deactivate() { }
