# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: landing.spec.ts >> Chromium desktop and responsive layout >> LANDING-12 blank login gives required-field feedback without sign-in
- Location: projects/sca/tests/landing.spec.ts:141:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Username & Password Required!', { exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Username & Password Required!', { exact: true }) with timeout 5000ms
  - waiting for getByText('Username & Password Required!', { exact: true })

```

```yaml
- img
- paragraph: We Do NOT Buy. We Do NOT Sell.
- paragraph: The Premier Online Auction Marketplace
- paragraph: for Scrap Catalytic Converter Sales
- link "See How ScrapCATapp Works!":
  - /url: /what_is_sca
  - button "See How ScrapCATapp Works!":
    - img
    - text: See How ScrapCATapp Works!
- link "What is the ScrapCATapp Index?":
  - /url: /what_is_sca_price_index
  - button "What is the ScrapCATapp Index?":
    - img
    - text: What is the ScrapCATapp Index?
- link "Learn more about ScrapCATapp.com":
  - /url: /learn_about_us
  - button "Learn more about ScrapCATapp.com":
    - img
    - text: Learn more about ScrapCATapp.com
- link "Sign-Up for a New Account":
  - /url: /signup
  - button "Sign-Up for a New Account":
    - img
    - text: Sign-Up for a New Account
- text:   PLATINUM $1,304 (+0)   PALLADIUM $898 (+0)   RHODIUM $7,950 (+0)
- heading "ScrapCATapp Marketplace Sales to Date" [level=5]
- paragraph: $**,***,***
- text: SINCE 2017
- img "Auctions Work!"
- link "Forgot Username/Password?":
  - /url: /forgot_password
- text: Not Registered Yet?
- link "Sign up here!":
  - /url: /signup
- text: 
- textbox "Username"
- text: 
- textbox "UserPasswordname":
  - /placeholder: Password
- link "Contact Us":
  - /url: /contact-us
