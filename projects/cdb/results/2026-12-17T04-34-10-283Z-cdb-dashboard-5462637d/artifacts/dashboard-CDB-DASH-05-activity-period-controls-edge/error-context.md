# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboard.spec.ts >> CDB-DASH-05 activity period controls
- Location: tests/cdb/dashboard/dashboard.spec.ts:143:1

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator: getByRole('button', { name: 'Last 7 days' })
Expected: "true"
Error: strict mode violation: getByRole('button', { name: 'Last 7 days' }) resolved to 2 elements:
    1) <button type="button" aria-pressed="true">Last 7 days</button> aka getByRole('button', { name: 'Last 7 days', exact: true })
    2) <button type="button" aria-pressed="false" class="dashboard-stat ">…</button> aka getByRole('button', { name: 'Emails sent 0 Sent copies in' })

Call log:
  - Expect "toHaveAttribute" getByRole('button', { name: 'Last 7 days' }) with timeout 60000ms
  - waiting for getByRole('button', { name: 'Last 7 days' })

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
      - status [ref=f1e325]: Updated 12:35 PM
```

# Test source

```ts
  47  |     'Blocked: missing', ...(!username ? ['CDB_USERNAME'] : []), ...(!password ? ['CDB_PASSWORD'] : []),
  48  |   ].join(' '));
  49  | }
  50  | 
  51  | async function signIn(page: Page) {
  52  |   requireCredentials();
  53  |   await page.goto('/login');
  54  |   await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  55  |   await page.getByLabel('Email address', { exact: true }).fill(username!);
  56  |   await page.getByLabel('Password', { exact: true }).fill(password!);
  57  |   const responsePromise = page.waitForResponse(response =>
  58  |     response.request().method() === 'POST' && new URL(response.url()).pathname === '/api/session/login');
  59  |   await page.getByRole('button', { name: 'Log in', exact: true }).click();
  60  |   expect((await responsePromise).status()).toBe(200);
  61  |   await expect(page).toHaveURL(new URL('/dashboard', configuredBase!).href);
  62  | }
  63  | 
  64  | async function openDashboard(page: Page) {
  65  |   await signIn(page);
  66  |   const response = await page.goto('/dashboard');
  67  |   expect(response?.status()).toBe(200);
  68  |   await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
  69  | }
  70  | 
  71  | function activity(page: Page) { return page.locator('main section').filter({ has: page.getByRole('heading', { name: 'Email activity' }) }); }
  72  | function recent(page: Page) { return page.locator('main section').filter({ has: page.getByRole('heading', { name: /Recent sends/ }) }); }
  73  | function status(page: Page) { return page.getByLabel('Filter sends by status'); }
  74  | function search(page: Page) { return page.getByRole('textbox', { name: 'Search recent sends' }); }
  75  | 
  76  | test('CDB-DASH-01 signed-out dashboard redirects to login', async ({ page }) => {
  77  |   await page.goto('/dashboard');
  78  |   await expect(page).toHaveURL(new URL('/login', configuredBase!).href);
  79  |   await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  80  |   await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toHaveCount(0);
  81  | });
  82  | 
  83  | test('CDB-DASH-02 dashboard shell and navigation', async ({ page }) => {
  84  |   await openDashboard(page);
  85  |   await expect(page).toHaveTitle('SCA Contact Database');
  86  |   const nav = page.getByRole('navigation', { name: 'Main navigation' });
  87  |   await expect(nav.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('aria-current', 'page');
  88  |   await expect(page.getByRole('link', { name: 'SCA Contact Database dashboard' })).toHaveAttribute('href', '/dashboard');
  89  |   for (const [name, href] of [
  90  |     ['Attendees', '/contacts'], ['Companies', '/companies'], ['Tradeshows', '/tradeshows'],
  91  |     ['Users', '/users'], ['Templates', '/templates'], ['Authorization', '/authorization'],
  92  |     ['Media Library', '/media-library'],
  93  |   ]) await expect(nav.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  94  | });
  95  | 
  96  | test('CDB-DASH-03 campaign section and account menu', async ({ page }) => {
  97  |   await openDashboard(page);
  98  |   const campaigns = page.getByRole('button', { name: 'Email Campaigns' });
  99  |   await campaigns.click();
  100 |   await expect(campaigns).toHaveAttribute('aria-expanded', 'true');
  101 |   const nav = page.getByRole('navigation', { name: 'Main navigation' });
  102 |   for (const [name, href] of [
  103 |     ['Compose email', '/send-mail?view=compose'],
  104 |     ['Campaigns', '/send-mail?view=campaigns'],
  105 |     ['Scheduled emails', '/send-mail?view=scheduled'],
  106 |   ]) await expect(nav.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  107 |   await campaigns.click();
  108 |   await expect(campaigns).toHaveAttribute('aria-expanded', 'false');
  109 |   const account = page.getByRole('button', { name: 'Admin account menu' });
  110 |   await account.click();
  111 |   await expect(account).toHaveAttribute('aria-expanded', 'true');
  112 |   await expect(page.getByRole('menu').getByRole('link', { name: 'Profile' })).toHaveAttribute('href', '/profile');
  113 |   await expect(page.getByRole('menu').getByRole('button', { name: 'Logout' })).toBeVisible();
  114 |   await account.click();
  115 |   await expect(account).toHaveAttribute('aria-expanded', 'false');
  116 | });
  117 | 
  118 | test('CDB-DASH-04 summary totals agree with APIs', async ({ page }, info) => {
  119 |   await signIn(page);
  120 |   const contactsPromise = page.waitForResponse(r => api(r, '/api/contacts'));
  121 |   const templatesPromise = page.waitForResponse(r => api(r, '/api/templates'));
  122 |   const outboxPromise = page.waitForResponse(r => api(r, '/api/mail/outbox'));
  123 |   await page.goto('/dashboard');
  124 |   const [contactsResponse, templatesResponse, outboxResponse] = await Promise.all([contactsPromise, templatesPromise, outboxPromise]);
  125 |   for (const response of [contactsResponse, templatesResponse, outboxResponse]) expect(response.status()).toBe(200);
  126 |   const contacts = await contactsResponse.json();
  127 |   const templates = await templatesResponse.json();
  128 |   const outbox = await outboxResponse.json();
  129 |   expect(typeof contacts.total).toBe('number');
  130 |   expect(Array.isArray(templates)).toBe(true);
  131 |   expect(Array.isArray(outbox)).toBe(true);
  132 |   await expect(page.getByRole('link', { name: /Total attendees/ })).toHaveAttribute('href', '/contacts');
  133 |   await expect(page.getByRole('link', { name: /Total attendees/ })).toContainText(String(contacts.total));
  134 |   await expect(page.getByRole('link', { name: /Saved templates/ })).toHaveAttribute('href', '/templates');
  135 |   await expect(page.getByRole('link', { name: /Saved templates/ })).toContainText(String(templates.length));
  136 |   if (outbox.length === 0) {
  137 |     await expect(page.getByRole('button', { name: /Emails sent/ })).toContainText('0');
  138 |     await expect(page.getByRole('button', { name: /Needs attention/ })).toContainText('0');
  139 |     await expect(recent(page).getByRole('heading', { name: /Recent sends/ })).toContainText('0');
  140 |   } else info.annotations.push({ type: 'coverage', description: 'Populated outbox aggregation awaits CDB-DASH-08 data-rule confirmation.' });
  141 | });
  142 | 
  143 | test('CDB-DASH-05 activity period controls', async ({ page }) => {
  144 |   await openDashboard(page);
  145 |   const seven = page.getByRole('button', { name: 'Last 7 days' });
  146 |   const thirty = page.getByRole('button', { name: 'Last 30 days' });
> 147 |   await expect(seven).toHaveAttribute('aria-pressed', 'true');
      |                       ^ Error: expect(locator).toHaveAttribute(expected) failed
  148 |   await expect(activity(page)).toContainText('Daily sending activity over the last 7 days.');
  149 |   await thirty.click();
  150 |   await expect(thirty).toHaveAttribute('aria-pressed', 'true');
  151 |   await expect(seven).toHaveAttribute('aria-pressed', 'false');
  152 |   await expect(activity(page)).toContainText('Daily sending activity over the last 30 days.');
  153 |   await seven.click();
  154 |   await expect(seven).toHaveAttribute('aria-pressed', 'true');
  155 |   await expect(activity(page)).toContainText('Daily sending activity over the last 7 days.');
  156 | });
  157 | 
  158 | test('CDB-DASH-06 chart day selection and reset', async ({ page }) => {
  159 |   await openDashboard(page);
  160 |   await page.getByRole('button', { name: 'Last 30 days' }).click();
  161 |   const day = activity(page).locator('button[title*="Click to filter"]').first();
  162 |   const dayLabel = await day.getAttribute('aria-label');
  163 |   expect(dayLabel).toBeTruthy();
  164 |   await day.click();
  165 |   await expect(day).toHaveAttribute('aria-pressed', 'true');
  166 |   await expect(recent(page).getByRole('button', { name: 'Clear day' })).toBeVisible();
  167 |   await recent(page).getByRole('button', { name: 'Clear day' }).click();
  168 |   await expect(day).toHaveAttribute('aria-pressed', 'false');
  169 |   await expect(recent(page).getByRole('button', { name: 'Clear day' })).toHaveCount(0);
  170 | });
  171 | 
  172 | test('CDB-DASH-07 recent sends search and status reset', async ({ page }) => {
  173 |   await openDashboard(page);
  174 |   await expect(status(page).locator('option')).toHaveText(['All statuses', 'Sent', 'Needs attention']);
  175 |   await search(page).fill('qa-no-match-dashboard-20261217');
  176 |   await expect(recent(page)).toContainText('No matching sends');
  177 |   await recent(page).getByRole('button', { name: 'Clear filters' }).click();
  178 |   await expect(search(page)).toHaveValue('');
  179 |   for (const value of ['sent', 'attention']) {
  180 |     await status(page).selectOption(value);
  181 |     await expect(status(page)).toHaveValue(value);
  182 |     await recent(page).getByRole('button', { name: 'Clear filters' }).click();
  183 |     await expect(status(page)).toHaveValue('all');
  184 |   }
  185 | });
  186 | 
  187 | test('CDB-DASH-09 sender account status agrees with API', async ({ page }) => {
  188 |   await signIn(page);
  189 |   const senderPromise = page.waitForResponse(r => api(r, '/api/sender'));
  190 |   await page.goto('/dashboard');
  191 |   const response = await senderPromise;
  192 |   expect(response.status()).toBe(200);
  193 |   const sender = await response.json();
  194 |   const section = page.locator('main section').filter({ has: page.getByRole('heading', { name: 'Sender account' }) });
  195 |   if (sender.configured === true) {
  196 |     await expect(section).toContainText('Configured');
  197 |     await expect(section).toContainText('Connection verified');
  198 |   } else test.info().annotations.push({ type: 'coverage', description: 'Unconfigured sender state awaits dashboard exploration.' });
  199 |   await expect(section.getByRole('link', { name: 'Manage authorization' })).toHaveAttribute('href', '/authorization');
  200 | });
  201 | 
  202 | test('CDB-DASH-10 quick actions and recent template links', async ({ page }) => {
  203 |   await signIn(page);
  204 |   const templatesPromise = page.waitForResponse(r => api(r, '/api/templates'));
  205 |   await page.goto('/dashboard');
  206 |   await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
  207 |   const response = await templatesPromise;
  208 |   expect(response.status()).toBe(200);
  209 |   const saved = await response.json();
  210 |   expect(Array.isArray(saved)).toBe(true);
  211 |   const quick = page.locator('main section').filter({ has: page.getByRole('heading', { name: 'Quick actions' }) });
  212 |   for (const [name, href] of [
  213 |     ['Write an email', '/send-mail?view=compose'],
  214 |     ['Create a template', '/templates?create=1'],
  215 |     ['Browse your images', '/media-library'],
  216 |   ]) await expect(quick.getByRole('link', { name: new RegExp(name) })).toHaveAttribute('href', href);
  217 |   const templates = page.locator('main section').filter({ has: page.getByRole('heading', { name: 'Recent templates' }) });
  218 |   const editLinks = templates.locator('a[href^="/templates/"][href$="/edit"]');
  219 |   const useLinks = templates.locator('a[href^="/send-mail?template="]');
  220 |   const editCount = await editLinks.count();
  221 |   expect(editCount).toBe(Math.min(saved.length, 3));
  222 |   expect(await useLinks.count()).toBe(editCount);
  223 | });
  224 | 
  225 | test('CDB-DASH-11 desktop layout, images, and media inventory', async ({ page }) => {
  226 |   await openDashboard(page);
  227 |   for (const viewport of [{ width: 1442, height: 893 }, { width: 1280, height: 800 }]) {
  228 |     await page.setViewportSize(viewport);
  229 |     expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  230 |     const visibleLogo = page.locator('a[aria-label="SCA Contact Database dashboard"] img:visible');
  231 |     await expect(visibleLogo).toHaveCount(1);
  232 |     expect(await visibleLogo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0 && img.naturalHeight > 0)).toBe(true);
  233 |     expect(await visibleLogo.evaluate((img: HTMLImageElement) => Math.abs(img.width / img.height - img.naturalWidth / img.naturalHeight) < 0.02)).toBe(true);
  234 |     await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
  235 |   }
  236 |   await expect(page.locator('video,audio,iframe,embed,object')).toHaveCount(0);
  237 | });
  238 | 
  239 | test('CDB-DASH-12 dashboard APIs and browser diagnostics', async ({ page }) => {
  240 |   const pageErrors: string[] = [];
  241 |   const consoleErrors: string[] = [];
  242 |   const failedRequests: string[] = [];
  243 |   page.on('pageerror', error => pageErrors.push(error.name));
  244 |   page.on('console', message => { if (message.type() === 'error') consoleErrors.push('console error'); });
  245 |   page.on('requestfailed', request => {
  246 |     const failure = request.failure()?.errorText ?? '';
  247 |     if (/abort|cancel/i.test(failure)) return;
```