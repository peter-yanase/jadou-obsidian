<h1 align="center">JADOU</h1>
<p align="center">
  <img src="https://img.shields.io/badge/dynamic/json?url=https://raw.githubusercontent.com/peter-yanase/jadou-obsidian/refs/heads/main/manifest.json&query=version&style=for-the-badge&label=version">
  <img src="https://img.shields.io/github/downloads/peter-yanase/jadou-obsidian/total?style=for-the-badge" alt="downloads badge">
  <img src="https://img.shields.io/badge/dynamic/json?url=https://raw.githubusercontent.com/peter-yanase/jadou-obsidian/refs/heads/main/package.json&query=license&style=for-the-badge&label=license">
</p>

![Workflow example](/assets/workflow_example.gif)

JADOU is an evolving, all-in-one Japanese language toolbox created by a specialist in Japanese language and culture. It lets you render and edit ruby annotations on two separate layers, look up readings and meanings, insert furigana, build glossaries, automatically select sentences, and highlight spaces. Everything runs locally, with no network access.

## Notable Features

### Code skipping

The plugin will render ruby in reading and editing mode but show raw markup in source mode. Ruby in code blocks or inline code will not render or transform.

### Smart arrow keys

![Smart arrow keys](/assets/smartarrowkeys.gif)

If smart arrow keys are enabled, the cursor will jump over ruby without revealing the raw markup. Press the arrow key in the opposite direction after a jump to edit the skipped text. You can disable smart arrow keys in the settings if you prefer to reveal the raw markup on cursor contact.

### Style settings

![Example style settings](/assets/style_settings.png)

Native style settings lets you customize the rendering to your liking.

### Syntax conversion

![Converting between syntaxes](/assets//convert_syntax.gif)

Convert between Markdown and HTML ruby syntaxes.

### Smart lookup

Automatically standardizes variant characters and tokenizes the string during look up, i.e. searching for 變えられた will find 変える.

## How to Use

### Commands

- Add ruby wrapper: Wraps the selection in Markdown ruby syntax.
- Convert ruby to HTML syntax: Converts all the ruby to HTML syntax in the active window.
- Convert ruby to Markdown syntax: Converts all the ruby to Markdown syntax in the active window.
- Copy without ruby: Copies the selection without the ruby. Does not support HTML syntax.
- Remove ruby: Removes the ruby from the selection. Does not support HTML syntax.
- Remove space: Removes space from the selection.
- Select sentence: Selects the sentence around the cursor. Only supports Japanese.
- Normalize characters: Normalizes the selection. Among others, it turns full-width numbers to half-width, half-width katakana to full-width, Roman numbers to alphabet.
- Standardize kanji: Converts variant characters in the selection to their most common versions, for example 國 to 国.
- Toggle space highlighting: Toggles whitespace visibility. Must be enabled in the setttings first.
- Look up expression: See ‘Dictionary’ below.

### Dictionary

- Select a Japanese expression _containing kanji_ and trigger the lookup command to open the dictionary panel. You can use the ribbon icon, the command panel, a keyboard shortcut, or the editor’s context menu to do this.
- The ‘common’, ‘rare’, ‘irregular’, and ‘outdated’ tags next to the entries refer to the kana usage / readings. These guide you toward the most context-appropriate bundle.
- Select an entry and press <kb>Enter</kb>, or click it, to add it to your glossary.
  - Drag around entries inside the glossary to reorder them.
  - Right‑click an entry to remove it.
  - Drop an entry into the editor to copy it.
  - Use the ‘Sort’ button to reorder entries in Japanese alphabetical order.
  - Use the ‘Copy all’ button to copy the full glossary to the clipboard.
  - Use the ‘Clear’ button to empty the glossary.
- Press <kb>Space</kb> or right‑click an entry in the dictionary panel to insert _furigana_ instead of adding it to the glossary.

# Installing

Refer to [https://obsidian.md/help/community-plugins](https://obsidian.md/help/community-plugins).

## Security

- This plugin has zero run-time dependency.
- JADOU requires an internet connection only to download or update its dictionary data. It operates entirely offline otherwise and does not transmit or store your personal information.

## Roadmap

### Coming

- No new features are being actively developed at the moment.

### Planned

- Kanji lookup
- Word segmentation
- Proper names dictionary
- Better sentence selection
- Kana-only lookup
- Saving/loading/attaching glossaries

## Licenses & Acknowledgments

JADOU is available under the PolyForm-Perimeter v.1.0.1 license. Copyright (c) 2026 Peter Yanase

This project includes code derived from:

- Obsidian Sample Plugin (https://github.com/obsidianmd/obsidian-sample-plugin), licensed under the OBSD License. Copyright (c) 2020-2026 by Dynalist Inc.
- Obsidian Web Worker Example (https://github.com/RyotaUshio/obsidian-web-worker-example), licensed under the MIT License. Copyright (c) 2023 Ryota Ushio.
- Markdown Furigana Plugin (Obsidian) (https://github.com/steven-kraft/obsidian-markdown-furigana), licensed under the MIT License. Copyright (c) 2021-2023 Steven Kraft.
- Obsidian Furigana (https://github.com/uonr/obsidian-furigana), licensed under the MIT License. Copyright (c) 2021-2025 uonr.
- Japanese Novel Ruby Plugin for Obsidian (https://github.com/k-quels/japanese-novel-ruby), licensed under the MIT License. Copyright (c) 2024-2026 quels <@k-quels>.
- Mahgen Renderer (https://github.com/MichaelFW-ui/mahgen-renderer), licensed under the MIT License. Copyright (c) 2024-2026 Michael Francis Williams.
- Obsidian Outliner (https://github.com/vslinko/obsidian-outliner), licensed under the MIT License. Copyright (c) 2021-2026 by Viacheslav Slinko.
- Advanced Ruby (https://github.com/peter-yanase/obsidian-advanced-ruby), licensed under the PolyForm-Perimeter v.1.0.1 license. Copyright (c) 2025–2026 Peter Yanase

This software uses data derived from the JMdict/EDICT dictionary files, licensed under the CC-BY-SA-4.0 License. Copyright (c) 2000 Electronic Dictionary Research and Development Group.

This software uses data derived from the SudachiDict (https://github.com/WorksApplications/SudachiDict) dictionary files, licensed under the Apache License, Version 2.0. Copyright (c) 2017-2023 Works Applications Co., Ltd.

This software uses a file from jmdict-simplified (https://github.com/scriptin/jmdict-simplified), licensed under the CC-BY-SA-4.0 License. Copyright (c) 2017-2026 Dmitry Shpika.

The furigana insertion logic was inspired by the implementation in kuroshiro (https://github.com/hexenq/kuroshiro), licensed under the MIT License. Copyright (c) 2015-2026 Hexen Qi.

The space highlighting function was inspired by Show Whitespace (https://github.com/ebullient/obsidian-show-whitespace-cm6), licensed under the CC-BY-SA-4.0 License. Copyright (c) 2024-2026 Erin Schnabel.

Further licenses acknowledged in the dependencies are abbreviated here.
