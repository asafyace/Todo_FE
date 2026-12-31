import { test, expect } from '@playwright/test';

const api = 'http://localhost:5000/api/todo';

test.beforeEach(async ({ page, request }) => {
  for (const todo of await (await request.get(api)).json()) await request.delete(`${api}/${todo.id}`);
  await page.goto('/');
});

const task = (page, title) => page.getByRole('checkbox', { name: title, exact: true });

async function add(page, title) {
  await page.getByLabel('New task').fill(title);
  await page.keyboard.press('Enter');
  await expect(task(page, title)).toBeVisible();
}

test('what you add, finish and rename is still so after a reload', async ({ page }) => {
  await add(page, 'Buy milk');
  await add(page, 'Call home');
  await task(page, 'Buy milk').click();
  await expect(task(page, 'Buy milk')).toBeChecked();
  await page.getByRole('button', { name: 'Edit Call home' }).click();
  await page.getByLabel('Task', { exact: true }).fill('Call home today');
  await page.keyboard.press('Enter');
  await expect(task(page, 'Call home today')).toBeVisible();
  await page.reload();
  await expect(task(page, 'Buy milk')).toBeChecked();
  await expect(task(page, 'Call home today')).not.toBeChecked();
});

test('a task added after a reload can be deleted, and only that one goes', async ({ page }) => {
  // In 2021 the page made up its own ids. After a reload they pointed at other tasks.
  await add(page, 'One');
  await page.reload();
  await add(page, 'Two');
  await page.getByRole('button', { name: 'Delete Two' }).click();
  await expect(task(page, 'Two')).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole('checkbox')).toHaveCount(1);
  await expect(task(page, 'One')).toBeVisible();
});

test('when the API is down the page says so and keeps your words', async ({ page }) => {
  await page.route(api, (route) => route.abort());
  await page.getByLabel('New task').fill('Not lost');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('alert')).toContainText('wasn’t saved');
  await expect(page.getByLabel('New task')).toHaveValue('Not lost');
  await expect(page.getByRole('checkbox')).toHaveCount(0);
});

test('a change the API refuses is not shown as done', async ({ page }) => {
  await add(page, 'Careful');
  await page.route(`${api}/*`, (route) => (route.request().method() === 'PUT' ? route.fulfill({ status: 500 }) : route.continue()));
  await task(page, 'Careful').click();
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(task(page, 'Careful')).not.toBeChecked();
});

test('pictures for the README', async ({ page }) => {
  test.skip(!process.env.PICTURES);
  for (const title of ['Buy milk', 'Call home', 'Book the train']) await add(page, title);
  await task(page, 'Buy milk').click();
  await expect(task(page, 'Buy milk')).toBeChecked();
  await page.setViewportSize({ width: 720, height: 400 });
  for (const colorScheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme });
    await page.screenshot({ path: `shots/${colorScheme}.jpg`, type: 'jpeg', quality: 85 });
  }
});
