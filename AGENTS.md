# Working on the style guide

Read the [charter](README.md) and [guide index](guide/README.md) before editing.

- Preserve the distinction between an idea under discussion and an adopted guideline. Add a decision to the index only when the user has adopted it.
- Keep each guideline in one place under `guide/`. Use the [template](templates/guideline.md) for new entries and link to related decisions instead of repeating them.
- Write for an agent working in another repository. Include enough context to apply the decision without access to the original conversation.
- Before finishing, check relative links and confirm that the index reflects the adopted guidelines. Update the status in the README when the first guideline lands.

## Packaging the offline guide

Keep the root `index.html` and the four consumer folders together. After changing the showcase, [refresh the reference files](references/README.md#refresh-the-files). To package a committed revision from the repository root, run

```sh
git archive --format=zip --prefix=style-guide/ -o Plainedge-style-guide.zip HEAD README.md index.html guide assets references examples
```

Extract the ZIP into a fresh directory and run the [walkthrough](examples/README.md#verify-the-example) against that copy. Keep the earlier art directions, discovery notes and maintenance instructions in the repository.
