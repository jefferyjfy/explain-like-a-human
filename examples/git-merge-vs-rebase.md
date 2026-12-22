# Git merge vs. rebase: same files, different history

## Before

> Merge combines branches. Rebase rewrites commits and creates a linear
> history. Merge is for shared branches; rebase is for clean history.

That leaves out what changes, how to see it, and why sharing a branch matters.

## After

### Mental model

Two writers start from the same draft. One writes a new introduction while
the other writes a glossary. A merge creates a new edition that credits both
drafts as its predecessors. A rebase takes the glossary change and applies it
to the draft with the new introduction, creating a new draft in that line.
The text can be identical even though the drafts have different histories.

### Commit graph

```text
Before:            Merge feature into main:      Rebase a copy onto main:
      I (main)           I---M (main)                  I---G' (rebased)
     /                  /   /                         /
    A                  A---G (feature)               A---G (feature)
     \
      G (feature)
```

`M` has two parents (the original `I` and `G`). The rebased `G'` has one
parent (`I`), so it is a new commit. The original `G` still exists on
`feature` because the example rebases a separate branch.

### Tradeoffs

| Question | Merge | Rebase |
| --- | --- | --- |
| What happens to the original commits? | Both branch tips remain reachable from the merge result. | Divergent commits replayed on the new base get new IDs when their parents change. |
| When do conflicts surface? | During one integration of the branch tips. | During replay of each commit that conflicts; some replays need no manual work. |
| Is the result always shaped this way? | A fast-forward needs no merge commit. The demo has diverged branches and uses `--no-ff`. | If the branch is already based on the target, rebase may have nothing to replay. Multiple replayed commits still remain separate unless you squash them. |

### Decision matrix

| Situation | Pick | Why |
| --- | --- | --- |
| Teammates have based work on your feature branch. | Merge | Keep the commits their branches already reference. |
| Your feature branch is private and you want to test on the current main. | Rebase | Replay your commits on current main before sharing them. |
| You want tidy private commits and a visible integration point. | Rebase privately, then merge | The local cleanup and the shared integration history serve different purposes. |

### Try it in an empty repository

Run this in a POSIX shell with Git 2.28 or later. It creates a new temporary
repository and never connects to a remote.

```sh
(
  set -eu
  demo_dir=$(mktemp -d)
  cd "$demo_dir"
  git init -q -b main --template=
  git config --local user.name 'Demo Author'
  git config --local user.email 'demo@example.invalid'
  git config --local commit.gpgsign false

  printf 'Common draft\n' > draft.txt
  git add draft.txt
  git commit -qm 'Start draft'

  git switch -q -c feature
  printf 'Glossary\n' > glossary.txt
  git add glossary.txt
  git commit -qm 'Add glossary'
  original_feature=$(git rev-parse HEAD)

  git switch -q main
  printf 'Introduction\n' > introduction.txt
  git add introduction.txt
  git commit -qm 'Add introduction'
  main_before_merge=$(git rev-parse HEAD)

  git switch -q -c rebased feature
  git rebase "$main_before_merge"

  git switch -q main
  git merge --no-ff --no-edit feature
  git log --graph --oneline --all

  test "$(git rev-parse main^1)" = "$main_before_merge"
  test "$(git rev-parse main^2)" = "$original_feature"
  test "$(git rev-parse rebased^)" = "$main_before_merge"
  test "$(git rev-parse rebased)" != "$original_feature"
  test "$(git rev-parse 'main^{tree}')" = "$(git rev-parse 'rebased^{tree}')"
  printf 'Same tree; different history. Demo directory: %s\n' "$demo_dir"
)
```

### Why identical files are not enough

A commit records its parent IDs as well as a snapshot. If someone starts a
new branch at `G`, changing your feature tip to `G'` does not update their
branch. A comparison can still see different commits even though both
histories contain the same glossary change. That's why rebasing a shared
branch requires coordination. A merge records the original `G` as a parent,
so both collaborators keep a common commit in their history.
