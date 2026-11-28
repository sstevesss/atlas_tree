# Path of Exile 3.30 Atlas Tree Planner

A single-file atlas passive tree planner. Tree data is GGG's 3.30.0c export.

## How to use

Open the web version: <https://sstevesss.github.io/atlas_tree/>

Or run it from your own computer:

1. Download `index.html` (open it on GitHub, then use the download button).
2. Double-click the file to open it in your web browser.

## Features

- Click a node to allocate it (the path is filled in for you), with search and highlighting
- Totals of all allocated modifiers
- **Optimiser**: mark the notables you care about and compare suggested trees
- Any number of saved loadouts, in one dropdown, colour coded by where they are saved
- Export and import layouts as JSON files, text or links; imports open as a preview until you save them
- **Link folder** (Chrome or Edge on a computer): keep loadouts as JSON files in a folder of your choice
- **Import folder** (browsers that can't link one, such as Firefox): add a whole folder of layouts at once
- **Back up all**: download every loadout as one file, and restore it with **Import**

## Optimiser

1. Press **✦ Optimise**.
2. Click notables or keystones: once for **Must have**, twice for **Want**, three times to clear. With nothing
   marked, you can pick what you're farming instead.
3. Press **Optimise** and compare the options. Your current tree isn't changed.
4. Use the **Adjust** choices (such as altars or ore) to re-run. Only the relevant ones appear.
5. Press **Use this tree** to open an option as a preview, then **Save** or **Discard** it.

Suggestions are weighted by which notables appeared in 44 farming trees collected on 28 November 2026, early in
the 3.30 league. It doesn't judge profit, so check the result before using it. Where a node offers a choice of
effects, check the ones listed under **Effect choices to check**. Stat totals only add up numbers written on
nodes. Marked notables and Adjust choices are remembered in your browser but aren't included in exported files.

## Where your loadouts are saved

Nothing is uploaded. Loadouts stay on your computer, either in your browser or in your linked folder.

**In your browser.** Clearing browser data removes these, so back up any you want to keep.
The web version and a downloaded copy don't necessarily share saved loadouts. Use **Back up all** and
**Import** to move them across.

**In a linked folder.** Saving asks whether to use the folder or the browser. Changes to a folder
loadout are written to its file automatically, and the file name is the loadout name. Only files
directly inside the folder are listed, not ones in subfolders. The browser may ask you to
**Reconnect** after you reopen the page.

**Import folder** only reads your files. It copies the layouts it finds, including those in
subfolders, into the browser and never writes back to the folder. Your browser may word its prompt
as an upload.

## Credits

Tree data and artwork come from Grinding Gear Games'
[atlastree-export](https://github.com/grindinggear/atlastree-export).
This is an unofficial fan tool and is not affiliated with or endorsed by Grinding Gear Games.