- button "Log in "
```

# Test source

```ts
  53  |   await video.evaluate((el: HTMLVideoElement) => el.pause());
  54  |   await expect(video).toHaveJSProperty('paused', true);
  55  | }
  56  | 
  57  | test.beforeEach(({ baseURL }) => {
  58  |   test.skip(!baseURL, 'Blocked: missing or empty SCA_BASE_URL.');
  59  |   let authorized = false;
  60  |   try {
  61  |     authorized = new URL(baseURL ?? '').href === expectedURL;
  62  |   } catch {
  63  |     // Keep rejected environment values out of test output.
  64  |   }
  65  |   test.skip(!authorized, 'Blocked: SCA_BASE_URL must identify the authorized SCA test homepage.');
  66  | });
  67  | 
  68  | test.describe('Chromium desktop and responsive layout', () => {
  69  |   test.use({ viewport: desktop });
  70  |   test.beforeEach(({}, info) => {
  71  |     test.skip(info.project.name !== 'chromium', 'Chromium coverage. Other desktop browsers use @browser-smoke.');
  72  |   });
  73  | 
  74  |   test('LANDING-01 desktop homepage and masked sales total', async ({ page }) => {
  75  |     await openPage(page);
  76  | 
  77  |     await expect(page).toHaveTitle('Welcome to ScrapCATapp.com! - Homepage');
  78  |     await expect(page.getByText('The Premier Online Auction Marketplace', { exact: true })).toBeVisible();
  79  |     for (const entry of navigation.slice(0, 4)) await expect(linkControl(page, entry)).toBeVisible();
  80  |     for (const metal of metals) await expect(page.getByText(metal, { exact: true })).toBeVisible();
  81  |     await expect(page.getByRole('heading', { name: 'ScrapCATapp Marketplace Sales to Date' })).toBeVisible();
  82  |     await expect(mask(page)).toBeVisible();
  83  |     for (const control of [username(page), password(page), login(page)]) await expect(control).toBeVisible();
  84  |     const image = page.getByRole('img', { name: 'Auctions Work!', exact: true });
  85  |     await expect(image).toBeVisible();
  86  |     await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  87  |   });
  88  | 
  89  |   test('LANDING-02 narrow homepage fits the viewport', async ({ page }) => {
  90  |     await page.setViewportSize({ width: 390, height: 844 });
  91  |     await openPage(page);
  92  | 
  93  |     for (const control of [linkControl(page, navigation[3]), username(page), password(page), login(page),
  94  |       linkControl(page, navigation[5]), linkControl(page, navigation[6]), mask(page)]) {
  95  |       await expect(control).toBeVisible();
  96  |     }
  97  |     await expect.poll(() => page.evaluate(() =>
  98  |       document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  99  |   });
  100 | 
  101 |   test('LANDING-03 live quotes show a dollar amount for each metal', async ({ page }) => {
  102 |     const [response] = await Promise.all([
  103 |       page.waitForResponse(r => new URL(r.url()).pathname === '/api/v4/pgm_logs/'
  104 |         && r.request().method() === 'GET'),
  105 |       openPage(page),
  106 |     ]);
  107 | 
  108 |     expect(response.status()).toBe(200);
  109 |     for (const metal of metals) {
  110 |       const label = page.locator('.metal-header').filter({ hasText: new RegExp('^' + metal + '$') });
  111 |       await expect(label).toBeVisible();
  112 |       await expect(label.locator('xpath=following-sibling::*[1]').and(page.locator('.metal-value')))
  113 |         .toHaveText(/^\$\s*\d[\d,]*(?:\.\d{2})?$/);
  114 |     }
  115 |   });
  116 | 
  117 |   for (const entry of navigation) {
  118 |     test('LANDING-' + entry.id + ' homepage navigation to ' + entry.path, async ({ page }) => {
  119 |       await openPage(page);
  120 |       await follow(page, entry.path, () => linkControl(page, entry).click());
  121 |     });
  122 |   }
  123 | 
  124 |   for (const width of [1440, 768, 390]) {
  125 |     test('LANDING-11 visible link and button inventory at ' + width + 'px', async ({ page }) => {
  126 |       await page.setViewportSize({ width, height: 900 });
  127 |       await openPage(page);
  128 | 
  129 |       await expect(page.locator('a[href]:visible')).toHaveCount(width === 390 ? 6 : 7);
  130 |       await expect(page.locator('button:visible')).toHaveCount(5);
  131 |       for (const entry of navigation.slice(0, 4)) {
  132 |         const anchor = page.locator('a[href="' + entry.path + '"]:visible').filter({ has: linkControl(page, entry) });
  133 |         await expect(anchor).toBeVisible();
  134 |       }
  135 |       const secondarySignup = linkControl(page, navigation[4]);
  136 |       if (width === 390) await expect(secondarySignup).toBeHidden();
  137 |       else await expect(secondarySignup).toBeVisible();
  138 |     });
  139 |   }
  140 | 
  141 |   test('LANDING-12 blank login gives required-field feedback without sign-in', async ({ page }) => {
  142 |     await openPage(page);
  143 |     const requests: string[] = [];
  144 |     const recordSignIn = (request: Request) => {
  145 |       if (request.method() === 'POST' && new URL(request.url()).pathname === '/api/web/signin') {
  146 |         requests.push('sign-in POST');
  147 |       }
  148 |     };
  149 |     page.on('request', recordSignIn);
  150 |     try {
  151 |       await login(page).click();
  152 | 
> 153 |       await expect(page.getByText(blankFeedback, { exact: true })).toBeVisible();
      |                                                                    ^ Error: expect(locator).toBeVisible() failed
  154 |       await expect(page).toHaveURL(expectedURL);
  155 |       expect(requests).toHaveLength(0);
  156 |     } finally {
  157 |       page.off('request', recordSignIn);
  158 |     }
  159 |   });
  160 | 
  161 |   test('LANDING-13 animation MP4 plays and pauses', async ({ page }) => {
  162 |     await openPage(page);
  163 |     await follow(page, navigation[0].path, () => linkControl(page, navigation[0]).click());
  164 | 
  165 |     const video = page.locator('video');
  166 |     await checkPlayback(video);
  167 |     const mediaURL = new URL(await video.evaluate((el: HTMLVideoElement) => el.currentSrc));
  168 |     expect(mediaURL.hostname).toBe('www.scrapcatapp.com');
  169 |     expect(decodeURIComponent(mediaURL.pathname)).toBe('/videos/1 - What is ScrapCATapp.mp4');
  170 |   });
  171 | 
  172 |   for (const from of ['/what_is_sca', '/learn_about_us']) {
  173 |     test('LANDING-14 video library has no visible player from ' + from, async ({ page }) => {
  174 |       await openPage(page, from);
  175 |       await follow(page, '/learn_about_us_videos', () => library(page).click());
  176 | 
  177 |       await expect(page.locator('video:visible, iframe:visible, embed:visible, object:visible')).toHaveCount(0);
  178 |     });
  179 |   }
  180 | 
  181 |   for (const [label, key, path] of [
  182 |     ['marketing link', 'Enter', '/what_is_sca'],
  183 |     ['marketing button', 'Space', '/what_is_sca'],
  184 |     ['recovery link', 'Enter', '/forgot_password'],
  185 |   ] as const) {
  186 |     test('LANDING-19 keyboard activates ' + label, async ({ page }) => {
  187 |       await openPage(page);
  188 |       const target = label === 'marketing link' ? page.locator('a[href="/what_is_sca"]:visible')
  189 |         : linkControl(page, navigation[label === 'marketing button' ? 0 : 5]);
  190 |       for (let i = 0; i < 16; i++) {
  191 |         if (await target.evaluate(el => document.activeElement === el)) break;
  192 |         await page.keyboard.press('Tab');
  193 |       }
  194 |       await expect(target).toBeFocused();
  195 |       await follow(page, path, () => page.keyboard.press(key));
  196 |     });
  197 |   }
  198 | 
  199 |   for (const [from, path] of [
  200 |     ['/what_is_sca', '/'],
  201 |     ['/learn_about_us', '/wwh_sca'],
  202 |     ['/learn_about_us', '/faq_sca'],
  203 |     ['/learn_about_us', '/sca_vs_trad'],
  204 |     ['/what_is_sca_price_index', '/sca_mailbox_archive'],
  205 |   ] as const) {
  206 |     test('LANDING-20 onward navigation from ' + from + ' to ' + path, async ({ page }) => {
  207 |       await openPage(page, from);
  208 |       const target = path === '/' ? page.getByRole('button', { name: /Back to ScrapCATapp.com/ })
  209 |         : page.locator('a[href="' + path + '"]:visible');
  210 |       await follow(page, path, () => target.click());
  211 |     });
  212 |   }
  213 | 
  214 |   test('LANDING-21 blank signup stays on the Personal step', async ({ page }, info) => {
  215 |     await openPage(page);
  216 |     await follow(page, '/signup', () => linkControl(page, navigation[3]).click());
  217 |     await page.getByRole('button', { name: 'Next', exact: true }).filter({ visible: true }).click();
  218 | 
  219 |     await expect(page.getByPlaceholder('First Name', { exact: true })).toBeVisible();
  220 |     await expect(page.getByPlaceholder('Business Name', { exact: true })).toBeHidden();
  221 |     const feedback = await page.locator('[role="alert"]:visible, .invalid-feedback:visible').allTextContents();
  222 |     if (feedback.length) await info.attach('signup-feedback', { body: feedback.join('\n'), contentType: 'text/plain' });
  223 |   });
  224 | 
  225 |   test('LANDING-22 recovery entry form', async ({ page }) => {
  226 |     await openPage(page);
  227 |     await follow(page, '/forgot_password', () => linkControl(page, navigation[5]).click());
  228 | 
  229 |     await expect(page.getByPlaceholder('Enter your Email Address Here!', { exact: true })).toBeVisible();
  230 |     await expect(page.locator('input#submit-button-forgot[type="submit"]')).toBeVisible();
  231 |   });
  232 | 
  233 |   test('LANDING-22 contact entry form', async ({ page }) => {
  234 |     await openPage(page);
  235 |     await follow(page, '/contact-us', () => linkControl(page, navigation[6]).click());
  236 | 
  237 |     for (const placeholder of ['First Name', 'Last Name', 'Business Name', 'Phone Number', 'Email Address']) {
  238 |       await expect(page.getByPlaceholder(placeholder, { exact: true })).toBeVisible();
  239 |     }
  240 |     await expect(page.getByPlaceholder(/Enter Message Here/)).toBeVisible();
  241 |     await expect(page.getByRole('button', { name: 'Submit Message', exact: true })).toBeVisible();
  242 |   });
  243 | });
  244 | 
  245 | test('LANDING-15 browser smoke: homepage and animation', { tag: '@browser-smoke' }, async ({ page }) => {
  246 |   await page.setViewportSize({ width: 1280, height: 720 });
  247 |   await openPage(page);
  248 |   await expect(login(page)).toBeVisible();
  249 |   await follow(page, navigation[0].path, () => linkControl(page, navigation[0]).click());
  250 | 
  251 |   await checkPlayback(page.locator('video'));
  252 | });
  253 | 
```