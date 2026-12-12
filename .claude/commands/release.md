Release a new version of the Whist APK: bump the version, push a tag, and let GitHub Actions build and publish the APK (`.github/workflows/release.yml`).

## Steps

1. **Ask the release type** using AskUserQuestion: "Release type?" with options "Minor (1.0.7 → 1.0.8)" and "Major (1.0.7 → 1.1.0)".

2. **Read the current version** from `README.md`: find the line containing `releases/download/`, extract the version string like `1.0.0`.

3. **Compute the new version**:
   - Parse X.Y.Z
   - minor → Z+1, keep X.Y  (e.g. 1.0.0 → 1.0.1)
   - major → Y+1, Z=0, keep X  (e.g. 1.0.0 → 1.1.0)
   - New tag: `v<newVersion>`
   - Check the tag does not already exist: `git ls-remote --tags origin v<newVersion>` must print nothing.

4. **Update `README.md`**: replace both occurrences of the old version string in the download link line (display text and URL) with the new version. The line looks like:
   ```
   Download the latest [Whist-X.Y.Z.apk](https://github.com/ChezMose/Whist/releases/download/vX.Y.Z/Whist-X.Y.Z.apk)
   ```

5. **Ask the user what to commit** using AskUserQuestion:
   - Question: "What should be committed?" with options:
     - "Only the version bump (README.md)": commit only `README.md`
     - "Everything (README + all uncommitted changes)": stage all modified/untracked files (excluding gitignored)
   - Commit message: `Release v<newVersion>`

6. **Tag and push** (do not ask for confirmation — just run it):
   ```
   git tag v<newVersion>
   git push origin HEAD v<newVersion>
   ```
   The tag push starts the build. The APK is built from the tagged commit, so anything left uncommitted is not in it.

7. **Follow the build**: find the run with `gh run list --workflow release.yml --limit 1`, then run `gh run watch <id> --exit-status` in the background. When it ends, report the release URL (`https://github.com/ChezMose/Whist/releases/tag/v<newVersion>`), or, on failure, the failing step from `gh run view <id> --log-failed`.
