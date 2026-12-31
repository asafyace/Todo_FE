# Todo page

A to do list in Vue 3. It needs the API from [Todo_BE](https://github.com/asafyace/Todo_BE).

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/dark.jpg"><img src="docs/light.jpg" alt="The list with three tasks. Buy milk is done." width="100%"></picture>

I wrote it in October 2021. In December 2026 it was repaired, because its build tool no longer ran on a current Node.

## Try it

You need Node 22 and the [.NET 10 SDK](https://dotnet.microsoft.com/download).

```bash
git clone https://github.com/asafyace/Todo_BE
git clone https://github.com/asafyace/Todo_FE
dotnet run --project Todo_BE/src        # the API, leave it running
```

In a second terminal:

```bash
cd Todo_FE
npm ci && npm run dev
```

Then open http://localhost:8080.

## What was wrong in 2021

- **Delete could remove the wrong task.** The page made up the ids itself. After a reload they could belong to another task. Now the API gives them.
- **The page said "done" before it was.** It changed the list first and wrote a failed save only to the console. Now the list changes after the API agreed, and a failure is on the page.
- **Four copies of the same request code.** Now it's one file, [src/api.js](src/api.js).

## Tests

GitHub starts the real API on every push and uses the page in a browser: adding, finishing, renaming and deleting, a reload in between, and what happens when the API is down. There are 4 tests. To run them, start the API and:

```bash
npx playwright install chromium
npm run e2e
```

They delete every task in the list first, so don't run them on a list you need.

Claude did the repair and wrote the tests and this text. The 2021 version is in the [history](https://github.com/asafyace/Todo_FE/commits/main).
