# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: landing.spec.ts >> LP-15 viewport and login bounds at 768px
- Location: tests/sca/landing/landing.spec.ts:96:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false

Call Log:
- Timeout 60000ms exceeded while waiting on the predicate
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e10]:
    - generic [ref=e11]:
      - paragraph [ref=e12]: We Do NOT Buy. We Do NOT Sell.
      - generic [ref=e13]:
        - paragraph [ref=e14]: The Premier Online Auction Marketplace
        - paragraph [ref=e15]: for Scrap Catalytic Converter Sales
    - generic [ref=e16]:
      - link [ref=e17] [cursor=pointer]:
        - /url: what_is_sca
        - button "See How ScrapCATapp Works!" [ref=e18]:
          - generic [ref=e21]:
            - generic [ref=e22]: See How
            - generic [ref=e23]: ScrapCATapp Works!
      - link [ref=e24] [cursor=pointer]:
        - /url: what_is_sca_price_index
        - button "What is the ScrapCATapp Index?" [ref=e25]:
          - generic [ref=e28]:
            - generic [ref=e29]: What is the
            - generic [ref=e30]: ScrapCATapp Index?
    - generic [ref=e31]:
      - link [ref=e32] [cursor=pointer]:
        - /url: learn_about_us
        - button "Learn more about ScrapCATapp.com" [ref=e33]:
          - generic [ref=e36]:
            - generic [ref=e37]: Learn more about
            - generic [ref=e38]: ScrapCATapp.com
      - link [ref=e39] [cursor=pointer]:
        - /url: signup
        - button "Sign-Up for a New Account" [ref=e40]:
          - generic [ref=e43]:
            - generic [ref=e44]: Sign-Up for a
            - generic [ref=e45]: New Account
    - generic [ref=e47]:
      - generic [ref=e48]:
        - generic [ref=e49]:
          - generic [ref=e50]: 
          - generic [ref=e52]: 
        - generic [ref=e54]:
          - generic [ref=e55]: PLATINUM
          - generic [ref=e56]: $1,304
          - generic [ref=e57]: (+0)
      - generic [ref=e58]:
        - generic [ref=e59]:
          - generic [ref=e60]: 
          - generic [ref=e62]: 
        - generic [ref=e64]:
          - generic [ref=e65]: PALLADIUM
          - generic [ref=e66]: $898
          - generic [ref=e67]: (+0)
      - generic [ref=e68]:
        - generic [ref=e69]:
          - generic [ref=e70]: 
          - generic [ref=e72]: 
        - generic [ref=e74]:
          - generic [ref=e75]: RHODIUM
          - generic [ref=e76]: $7,950
          - generic [ref=e77]: (+0)
    - generic [ref=e78]:
      - heading "ScrapCATapp Marketplace Sales to Date" [level=5] [ref=e79]
      - paragraph [ref=e80]: $**,***,***
      - text: SINCE 2017
  - generic [ref=e81]:
    - img "Auctions Work!" [ref=e86]
    - generic [ref=e87]:
      - generic [ref=e88]:
        - link "Forgot Username/Password?" [ref=e90] [cursor=pointer]:
          - /url: forgot_password
        - generic [ref=e91]:
          - text: Not Registered Yet?
          - link "Sign up here!" [ref=e93] [cursor=pointer]:
            - /url: signup
      - generic [ref=e94]:
        - generic [ref=e95]:
          - generic [ref=e96]:
            - generic [ref=e97]: 
            - textbox "Username" [ref=e100]
          - generic [ref=e101]:
            - generic [ref=e102]: 
            - textbox "UserPasswordname" [ref=e105]:
              - /placeholder: Password
        - generic [ref=e106]:
          - link "Contact Us" [ref=e107] [cursor=pointer]:
            - /url: contact-us
          - button "Log in " [ref=e111] [cursor=pointer]:
            - text: Log in
            - generic [ref=e112]: 
  - text: Auctions Work!
