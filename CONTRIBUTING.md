# Git workflow

`main` is always working code. Nobody pushes to it directly; every change arrives through a reviewed PR.

## 1. Check out

```bash
git clone https://github.com/sayom88/TestAutoRepo.git   # first time only
cd TestAutoRepo
git switch main
git pull
git switch -c SIT1        # new branch
# git switch SIT1         # if the branch already exists
```

## 2. Work and check in

```bash
npm run typecheck
npm test
git status                # what changed
git diff                  # review your own work first
git add tests/fare-search.spec.ts
git commit -m "test: add fare search scenarios"
```

Keep each commit to one idea. Prefixes: `test:`, `feat:`, `fix:`, `ci:`, `docs:`, `chore:`.

## 3. Sync with main, then push

Someone else may have merged while you were working.

```bash
git fetch origin
git merge origin/main     # fix conflicts here, then git add + git commit
npm test                  # re-test after the merge
git push -u origin SIT1
```

## 4. Raise the PR

Open a PR from `SIT1` into `main`, fill in the template and request a reviewer. CI runs automatically.

For review comments, commit fixes on `SIT1` and push again; the same PR updates itself.

## 5. Merge

Merge only when the PR is approved, CI is green and there are no conflicts. Use **Create a merge commit**, so `SIT1` can be reused without its history diverging from `main`.

## 6. After the merge

```bash
git switch main
git pull
```

Check that the CI run on `main` is green. Then either delete the branch:

```bash
git branch -d SIT1
git push origin --delete SIT1
```

or keep it for the next round:

```bash
git switch SIT1
git merge main
git push
```

If the merge broke something, use **Revert** on the merged PR. Never force-push `main`.
