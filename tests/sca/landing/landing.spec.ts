import { test as base, expect, type Page, type Request } from '@playwright/test';
import path from 'node:path';

const home = 'https://www-test.scrapcatapp.com/';
const destinations = [
  { id: '05', name: /See How.*ScrapCATapp Works/i, role: 'button', to: '/what_is_sca' },
  { id: '06', name: /What is the ScrapCATapp Index/i, role: 'button', to: '/what_is_sca_price_index' },
  { id: '07', name: /Learn more about ScrapCATapp/i, role: 'button', to: '/learn_about_us' },
  { id: '08', name: /Sign-Up for a New Account/i, role: 'button', to: '/signup' },
  { id: '09', name: 'Sign up here!', role: 'link', to: '/signup' },
  { id: '10', name: 'Forgot Username/Password?', role: 'link', to: '/forgot_password' },
  { id: '11', name: 'Contact Us', role: 'link', to: '/contact-us' },
] as const;

const test = base.extend({
  page: async ({ page }, use, info) => {
    await use(page);
    if (info.status === 'failed' || info.status === 'timedOut') {
      const file = path.resolve('projects/sca/screen_shots', process.env.SCA_LANDING_RUN_ID!,
        info.project.name + '-' + info.testId + '-' + info.retry + '.png');
      await page.screenshot({
        path: file, fullPage: true,
        mask: [page.getByPlaceholder('Username', { exact: true }), page.getByPlaceholder('Password', { exact: true })],
      }).then(() => { info.annotations.push({ type: 'screenshot', description: file }); })
        .catch(() => info.annotations.push({ type: 'evidence', description: 'Screenshot unavailable after failure.' }));
    }
  },
});

test.beforeEach(({ baseURL }) => {
  test.skip(!baseURL, 'Blocked: missing SCA_BASE_URL.');
  let authorized = false;
  try { authorized = new URL(baseURL!).href === home; } catch { /* Keep environment values private. */ }
  test.skip(!authorized, 'Blocked: SCA_BASE_URL must identify the authorized SCA homepage.');
});
test.use({ viewport: { width: 1440, height: 900 } });

async function open(page: Page, destination = '/') {
  const response = await page.goto(destination);
  expect(response?.status()).toBe(200);
  await expect(page).toHaveURL(new URL(destination, home).href);
  if (destination === '/') {
    // Verified application binding distinguishes usable controls from visible markup.
    await page.waitForFunction(() => {
      const app = window as unknown as {
        jQuery?: { _data: (el: Element, key: string) => { click?: unknown[] } | undefined };
      };
      const button = document.querySelector('#SignInButton');
      return document.readyState === 'complete' && button
        && Boolean(app.jQuery?._data(button, 'events')?.click?.length);
    });
  }
}
async function follow(page: Page, entry: typeof destinations[number]) {
  const target = new URL(entry.to, home).href;
  const [response] = await Promise.all([
    page.waitForResponse(r => r.url() === target && r.request().isNavigationRequest()
      && r.request().frame() === page.mainFrame()),
    page.getByRole(entry.role, { name: entry.name, exact: true }).filter({ visible: true }).click(),
  ]);
  expect(response.status()).toBe(200);
  await expect(page).toHaveURL(target);
  await page.waitForLoadState('load');
}
function price(page: Page, metal: string) {
  const label = page.locator('.metal-header').filter({ hasText: new RegExp('^' + metal + '$') });
  return label.locator('xpath=following-sibling::*[1]').and(page.locator('.metal-value'));
}

test('LP-01 homepage content', async ({ page }) => {
  await open(page);
  await expect(page).toHaveTitle('Welcome to ScrapCATapp.com! - Homepage');
  for (const text of ['We Do NOT Buy. We Do NOT Sell.', 'The Premier Online Auction Marketplace',
    'for Scrap Catalytic Converter Sales', 'SINCE 2017', 'PLATINUM', 'PALLADIUM', 'RHODIUM']) {
    await expect(page.locator('body')).toContainText(text);
  }
  await expect(page.getByRole('heading', { name: 'ScrapCATapp Marketplace Sales to Date' })).toBeVisible();
});

