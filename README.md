# Todo page

A to do list page in Vue 3 on top of [Todo_BE](https://github.com/asafyace/Todo_BE), written in October 2021 and repaired in December 2026.

It shows real bugs and their fixes, such as delete removing the wrong task after a reload.

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/dark.jpg"><img src="docs/light.jpg" alt="The list with three tasks. Buy milk is done." width="100%"></picture>

## ✨ Technologies

- `Vue 3`
- `JavaScript`
- `Node.js`
- `Playwright`
- `GitHub Actions`

## 🚀 Features

- Add, finish, rename and delete tasks
- The list changes only after the API agreed
- A failed save is shown on the page
- Light and dark themes

## 📍 The Process

I wrote it in 2021, and its build tool later stopped running on a current Node. Claude did the repair in December 2026 and wrote the tests. The 2021 version is in the [history](https://github.com/asafyace/Todo_FE/commits/main).

- **Delete could remove the wrong task.** The page made up the ids itself. After a reload they could belong to another task. Now the API gives them.
- **The page said "done" before it was.** It changed the list first and wrote a failed save only to the console. Now the list changes after the API agreed, and a failure is on the page.
- **Four copies of the same request code.** Now it's one file, [src/api.js](src/api.js).

## 🚦 Running the Project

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

## Tests

GitHub starts the real API on every push and uses the page in a browser: adding, finishing, renaming and deleting, a reload in between, and what happens when the API is down. There are 4 tests. To run them, start the API and:

```bash
npx playwright install chromium
npm run e2e
```

They delete every task in the list first, so don't run them on a list you need.

Claude did the repair and wrote the tests and this text. The 2021 version is in the [history](https://github.com/asafyace/Todo_FE/commits/main).
