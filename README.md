# image-breakpoints

This project calculates the width of images from a DOM like JSON file for multiple defined breakpoints. The images inherit their size from their container and may have overrides for certain breakpoints.

# project structure

`index.ts` starting point of program
`tree.json`,`test1.json`, `test2.json` - different DOM trees for testing
`Container.ts` - calculation

The directories test-aufgaben and filesystem don't contain project relevant code, only scribbles for learning recursion

# installation instructions

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

This project was created using `bun init` in bun v1.3.14. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
