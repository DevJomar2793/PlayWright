# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: landing.spec.ts >> Desktop and viewport layout >> LANDING-19 keyboard activates marketing button
- Location: projects/sca/tests/landing.spec.ts:199:5

# Error details

```
Error: expect(locator).toBeFocused() failed

Locator:  getByRole('button', { name: /See How.*ScrapCATapp Works/i }).visible()
Expected: focused
Received: inactive
Timeout:  5000ms

Call log:
  - Expect "toBeFocused" getByRole('button', { name: /See How.*ScrapCATapp Works/i }).visible() with timeout 5000ms
  - waiting for getByRole('button', { name: /See How.*ScrapCATapp Works/i }).visible()
    14 × locator resolved to <button type="button" class="btn btn-sm btn-xs align-middle btn_what text-black m-1 py-1 homepage-btns">…</button>
       - unexpected value "inactive"

```

```yaml
- button "See How ScrapCATapp Works!":
  - img
  - text: See How ScrapCATapp Works!
```

# Test source

```ts
  107 |       const label = page.locator('.metal-header').filter({ hasText: new RegExp('^' + metal + '$') });
  108 |       await expect(label).toBeVisible();
  109 |       await expect(label.locator('xpath=following-sibling::*[1]').and(page.locator('.metal-value')))
  110 |         .toHaveText(/^\$\s*\d[\d,]*(?:\.\d{2})?$/);
  111 |     }
  112 |   });
  113 | 
  114 |   for (const entry of navigation) {
  115 |     test('LANDING-' + entry.id + ' homepage navigation to ' + entry.path, async ({ page }) => {
  116 |       await openPage(page);
  117 |       await follow(page, entry.path, () => linkControl(page, entry).click());
  118 |     });
  119 |   }
  120 | 
  121 |   for (const width of [1440, 768, 390]) {
  122 |     test('LANDING-11 visible link and button inventory at ' + width + 'px', {
  123 |       tag: width === 390 ? '@mobile' : [],
  124 |     }, async ({ page }) => {
  125 |       await page.setViewportSize({ width, height: 900 });
  126 |       await openPage(page);
  127 | 
  128 |       await expect(page.locator('a[href]:visible')).toHaveCount(width === 390 ? 6 : 7);
  129 |       await expect(page.locator('button:visible')).toHaveCount(5);
  130 |       for (const entry of navigation.slice(0, 4)) {
  131 |         const anchor = page.locator('a[href="' + entry.path + '"]:visible').filter({ has: linkControl(page, entry) });
  132 |         await expect(anchor).toBeVisible();
  133 |       }
  134 |       const secondarySignup = linkControl(page, navigation[4]);
  135 |       if (width === 390) await expect(secondarySignup).toBeHidden();
  136 |       else await expect(secondarySignup).toBeVisible();
  137 |     });
  138 |   }
  139 | 
  140 |   test('LANDING-12 blank login gives required-field feedback without sign-in', async ({ page }) => {
  141 |     await openPage(page);
  142 |     const userField = username(page);
  143 |     const passwordField = password(page);
  144 |     const feedback = page.locator('#logRes');
  145 |     await userField.fill('');
  146 |     await passwordField.fill('');
  147 |     await expect(userField).toHaveValue('');
  148 |     await expect(passwordField).toHaveValue('');
  149 | 
  150 |     const requests: string[] = [];
  151 |     const recordSignIn = (request: Request) => {
  152 |       if (request.method() === 'POST' && new URL(request.url()).pathname === '/api/web/signin') {
  153 |         requests.push('sign-in POST');
  154 |       }
  155 |     };
  156 |     page.on('request', recordSignIn);
  157 |     try {
  158 |       await login(page).click();
  159 | 
  160 |       await expect(feedback).toBeVisible();
  161 |       await expect(feedback).toHaveText(blankFeedback);
  162 |       await expect.poll(async () => {
  163 |         const [passwordBox, feedbackBox] = await Promise.all([passwordField.boundingBox(), feedback.boundingBox()]);
  164 |         return !!passwordBox && !!feedbackBox && feedbackBox.y >= passwordBox.y + passwordBox.height;
  165 |       }, { message: 'Validation message is below the password field' }).toBe(true);
  166 |       await expect(page).toHaveURL(expectedURL);
  167 |       await expect(login(page)).toBeVisible();
  168 |       expect(requests).toHaveLength(0);
  169 |     } finally {
  170 |       page.off('request', recordSignIn);
  171 |     }
  172 |   });
  173 | 
  174 |   test('LANDING-13 animation MP4 plays and pauses', async ({ page }) => {
  175 |     await openPage(page);
  176 |     await follow(page, navigation[0].path, () => linkControl(page, navigation[0]).click());
  177 | 
  178 |     const video = page.locator('video');
  179 |     await checkPlayback(video);
  180 |     const mediaURL = new URL(await video.evaluate((el: HTMLVideoElement) => el.currentSrc));
  181 |     expect(mediaURL.hostname).toBe('www.scrapcatapp.com');
  182 |     expect(decodeURIComponent(mediaURL.pathname)).toBe('/videos/1 - What is ScrapCATapp.mp4');
  183 |   });
  184 | 
  185 |   for (const from of ['/what_is_sca', '/learn_about_us']) {
  186 |     test('LANDING-14 video library has no visible player from ' + from, async ({ page }) => {
  187 |       await openPage(page, from);
  188 |       await follow(page, '/learn_about_us_videos', () => library(page).click());
  189 | 
  190 |       await expect(page.locator('video:visible, iframe:visible, embed:visible, object:visible')).toHaveCount(0);
  191 |     });
  192 |   }
  193 | 
  194 |   for (const [label, key, path] of [
  195 |     ['marketing link', 'Enter', '/what_is_sca'],
  196 |     ['marketing button', 'Space', '/what_is_sca'],
  197 |     ['recovery link', 'Enter', '/forgot_password'],
  198 |   ] as const) {
  199 |     test('LANDING-19 keyboard activates ' + label, async ({ page }) => {
  200 |       await openPage(page);
  201 |       const target = label === 'marketing link' ? page.locator('a[href="/what_is_sca"]:visible')
  202 |         : linkControl(page, navigation[label === 'marketing button' ? 0 : 5]);
  203 |       for (let i = 0; i < 16; i++) {
  204 |         if (await target.evaluate(el => document.activeElement === el)) break;
  205 |         await page.keyboard.press('Tab');
  206 |       }
> 207 |       await expect(target).toBeFocused();
      |                            ^ Error: expect(locator).toBeFocused() failed
  208 |       await follow(page, path, () => page.keyboard.press(key));
  209 |     });
  210 |   }
  211 | 
  212 |   for (const [from, path] of [
  213 |     ['/what_is_sca', '/'],
  214 |     ['/learn_about_us', '/wwh_sca'],
  215 |     ['/learn_about_us', '/faq_sca'],
  216 |     ['/learn_about_us', '/sca_vs_trad'],
  217 |     ['/what_is_sca_price_index', '/sca_mailbox_archive'],
  218 |   ] as const) {
  219 |     test('LANDING-20 onward navigation from ' + from + ' to ' + path, async ({ page }) => {
  220 |       await openPage(page, from);
  221 |       const target = path === '/' ? page.getByRole('button', { name: /Back to ScrapCATapp.com/ })
  222 |         : page.locator('a[href="' + path + '"]:visible');
  223 |       await follow(page, path, () => target.click());
  224 |     });
  225 |   }
  226 | 
  227 |   test('LANDING-21 blank signup stays on the Personal step', async ({ page }, info) => {
  228 |     await openPage(page);
  229 |     await follow(page, '/signup', () => linkControl(page, navigation[3]).click());
  230 |     await page.getByRole('button', { name: 'Next', exact: true }).filter({ visible: true }).click();
  231 | 
  232 |     await expect(page.getByPlaceholder('First Name', { exact: true })).toBeVisible();
  233 |     await expect(page.getByPlaceholder('Business Name', { exact: true })).toBeHidden();
  234 |     const feedback = await page.locator('[role="alert"]:visible, .invalid-feedback:visible').allTextContents();
  235 |     if (feedback.length) await info.attach('signup-feedback', { body: feedback.join('\n'), contentType: 'text/plain' });
  236 |   });
  237 | 
  238 |   test('LANDING-22 recovery entry form', async ({ page }) => {
  239 |     await openPage(page);
  240 |     await follow(page, '/forgot_password', () => linkControl(page, navigation[5]).click());
  241 | 
  242 |     await expect(page.getByPlaceholder('Enter your Email Address Here!', { exact: true })).toBeVisible();
  243 |     await expect(page.locator('input#submit-button-forgot[type="submit"]')).toBeVisible();
  244 |   });
  245 | 
  246 |   test('LANDING-22 contact entry form', async ({ page }) => {
  247 |     await openPage(page);
  248 |     await follow(page, '/contact-us', () => linkControl(page, navigation[6]).click());
  249 | 
  250 |     for (const placeholder of ['First Name', 'Last Name', 'Business Name', 'Phone Number', 'Email Address']) {
  251 |       await expect(page.getByPlaceholder(placeholder, { exact: true })).toBeVisible();
  252 |     }
  253 |     await expect(page.getByPlaceholder(/Enter Message Here/)).toBeVisible();
  254 |     await expect(page.getByRole('button', { name: 'Submit Message', exact: true })).toBeVisible();
  255 |   });
  256 | });
  257 | 
  258 | test('LANDING-15 browser smoke: homepage and animation', { tag: '@browser-smoke' }, async ({ page }) => {
  259 |   await page.setViewportSize({ width: 1280, height: 720 });
  260 |   await openPage(page);
  261 |   await expect(login(page)).toBeVisible();
  262 |   await follow(page, navigation[0].path, () => linkControl(page, navigation[0]).click());
  263 | 
  264 |   await checkPlayback(page.locator('video'));
  265 | });
  266 | 
  267 | test.describe('Mobile touch', { tag: ['@mobile', '@touch'] }, () => {
  268 |   for (const entry of navigation.filter(entry => entry.id !== '08')) {
  269 |     test('LANDING-16 tap navigates to ' + entry.path, async ({ page }) => {
  270 |       await openPage(page);
  271 |       await follow(page, entry.path, () => linkControl(page, entry).tap());
  272 |     });
  273 |   }
  274 | 
  275 |   test('LANDING-17 tap focuses username and blank login shows feedback', async ({ page }) => {
  276 |     await page.addInitScript(() => {
  277 |       document.addEventListener('touchstart', () => {
  278 |         document.documentElement.setAttribute('data-qa-touch-observed', 'true');
  279 |       }, { once: true });
  280 |     });
  281 |     await openPage(page);
  282 |     await username(page).tap();
  283 |     await expect(username(page)).toBeFocused();
  284 | 
  285 |     await login(page).tap();
  286 | 
  287 |     await expect(page.locator('html')).toHaveAttribute('data-qa-touch-observed', 'true');
  288 |     await expect(page.getByText(blankFeedback, { exact: true })).toBeVisible();
  289 |     await expect(page).toHaveURL(expectedURL);
  290 |   });
  291 | 
  292 |   test('LANDING-18 upward touch gesture scrolls the homepage', { tag: '@cdp-touch' }, async ({ page, context }) => {
  293 |     await openPage(page);
  294 |     const start = await page.evaluate(() => window.scrollY);
  295 |     const cdp = await context.newCDPSession(page);
  296 |     try {
  297 |       await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 180, y: 650 }] });
  298 |       for (const y of [580, 500, 410, 330, 260]) {
  299 |         await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 180, y }] });
  300 |       }
  301 |       await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  302 |       await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(start);
  303 |     } finally {
  304 |       await cdp.detach();
  305 |     }
  306 |   });
  307 | });
```