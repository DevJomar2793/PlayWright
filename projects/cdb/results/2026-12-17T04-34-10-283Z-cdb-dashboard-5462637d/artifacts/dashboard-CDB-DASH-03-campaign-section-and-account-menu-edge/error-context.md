# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboard.spec.ts >> CDB-DASH-03 campaign section and account menu
- Location: tests/cdb/dashboard/dashboard.spec.ts:96:1

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator: getByRole('menu').getByRole('link', { name: 'Profile' })
Expected: "/profile"
Timeout: 60000ms
Error: element(s) not found

Call log:
  - Expect "toHaveAttribute" getByRole('menu').getByRole('link', { name: 'Profile' }) with timeout 60000ms
  - waiting for getByRole('menu').getByRole('link', { name: 'Profile' })

```

```yaml
- alert
- complementary:
  - link "SCA Contact Database dashboard":
    - /url: /dashboard
    - strong: SCA
    - text: Contact Database
  - text: WORKSPACE
  - navigation "Main navigation":
    - link "Dashboard":
      - /url: /dashboard
    - link "Attendees":
      - /url: /contacts
    - link "Companies":
      - /url: /companies
    - link "Tradeshows":
      - /url: /tradeshows
    - link "Users":
      - /url: /users
    - link "Templates":
      - /url: /templates
    - button "Email Campaigns"
    - link "Authorization":
      - /url: /authorization
    - link "Media Library":
      - /url: /media-library
- main:
  - text: Workspace Dashboard
  - button "Admin account menu" [expanded]: Admin
  - menu "Admin account":
    - strong: Admin
    - text: admin@gmail.com
    - menuitem "Profile"
    - menuitem "Logout"
  - text: WORKSPACE OVERVIEW
  - heading "Dashboard" [level=1]
  - paragraph: Your attendees, designs, and email activity at a glance.
  - link "Compose email":
    - /url: /send-mail?view=compose
  - text: Thursday, December 17
  - group "Activity period":
    - button "Last 7 days" [pressed]
    - button "Last 30 days"
  - link "Total attendees 69 Explore your attendee list":
    - /url: /contacts
    - text: Total attendees
    - strong: "69"
    - paragraph: Explore your attendee list
  - link "Saved templates 10 Pick up where you left off":
    - /url: /templates
    - text: Saved templates
    - strong: "10"
    - paragraph: Pick up where you left off
  - button "Emails sent 0 Sent copies in the last 7 days":
    - text: Emails sent
    - strong: "0"
    - paragraph: Sent copies in the last 7 days
  - button "Needs attention 0 Failed copies awaiting a retry":
    - text: Needs attention
    - strong: "0"
    - paragraph: Failed copies awaiting a retry
  - region "Email activity":
    - heading "Email activity" [level=2]
    - paragraph: Daily sending activity over the last 7 days.
    - text: 0 sends Thu, Dec 17
    - strong: 0 sent 0 failed
    - 'button "Fri, Dec 11: 0 sent, 0 failed"'
    - 'button "Sat, Dec 12: 0 sent, 0 failed"'
    - 'button "Sun, Dec 13: 0 sent, 0 failed"'
    - 'button "Mon, Dec 14: 0 sent, 0 failed"'
    - 'button "Tue, Dec 15: 0 sent, 0 failed"'
    - 'button "Wed, Dec 16: 0 sent, 0 failed"'
    - 'button "Thu, Dec 17: 0 sent, 0 failed"'
    - strong: No sends in this period
    - text: Your email activity will appear here.
    - paragraph: Click a day to filter recent sends. Sent counts are copies accepted by your SMTP server.
    - text: 0 sent copies 0 failed attempts
  - region "Recent sends 0":
    - heading "Recent sends 0" [level=2]
    - paragraph: Review your messages and their sending results.
    - link "View campaigns":
      - /url: /send-mail
    - textbox "Search recent sends":
      - /placeholder: Search messages or templates…
    - combobox "Filter sends by status":
      - option "All statuses" [selected]
      - option "Sent"
      - option "Needs attention"
    - heading "No email activity yet" [level=3]
    - paragraph: Compose your first email and follow its progress here.
    - link "Compose an email":
      - /url: /send-mail?view=compose
  - complementary "Workspace shortcuts":
    - region "Sender account":
      - heading "Sender account" [level=2]
      - text: Configured
      - heading "Your sender account" [level=3]
      - paragraph: christophetrdente1@gmail.com
      - text: Connection verified smtp.gmail.com
      - link "Manage authorization":
        - /url: /authorization
    - region "Quick actions":
      - heading "Quick actions" [level=2]
      - link "Write an email Start fresh or use a template":
        - /url: /send-mail?view=compose
        - strong: Write an email
        - text: Start fresh or use a template
      - link "Create a template Build your next email design":
        - /url: /templates?create=1
        - strong: Create a template
        - text: Build your next email design
      - link "Browse your images Upload and manage your media":
        - /url: /media-library
        - strong: Browse your images
        - text: Upload and manage your media
    - region "Recent templates":
      - heading "Recent templates" [level=2]
      - link "View all templates":
        - /url: /templates
      - link "QA Template POST 1796980942465 a59b134e Edited Dec 11, 2026":
        - /url: /templates/b3bd9818-72ba-440b-b7f4-25fe94441f41/edit
        - strong: QA Template POST 1796980942465 a59b134e
        - text: Edited Dec 11, 2026
      - link "Use template QA Template POST 1796980942465 a59b134e":
        - /url: /send-mail?template=b3bd9818-72ba-440b-b7f4-25fe94441f41
      - link "QA Template POST 1796980907830 11478dc2 Edited Dec 11, 2026":
        - /url: /templates/16bf1313-d2de-48d5-8c14-0a670b3ce549/edit
        - strong: QA Template POST 1796980907830 11478dc2
        - text: Edited Dec 11, 2026
      - link "Use template QA Template POST 1796980907830 11478dc2":
        - /url: /send-mail?template=16bf1313-d2de-48d5-8c14-0a670b3ce549
      - link "QA Template POST 1796980498325 309451dd Edited Dec 11, 2026":
        - /url: /templates/b7acdce0-ef5c-41cd-8375-04d3fcfa2af9/edit
        - strong: QA Template POST 1796980498325 309451dd
        - text: Edited Dec 11, 2026
      - link "Use template QA Template POST 1796980498325 309451dd":
        - /url: /send-mail?template=b7acdce0-ef5c-41cd-8375-04d3fcfa2af9
  - status: Updated 12:35 PM
