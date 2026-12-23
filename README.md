# Trip Packer

> **Trip Packer is now part of [Style Compass](https://github.com/LakshmiPrasanna93/style-compass).** It names the clothes to take from your own wardrobe. [Try the new version](https://lakshmiprasanna93.github.io/style-compass/trip.html). This repo is kept for reference and no longer updated.

Tell it how long you're away, the weather, your plans and your bag's weight limit. It writes a packing list that fits.

## What makes it different from a checklist

Most packing lists only grow. This one knows the limit, and when you go over it decides what to drop, in this order:

1. Nice-to-haves, such as a book, heaviest first
2. Extra clothes, down to three days' worth, and it tells you how often you'll need to wash
3. Useful things you could buy or borrow

It never drops a must-have. If those alone are too heavy, it says so instead of hiding something you need.

## Choices I made

- **Clothes stop at a week.** A 30-night trip needs a washing machine, not 30 tops. With laundry, it stops at four days.
- **Heavy things are worn.** Coats and boots go on the "wear on the way" list and don't count towards the bag.
- **It says what it left out.** You may disagree, and you can only do that if you can see it.

## What it can't do

Weights are rough averages that I set by hand, so weigh the bag before you leave. It doesn't check airline rules, liquids limits or visas.

## Run it

Open `index.html`. For the 11 tests, with Node 18 or later:

```bash
node --test
```

Items, weights and quantities are in one table at the top of `engine.js`, which makes them easy to change.

## What I'd add next

- Your own items, saved for next time
- Two people sharing one bag
