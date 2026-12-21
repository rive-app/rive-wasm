# JSDoc style

How we write doc comments for the web runtime's public API. Doc comments ship in
`dist/rive.d.ts` and show up when someone hovers over a name in their editor, so
write for a reader who sees only the name, the signature and your comment.

## What to document

Everything the packages export: every symbol exported from `src/rive.ts`, and
everything it re-exports (`RuntimeLoader`, `RiveFont`, `SemanticMode`, the asset
classes, and so on). That includes each public member of an exported class,
each field of an exported interface, and each member of an exported enum.

Non-exported helpers don't need doc comments. If one is tricky, a `//` comment
is enough. A public member's description always goes in a doc comment: a `//`
comment doesn't reach the hover or the `.d.ts`.

TODOs and notes about known bugs or planned changes are the exception: put
them in a `//` comment next to the code, never in a doc comment. Doc comments
describe what the API does, not what it should do.

## The format

```ts
/**
 * One sentence on what this is or does.
 *
 * Any more detail: when to use it, what to watch out for.
 *
 * @param name - What it means, not what type it is.
 * @returns What comes back, when the type alone doesn't say.
 */
```

1. **Start with a summary.** One sentence, capitalized, ending in a period. Say
   what it is or does, not how it does it.
2. **Use one line when one line is enough:** `/** The name of the artboard. */`
3. **Leave a blank line** between the text and the tags.
4. **Never write `{Type}`.** TypeScript already knows the type, and a copy in
   the comment goes stale. Write `@param name`, not `@param {string} name`.
5. **`@param`: all or none.** If one parameter needs a note, list them all,
   even if some notes are short. Put ` - ` between the name and the note.
6. **`@returns` only when it adds something:** when it's `null` or
   `undefined`, what a `boolean` result means, the shape of an object.
7. **Wrap at 80 columns.** Indent continuation lines of a tag by two spaces.
   A line holding only a URL can go past 80, or past ESLint's 100: link the
   exact section, and keep the indent and closing period.
8. **Put code in backticks:** names, values, file types. `src`, `"Idle"`,
   `.riv`.

### Wording

- **Methods** start with a verb: "Plays the named state machine."
- **Properties and getters** are a noun phrase: "The name of the active
  artboard." Not "Returns the name ...". Document a getter and setter pair once,
  on whichever comes first, and say what setting it does.
- **Booleans** start with "Whether": "Whether any state machine is playing."
  Options can start with "When true, ...".
- Use the names from the Rive editor and the
  [docs](https://rive.app/docs): artboard, state machine, view model, view
  model instance, data binding, Listeners, Rive Events.

## Tags

In this order, each starting on its own line:

| Tag | When |
| --- | --- |
| `@param` | See the format rules above. |
| `@returns` | See the format rules above. |
| `@throws` | When it throws to the caller. |
| `@defaultValue` | On option fields and settable properties that have a default: `@defaultValue false`. Don't write "False by default." in the text. |
| `@example` | On the main entry points only (see below). |
| `@see` | A related API or a docs page, when it's not linked in the text. |
| `@experimental` | On its own, with no text after it. The description says what may change. |
| `@deprecated` | See below. |
| `@internal` | On members that are public only for the runtime's own use. |

Don't use tags TypeScript makes redundant: `@type`, `@typedef`, `@function`,
`@async`, `@memberof`, `@private`, `@constructor`.

### Links

- Link other API with `{@link}`, naming the owner for members:
  `{@link Rive.bind}`, not `{@link bind}`, which doesn't resolve.
- Parameters can't be linked. Put them in backticks.
- Link docs pages with the full URL: `{@link https://rive.app/docs/...}`.

### Deprecations

Say what is deprecated, what to use instead, and where to read more:

```ts
/**
 * The inputs of the named state machine.
 *
 * @deprecated State machine inputs are deprecated and will be removed in a
 *   future major version. Use data binding instead. See
 *   {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}.
 */
```

The same deprecation reads the same everywhere it appears, so copy the wording
from an existing comment. A renamed API is shorter: `@deprecated Use
{@link RiveParameters.onLoad} instead.`

### Internal members

Some members are public only so other runtime classes can reach them. Tag them
`@internal` and say why they exist, so readers know not to call them:

```ts
/** @internal Releases the native instance once nothing references it. */
```

`@internal` doesn't remove a member from `dist/rive.d.ts`; it marks it.

## Examples

Add `@example` to the main entry points only: the `Rive` and `RiveFile`
constructors, `Layout`, `RuntimeLoader.setWasmUrl`,
`Rive.resizeDrawingSurfaceToCanvas` and view model property access. Elsewhere,
the summary and the signature should be enough.

```ts
/**
 * Sets the URL the runtime fetches its `.wasm` file from, instead of the
 * unpkg CDN. Call it before the first file loads.
 *
 * @param url - The URL of the `.wasm` file.
 *
 * @example
 * ```ts
 * RuntimeLoader.setWasmUrl("/static/rive.wasm");
 * ```
 */
```

## Before and after

```ts
// Before
/**
 * Resets the animation
 * @param artboard the name of the artboard, or default if none given
 * @param stateMachine the name of the state machine for playback
 * @param autoplay whether to autoplay when reset, defaults to false
 *
 */
public reset(params?: RiveResetParameters): void

// After
/**
 * Stops playback and re-creates the artboard from the file, discarding its
 * current state. Options you leave out fall back to the file's defaults, not
 * to what was playing before.
 *
 * @param params - What to reset to. Leave out to load the file's default
 *   artboard, paused.
 */
public reset(params?: RiveResetParameters): void
```
