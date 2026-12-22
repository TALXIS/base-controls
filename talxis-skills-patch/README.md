# Patch for TALXIS/skills

The commits of the branch `users/dominik.brych/talxis-frontend-skill`, which could not be pushed to `brYch97/skills` from where they were made. They start from `TALXIS/skills` `master` at `47d4617`.

In a clone of `brYch97/skills` that has `TALXIS/skills` as the remote `upstream`:

```bash
git fetch upstream && git switch -c users/dominik.brych/talxis-frontend-skill 47d4617
```

```bash
git am /path/to/talxis-skills-patch/*.patch
```

```bash
node scripts/generate-manifests.mjs --check && node scripts/validate.mjs
```

This branch only carries the files. Do not merge it.
