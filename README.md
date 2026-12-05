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
- **Builder**: mark the notables you care about and compare suggested trees
- **Optimise**: get suggested improvements to the tree you have open, or fit a chosen notable into it
- Any number of saved loadouts, in one dropdown, colour coded by where they are saved
- Export and import layouts as JSON files, text or links; imports open as a preview until you save them
- Import official **pathofexile.com** and **PoE Atlas Planner** links, or read a tree from a **screenshot**
- **Link folder** (Chrome or Edge on a computer): keep loadouts as JSON files in a folder of your choice
- **Import folder** (browsers that can't link one, such as Firefox): add a whole folder of layouts at once
- **Back up all**: download every loadout as one file, and restore it with **Import**

## Builder

1. Press **✦ Builder**.
2. Click notables or keystones: once for **Must have**, twice for **Want**, three times to clear. With nothing
   marked, you can pick what you're farming instead.
3. Press **Build** and compare the options. Your current tree isn't changed.
4. Use the **Adjust** choices (such as altars or ore) to re-run. Only the relevant ones appear.
5. Press **Use this tree** to open an option as a preview, then **Save** or **Discard** it.

Suggestions are weighted by which notables appeared in 44 farming trees in the [tree library](library) (latest added 28 November 2026), early in
the 3.30 league. It doesn't judge profit, so check the result before using it. Where a node offers a choice of
effects, check the ones listed under **Effect choices to check**. Stat totals only add up numbers written on
nodes. Marked notables and Adjust choices are remembered in your browser but aren't included in exported files.

## Optimise

Open a loadout (or allocate some points), then press **↻ Optimise**. Up to four options appear, and each is
only shown if it found something worth changing:

- **Tighten**: the same notables on shorter paths, leaving points free. Some small stats on the old paths are
  given up.
- **Boost**: appears once you rank or turn down some stats (see Stat priorities below). Keeps your notables and
  moves small nodes and paths to suit those choices.
- **Upgrade**: keeps every notable, and spends free points (up to your limit) and weaker small nodes on more.
- **Rework**: appears once you unlock a notable (click it on the tree), and may swap unlocked ones out.

Added nodes are shown in green and removed ones in red, with the stat changes listed. **Use this tree** opens an
option as an unsaved preview, so your loadout isn't changed. Upgrade and Rework rely on the same farming-tree
data as the builder, and neither judges profit. Unlocked notables are forgotten when you close the page.

### Unlocked and not wanted

Click a notable in your tree to change how Optimise treats it:

- **Locked** (the start): kept.
- **Unlocked** (one click): you're happy to give it up. It only goes if something better comes of it.
- **Not wanted** (two clicks): always taken out, along with the small nodes in its cluster that only led to it. A
  **Take out** option shows just that, and the other options work from the freed points.

A third click, or a right-click, locks it again. A notable that is the only way to others you're keeping stays,
and the tool says so.

### Adding a notable

With **↻ Optimise** open, click a notable or keystone your tree doesn't have (more than one if you like). Instead of
the options above you get:

- **Fit in**: adds it and keeps every locked notable, giving up small nodes if room is needed.
- **Make room**: adds it by giving up a few notables, to keep more of the small nodes around the rest. It appears
  when that trade differs from Fit in, and is the only option when there isn't room otherwise.

Click the pick again, or its name in the panel, to go back to the usual options.

## Stat priorities

Builder and Optimise share one optional list of general stats, such as `Pack size > Magic monsters > Rare monsters`.

- Press **+ Add a stat**, then drag the stats into order (or select one and use the arrow keys).
- Press **>** to make two stats equal (**=**).
- A higher stat counts for more, but doesn't beat everything: each step down counts about two thirds as much,
  comparing a typical small node of each stat.

In Builder, ranking stats changes the options to **Balanced**, **Priorities first** and **Most popular**, and adds an
**Only my marked notables** choice under **Adjust**. In Optimise it adds a **Boost** option, which keeps your notables
and moves small nodes and paths towards your stats. **Tighten** then keeps every node that gives a ranked stat.

**Turn down** lists stats you'd rather not have. They apply to Builder and Optimise:

- **Less**: heavily downweighted. It can still appear if little else is on offer.
- **Never**: nothing new is added for it. For a kind of content, such as shrines, that covers its whole cluster.
  Small nodes on the main paths can still be walked through when there is no other way, and notables you marked in
  Builder are still included.

Optimise keeps your locked notables even if they give something set to **Never**. It tells you which ones and offers
to unlock them so that **Rework** can remove them.

## New notables in Optimise

- **Any**: Upgrade and Rework may add any notable.
- **Not skipped**: leaves out notables your tree walks past (one point away, or in a cluster you use). You can allow
  individual ones.
- **None**: adds no notables.

The starting choice is **Any** while you have points to spare, **Not skipped** for a nearly full tree, and **None** for a
nearly full tree with eight or fewer notables and keystones. Change it whenever it guesses wrong.

## Importing from elsewhere

**Official links.** Press **Import**, paste a pathofexile.com atlas tree address (the one ending in a long code)
and press **Open pasted layout**.

**PoE Planner.** Its own links can’t be read. Open its **Import/Export** tab, copy the **Path of Exile Website** link
and import that.

**PoE Atlas Planner.** Press **Import**, paste the address from poeatlasplanner.com (the one containing
`#p=`) and press **Open pasted layout**. Only 3.30 trees can be opened.

**Screenshot.** Press **Import**, then **From screenshot…**. You can also paste a screenshot (Ctrl+V) or drag
a picture onto the page.

1. Wait a few seconds while the tree is found.
2. Check the rings. Green is read as taken, amber needs a look. Click a node to add or remove it.
3. If you can see the number of points in the picture, type it in to help the reading.
4. Pick the effects for any choice nodes (a screenshot doesn't show them), then press **Open this tree**.

Whole-tree screenshots work best. Parts hidden behind menus or chat may be guessed or missed, and parts
outside the picture can't be read. If the tree isn't found, **Line up by hand** asks you to click the centre
node and one gateway. The picture is read inside your browser and isn't uploaded anywhere.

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
