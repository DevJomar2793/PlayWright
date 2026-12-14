# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: landing.spec.ts >> Desktop and viewport layout >> LANDING-20 onward navigation from /what_is_sca_price_index to /sca_mailbox_archive
- Location: projects/sca/tests/landing.spec.ts:219:5

# Error details

```
Error: locator.click: Error: strict mode violation: locator('a[href="/sca_mailbox_archive"]:visible') resolved to 2 elements:
    1) <a href="/sca_mailbox_archive" class="nav-link px-md-0 py-lg-2 px-lg-3">…</a> aka getByRole('list').getByRole('link', { name: 'View the ScrapCATapp Mailbox' })
    2) <a href="/sca_mailbox_archive">…</a> aka getByRole('link', { name: 'View the ScrapCATapp Mailbox' }).nth(1)

Call log:
  - waiting for locator('a[href="/sca_mailbox_archive"]:visible')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic: 
  - generic [ref=e4]:
    - list [ref=e6]:
      - listitem [ref=e7]:
        - link "Home" [ref=e8]:
          - /url: /
      - listitem [ref=e9]:
        - link "View/Subscribe to the Converter Price Index" [ref=e10]:
          - /url: https://view_pdf/
          - text: View/Subscribe to theConverter Price Index
      - listitem [ref=e11]:
        - link "Sign Up to Be a Buyer or Seller" [ref=e12]:
          - /url: /signup
          - text: Sign Up to Be aBuyer or Seller
      - listitem [ref=e13]:
        - link "Learn More About ScrapCATapp.com" [ref=e14]:
          - /url: /learn_about_us
          - text: Learn More AboutScrapCATapp.com
      - listitem [ref=e15]:
        - link "View the ScrapCATapp Mailbox Archive" [ref=e16]:
          - /url: /sca_mailbox_archive
          - text: View the ScrapCATappMailbox Archive
      - listitem [ref=e17]:
        - link "Contact Us" [ref=e18]:
          - /url: /contact-us
    - text: 
  - generic [ref=e20]:
    - generic [ref=e21]:
      - generic [ref=e22]:
        - link [ref=e24]:
          - /url: /
        - generic [ref=e25]:
          - link [ref=e26]:
            - /url: https://view_pdf/
            - button "View/Subscribe to the Converter Price Index" [ref=e27]: View/Subscribe to theConverter Price Index
          - link [ref=e28]:
            - /url: /sca_mailbox_archive
            - button "View the ScrapCATapp Mailbox Archive" [ref=e29]: View the ScrapCATappMailbox Archive
          - link [ref=e30]:
            - /url: /signup
            - button "Sign-Up to be a Buyer or Seller" [ref=e31]
          - link [ref=e32]:
            - /url: /auctions-work
            - button "Learn More About ScrapCATapp.com" [ref=e33]: Learn More AboutScrapCATapp.com
          - link [ref=e34]:
            - /url: /
            - button "Back to ScrapCATapp.com" [ref=e35]: Back toScrapCATapp.com
      - generic [ref=e36]:
        - paragraph [ref=e37]: What is the Scrap Catalytic Converter Price Index?
        - generic [ref=e38]:
          - paragraph [ref=e41]:
            - generic [ref=e42]: “What is the Scrap Catalytic Converter Price Index?”
          - paragraph [ref=e44]:
            - text: The
            - generic [ref=e45]: ScrapCATapp Scrap Catalytic Converter Price Index
            - text: is a report published by ScrapCATapp.com. The
            - generic [ref=e46]: Index
            - text: is created monthly by compiling the sales data from our online Converter Auction Marketplace and market prices of the Platinum Group Metals (PGMs). Scrap catalytic converters Sellers find this information valuable as they use it to benchmark their own scrap catalytic converter sales.
          - paragraph [ref=e47]:
            - text: The Converter Price Index provides the
            - generic [ref=e48]: exact range of the prices paid by Buyers
            - text: for scrap catalytic converters. These are prices received by our Sellers, during the specific month, for the converters they posted for sale on our Marketplace. In a simple to read graph, you can see what yards just like you are selling their converters for every month!
          - paragraph [ref=e50]:
            - text: You do not need to sign up to be a ScrapCATapp User, nor post your Units on the ScrapCATapp auction marketplace to receive this monthly report. We have committed to helping the industry and provide this information
            - generic [ref=e51]: FREE OF CHARGE
            - text: to anyone that can use it as a powerful tool for their business.
          - paragraph [ref=e53]:
            - text: The ScrapCATapp Converter Price Index focuses on
            - generic [ref=e54]: "two key numbers:"
          - paragraph [ref=e56]:
            - generic [ref=e57]: "#1."
            - text: The ScrapCATapp Converter Price Index discloses the
            - generic [ref=e59]: Average Price per Full Unit
            - text: that ScrapCATapp Sellers received for
            - generic [ref=e60]: ALL
            - text: the scrap catalytic converters they sold during the specific month of the Index.
          - paragraph [ref=e63]:
            - text: (
            - generic [ref=e64]: "NOTE:"
            - text: This average number is for
            - generic [ref=e66]: ALL
            - text: Units, and includes standard percentages of aftermarket, stainless steel/metal, and bead/pancakes units.)
          - paragraph [ref=e69]:
            - generic [ref=e70]: "#2."
            - text: The ScrapCATapp Converter Price Index also presents the
            - generic [ref=e72]: Platinum Group Metal (PGM) price ranges
            - text: during the same month of the Index. By comparing the Platinum Group Metal prices with the actual prices received by Seller’s for LOTs sold during that specific month, Sellers can see how pricing trends and/or understand the high/low converter pricing they are receiving.
          - paragraph [ref=e73]:
            - text: When you
            - generic [ref=e74]: subscribe
            - text: to the ScrapCATapp Converter Price Index you will receive it directly into your email inbox the second week of every month. Again, there is no charge to be a subscriber to the Index and you do not have to be a registered ScrapCATapp User.
          - paragraph [ref=e76]: Click the Orange View/Subscribe button or click the below link to subscribe to our free monthly publication.
          - paragraph [ref=e77]:
            - link "Click Here to subscribe to the ScrapCATapp Converter Price Index!" [ref=e78]:
              - /url: ""
          - paragraph [ref=e80]:
            - generic [ref=e81]: "A Bit about ScrapCATapp.com and theCatalytic Converter Price Index:"
          - paragraph [ref=e84]: To better educate our ScrapCATapp Sellers and help them make informed decisions, we started publishing the ScrapCATapp Converter Price index on a monthly basis in June 2019.
          - paragraph [ref=e85]:
            - generic [ref=e86]: (The Index is free and if you subscribe, you will receive it directly via email, every month. If you would like to review previous months, please email us, or view the ScrapCATapp Index Archive.)
          - paragraph [ref=e87]: "It is important to Remember:"
          - paragraph [ref=e88]:
            - text: ScrapCATapp is
            - generic [ref=e89]: NOT
            - text: a Converter
            - generic [ref=e91]: Buyer
            - text: ....
          - paragraph [ref=e93]:
            - text: ScrapCATapp is
            - generic [ref=e94]: NOT
            - text: a Converter
            - generic [ref=e96]: Seller
            - text: ....
          - paragraph [ref=e98]:
            - text: ScrapCATapp.com is the
            - generic [ref=e99]: Premier Online Auction Marketplace for the Buying and Selling of Scrap Catalytic Converters.
          - paragraph [ref=e100]: ScrapCATapp’s online auction marketplace creates a fair and level playing field, which encourages multiple Buyers to offer Sellers competitive bids for their scrap catalytic converters, every time they sell!
          - paragraph [ref=e101]:
            - text: "The auctions on ScrapCATapp.com have taught us one thing:"
            - generic [ref=e102]: YOU NEVER KNOW
            - text: what Buyers will pay you for your scrap catalytic converters until you present them with an opportunity to give you a Bid.
          - paragraph [ref=e104]:
            - generic [ref=e105]: Buyers that use ScrapCATapp.com are EAGER to compete for your business!
          - paragraph [ref=e107]:
            - text: The ScrapCATapp Auction Platform gives scrap catalytic converter Sellers
            - generic [ref=e108]: one simple number
            - text: that allows them to make a quick and easy comparison among all the Buyer bids and choose the one bid they like the best.
          - paragraph [ref=e110]:
            - text: ScrapCATapp Sellers do not have to spend time becoming “
            - generic [ref=e111]: Converter Experts
            - text: ” to get the highest value for their Scrap Catalytic Converters.
          - paragraph [ref=e113]:
            - text: By creating a platform where Sellers get offers from multiple Buyers for their converters, the ScrapCATapp Online Auction Marketplace has taken the mystery and confusion out of selling converters and boiled it down to the
            - generic [ref=e114]: one thing
            - text: "that is most important to all Sellers:"
          - paragraph [ref=e116]:
            - generic [ref=e117]: Get the highest possible price for your scrap catalytic converters and do not “leave any money on the table”, every time you sell!
          - paragraph [ref=e118]:
            - link "Click Here to sign up to become a ScrapCATapp Buyer or Seller today!" [ref=e119]:
              - /url: /signup
    - generic [ref=e121]:
      - generic [ref=e123]:
        - heading "We Do NOT Buy. We Do NOT Sell." [level=6] [ref=e124]
        - heading "The Premier Online Auction/Marketplace" [level=6] [ref=e125]:
          - text: The
          - generic [ref=e126]: Premier Online Auction/Marketplace
        - heading "for Scrap Catalytic Converter Sales" [level=6] [ref=e127]
      - generic [ref=e128]: A 85 © 2026
    - generic [ref=e129]:
      - heading "ScrapCATapp Marketplace Sales to Date" [level=6] [ref=e130]
      - heading "$ **,***,***" [level=3] [ref=e131]
      - heading "SINCE 2017" [level=6] [ref=e132]
```

# Test source

```ts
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
> 223 |       await follow(page, path, () => target.click());
      |                                             ^ Error: locator.click: Error: strict mode violation: locator('a[href="/sca_mailbox_archive"]:visible') resolved to 2 elements:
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
  308 | 
  309 | // LANDING-23 is a separate manual check on physical iPhone and Android devices.
  310 | 
```