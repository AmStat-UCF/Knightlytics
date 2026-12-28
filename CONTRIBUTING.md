# How to make a change

Every change goes through a branch and a pull request. `main` is what's live, and it's locked, so nobody can push to it directly.

## Before you start

1. Pick an [issue](https://github.com/AmStat-UCF/Knightlytics/issues) and make sure you're assigned to it.
2. First time? Follow "Run it" in the [README](README.md).

## The steps

**1. Get the latest code.** Do this every time you start something new.

```bash
git switch main
git pull
npm install
```

**2. Make a branch.** Name it after what you're doing.

```bash
git switch -c clean-up-landing
```

**3. Make your change** and look at it in the browser with `npm run dev`. The README has a table of which file to edit for what.

**4. Check it.** Both of these should finish without errors.

```bash
npm run lint
npm run build
```

**5. Save and push it.** List the files you meant to change.

```bash
git status
git add path/to/file
git commit -m "Say what you changed"
git push -u origin clean-up-landing
```

**6. Open a pull request** using the link GitHub prints. In the description, say what changed, add a screenshot if it's visual, and write `Closes #` followed by the issue number. That closes the issue when your change is merged.

**7. Get a review.** Josh reviews most changes, and Vepaul reviews Josh's. Once it's approved and the checks pass, you can merge it.

## Good habits

- **One pull request does one thing.** Small ones are easier to review and easier to undo.
- **Found something else that's off?** Open a new issue for it.
- **Check it on a phone-sized screen**, not only your laptop.
- **Stuck?** Comment on the issue. Asking early is good.

## Keep secrets out

This repo is public, so anyone can read it.

- Never put passwords, API keys, or people's personal information in the code, an issue, or a pull request.
- Keys go in `.env.local`, which git ignores. Never start a secret's name with `NEXT_PUBLIC_`, because that sends it to every visitor's browser.
- Pushed a secret by accident? Tell Josh or Vepaul right away. It has to be replaced, because deleting it still leaves it in the history.
- Found a security problem? Don't open a public issue. [Report it privately](https://github.com/AmStat-UCF/Knightlytics/security/advisories/new).
