---
title: PascalABC.NET для Visual Studio Code
description: Официальное расширение PascalABC.NET для Visual Studio Code с IntelliSense, компиляцией и запуском программ.
slug: vscode
---

Официальное расширение позволяет полноценно работать с PascalABC.NET в **Visual Studio Code**.

## Скачать расширение

**Версия расширения: 0.6.1. Версия PascalABC.NET в составе: 4.2.** Расширение обновляется отдельно от основной поставки PascalABC.NET.

Расширение можно скачать на [общей странице загрузок PascalABC.NET](/ssyilki-dlya-skachivaniya) или непосредственно в формате VSIX:

[Скачать расширение PascalABC.NET 0.6.1 для VS Code →](https://pascalabc.net/downloads/VSCode/multitarget-pascalabc-net-0.6.1.vsix)

## Что нового в 0.6.0

- Добавлен переход к определению и реализации процедур и функций стандартными командами VS Code.
- Добавлены поиск и подключение NuGet-пакетов с выбором версии для .NET 10.
- При компиляции учитываются несохранённые изменения открытых соседних модулей. Основная программа перед компиляцией сохраняется.
- Добавлен индикатор прогресса компиляции в строке состояния. При быстрой компиляции он не отображается.
- В панели вывода отображаются подробные сообщения о компиляции исходных модулей и чтении скомпилированных модулей.
- Встроенный компилятор PascalABC.NET обновлён до версии 4.1.

### Навигация по коду

Переход к определению выполняется командой **Go to Definition** (`F12`), к реализации — **Go to Implementations**. Обе команды доступны в контекстном меню редактора и палитре команд. Для типов и элементов библиотек .NET без доступного исходного текста открываются объявления на Pascal только для чтения, без тел методов.

В отдельных случаях переход для вызовов с аргументами и поиск реализации процедур пользовательских модулей пока могут не давать ожидаемого результата.

### Подключение NuGet-пакетов

Для режима **.NET 10** в палитре команд доступны:

- **PascalABC.NET: NuGet — Search and Add Package** — поиск пакета и выбор версии;
- **PascalABC.NET: NuGet — Package Versions** — список версий пакета по его точному имени;
- **PascalABC.NET: NuGet — Restore Packages** — восстановление пакетов текущего файла.

После выбора версии в код добавляется или обновляется директива `{$package ...}`. Восстановление пакетов выполняется отдельной командой, кнопкой **NuGet: Restore** в строке состояния или при компиляции и запуске программы. Сообщения о восстановлении доступны в панели вывода **PascalABC.NET NuGet**.

## Установка в Visual Studio Code

Для работы расширения необходимо установить [.NET 10.0](https://dotnet.microsoft.com/download/dotnet/10.0).

1. Скачайте файл `multitarget-pascalabc-net-0.6.1.vsix`.
2. В Visual Studio Code откройте **View → Extensions**.
3. Нажмите кнопку **…** в строке **EXTENSIONS**.
4. Выберите пункт **Install from VSIX…**.
5. Укажите скачанный файл расширения.

<figure class="vscode-install-shot">
  <img src="/images/vscode/install-from-vsix.png" alt="Команда Install from VSIX в меню Extensions программы Visual Studio Code" width="3840" height="2200" loading="lazy">
</figure>

## Возможности расширения

Расширение предоставляет:

- подсказки по коду;
- completion членов после точки;
- Hover-информацию о типах и элементах программы;
- Signature Help для процедур, функций и методов;
- отображение ошибок компиляции;
- компиляцию и запуск программ;
- выбор целевой платформы **.NET Framework 4.7.2 или .NET 10**.

Средства **IntelliSense**, включая подсказки по коду, сведения о типах, Signature Help и отображение ошибок, работают в Windows, Linux и macOS.

> **Linux и macOS:** компиляция и запуск программ доступны для целевой платформы **.NET 10**. Target **.NET Framework 4.7.2** поддерживается только в Windows. В macOS PascalABC.NET пока работает только через Visual Studio Code, без отладчика.

<div class="vscode-interface-notes">
  <figure>
    <img class="vscode-editor-actions" src="/images/vscode/editor-actions.png" alt="Кнопки запуска, компиляции, создания, открытия и сохранения файла" width="287" height="57" loading="lazy">
    <figcaption>Справа вверху находятся кнопки запуска, компиляции, создания нового <code>.pas</code>-файла, открытия и сохранения файла.</figcaption>
  </figure>
  <figure>
    <img class="vscode-compiler-target" src="/images/vscode/compiler-target.png" alt="Кнопка выбора target PascalABC.NET .NET 10" width="339" height="44" loading="lazy">
    <figcaption>Справа внизу, в строке состояния, находится кнопка выбора target компилятора: .NET Framework 4.7.2 или .NET 10.</figcaption>
  </figure>
</div>

<figure class="release-shot">
  <img src="/images/whats-new/pascalabcnet-4-vscode.png" alt="PascalABC.NET в Visual Studio Code: выбор target .NET 10, IntelliSense и запущенная программа" width="3840" height="2159" loading="lazy">
</figure>

[Подробнее о PascalABC.NET 4.1 →](/whats-new/pascalabcnet-4.1/)

[Предыдущие версии расширения →](/vscode/previous-versions/)