```

# Test source

```ts
  12  | test.beforeEach(({ baseURL }) => {
  13  |   test.skip(!baseURL || !configuredBase, 'Blocked: missing CDB_BASE_URL.');
  14  |   try {
  15  |     test.skip(new URL(baseURL!).protocol !== 'https:', 'Blocked: CDB_BASE_URL must use HTTPS.');
  16  |   } catch {
  17  |     test.skip(true, 'Blocked: CDB_BASE_URL is not a valid URL.');
  18  |   }
  19  | });
  20  | 
  21  | test.afterEach(async ({ page }, info) => {
  22  |   if (info.status !== 'failed' && info.status !== 'timedOut') return;
  23  |   const runId = process.env.CDB_DASHBOARD_RUN_ID;
  24  |   if (!runId || new URL(page.url()).pathname !== '/dashboard') return;
  25  |   const folder = path.resolve('projects/cdb/screen_shots', runId);
  26  |   mkdirSync(folder, { recursive: true });
  27  |   const id = createHash('sha256').update(info.testId).digest('hex').slice(0, 12);
  28  |   const file = path.join(folder, `${info.project.name}-${id}-${info.retry}.png`);
  29  |   try {
  30  |     await page.screenshot({
  31  |       path: file, fullPage: true,
  32  |       mask: [page.locator('main section').nth(1), page.locator('main section').nth(2),
  33  |         page.locator('main section').nth(4), page.getByRole('menu')],
  34  |     });
  35  |     info.annotations.push({ type: 'screenshot', description: file });
  36  |   } catch {
  37  |     info.annotations.push({ type: 'evidence', description: 'Failure screenshot unavailable.' });
  38  |   }
  39  | });
  40  | 
  41  | function api(response: Response, endpoint: string) {
  42  |   return response.request().method() === 'GET' && new URL(response.url()).pathname === endpoint;
  43  | }
  44  | 
  45  | function requireCredentials() {
  46  |   test.skip(!username || !password, [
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
> 112 |   await expect(page.getByRole('menu').getByRole('link', { name: 'Profile' })).toHaveAttribute('href', '/profile');
      |                                                                               ^ Error: expect(locator).toHaveAttribute(expected) failed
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
  147 |   await expect(seven).toHaveAttribute('aria-pressed', 'true');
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
```