for (const width of [1440, 768, 390]) {
  const tags = { tag: width === 390 ? '@mobile' : [] };
  test('LP-02 images load proportionally at ' + width + 'px', tags, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await open(page);
    const images = page.locator('img:visible');
    await expect(images).toHaveCount(6);
    for (const image of await images.all()) {
      await expect.poll(() => image.evaluate((el: HTMLImageElement) =>
        el.complete && el.naturalWidth > 0)).toBe(true);
      await expect.poll(() => image.evaluate((el: HTMLImageElement) => {
        const box = el.getBoundingClientRect();
        return Math.abs(box.height - box.width * el.naturalHeight / el.naturalWidth);
      })).toBeLessThanOrEqual(2);
    }
  });
  test('LP-15 viewport and login bounds at ' + width + 'px', tags, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await open(page);
    await expect.poll(() => page.evaluate(() =>
      document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect.poll(() => page.getByRole('button', { name: /Log in/ }).evaluate(el => {
      const box = el.getBoundingClientRect();
      return box.x >= 0 && box.right <= innerWidth;
    })).toBe(true);
  });
  test('LP-16 control inventory at ' + width + 'px', tags, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await open(page);
    await expect(page.locator('a[href]:visible')).toHaveCount(width === 390 ? 6 : 7);
    await expect(page.locator('button:visible')).toHaveCount(5);
    for (const entry of destinations.slice(0, 4)) {
      const button = page.getByRole(entry.role, { name: entry.name });
      await expect(page.locator('a[href="' + entry.to + '"]:visible').filter({ has: button })).toBeVisible();
    }
    const secondary = page.getByRole('link', { name: 'Sign up here!', exact: true });
    if (width === 390) await expect(secondary).toBeHidden();
    else await expect(secondary).toBeVisible();
  });
}

