# Collection email prototype

Exploring [request #30](https://github.com/astro-data-labs/astro-data-labs/issues/30). How much can an Astro site and a newsletter share? This branch is a disposable comparison. Nothing is sent.

From the Lab root with Node 22.12+ and the repository's pnpm version, run:

```sh
pnpm install --frozen-lockfile
pnpm experiment collection-email
```

Open the printed URL. On the left, follow a story to the full Markdown body. Compare the same two stories in A and B. Open each plain-text link. Resize the window to check wrapping. The previews are browser frames, not inbox simulations.

- Edit the summary in `src/posts/tides.md` and reload all views. Change the body separately. Only the site should show the body.
- Change `draft: true` in `src/posts/draft.md` to false to include a third story. Restore the fixtures before checking.
- Change the border in `src/Card.tsx`. It affects the site and A. B has independent typography and spacing in `src/Digest.tsx`.

Run `pnpm --filter @astro-data-labs/collection-email check` to typecheck, build and inspect the five files in this project's `dist/`. The check expects the original fixtures.

## Observations

The same React card rendered without hydration in Astro and inside React Email. Both templates retained titles, summaries and absolute URLs in plain text. A separated each summary from its link with a blank line. B put them on one line. A temporary summary edit propagated to all five outputs. The draft stayed out.

Share the selection and fields first. The card also worked where both views accepted inline styles. B lets an editor tighten the digest without changing the site. The example orders posts by ID and uses a reserved example domain for email links. It does not test delivery, CSS support in mail clients, images or arbitrary Markdown in email. See [source notes](SOURCES.md).
