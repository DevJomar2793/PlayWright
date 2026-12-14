# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: landing.spec.ts >> Desktop and viewport layout >> LANDING-12 blank login gives required-field feedback without sign-in
- Location: projects/sca/tests/landing.spec.ts:140:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('#logRes')
Expected: "Username & Password Required!"
Received: ""
Timeout:  5000ms

Call log:
  - Expect "toHaveText" locator('#logRes') with timeout 5000ms
  - waiting for locator('#logRes')
    14 × locator resolved to <div id="logRes" class="col-12 p-0 m-0"></div>
       - unexpected value ""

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
          - button "Log in " [active] [ref=e111] [cursor=pointer]:
            - text: Log in
            - generic [ref=e112]: 
```

# Test source

```ts
  61  |     authorized = new URL(baseURL ?? '').href === expectedURL;
  62  |   } catch {
  63  |     // Keep rejected environment values out of test output.
  64  |   }
  65  |   test.skip(!authorized, 'Blocked: SCA_BASE_URL must identify the authorized SCA test homepage.');
  66  | });
  67  | 
  68  | test.describe('Desktop and viewport layout', () => {
  69  |   test.use({ viewport: desktop });
  70  | 
  71  |   test('LANDING-01 desktop homepage and masked sales total', async ({ page }) => {
  72  |     await openPage(page);
  73  | 
  74  |     await expect(page).toHaveTitle('Welcome to ScrapCATapp.com! - Homepage');
  75  |     await expect(page.getByText('The Premier Online Auction Marketplace', { exact: true })).toBeVisible();
  76  |     for (const entry of navigation.slice(0, 4)) await expect(linkControl(page, entry)).toBeVisible();
  77  |     for (const metal of metals) await expect(page.getByText(metal, { exact: true })).toBeVisible();
  78  |     await expect(page.getByRole('heading', { name: 'ScrapCATapp Marketplace Sales to Date' })).toBeVisible();
  79  |     await expect(mask(page)).toBeVisible();
  80  |     for (const control of [username(page), password(page), login(page)]) await expect(control).toBeVisible();
  81  |     const image = page.getByRole('img', { name: 'Auctions Work!', exact: true });
  82  |     await expect(image).toBeVisible();
  83  |     await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  84  |   });
  85  | 
  86  |   test('LANDING-02 narrow homepage fits the viewport', { tag: '@mobile' }, async ({ page }) => {
  87  |     await page.setViewportSize({ width: 390, height: 844 });
  88  |     await openPage(page);
  89  | 
  90  |     for (const control of [linkControl(page, navigation[3]), username(page), password(page), login(page),
  91  |       linkControl(page, navigation[5]), linkControl(page, navigation[6]), mask(page)]) {
  92  |       await expect(control).toBeVisible();
  93  |     }
  94  |     await expect.poll(() => page.evaluate(() =>
  95  |       document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  96  |   });
  97  | 
  98  |   test('LANDING-03 live quotes show a dollar amount for each metal', async ({ page }) => {
  99  |     const [response] = await Promise.all([
  100 |       page.waitForResponse(r => new URL(r.url()).pathname === '/api/v4/pgm_logs/'
  101 |         && r.request().method() === 'GET'),
  102 |       openPage(page),
  103 |     ]);
  104 | 
  105 |     expect(response.status()).toBe(200);
  106 |     for (const metal of metals) {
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
> 161 |       await expect(feedback).toHaveText(blankFeedback);
      |                              ^ Error: expect(locator).toHaveText(expected) failed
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
  207 |       await expect(target).toBeFocused();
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
```