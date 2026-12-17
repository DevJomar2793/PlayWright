# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboard.spec.ts >> CDB-DASH-11 desktop layout logo and media inventory
- Location: tests/cdb/dashboard/dashboard.spec.ts:285:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - alert [ref=f1e2]
  - complementary [ref=f1e3]:
    - link "SCA Contact Database dashboard" [ref=f1e5] [cursor=pointer]:
      - /url: ""
      - generic [ref=f1e7]:
        - strong [ref=f1e8]: SCA
        - generic [ref=f1e9]: Contact Database
    - generic [ref=f1e10]: WORKSPACE
    - navigation "Main navigation" [ref=f1e11]:
      - link "Dashboard" [ref=f1e12] [cursor=pointer]:
        - /url: ""
      - link "Attendees" [ref=f1e19] [cursor=pointer]:
        - /url: /contacts
      - link "Companies" [ref=f1e24] [cursor=pointer]:
        - /url: /companies
      - link "Tradeshows" [ref=f1e29] [cursor=pointer]:
        - /url: /tradeshows
      - link "Users" [ref=f1e32] [cursor=pointer]:
        - /url: /users
      - link "Templates" [ref=f1e45] [cursor=pointer]:
        - /url: /templates
      - button "Email Campaigns" [ref=f1e50] [cursor=pointer]
      - link "Authorization" [ref=f1e57] [cursor=pointer]:
        - /url: /authorization
      - link "Media Library" [ref=f1e61] [cursor=pointer]:
        - /url: /media-library
  - main [ref=f1e67]:
    - generic [ref=f1e68]:
      - generic [ref=f1e69]:
        - text: Workspace
        - generic [ref=f1e72]: Dashboard
      - button "Admin account menu" [ref=f1e74] [cursor=pointer]:
        - generic [aria-hidden] [ref=f1e75]: A
        - generic [ref=f1e76]: Admin
    - generic [ref=f1e79]:
      - generic [ref=f1e80]:
        - generic [ref=f1e81]:
          - generic [ref=f1e82]: WORKSPACE OVERVIEW
          - heading "Dashboard" [level=1] [ref=f1e83]
          - paragraph [ref=f1e84]: Your attendees, designs, and email activity at a glance.
        - link "Compose email" [ref=f1e85] [cursor=pointer]:
          - /url: /send-mail?view=compose
      - generic [ref=f1e88]:
        - generic [ref=f1e89]: Thursday, December 17
        - group "Activity period" [ref=f1e92]:
          - button "Last 7 days" [pressed] [ref=f1e93] [cursor=pointer]
          - button "Last 30 days" [ref=f1e94] [cursor=pointer]
      - generic "Workspace statistics" [ref=f1e95]:
        - link "Total attendees 69 Explore your attendee list" [ref=f1e96] [cursor=pointer]:
          - /url: /contacts
          - generic [ref=f1e97]: Total attendees
          - strong [ref=f1e104]: "69"
          - paragraph [ref=f1e105]: Explore your attendee list
        - link "Saved templates 10 Pick up where you left off" [ref=f1e109] [cursor=pointer]:
          - /url: /templates
          - generic [ref=f1e110]: Saved templates
          - strong [ref=f1e116]: "10"
          - paragraph [ref=f1e117]: Pick up where you left off
        - button "Emails sent 0 Sent copies in the last 7 days" [ref=f1e121] [cursor=pointer]:
          - generic [ref=f1e122]: Emails sent
          - strong [ref=f1e128]: "0"
          - paragraph [ref=f1e129]: Sent copies in the last 7 days
        - button "Needs attention 0 Failed copies awaiting a retry" [ref=f1e133] [cursor=pointer]:
          - generic [ref=f1e134]: Needs attention
          - strong [ref=f1e139]: "0"
          - paragraph [ref=f1e140]: Failed copies awaiting a retry
      - generic [ref=f1e144]:
        - generic [ref=f1e145]:
          - region "Email activity" [ref=f1e146]:
            - generic [ref=f1e147]:
              - generic [ref=f1e148]:
                - heading "Email activity" [level=2] [ref=f1e149]
                - paragraph [ref=f1e150]: Daily sending activity over the last 7 days.
              - generic [ref=f1e151]: 0 sends
            - generic "Daily email activity" [ref=f1e152]:
              - generic [ref=f1e153]:
                - generic [ref=f1e154]: Thu, Dec 17
                - strong [ref=f1e155]: 0 sent 0 failed
              - generic [ref=f1e158]:
                - generic [aria-hidden] [ref=f1e159]:
                  - generic [ref=f1e160]: "4"
                  - generic [ref=f1e161]: "3"
                  - generic [ref=f1e162]: "2"
                  - generic [ref=f1e163]: "1"
                  - generic [ref=f1e164]: "0"
                - generic [ref=f1e165]:
                  - generic [ref=f1e166]:
                    - 'button "Fri, Dec 11: 0 sent, 0 failed" [ref=f1e167] [cursor=pointer]':
                      - generic [aria-hidden] [ref=f1e169]: Fri
                    - 'button "Sat, Dec 12: 0 sent, 0 failed" [ref=f1e170] [cursor=pointer]':
                      - generic [aria-hidden] [ref=f1e172]: Sat
                    - 'button "Sun, Dec 13: 0 sent, 0 failed" [ref=f1e173] [cursor=pointer]':
                      - generic [aria-hidden] [ref=f1e175]: Sun
                    - 'button "Mon, Dec 14: 0 sent, 0 failed" [ref=f1e176] [cursor=pointer]':
                      - generic [aria-hidden] [ref=f1e178]: Mon
                    - 'button "Tue, Dec 15: 0 sent, 0 failed" [ref=f1e179] [cursor=pointer]':
                      - generic [aria-hidden] [ref=f1e181]: Tue
                    - 'button "Wed, Dec 16: 0 sent, 0 failed" [ref=f1e182] [cursor=pointer]':
                      - generic [aria-hidden] [ref=f1e184]: Wed
                    - 'button "Thu, Dec 17: 0 sent, 0 failed" [ref=f1e185] [cursor=pointer]':
                      - generic [aria-hidden] [ref=f1e187]: Thu
                  - generic:
                    - strong: No sends in this period
                    - generic: Your email activity will appear here.
              - paragraph [ref=f1e188]: Click a day to filter recent sends. Sent counts are copies accepted by your SMTP server.
            - generic [ref=f1e189]:
              - generic [ref=f1e190]: 0 sent copies
              - generic [ref=f1e192]: 0 failed attempts
          - region "Recent sends 0" [ref=f1e194]:
            - generic [ref=f1e195]:
              - generic [ref=f1e196]:
                - heading "Recent sends 0" [level=2] [ref=f1e197]
                - paragraph [ref=f1e198]: Review your messages and their sending results.
              - link "View campaigns" [ref=f1e199] [cursor=pointer]:
                - /url: /send-mail
            - generic [ref=f1e203]:
              - textbox "Search recent sends" [ref=f1e208]:
                - /placeholder: Search messages or templates…
              - combobox "Filter sends by status" [ref=f1e209]:
                - option "All statuses" [selected]
                - option "Sent"
                - option "Needs attention"
            - generic [ref=f1e210]:
              - heading "No email activity yet" [level=3] [ref=f1e215]
              - paragraph [ref=f1e216]: Compose your first email and follow its progress here.
              - link "Compose an email" [ref=f1e217] [cursor=pointer]:
                - /url: /send-mail?view=compose
        - complementary "Workspace shortcuts" [ref=f1e220]:
          - region "Sender account" [ref=f1e221]:
            - heading "Sender account" [level=2] [ref=f1e223]
            - generic [ref=f1e227]: Configured
            - heading "Your sender account" [level=3] [ref=f1e230]
            - paragraph [ref=f1e231]: christophetrdente1@gmail.com
            - generic [ref=f1e232]:
              - generic [ref=f1e233]: Connection verified
              - generic [ref=f1e237]: smtp.gmail.com
            - link "Manage authorization" [ref=f1e238] [cursor=pointer]:
              - /url: /authorization
          - region "Quick actions" [ref=f1e241]:
            - heading "Quick actions" [level=2] [ref=f1e243]
            - link "Write an email Start fresh or use a template" [ref=f1e247] [cursor=pointer]:
              - /url: /send-mail?view=compose
              - generic [ref=f1e251]:
                - strong [ref=f1e252]: Write an email
                - generic [ref=f1e253]: Start fresh or use a template
            - link "Create a template Build your next email design" [ref=f1e256] [cursor=pointer]:
              - /url: /templates?create=1
              - generic [ref=f1e261]:
                - strong [ref=f1e262]: Create a template
                - generic [ref=f1e263]: Build your next email design
            - link "Browse your images Upload and manage your media" [ref=f1e266] [cursor=pointer]:
              - /url: /media-library
              - generic [ref=f1e273]:
                - strong [ref=f1e274]: Browse your images
                - generic [ref=f1e275]: Upload and manage your media
          - region "Recent templates" [ref=f1e278]:
            - generic [ref=f1e279]:
              - heading "Recent templates" [level=2] [ref=f1e280]
              - link "View all templates" [ref=f1e281] [cursor=pointer]:
                - /url: /templates
            - generic [ref=f1e285]:
              - generic [ref=f1e286]:
                - link "QA Template POST 1796980942465 a59b134e Edited Dec 11, 2026" [ref=f1e287] [cursor=pointer]:
                  - /url: /templates/b3bd9818-72ba-440b-b7f4-25fe94441f41/edit
                  - generic [ref=f1e292]:
                    - strong [ref=f1e293]: QA Template POST 1796980942465 a59b134e
                    - generic [ref=f1e294]: Edited Dec 11, 2026
                - link "Use template QA Template POST 1796980942465 a59b134e" [ref=f1e295] [cursor=pointer]:
                  - /url: /send-mail?template=b3bd9818-72ba-440b-b7f4-25fe94441f41
              - generic [ref=f1e299]:
                - link "QA Template POST 1796980907830 11478dc2 Edited Dec 11, 2026" [ref=f1e300] [cursor=pointer]:
                  - /url: /templates/16bf1313-d2de-48d5-8c14-0a670b3ce549/edit
                  - generic [ref=f1e305]:
                    - strong [ref=f1e306]: QA Template POST 1796980907830 11478dc2
                    - generic [ref=f1e307]: Edited Dec 11, 2026
                - link "Use template QA Template POST 1796980907830 11478dc2" [ref=f1e308] [cursor=pointer]:
                  - /url: /send-mail?template=16bf1313-d2de-48d5-8c14-0a670b3ce549
              - generic [ref=f1e312]:
                - link "QA Template POST 1796980498325 309451dd Edited Dec 11, 2026" [ref=f1e313] [cursor=pointer]:
                  - /url: /templates/b7acdce0-ef5c-41cd-8375-04d3fcfa2af9/edit
                  - generic [ref=f1e318]:
                    - strong [ref=f1e319]: QA Template POST 1796980498325 309451dd
                    - generic [ref=f1e320]: Edited Dec 11, 2026
                - link "Use template QA Template POST 1796980498325 309451dd" [ref=f1e321] [cursor=pointer]:
                  - /url: /send-mail?template=b7acdce0-ef5c-41cd-8375-04d3fcfa2af9
      - status [ref=f1e325]: Updated 2:14 PM
