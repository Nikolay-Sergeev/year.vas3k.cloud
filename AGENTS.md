# Calendar workflow

- For every change, update this file with relevant maintenance guidance, validate the work, commit it, and push to the current branch on `origin` unless the user directs otherwise.
- Stage only task-related files. Keep credentials, calendar data, and backups out of Git.
- Verify that the remote branch matches the local commit. Report the branch, commit, push status, and any separate deployment status.

## Touch interactions

Keep scrolling and quick taps free of calendar writes. A stationary 550 ms hold followed by release paints one day in the year grid or opens the month editor. Movement beyond 10 CSS pixels, scrolling, or a second finger cancels the hold.

For gesture changes, run `npm test`, `npm run build`, then `npm run test:browser`. The browser tests use the built frontend and an isolated calendar.
