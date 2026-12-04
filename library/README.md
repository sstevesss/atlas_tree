# Tree library

The Builder and Optimiser weigh notables by how often real players take them. The trees they learn from are the
JSON files in [`trees`](trees). Each one is also a normal layout file, so you can **Import** it into the tool to look at it.

## Adding a tree

Needs [Node.js](https://nodejs.org). No packages to install. Run these from the top folder of the repository.

```
node library/library.js add "<link>" --name "chigurh harvest" --strategy "Sacred Flora" --author chigurh
node library/library.js build
node library/library.js score
```

1. **add** takes a link from this tool, an official pathofexile.com link, a [PoE Atlas Planner](https://poeatlasplanner.com) link, or a layout `.json`
   file. It rejects trees for another league version, trees with disconnected nodes and near-copies of a tree already
   here. Leave off `--strategy` and it lists how many notables the tree takes in each mechanic, to help choose.
2. **build** writes the new weights into `index.html` and the tree count into the main README. Run `check` instead to
   only look for problems.
3. **score** tests the weights (see below). Run `score --save` once you are happy, then commit.

## What goes in a tree file

| Field | Meaning |
|---|---|
| `strategy` | Mechanics the tree is built around, as the tool names them. A notable of a listed mechanic doesn't count as evidence that "unrelated" builds want it. |
| `use` | `farming` trees set the weights. `progression` trees (league start, early mapping) are kept for reference only. |
| `author` | Who made it. The scorecard hides all of an author's trees together. |
| `source`, `url` | Where it came from. Blank or missing a link where none was recorded. |
| `added` | Date it joined the library. |

## What to add

- Trees someone actually farms with, from a source you'd trust.
- Strategies the library has little of. Most mechanics have only one or two focused trees.
- Several authors. Ten trees from one person mostly teach that person's habits.
- **Not** trees made by the Builder or Optimiser, unless someone has since changed and tested them. Otherwise the tool
  learns its own suggestions.

Trees from an old league version should be removed when the atlas tree changes.

## The scorecard

For each farming tree, the script rebuilds the weights **without** it (and without its author's other trees), gives
Builder three of its notables, and counts:

- **found**: how many of the tree's other notables Builder suggested.
- **right**: how many of Builder's suggestions the player had taken.

When trees have been added or removed since the last `score --save`, a second row tests the same builds using weights
from only the previously saved trees, so the two libraries are compared fairly. A fall of more than 2 points is
flagged. `score --baseline` adds a row with no tree data.

It measures agreement with the players in the library, not profit. The tool's hand-written rules (generic stats, ore,
downsides) were designed while looking at the first trees, so the numbers flatter it a little.