test('LP-03 live quotes agree with the current API response', async ({ page }) => {
  const [response] = await Promise.all([
    page.waitForResponse(r => new URL(r.url()).pathname === '/api/v4/pgm_logs/'
      && r.request().method() === 'GET'),
    open(page),
  ]);
  expect(response.status()).toBe(200);
  const data = await response.json();
  expect(data.status).toBe(200);
  expect(Array.isArray(data.result)).toBe(true);
  const today = data.result.find((record: { label: string }) => record.label === 'Today');
  expect(today).toBeDefined();
  for (const [label, key] of [['PLATINUM', 'pt'], ['PALLADIUM', 'pd'], ['RHODIUM', 'rh']]) {
    expect(typeof today[key]).toBe('number');
    const value = price(page, label);
    await expect(value).toHaveText(/^\$\s*\d[\d,]*(?:\.\d+)?$/);
    await expect.poll(async () => Number((await value.innerText()).replace(/[$,\s]/g, ''))).toBe(today[key]);
  }
});
test('LP-04 sales total remains intentionally masked', async ({ page }) => {
  await open(page);
  await expect(page.getByText('$**,***,***', { exact: true })).toBeVisible();
});
for (const entry of destinations) {
  test('LP-' + entry.id + ' navigation to ' + entry.to, async ({ page }) => {
    await open(page);
    await follow(page, entry);
  });
}
for (const item of [
  { id: '12', username: '', password: '', message: 'Username & Password Required!' },
  { id: '13', username: 'qa.invalid@example.invalid', password: '', message: 'Password Required!' },
  { id: '14', username: '', password: 'invalid-qa-password', message: 'Username Required!' },
]) {
  test('LP-' + item.id + ' missing-field validation', async ({ page }) => {
    await open(page);
    const user = page.getByRole('textbox', { name: 'Username', exact: true });
    const password = page.getByPlaceholder('Password', { exact: true });
    const feedback = page.locator('#logRes');
    await user.fill(item.username);
    await password.fill(item.password);
    await expect(user).toHaveValue(item.username);
    await expect(password).toHaveValue(item.password);
    const requests: string[] = [];
    const record = (request: Request) => {
      if (request.method() === 'POST' && new URL(request.url()).pathname === '/api/web/signin') requests.push('sign-in');
    };
    page.on('request', record);
    try {
      await page.getByRole('button', { name: /Log in/ }).click();
      await expect(feedback).toBeVisible();
      await expect(feedback).toHaveText(item.message);
      await expect.poll(async () => {
        const [field, message] = await Promise.all([password.boundingBox(), feedback.boundingBox()]);
        return Boolean(field && message && message.y >= field.y + field.height);
      }).toBe(true);
      await expect(page).toHaveURL(home);
      await expect(page.getByRole('button', { name: /Log in/ })).toBeVisible();
      expect(requests).toHaveLength(0);
    } finally { page.off('request', record); }
  });
}
test('LP-17 animation plays pauses resumes and supports volume and mute', async ({ page }) => {
  await open(page);
  await follow(page, destinations[0]);
  const video = page.locator('video');
  await expect(video).toHaveCount(1);
  await expect(video).toBeVisible();
  await expect(video).toHaveJSProperty('controls', true);
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.readyState)).toBeGreaterThanOrEqual(1);
  const source = new URL(await video.evaluate((el: HTMLVideoElement) => el.currentSrc));
  expect(source.hostname).toBe('www.scrapcatapp.com');
  expect(decodeURIComponent(source.pathname)).toBe('/videos/1 - What is ScrapCATapp.mp4');
  const start = await video.evaluate((el: HTMLVideoElement) => el.currentTime);
  await video.evaluate((el: HTMLVideoElement) => el.play());
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(start);
  await video.evaluate((el: HTMLVideoElement) => el.pause());
  await expect(video).toHaveJSProperty('paused', true);
  const pausedTime = await video.evaluate((el: HTMLVideoElement) => el.currentTime);
  await video.evaluate((el: HTMLVideoElement) => el.play());
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(pausedTime);
  await video.evaluate((el: HTMLVideoElement) => { el.volume = 0.3; el.muted = true; el.pause(); });
  await expect(video).toHaveJSProperty('volume', 0.3);
  await expect(video).toHaveJSProperty('muted', true);
});
test('LP-18 video library loads with no visible player', async ({ page }) => {
  await open(page, '/learn_about_us_videos');
  await expect(page.locator('video:visible, iframe:visible, embed:visible, object:visible')).toHaveCount(0);
});
test('LP-19 stationary homepage browser and network diagnostics', async ({ page }, info) => {
  const errors: string[] = [];
  const failures: object[] = [];
  const responses: { path: string; status: number }[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => {
    const url = new URL(request.url());
    failures.push({ host: url.hostname, path: url.pathname, error: request.failure()?.errorText });
  });
  page.on('response', response => {
    const url = new URL(response.url());
    if (url.origin === new URL(home).origin || url.pathname.startsWith('/api/')) {
      responses.push({ path: url.pathname, status: response.status() });
    }
  });
  try {
    const [quote] = await Promise.all([
      page.waitForResponse(r => new URL(r.url()).pathname === '/api/v4/pgm_logs/'),
      open(page),
    ]);
    expect(quote.status()).toBe(200);
    await quote.finished();
    for (const label of ['PLATINUM', 'PALLADIUM', 'RHODIUM']) await expect(price(page, label)).toContainText('$');
    expect(errors).toEqual([]);
    expect(failures).toEqual([]);
    expect(responses.filter(response => response.status >= 400)).toEqual([]);
  } finally {
    await info.attach('network-observations', {
      body: JSON.stringify({ errors, failures, responses, observationEnds: 'after quote display; pending sales request unclassified' }),
      contentType: 'application/json',
    });
  }
});
// LP-20 requires further native-control and fullscreen exploration before scripting.