```

# Test source

```ts
  1   | import { test as base, expect, type Page, type Request } from '@playwright/test';
  2   | import path from 'node:path';
  3   | 
  4   | const home = 'https://www-test.scrapcatapp.com/';
  5   | const destinations = [
  6   |   { id: '05', name: /See How.*ScrapCATapp Works/i, role: 'button', to: '/what_is_sca' },
  7   |   { id: '06', name: /What is the ScrapCATapp Index/i, role: 'button', to: '/what_is_sca_price_index' },
  8   |   { id: '07', name: /Learn more about ScrapCATapp/i, role: 'button', to: '/learn_about_us' },
  9   |   { id: '08', name: /Sign-Up for a New Account/i, role: 'button', to: '/signup' },
  10  |   { id: '09', name: 'Sign up here!', role: 'link', to: '/signup' },
  11  |   { id: '10', name: 'Forgot Username/Password?', role: 'link', to: '/forgot_password' },
  12  |   { id: '11', name: 'Contact Us', role: 'link', to: '/contact-us' },
  13  | ] as const;
  14  | 
  15  | const test = base.extend({
  16  |   page: async ({ page }, use, info) => {
  17  |     await use(page);
  18  |     if (info.status === 'failed' || info.status === 'timedOut') {
  19  |       const file = path.resolve('projects/sca/screen_shots', process.env.SCA_LANDING_RUN_ID!,
  20  |         info.project.name + '-' + info.testId + '-' + info.retry + '.png');
  21  |       await page.screenshot({
  22  |         path: file, fullPage: true,
  23  |         mask: [page.getByPlaceholder('Username', { exact: true }), page.getByPlaceholder('Password', { exact: true })],
  24  |       }).then(() => { info.annotations.push({ type: 'screenshot', description: file }); })
  25  |         .catch(() => info.annotations.push({ type: 'evidence', description: 'Screenshot unavailable after failure.' }));
  26  |     }
  27  |   },
  28  | });
  29  | 
  30  | test.beforeEach(({ baseURL }) => {
  31  |   test.skip(!baseURL, 'Blocked: missing SCA_BASE_URL.');
  32  |   let authorized = false;
  33  |   try { authorized = new URL(baseURL!).href === home; } catch { /* Keep environment values private. */ }
  34  |   test.skip(!authorized, 'Blocked: SCA_BASE_URL must identify the authorized SCA homepage.');
  35  | });
  36  | test.use({ viewport: { width: 1440, height: 900 } });
  37  | 
  38  | async function open(page: Page, destination = '/') {
  39  |   const response = await page.goto(destination);
  40  |   expect(response?.status()).toBe(200);
  41  |   await expect(page).toHaveURL(new URL(destination, home).href);
  42  |   if (destination === '/') {
  43  |     // Verified application binding distinguishes usable controls from visible markup.
  44  |     await page.waitForFunction(() => {
  45  |       const app = window as unknown as {
  46  |         jQuery?: { _data: (el: Element, key: string) => { click?: unknown[] } | undefined };
  47  |       };
  48  |       const button = document.querySelector('#SignInButton');
  49  |       return document.readyState === 'complete' && button
  50  |         && Boolean(app.jQuery?._data(button, 'events')?.click?.length);
  51  |     });
  52  |   }
  53  | }
  54  | async function follow(page: Page, entry: typeof destinations[number]) {
  55  |   const target = new URL(entry.to, home).href;
  56  |   const [response] = await Promise.all([
  57  |     page.waitForResponse(r => r.url() === target && r.request().isNavigationRequest()
  58  |       && r.request().frame() === page.mainFrame()),
  59  |     page.getByRole(entry.role, { name: entry.name, exact: true }).filter({ visible: true }).click(),
  60  |   ]);
  61  |   expect(response.status()).toBe(200);
  62  |   await expect(page).toHaveURL(target);
  63  |   await page.waitForLoadState('load');
  64  | }
  65  | function price(page: Page, metal: string) {
  66  |   const label = page.locator('.metal-header').filter({ hasText: new RegExp('^' + metal + '$') });
  67  |   return label.locator('xpath=following-sibling::*[1]').and(page.locator('.metal-value'));
  68  | }
  69  | 
  70  | test('LP-01 homepage content', async ({ page }) => {
  71  |   await open(page);
  72  |   await expect(page).toHaveTitle('Welcome to ScrapCATapp.com! - Homepage');
  73  |   for (const text of ['We Do NOT Buy. We Do NOT Sell.', 'The Premier Online Auction Marketplace',
  74  |     'for Scrap Catalytic Converter Sales', 'SINCE 2017', 'PLATINUM', 'PALLADIUM', 'RHODIUM']) {
  75  |     await expect(page.locator('body')).toContainText(text);
  76  |   }
  77  |   await expect(page.getByRole('heading', { name: 'ScrapCATapp Marketplace Sales to Date' })).toBeVisible();
  78  | });
  79  | 
  80  | for (const width of [1440, 768, 390]) {
  81  |   const tags = { tag: width === 390 ? '@mobile' : [] };
  82  |   test('LP-02 images load proportionally at ' + width + 'px', tags, async ({ page }) => {
  83  |     await page.setViewportSize({ width, height: 900 });
  84  |     await open(page);
  85  |     const images = page.locator('img:visible');
  86  |     await expect(images).toHaveCount(6);
  87  |     for (const image of await images.all()) {
  88  |       await expect.poll(() => image.evaluate((el: HTMLImageElement) =>
  89  |         el.complete && el.naturalWidth > 0)).toBe(true);
  90  |       await expect.poll(() => image.evaluate((el: HTMLImageElement) => {
  91  |         const box = el.getBoundingClientRect();
  92  |         return Math.abs(box.height - box.width * el.naturalHeight / el.naturalWidth);
  93  |       })).toBeLessThanOrEqual(2);
  94  |     }
  95  |   });
  96  |   test('LP-15 viewport and login bounds at ' + width + 'px', tags, async ({ page }) => {
  97  |     await page.setViewportSize({ width, height: 900 });
  98  |     await open(page);
  99  |     await expect.poll(() => page.evaluate(() =>
> 100 |       document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      |                                                            ^ Error: expect(received).toBe(expected) // Object.is equality
  101 |     await expect.poll(() => page.getByRole('button', { name: /Log in/ }).evaluate(el => {
  102 |       const box = el.getBoundingClientRect();
  103 |       return box.x >= 0 && box.right <= innerWidth;
  104 |     })).toBe(true);
  105 |   });
  106 |   test('LP-16 control inventory at ' + width + 'px', tags, async ({ page }) => {
  107 |     await page.setViewportSize({ width, height: 900 });
  108 |     await open(page);
  109 |     await expect(page.locator('a[href]:visible')).toHaveCount(width === 390 ? 6 : 7);
  110 |     await expect(page.locator('button:visible')).toHaveCount(5);
  111 |     for (const entry of destinations.slice(0, 4)) {
  112 |       const button = page.getByRole(entry.role, { name: entry.name });
  113 |       await expect(page.locator('a[href="' + entry.to + '"]:visible').filter({ has: button })).toBeVisible();
  114 |     }
  115 |     const secondary = page.getByRole('link', { name: 'Sign up here!', exact: true });
  116 |     if (width === 390) await expect(secondary).toBeHidden();
  117 |     else await expect(secondary).toBeVisible();
  118 |   });
  119 | }
  120 | 
  121 | test('LP-03 live quotes agree with the current API response', async ({ page }) => {
  122 |   const [response] = await Promise.all([
  123 |     page.waitForResponse(r => new URL(r.url()).pathname === '/api/v4/pgm_logs/'
  124 |       && r.request().method() === 'GET'),
  125 |     open(page),
  126 |   ]);
  127 |   expect(response.status()).toBe(200);
  128 |   const data = await response.json();
  129 |   expect(data.status).toBe(200);
  130 |   expect(Array.isArray(data.result)).toBe(true);
  131 |   const today = data.result.find((record: { label: string }) => record.label === 'Today');
  132 |   expect(today).toBeDefined();
  133 |   for (const [label, key] of [['PLATINUM', 'pt'], ['PALLADIUM', 'pd'], ['RHODIUM', 'rh']]) {
  134 |     expect(typeof today[key]).toBe('number');
  135 |     const value = price(page, label);
  136 |     await expect(value).toHaveText(/^\$\s*\d[\d,]*(?:\.\d+)?$/);
  137 |     await expect.poll(async () => Number((await value.innerText()).replace(/[$,\s]/g, ''))).toBe(today[key]);
  138 |   }
  139 | });
  140 | test('LP-04 sales total remains intentionally masked', async ({ page }) => {
  141 |   await open(page);
  142 |   await expect(page.getByText('$**,***,***', { exact: true })).toBeVisible();
  143 | });
  144 | for (const entry of destinations) {
  145 |   test('LP-' + entry.id + ' navigation to ' + entry.to, async ({ page }) => {
  146 |     await open(page);
  147 |     await follow(page, entry);
  148 |   });
  149 | }
  150 | for (const item of [
  151 |   { id: '12', username: '', password: '', message: 'Username & Password Required!' },
  152 |   { id: '13', username: 'qa.invalid@example.invalid', password: '', message: 'Password Required!' },
  153 |   { id: '14', username: '', password: 'invalid-qa-password', message: 'Username Required!' },
  154 | ]) {
  155 |   test('LP-' + item.id + ' missing-field validation', async ({ page }) => {
  156 |     await open(page);
  157 |     const user = page.getByRole('textbox', { name: 'Username', exact: true });
  158 |     const password = page.getByPlaceholder('Password', { exact: true });
  159 |     const feedback = page.locator('#logRes');
  160 |     await user.fill(item.username);
  161 |     await password.fill(item.password);
  162 |     await expect(user).toHaveValue(item.username);
  163 |     await expect(password).toHaveValue(item.password);
  164 |     const requests: string[] = [];
  165 |     const record = (request: Request) => {
  166 |       if (request.method() === 'POST' && new URL(request.url()).pathname === '/api/web/signin') requests.push('sign-in');
  167 |     };
  168 |     page.on('request', record);
  169 |     try {
  170 |       await page.getByRole('button', { name: /Log in/ }).click();
  171 |       await expect(feedback).toBeVisible();
  172 |       await expect(feedback).toHaveText(item.message);
  173 |       await expect.poll(async () => {
  174 |         const [field, message] = await Promise.all([password.boundingBox(), feedback.boundingBox()]);
  175 |         return Boolean(field && message && message.y >= field.y + field.height);
  176 |       }).toBe(true);
  177 |       await expect(page).toHaveURL(home);
  178 |       await expect(page.getByRole('button', { name: /Log in/ })).toBeVisible();
  179 |       expect(requests).toHaveLength(0);
  180 |     } finally { page.off('request', record); }
  181 |   });
  182 | }
  183 | test('LP-17 animation plays pauses resumes and supports volume and mute', async ({ page }) => {
  184 |   await open(page);
  185 |   await follow(page, destinations[0]);
  186 |   const video = page.locator('video');
  187 |   await expect(video).toHaveCount(1);
  188 |   await expect(video).toBeVisible();
  189 |   await expect(video).toHaveJSProperty('controls', true);
  190 |   await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.readyState)).toBeGreaterThanOrEqual(1);
  191 |   const source = new URL(await video.evaluate((el: HTMLVideoElement) => el.currentSrc));
  192 |   expect(source.hostname).toBe('www.scrapcatapp.com');
  193 |   expect(decodeURIComponent(source.pathname)).toBe('/videos/1 - What is ScrapCATapp.mp4');
  194 |   const start = await video.evaluate((el: HTMLVideoElement) => el.currentTime);
  195 |   await video.evaluate((el: HTMLVideoElement) => el.play());
  196 |   await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(start);
  197 |   await video.evaluate((el: HTMLVideoElement) => el.pause());
  198 |   await expect(video).toHaveJSProperty('paused', true);
  199 |   const pausedTime = await video.evaluate((el: HTMLVideoElement) => el.currentTime);
  200 |   await video.evaluate((el: HTMLVideoElement) => el.play());
```