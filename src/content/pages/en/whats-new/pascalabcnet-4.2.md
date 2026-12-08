---
title: What's New in PascalABC.NET 4.2
description: "Read ODS spreadsheets, re-export names from other units, and work with .NET 10 dependencies more easily."
slug: en/whats-new/pascalabcnet-4.2
translationStatus: translated
---

**Release date: December 8, 2026.**

PascalABC.NET 4.2 lets units re-export selected names and adds the standard `ods` unit for reading spreadsheets without launching LibreOffice. Working with .NET 10 dependencies is easier: compiler diagnostics identify missing DLLs and conflicting packages more precisely. The Windows IDE also has refreshed icons at display scaling of 150% and above.

## Language changes

### Re-exporting names from other units

A regular `uses` clause gives a unit access to names from another unit. The new `export` declaration lets you choose which of those names are also available to programs that use your unit. You can re-export types, constants, variables, functions, and procedures, and give them aliases with `as`.

The example uses three files. The first and third are the same for both forms of re-export.

**1. Source unit — `MathBase.pas`:**

```pascalabc
unit MathBase;

function Twice(x: integer): integer := 2 * x;
function Square(x: integer): integer := x * x;
function Cube(x: integer): integer := x * x * x;

end.
```

**2. Public unit — `MathAPI.pas`.** There are two ways to write it.

**Form 1: a separate `export` section.** This section goes after `uses` and before declarations. It works in simplified units too. Each exported name is qualified by its source unit, so you can gather names from several units in one place.

```pascalabc
unit MathAPI;

uses MathBase;

export MathBase.Twice, MathBase.Square as SqrInt;

end.
```

**Form 2: re-exports in the `uses` clause.** This form is written in the `interface` section. The clause lists exactly one source unit, so the exported names do not need a unit prefix.

```pascalabc
unit MathAPI;

interface

uses MathBase export Twice, Square as SqrInt;

implementation

end.
```

**3. Program — `Demo.pas`:**

```pascalabc
uses MathAPI;

begin
  Println(Twice(5));  // 10
  Println(SqrInt(5)); // 25
end.
```

The program uses only `MathAPI`. Both forms expose `Twice` and `SqrInt`: `Square` is exposed only under its alias, and `Cube` is not re-exported. To access the original names, the program can explicitly use `MathBase`.

## New units

### The standard `ods` unit

The `ODS` unit reads OpenDocument Spreadsheet (`.ods`) files without launching LibreOffice. You can select a sheet by name, list the sheets, or read every sheet in a document. Data can be read as strings, integers, or real numbers.

**Example 1.** Read the sheet named «Декабрь» (December) and print it as a table with a header:

```pascalabc
uses ODS;

begin
  var table := ReadODS('report.ods', 'Декабрь');
  table.PrintTable(header := True);
end.
```

**Example 2.** Read the values as integers, print the table, and calculate the sum of each row:

```pascalabc
uses ODS;

begin
  var a := ReadODSAsIntegers('numbers.ods');
  a.PrintTable;
  Println('Row sums:');
  a.Select(row -> row.Sum).Println;
end.
```

The example package includes `report.ods` and `numbers.ods`. Run the program from the data folder or specify the file path.

## Changes to standard units

- `Controls`, Robot, and Draftsman work on .NET 10.
- `PlotML` adds plotting options and improves axis labels and data-point tooltips.

## IDE and editor

- **Windows.** You can change the compilation target from the status bar. The About dialog has been refreshed, and source-code printing has improved.
- **IntelliSense.** On .NET 10, tooltips for sequences of anonymous objects now show the element type and its properties. Tooltips for generic types, extension methods, and re-exported names have also improved.
- **Linux.** The development environment supports compilation and IntelliSense on .NET 10. Separate archives are available for Mono and .NET 10. NuGet package name and version suggestions and code navigation through LSP were also added.

### HiDPI icons

The Windows IDE uses refreshed icons at **150% display scaling and above**.

<figure class="release-shot">
  <a href="/images/whats-new/pascalabcnet-4-2-hidpi.png">
    <img src="/images/whats-new/pascalabcnet-4-2-hidpi.png" alt="The PascalABC.NET 4.2 Windows IDE toolbar with refreshed icons" width="2106" height="1336" loading="lazy">
  </a>
  <figcaption>The PascalABC.NET 4.2 Windows IDE in HiDPI mode.</figcaption>
</figure>

## NuGet and platform dependencies in .NET 10

For a selected target such as `{$target windows}`, the compiler can restore the required Microsoft platform packages. Compilation and execution use assemblies from the cache, so there is no need to install the .NET SDK or copy DLLs next to the program.

On Windows, native libraries from NuGet packages can be found in the cache even when a package loads them through Win32 `LoadLibrary`. For example, with HelixToolkit and SharpAssimp you can call `Importer.Load` without manually specifying the path to `assimp.dll`. Native NuGet dependencies for Linux x64 are also supported.

## Fixes and diagnostic improvements

The editor now formats slices such as `a[:6]`, `a[6:]`, and `a[:]` correctly.

### DLL diagnostics: which file is missing?

Suppose a program contains this directive:

```pascalabc
{$reference 'UnityEngine.CoreModule.dll'}
```

The compiler finds `UnityEngine.CoreModule.dll`, but its dependency `UnityEngine.SharedInternalsModule.dll` is missing. The diagnostic at the directive now names the missing dependency instead of reporting a generic error reading `UnityEngine.CoreModule.dll`. This works for both compilation targets. For .NET Framework, the compiler can also explain incompatibility with .NET Standard 2.1 when applicable.

If two NuGet packages provide native DLLs with the same name but different contents, the .NET 10 compiler reports the conflict before generating the program. It lists the DLL name, both packages, and the file paths. Identical files do not count as a conflict.