```

# Test source

```ts
  202 |   await expect(recent(page).getByRole('heading', { name: 'No email activity yet' })).toBeVisible();
  203 | });
  204 | 
  205 | test('CDB-DASH-07 recent-send search and clear filters', async ({ page }) => {
  206 |   await openEmptyOutbox(page);
  207 |   const mutations: string[] = [];
  208 |   page.on('request', request => {
  209 |     if (/^(POST|PUT|PATCH|DELETE)$/.test(request.method()) && new URL(request.url()).pathname.startsWith('/api/'))
  210 |       mutations.push(request.method());
  211 |   });
  212 |   await search(page).fill('qa-unmatched-dashboard-query');
  213 |   await expect(recent(page).getByRole('heading', { name: 'No matching sends' })).toBeVisible();
  214 |   await recent(page).getByRole('button', { name: 'Clear filters' }).click();
  215 |   await expect(search(page)).toHaveValue('');
  216 |   await expect(recent(page).getByRole('heading', { name: 'No email activity yet' })).toBeVisible();
  217 |   expect(mutations).toEqual([]);
  218 | });
  219 | 
  220 | test('CDB-DASH-08 recent-send status and summary card filters', async ({ page }) => {
  221 |   await openEmptyOutbox(page);
  222 |   await expect(status(page).locator('option')).toHaveText(['All statuses', 'Sent', 'Needs attention']);
  223 |   await status(page).selectOption({ label: 'Sent' });
  224 |   await expect(status(page).locator('option:checked')).toHaveText('Sent');
  225 |   await expect(page.getByRole('button', { name: /Emails sent/ })).toHaveAttribute('aria-pressed', 'true');
  226 |   await expect(recent(page).getByRole('heading', { name: 'No matching sends' })).toBeVisible();
  227 |   await recent(page).getByRole('button', { name: 'Clear filters' }).click();
  228 |   await expect(status(page).locator('option:checked')).toHaveText('All statuses');
  229 |   await page.getByRole('button', { name: /Needs attention/ }).click();
  230 |   await expect(status(page).locator('option:checked')).toHaveText('Needs attention');
  231 |   await expect(page.getByRole('button', { name: /Needs attention/ })).toHaveAttribute('aria-pressed', 'true');
  232 |   await expect(recent(page).getByRole('heading', { name: 'No matching sends' })).toBeVisible();
  233 |   await recent(page).getByRole('button', { name: 'Clear filters' }).click();
  234 |   await expect(status(page).locator('option:checked')).toHaveText('All statuses');
  235 |   await expect(recent(page).getByRole('heading', { name: 'No email activity yet' })).toBeVisible();
  236 | });
  237 | 
  238 | test('CDB-DASH-09 sender status agrees with API', async ({ page }) => {
  239 |   await signIn(page);
  240 |   const senderPromise = page.waitForResponse(response => endpoint(response, '/api/sender'));
  241 |   await page.goto(target('/dashboard'));
  242 |   const response = await senderPromise;
  243 |   expect(response.status()).toBe(200);
  244 |   const sender = await response.json();
  245 |   expect(typeof sender.configured).toBe('boolean');
  246 |   test.skip(!sender.configured, 'Blocked: unconfigured sender UI requires exploration.');
  247 |   const section = page.getByRole('region', { name: 'Sender account' });
  248 |   await expect(section).toContainText('Configured');
  249 |   await expect(section).toContainText('Connection verified');
  250 |   await expect(section.getByRole('link', { name: 'Manage authorization' }))
  251 |     .toHaveAttribute('href', '/authorization');
  252 | });
  253 | 
  254 | test('CDB-DASH-10 quick actions and recent templates', async ({ page }) => {
  255 |   await signIn(page);
  256 |   const templatesPromise = page.waitForResponse(response => endpoint(response, '/api/templates'));
  257 |   await page.goto(target('/dashboard'));
  258 |   const response = await templatesPromise;
  259 |   expect(response.status()).toBe(200);
  260 |   const templates = await response.json();
  261 |   expect(Array.isArray(templates)).toBe(true);
  262 |   test.skip(templates.length === 0, 'Blocked: empty-template presentation requires exploration.');
  263 |   const quick = page.getByRole('region', { name: 'Quick actions' });
  264 |   for (const [name, href] of [
  265 |     ['Write an email', '/send-mail?view=compose'], ['Create a template', '/templates?create=1'],
  266 |     ['Browse your images', '/media-library'],
  267 |   ]) await expect(quick.getByRole('link', { name: new RegExp(name) })).toHaveAttribute('href', href);
  268 |   const recentTemplates = page.getByRole('region', { name: 'Recent templates' });
  269 |   await expect(recentTemplates.getByRole('link', { name: 'View all templates' })).toHaveAttribute('href', '/templates');
  270 |   const editLinks = recentTemplates.locator('a[href^="/templates/"][href$="/edit"]');
  271 |   const useLinks = recentTemplates.locator('a[href^="/send-mail?template="]');
  272 |   const editCount = await editLinks.count();
  273 |   expect(editCount).toBeGreaterThan(0);
  274 |   expect(editCount).toBeLessThanOrEqual(templates.length);
  275 |   expect(await useLinks.count()).toBe(editCount);
  276 |   for (let index = 0; index < editCount; index++) {
  277 |     const edit = await editLinks.nth(index).getAttribute('href');
  278 |     const use = await useLinks.nth(index).getAttribute('href');
  279 |     const id = edit?.match(/^\/templates\/([^/]+)\/edit$/)?.[1];
  280 |     expect(Boolean(id)).toBe(true);
  281 |     expect(Boolean(use && new URL(use, base!).searchParams.get('template') === id)).toBe(true);
  282 |   }
  283 | });
  284 | 
  285 | test('CDB-DASH-11 desktop layout logo and media inventory', async ({ page }) => {
  286 |   await openDashboard(page);
  287 |   for (const viewport of [{ width: 1442, height: 893 }, { width: 1280, height: 800 }]) {
  288 |     await page.setViewportSize(viewport);
  289 |     await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
  290 |     const layout = await page.evaluate(() => {
  291 |       const headings = ['Email activity', 'Recent sends', 'Sender account', 'Quick actions', 'Recent templates'];
  292 |       return {
  293 |         noHorizontalOverflow: document.documentElement.scrollWidth <= innerWidth,
  294 |         sectionsInView: headings.every(name => {
  295 |           const heading = [...document.querySelectorAll('h2')].find(element => element.textContent?.startsWith(name));
  296 |           const box = heading?.closest('section')?.getBoundingClientRect();
  297 |           return Boolean(box && box.width > 0 && box.left >= 0 && box.right <= innerWidth);
  298 |         }),
  299 |       };
  300 |     });
  301 |     expect(layout.noHorizontalOverflow).toBe(true);
> 302 |     expect(layout.sectionsInView).toBe(true);
      |                                   ^ Error: expect(received).toBe(expected) // Object.is equality
  303 |     const logo = page.getByRole('link', { name: 'SCA Contact Database dashboard' }).locator('img:visible');
  304 |     await expect(logo).toHaveCount(1);
  305 |     expect(await logo.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0 && image.naturalHeight > 0)).toBe(true);
  306 |     expect(await logo.evaluate((image: HTMLImageElement) => {
  307 |       const box = image.getBoundingClientRect();
  308 |       return Math.abs(box.width / box.height - image.naturalWidth / image.naturalHeight) < 0.02;
  309 |     })).toBe(true);
  310 |   }
  311 |   await expect(page.locator('video,audio,iframe,embed,object')).toHaveCount(0);
  312 | });
  313 | 
  314 | test('CDB-DASH-12 dashboard requests and browser diagnostics', async ({ page }) => {
  315 |   const pageErrors: string[] = [];
  316 |   const consoleErrors: string[] = [];
  317 |   const failedRequests: string[] = [];
  318 |   page.on('pageerror', error => pageErrors.push(error.name));
  319 |   page.on('console', message => { if (message.type() === 'error') consoleErrors.push('console error'); });
  320 |   page.on('requestfailed', request => {
  321 |     const failure = request.failure()?.errorText ?? '';
  322 |     if (/abort|cancel/i.test(failure)) return;
  323 |     if (new URL(request.url()).pathname.startsWith('/api/')) failedRequests.push(new URL(request.url()).pathname);
  324 |   });
  325 |   await signIn(page);
  326 |   const paths = ['/api/session', '/api/contacts', '/api/templates', '/api/mail/outbox', '/api/sender'];
  327 |   const responses = paths.map(pathname => page.waitForResponse(response => endpoint(response, pathname)));
  328 |   await page.goto(target('/dashboard'));
  329 |   for (const promise of responses) expect((await promise).status()).toBe(200);
  330 |   await page.getByRole('button', { name: 'Last 30 days' }).click();
  331 |   await search(page).fill('qa-unmatched-dashboard-query');
  332 |   await expect(recent(page).getByRole('heading', { name: 'No matching sends' })).toBeVisible();
  333 |   expect(pageErrors).toEqual([]);
  334 |   expect(consoleErrors).toEqual([]);
  335 |   expect(failedRequests).toEqual([]);
  336 | });
  337 | 
```