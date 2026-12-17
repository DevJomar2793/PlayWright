# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboard.spec.ts >> CDB-DASH-06 chart day selection and reset
- Location: tests/cdb/dashboard/dashboard.spec.ts:158:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('main section').filter({ has: getByRole('heading', { name: /Recent sends/ }) }).getByRole('button', { name: 'Clear day' })
Expected: visible
Timeout: 60000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('main section').filter({ has: getByRole('heading', { name: /Recent sends/ }) }).getByRole('button', { name: 'Clear day' }) with timeout 60000ms
  - waiting for locator('main section').filter({ has: getByRole('heading', { name: /Recent sends/ }) }).getByRole('button', { name: 'Clear day' })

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
  - button "Admin account menu": Admin
  - text: WORKSPACE OVERVIEW
  - heading "Dashboard" [level=1]
  - paragraph: Your attendees, designs, and email activity at a glance.
  - link "Compose email":
    - /url: /send-mail?view=compose
  - text: Thursday, December 17
  - group "Activity period":
    - button "Last 7 days"
    - button "Last 30 days" [pressed]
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
  - button "Emails sent 0 Sent copies in the last 30 days":
    - text: Emails sent
    - strong: "0"
    - paragraph: Sent copies in the last 30 days
  - button "Needs attention 0 Failed copies awaiting a retry":
    - text: Needs attention
    - strong: "0"
    - paragraph: Failed copies awaiting a retry
  - region "Email activity":
    - heading "Email activity" [level=2]
    - paragraph: Daily sending activity over the last 30 days.
    - text: 0 sends Wed, Nov 18
    - strong: 0 sent 0 failed
    - 'button "Wed, Nov 18: 0 sent, 0 failed" [pressed]'
    - 'button "Thu, Nov 19: 0 sent, 0 failed"'
    - 'button "Fri, Nov 20: 0 sent, 0 failed"'
    - 'button "Sat, Nov 21: 0 sent, 0 failed"'
    - 'button "Sun, Nov 22: 0 sent, 0 failed"'
    - 'button "Mon, Nov 23: 0 sent, 0 failed"'
    - 'button "Tue, Nov 24: 0 sent, 0 failed"'
    - 'button "Wed, Nov 25: 0 sent, 0 failed"'
    - 'button "Thu, Nov 26: 0 sent, 0 failed"'
    - 'button "Fri, Nov 27: 0 sent, 0 failed"'
    - 'button "Sat, Nov 28: 0 sent, 0 failed"'
    - 'button "Sun, Nov 29: 0 sent, 0 failed"'
    - 'button "Mon, Nov 30: 0 sent, 0 failed"'
    - 'button "Tue, Dec 1: 0 sent, 0 failed"'
    - 'button "Wed, Dec 2: 0 sent, 0 failed"'
    - 'button "Thu, Dec 3: 0 sent, 0 failed"'
    - 'button "Fri, Dec 4: 0 sent, 0 failed"'
    - 'button "Sat, Dec 5: 0 sent, 0 failed"'
    - 'button "Sun, Dec 6: 0 sent, 0 failed"'
    - 'button "Mon, Dec 7: 0 sent, 0 failed"'
    - 'button "Tue, Dec 8: 0 sent, 0 failed"'
    - 'button "Wed, Dec 9: 0 sent, 0 failed"'
    - 'button "Thu, Dec 10: 0 sent, 0 failed"'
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
    - text: Nov 18, 2026
    - button "Clear selected day": Clear day
    - heading "No matching sends" [level=3]
    - paragraph: Try another search, status, day, or date range.
    - button "Clear filters"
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
  - status: Updated 12:36 PM
```

# Test source

```ts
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
> 166 |   await expect(recent(page).getByRole('button', { name: 'Clear day' })).toBeVisible();
      |                                                                         ^ Error: expect(locator).toBeVisible() failed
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
  248 |     if (new URL(request.url()).pathname.startsWith('/api/')) failedRequests.push(new URL(request.url()).pathname);
  249 |   });
  250 |   await signIn(page);
  251 |   const endpoints = ['/api/session', '/api/contacts', '/api/templates', '/api/mail/outbox', '/api/sender'];
  252 |   const promises = endpoints.map(endpoint => page.waitForResponse(r => api(r, endpoint)));
  253 |   await page.goto('/dashboard');
  254 |   const responses = await Promise.all(promises);
  255 |   for (const response of responses) expect(response.status()).toBe(200);
  256 |   await page.getByRole('button', { name: 'Last 30 days' }).click();
  257 |   await search(page).fill('qa-no-match-dashboard-20261217');
  258 |   await expect(recent(page)).toContainText('No matching sends');
  259 |   expect(pageErrors).toEqual([]);
  260 |   expect(consoleErrors).toEqual([]);
  261 |   expect(failedRequests).toEqual([]);
  262 | });
  263 | 
```