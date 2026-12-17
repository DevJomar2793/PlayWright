# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboard.spec.ts >> CDB-DASH-08 recent-send status and summary card filters
- Location: tests/cdb/dashboard/dashboard.spec.ts:220:1

# Error details

```
Error: response.json: Protocol error (Network.getResponseBody): No resource with given identifier found
Response body is not available for a response that was navigated away from. Read response.body() before triggering any navigation.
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
  1   | import { test, expect, type Page, type Response } from '@playwright/test';
  2   | import { createHash } from 'node:crypto';
  3   | import { mkdirSync } from 'node:fs';
  4   | import path from 'node:path';
  5   | 
  6   | const base = process.env.CDB_BASE_URL?.trim();
  7   | const username = process.env.CDB_USERNAME?.trim();
  8   | const password = process.env.CDB_PASSWORD;
  9   | 
  10  | test.use({ viewport: { width: 1442, height: 893 } });
  11  | 
  12  | test.beforeEach(() => {
  13  |   test.skip(!base, 'Blocked: missing CDB_BASE_URL.');
  14  |   try {
  15  |     test.skip(new URL(base!).protocol !== 'https:', 'Blocked: CDB_BASE_URL must use HTTPS.');
  16  |   } catch {
  17  |     test.skip(true, 'Blocked: CDB_BASE_URL is not a valid URL.');
  18  |   }
  19  | });
  20  | 
  21  | test.afterEach(async ({ page }, info) => {
  22  |   if (info.status !== 'failed' && info.status !== 'timedOut') return;
  23  |   if (new URL(page.url()).pathname !== '/dashboard') {
  24  |     info.annotations.push({ type: 'evidence', description: 'Dashboard screenshot unavailable outside the dashboard.' });
  25  |     return;
  26  |   }
  27  |   const runId = process.env.CDB_DASHBOARD_RUN_ID;
  28  |   if (!runId) return;
  29  |   const folder = path.resolve('projects/cdb/screen_shots', runId);
  30  |   mkdirSync(folder, { recursive: true });
  31  |   const id = createHash('sha256').update(info.testId).digest('hex').slice(0, 12);
  32  |   const file = path.join(folder, `${info.project.name}-${id}-${info.retry}.png`);
  33  |   try {
  34  |     // This chart does not expose contact, sender, or template identities.
  35  |     await activity(page).screenshot({ path: file });
  36  |     info.annotations.push({ type: 'screenshot', description: file });
  37  |   } catch {
  38  |     info.annotations.push({ type: 'evidence', description: 'Dashboard screenshot unavailable.' });
  39  |   }
  40  | });
  41  | 
  42  | function endpoint(response: Response, pathname: string) {
  43  |   return response.request().method() === 'GET' && new URL(response.url()).pathname === pathname;
  44  | }
  45  | function activity(page: Page) { return page.getByRole('region', { name: 'Email activity' }); }
  46  | function recent(page: Page) { return page.getByRole('region', { name: /^Recent sends/ }); }
  47  | function search(page: Page) { return page.getByRole('textbox', { name: 'Search recent sends' }); }
  48  | function status(page: Page) { return page.getByRole('combobox', { name: 'Filter sends by status' }); }
  49  | function dayBars(page: Page) { return activity(page).locator('button[aria-label*=" sent,"][aria-label*=" failed"]'); }
  50  | function target(pathname: string) { return new URL(pathname, base!).href; }
  51  | 
  52  | function requireCredentials() {
  53  |   test.skip(!username || !password, [
  54  |     'Blocked: missing', ...(!username ? ['CDB_USERNAME'] : []), ...(!password ? ['CDB_PASSWORD'] : []),
  55  |   ].join(' '));
  56  | }
  57  | 
  58  | async function signIn(page: Page) {
  59  |   requireCredentials();
  60  |   const login = await page.goto(target('/login'));
  61  |   expect(login?.status()).toBe(200);
  62  |   await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  63  |   await page.getByLabel('Email address', { exact: true }).fill(username!);
  64  |   await page.getByLabel('Password', { exact: true }).fill(password!);
  65  |   const responsePromise = page.waitForResponse(response =>
  66  |     response.request().method() === 'POST' && new URL(response.url()).pathname === '/api/session/login');
  67  |   await page.getByRole('button', { name: 'Log in', exact: true }).click();
  68  |   expect((await responsePromise).status()).toBe(200);
  69  |   await expect(page).toHaveURL(target('/dashboard'));
  70  | }
  71  | 
  72  | async function openDashboard(page: Page) {
  73  |   await signIn(page);
  74  |   const response = await page.goto(target('/dashboard'));
  75  |   expect(response?.status()).toBe(200);
  76  |   await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
  77  | }
  78  | 
  79  | async function openEmptyOutbox(page: Page) {
  80  |   await signIn(page);
  81  |   const outboxPromise = page.waitForResponse(response => endpoint(response, '/api/mail/outbox'));
  82  |   const navigation = await page.goto(target('/dashboard'));
  83  |   expect(navigation?.status()).toBe(200);
  84  |   const response = await outboxPromise;
  85  |   expect(response.status()).toBe(200);
> 86  |   const outbox = await response.json();
      |                                 ^ Error: response.json: Protocol error (Network.getResponseBody): No resource with given identifier found
  87  |   expect(Array.isArray(outbox)).toBe(true);
  88  |   test.skip(outbox.length !== 0, 'Blocked: this case requires the explored empty-outbox state.');
  89  |   await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
  90  | }
  91  | 
  92  | test('CDB-DASH-01 signed-out dashboard route protection', async ({ page }) => {
  93  |   // Arrange: the built-in page fixture starts without an authenticated session.
  94  |   // Act.
  95  |   await page.goto(target('/dashboard'));
  96  |   // Assert.
  97  |   await expect(page).toHaveURL(target('/login'));
  98  |   await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  99  |   await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toHaveCount(0);
  100 | });
  101 | 
  102 | test('CDB-DASH-02 signed-in dashboard shell and sidebar links', async ({ page }) => {
  103 |   await openDashboard(page);
  104 |   await expect(page).toHaveTitle('SCA Contact Database');
  105 |   await expect(page.getByRole('main')).toBeVisible();
  106 |   const navigation = page.getByRole('navigation', { name: 'Main navigation' });
  107 |   await expect(navigation.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('aria-current', 'page');
  108 |   const logoLink = page.getByRole('link', { name: 'SCA Contact Database dashboard' });
  109 |   await expect(logoLink).toHaveAttribute('href', /^(?:\/dashboard)?$/);
  110 |   expect(await logoLink.evaluate((link: HTMLAnchorElement) => link.href)).toBe(target('/dashboard'));
  111 |   for (const [name, href] of [
  112 |     ['Attendees', '/contacts'], ['Companies', '/companies'], ['Tradeshows', '/tradeshows'],
  113 |     ['Users', '/users'], ['Templates', '/templates'], ['Authorization', '/authorization'],
  114 |     ['Media Library', '/media-library'],
  115 |   ]) await expect(navigation.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  116 | });
  117 | 
  118 | test('CDB-DASH-03 sidebar and account menus', async ({ page }) => {
  119 |   await openDashboard(page);
  120 |   const campaigns = page.getByRole('button', { name: 'Email Campaigns' });
  121 |   await campaigns.click();
  122 |   await expect(campaigns).toHaveAttribute('aria-expanded', 'true');
  123 |   const navigation = page.getByRole('navigation', { name: 'Main navigation' });
  124 |   for (const [name, href] of [
  125 |     ['Compose email', '/send-mail?view=compose'], ['Campaigns', '/send-mail?view=campaigns'],
  126 |     ['Scheduled emails', '/send-mail?view=scheduled'],
  127 |   ]) await expect(navigation.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  128 |   await campaigns.click();
  129 |   await expect(campaigns).toHaveAttribute('aria-expanded', 'false');
  130 |   const account = page.getByRole('button', { name: 'Admin account menu' });
  131 |   await account.click();
  132 |   await expect(account).toHaveAttribute('aria-expanded', 'true');
  133 |   await expect(page.getByRole('menuitem', { name: 'Profile' })).toHaveAttribute('href', '/profile');
  134 |   await expect(page.getByRole('menuitem', { name: 'Logout' })).toBeVisible();
  135 |   await page.keyboard.press('Escape');
  136 |   await expect(account).toHaveAttribute('aria-expanded', 'false');
  137 | });
  138 | 
  139 | test('CDB-DASH-04 summary totals agree with dashboard APIs', async ({ page }, info) => {
  140 |   await signIn(page);
  141 |   const contactsPromise = page.waitForResponse(response => endpoint(response, '/api/contacts'));
  142 |   const templatesPromise = page.waitForResponse(response => endpoint(response, '/api/templates'));
  143 |   const outboxPromise = page.waitForResponse(response => endpoint(response, '/api/mail/outbox'));
  144 |   await page.goto(target('/dashboard'));
  145 |   const [contactsResponse, templatesResponse, outboxResponse] = await Promise.all([
  146 |     contactsPromise, templatesPromise, outboxPromise,
  147 |   ]);
  148 |   for (const response of [contactsResponse, templatesResponse, outboxResponse]) expect(response.status()).toBe(200);
  149 |   const contacts = await contactsResponse.json();
  150 |   const templates = await templatesResponse.json();
  151 |   const outbox = await outboxResponse.json();
  152 |   expect(typeof contacts.total).toBe('number');
  153 |   expect(Array.isArray(templates)).toBe(true);
  154 |   expect(Array.isArray(outbox)).toBe(true);
  155 |   const attendees = page.getByRole('link', { name: /Total attendees/ });
  156 |   const saved = page.getByRole('link', { name: /Saved templates/ });
  157 |   await expect(attendees).toHaveAttribute('href', '/contacts');
  158 |   await expect(attendees.locator('strong')).toHaveText(String(contacts.total));
  159 |   await expect(saved).toHaveAttribute('href', '/templates');
  160 |   await expect(saved.locator('strong')).toHaveText(String(templates.length));
  161 |   if (outbox.length === 0) {
  162 |     await expect(page.getByRole('button', { name: /Emails sent/ }).locator('strong')).toHaveText('0');
  163 |     await expect(page.getByRole('button', { name: /Needs attention/ }).locator('strong')).toHaveText('0');
  164 |   } else info.annotations.push({ type: 'coverage', description: 'Populated-outbox totals await CDB-DASH-13 rules.' });
  165 | });
  166 | 
  167 | test('CDB-DASH-05 activity range and empty chart boundaries', async ({ page }) => {
  168 |   await openEmptyOutbox(page);
  169 |   const seven = page.getByRole('button', { name: 'Last 7 days' });
  170 |   const thirty = page.getByRole('button', { name: 'Last 30 days' });
  171 |   await expect(seven).toHaveAttribute('aria-pressed', 'true');
  172 |   await expect(dayBars(page)).toHaveCount(7);
  173 |   await expect(activity(page)).toContainText('Daily sending activity over the last 7 days.');
  174 |   await thirty.click();
  175 |   await expect(thirty).toHaveAttribute('aria-pressed', 'true');
  176 |   await expect(seven).toHaveAttribute('aria-pressed', 'false');
  177 |   await expect(dayBars(page)).toHaveCount(30);
  178 |   await expect(activity(page)).toContainText('Daily sending activity over the last 30 days.');
  179 |   await expect(activity(page)).toContainText('No sends in this period');
  180 |   await expect(activity(page)).toContainText('0 sent copies');
  181 |   await expect(activity(page)).toContainText('0 failed attempts');
  182 |   await seven.click();
  183 |   await expect(seven).toHaveAttribute('aria-pressed', 'true');
  184 |   await expect(dayBars(page)).toHaveCount(7);
  185 |   await expect(activity(page)).toContainText('No sends in this period');
  186 | });
```