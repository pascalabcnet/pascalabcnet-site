---
title: PascalABC.NET for VS Code
description: PascalABC.NET extension for Visual Studio Code.
slug: en/vscode
translationStatus: translated
---

The official extension provides full-featured PascalABC.NET support in **Visual Studio Code**.

## Download the Extension

**Extension version: 0.6.0. Bundled PascalABC.NET version: 4.1.** The extension is updated separately from the main PascalABC.NET distribution.

You can download the extension from the [PascalABC.NET downloads page](/en/downloads) or directly as a VSIX file:

[Download PascalABC.NET Extension 0.6.0 for VS Code →](https://pascalabc.net/downloads/VSCode/multitarget-pascalabc-net-0.6.0.vsix)

## What's New in 0.6.0

- Added navigation to procedure and function definitions and implementations using standard VS Code commands.
- Added NuGet package search and version selection for .NET 10.
- Compilation now includes unsaved changes in neighbouring open modules. The main program is saved before compilation.
- Added a compilation progress indicator in the status bar. It is not displayed for fast compilations.
- The Output panel now shows detailed messages about source module compilation and compiled module reading.
- Updated the bundled PascalABC.NET compiler to version 4.1.

### Code Navigation

**Go to Definition** (`F12`) opens a definition; **Go to Implementations** opens an implementation. Both commands are available from the editor context menu and the Command Palette. For .NET library types and members without available source code, read-only Pascal declarations are displayed, without method bodies.

In some cases, navigation from calls with arguments and implementation lookup for procedures in user modules may not yet produce the expected result.

### NuGet Packages

The following commands are available in the Command Palette for the **.NET 10** target:

- **PascalABC.NET: NuGet — Search and Add Package** — package search and version selection;
- **PascalABC.NET: NuGet — Package Versions** — available versions for an exact package ID;
- **PascalABC.NET: NuGet — Restore Packages** — package restoration for the current file.

Selecting a version inserts or updates a `{$package ...}` directive. Packages are restored using the separate command, the **NuGet: Restore** status bar button, or during compilation and execution. Restoration messages appear in the **PascalABC.NET NuGet** Output panel.

## Installation in Visual Studio Code

The extension requires [.NET 10.0](https://dotnet.microsoft.com/download/dotnet/10.0).

1. Download the `multitarget-pascalabc-net-0.6.0.vsix` file.
2. In Visual Studio Code, open **View → Extensions**.
3. Click the **…** button in the **EXTENSIONS** header.
4. Select **Install from VSIX…**.
5. Select the downloaded extension file.

<figure class="vscode-install-shot">
  <img src="/images/vscode/install-from-vsix.png" alt="Install from VSIX command in the Visual Studio Code Extensions menu" width="3840" height="2200" loading="lazy">
</figure>

## Extension Features

The extension provides:

- code suggestions;
- member completion after a dot;
- Hover information about types and program elements;
- Signature Help for procedures, functions, and methods;
- display of compilation errors;
- program compilation and execution;
- selection of the target platform: **.NET Framework 4.7.2 or .NET 10**.

**IntelliSense**, including code suggestions, type information, Signature Help, and error reporting, works on Windows, Linux, and macOS.

> **Linux and macOS:** program compilation and execution are available for the **.NET 10** target. The **.NET Framework 4.7.2** target is supported only on Windows. On macOS, PascalABC.NET currently works only through Visual Studio Code, without debugger support.

<div class="vscode-interface-notes">
  <figure>
    <img class="vscode-editor-actions" src="/images/vscode/editor-actions.png" alt="Buttons for running, compiling, creating, opening, and saving a file" width="287" height="57" loading="lazy">
    <figcaption>In the upper-right corner are buttons for running and compiling the program, creating a new <code>.pas</code> file, opening a file, and saving a file.</figcaption>
  </figure>
  <figure>
    <img class="vscode-compiler-target" src="/images/vscode/compiler-target.png" alt="PascalABC.NET .NET 10 target selection button" width="339" height="44" loading="lazy">
    <figcaption>In the lower-right corner of the status bar is the compiler target selection button: .NET Framework 4.7.2 or .NET 10.</figcaption>
  </figure>
</div>

<figure class="release-shot">
  <img src="/images/whats-new/pascalabcnet-4-vscode.png" alt="PascalABC.NET in Visual Studio Code: .NET 10 target selection, IntelliSense, and a running program" width="3840" height="2159" loading="lazy">
</figure>

[Learn more about PascalABC.NET 4.1 →](/en/whats-new/pascalabcnet-4.1/)

[Previous extension versions →](/en/vscode/previous-versions/)
