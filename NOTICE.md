# Notice — what the MIT licence does not cover

[`LICENSE`](./LICENSE) is the MIT licence, unmodified, and it grants what it says it grants
for the software in this repository: `index.html`, `style.css`, `app.js`, `check.mjs` and the
accompanying documentation. Take it, change it, ship it, sell it.

It is kept unmodified on purpose. Appending conditions to the text of a standard licence stops
tooling from recognising it — GitHub reports the repository as `NOASSERTION`, and a reader who
wanted to reuse the code cannot tell at a glance whether they may. The scope lives here
instead.

Two things in this repository are outside that grant.

## 1. The content is not licensed for reuse

The name, likeness, biography, employment history, project claims, measured figures and
contact addresses on this site describe a real person. They are published so they can be
**checked**, not so they can be republished.

Reuse the code as a starting point and replace the content with your own. Concretely, that
means the copy in `index.html`, the English strings in the `EN` object in `app.js`, and the
`PRODUCT.md` that records the claims — not the markup, the stylesheet or the machinery.

## 2. The fonts carry their own licence

The `.woff2` files in [`fonts/`](./fonts/) are third-party typefaces redistributed under the
SIL Open Font License 1.1, which travels with the files and is not affected by the MIT grant
above. [`fonts/LICENSE.md`](./fonts/LICENSE.md) names each family, its author and what the OFL
asks of anyone redistributing them.

If you strip the content and the fonts, what is left is MIT, and you owe nothing but the
copyright notice.
