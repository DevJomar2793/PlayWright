# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboard.spec.ts >> CDB-DASH-05 activity range and empty chart boundaries
- Location: tests/cdb/dashboard/dashboard.spec.ts:175:1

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
- generic [active] [ref=e1]:
  - alert [ref=e2]: SCA Contact Database
  - complementary [ref=e3]:
    - link "SCA Contact Database dashboard" [ref=e5] [cursor=pointer]:
      - /url: ""
      - generic [ref=e7]:
        - strong [ref=e8]: SCA
        - generic [ref=e9]: Contact Database
    - generic [ref=e10]: WORKSPACE
    - navigation "Main navigation" [ref=e11]:
      - link "Dashboard" [ref=e12] [cursor=pointer]:
        - /url: ""
      - link "Attendees" [ref=e19] [cursor=pointer]:
        - /url: /contacts
      - link "Companies" [ref=e24] [cursor=pointer]:
        - /url: /companies
      - link "Tradeshows" [ref=e29] [cursor=pointer]:
        - /url: /tradeshows
      - link "Users" [ref=e32] [cursor=pointer]:
        - /url: /users
      - link "Templates" [ref=e45] [cursor=pointer]:
        - /url: /templates
      - button "Email Campaigns" [ref=e50] [cursor=pointer]
      - link "Authorization" [ref=e57] [cursor=pointer]:
        - /url: /authorization
      - link "Media Library" [ref=e61] [cursor=pointer]:
        - /url: /media-library
  - main [ref=e67]:
    - generic [ref=e68]:
      - generic [ref=e69]:
        - text: Workspace
        - generic [ref=e72]: Dashboard
      - button "Admin account menu" [ref=e74] [cursor=pointer]:
        - generic [aria-hidden] [ref=e75]: A
        - generic [ref=e76]: Admin
    - generic [ref=e79]:
      - generic [ref=e80]:
        - generic [ref=e81]:
          - generic [ref=e82]: WORKSPACE OVERVIEW
          - heading "Dashboard" [level=1] [ref=e83]
          - paragraph [ref=e84]: Your attendees, designs, and email activity at a glance.
        - link "Compose email" [ref=e85] [cursor=pointer]:
          - /url: /send-mail?view=compose
      - generic [ref=e88]:
        - generic [ref=e89]: Thursday, December 17
        - group "Activity period" [ref=e92]:
          - button "Last 7 days" [pressed] [ref=e93] [cursor=pointer]
          - button "Last 30 days" [ref=e94] [cursor=pointer]
      - generic "Workspace statistics" [ref=e95]:
        - link "Total attendees 69 Explore your attendee list" [ref=e96] [cursor=pointer]:
          - /url: /contacts
          - generic [ref=e97]: Total attendees
          - strong [ref=e104]: "69"
          - paragraph [ref=e105]: Explore your attendee list
        - link "Saved templates 10 Pick up where you left off" [ref=e109] [cursor=pointer]:
          - /url: /templates
          - generic [ref=e110]: Saved templates
          - strong [ref=e116]: "10"
          - paragraph [ref=e117]: Pick up where you left off
        - button "Emails sent 0 Sent copies in the last 7 days" [ref=e121] [cursor=pointer]:
          - generic [ref=e122]: Emails sent
          - strong [ref=e128]: "0"
          - paragraph [ref=e129]: Sent copies in the last 7 days
        - button "Needs attention 0 Failed copies awaiting a retry" [ref=e133] [cursor=pointer]:
          - generic [ref=e134]: Needs attention
          - strong [ref=e139]: "0"
          - paragraph [ref=e140]: Failed copies awaiting a retry
      - generic [ref=e144]:
        - generic [ref=e145]:
          - region "Email activity" [ref=e146]:
            - generic [ref=e147]:
              - generic [ref=e148]:
                - heading "Email activity" [level=2] [ref=e149]
                - paragraph [ref=e150]: Daily sending activity over the last 7 days.
              - generic [ref=e151]: 0 sends
            - generic "Daily email activity" [ref=e152]:
              - generic [ref=e153]:
                - generic [ref=e154]: Thu, Dec 17
                - strong [ref=e155]: 0 sent 0 failed
              - generic [ref=e158]:
                - generic [aria-hidden] [ref=e159]:
                  - generic [ref=e160]: "4"
                  - generic [ref=e161]: "3"
                  - generic [ref=e162]: "2"
                  - generic [ref=e163]: "1"
                  - generic [ref=e164]: "0"
                - generic [ref=e165]:
                  - generic [ref=e166]:
                    - 'button "Fri, Dec 11: 0 sent, 0 failed" [ref=e167] [cursor=pointer]':
                      - generic [aria-hidden] [ref=e169]: Fri
                    - 'button "Sat, Dec 12: 0 sent, 0 failed" [ref=e170] [cursor=pointer]':
                      - generic [aria-hidden] [ref=e172]: Sat
                    - 'button "Sun, Dec 13: 0 sent, 0 failed" [ref=e173] [cursor=pointer]':
                      - generic [aria-hidden] [ref=e175]: Sun
                    - 'button "Mon, Dec 14: 0 sent, 0 failed" [ref=e176] [cursor=pointer]':
                      - generic [aria-hidden] [ref=e178]: Mon
                    - 'button "Tue, Dec 15: 0 sent, 0 failed" [ref=e179] [cursor=pointer]':
                      - generic [aria-hidden] [ref=e181]: Tue
                    - 'button "Wed, Dec 16: 0 sent, 0 failed" [ref=e182] [cursor=pointer]':
                      - generic [aria-hidden] [ref=e184]: Wed
                    - 'button "Thu, Dec 17: 0 sent, 0 failed" [ref=e185] [cursor=pointer]':
                      - generic [aria-hidden] [ref=e187]: Thu
                  - generic:
                    - strong: No sends in this period
                    - generic: Your email activity will appear here.
              - paragraph [ref=e188]: Click a day to filter recent sends. Sent counts are copies accepted by your SMTP server.
            - generic [ref=e189]:
              - generic [ref=e190]: 0 sent copies
              - generic [ref=e192]: 0 failed attempts
          - region "Recent sends 0" [ref=e194]:
            - generic [ref=e195]:
              - generic [ref=e196]:
                - heading "Recent sends 0" [level=2] [ref=e197]
                - paragraph [ref=e198]: Review your messages and their sending results.
              - link "View campaigns" [ref=e199] [cursor=pointer]:
                - /url: /send-mail
            - generic [ref=e203]:
              - textbox "Search recent sends" [ref=e208]:
                - /placeholder: Search messages or templates…
              - combobox "Filter sends by status" [ref=e209]:
                - option "All statuses" [selected]
                - option "Sent"
                - option "Needs attention"
            - generic [ref=e210]:
              - heading "No email activity yet" [level=3] [ref=e215]
              - paragraph [ref=e216]: Compose your first email and follow its progress here.
              - link "Compose an email" [ref=e217] [cursor=pointer]:
                - /url: /send-mail?view=compose
        - complementary "Workspace shortcuts" [ref=e220]:
          - region "Sender account" [ref=e221]:
            - heading "Sender account" [level=2] [ref=e223]
            - generic [ref=e227]: Configured
            - heading "Your sender account" [level=3] [ref=e230]
            - paragraph [ref=e231]: christophetrdente1@gmail.com
            - generic [ref=e232]:
              - generic [ref=e233]: Connection verified
              - generic [ref=e237]: smtp.gmail.com
            - link "Manage authorization" [ref=e238] [cursor=pointer]:
              - /url: /authorization
          - region "Quick actions" [ref=e241]:
            - heading "Quick actions" [level=2] [ref=e243]
            - link "Write an email Start fresh or use a template" [ref=e247] [cursor=pointer]:
              - /url: /send-mail?view=compose
              - generic [ref=e251]:
                - strong [ref=e252]: Write an email
                - generic [ref=e253]: Start fresh or use a template
            - link "Create a template Build your next email design" [ref=e256] [cursor=pointer]:
              - /url: /templates?create=1
              - generic [ref=e261]:
                - strong [ref=e262]: Create a template
                - generic [ref=e263]: Build your next email design
            - link "Browse your images Upload and manage your media" [ref=e266] [cursor=pointer]:
              - /url: /media-library
              - generic [ref=e273]:
                - strong [ref=e274]: Browse your images
                - generic [ref=e275]: Upload and manage your media
          - region "Recent templates" [ref=e278]:
            - generic [ref=e279]:
              - heading "Recent templates" [level=2] [ref=e280]
              - link "View all templates" [ref=e281] [cursor=pointer]:
                - /url: /templates
            - generic [ref=e285]:
              - generic [ref=e286]:
                - link "QA Template POST 1796980942465 a59b134e Edited Dec 11, 2026" [ref=e287] [cursor=pointer]:
                  - /url: /templates/b3bd9818-72ba-440b-b7f4-25fe94441f41/edit
                  - generic [ref=e292]:
                    - strong [ref=e293]: QA Template POST 1796980942465 a59b134e
                    - generic [ref=e294]: Edited Dec 11, 2026
                - link "Use template QA Template POST 1796980942465 a59b134e" [ref=e295] [cursor=pointer]:
                  - /url: /send-mail?template=b3bd9818-72ba-440b-b7f4-25fe94441f41
              - generic [ref=e299]:
                - link "QA Template POST 1796980907830 11478dc2 Edited Dec 11, 2026" [ref=e300] [cursor=pointer]:
                  - /url: /templates/16bf1313-d2de-48d5-8c14-0a670b3ce549/edit
                  - generic [ref=e305]:
                    - strong [ref=e306]: QA Template POST 1796980907830 11478dc2
                    - generic [ref=e307]: Edited Dec 11, 2026
                - link "Use template QA Template POST 1796980907830 11478dc2" [ref=e308] [cursor=pointer]:
                  - /url: /send-mail?template=16bf1313-d2de-48d5-8c14-0a670b3ce549
              - generic [ref=e312]:
                - link "QA Template POST 1796980498325 309451dd Edited Dec 11, 2026" [ref=e313] [cursor=pointer]:
                  - /url: /templates/b7acdce0-ef5c-41cd-8375-04d3fcfa2af9/edit
                  - generic [ref=e318]:
                    - strong [ref=e319]: QA Template POST 1796980498325 309451dd
                    - generic [ref=e320]: Edited Dec 11, 2026
                - link "Use template QA Template POST 1796980498325 309451dd" [ref=e321] [cursor=pointer]:
                  - /url: /send-mail?template=b7acdce0-ef5c-41cd-8375-04d3fcfa2af9
      - status [ref=e325]: Updated 2:29 PM
```

# Test source

```ts
  79  |   const captured = await Promise.all(dashboardResponses);
  80  |   await expect(page).toHaveURL(target('/dashboard'));
  81  |   return new Map<string, CapturedResponse>(captured.map(({ pathname, status, body }) =>
  82  |     [pathname, { status, body }]));
  83  | }
  84  | 
  85  | async function openDashboard(page: Page) {
  86  |   await signIn(page);
  87  |   const response = await page.request.get(target('/dashboard'));
  88  |   expect(response.status()).toBe(200);
  89  |   await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
  90  | }
  91  | 
  92  | async function openEmptyOutbox(page: Page) {
  93  |   const responses = await signIn(page, ['/api/mail/outbox']);
  94  |   const response = responses.get('/api/mail/outbox');
  95  |   expect(response?.status).toBe(200);
  96  |   const outbox = response?.body;
  97  |   expect(Array.isArray(outbox)).toBe(true);
  98  |   test.skip((outbox as unknown[]).length !== 0, 'Blocked: this case requires the explored empty-outbox state.');
  99  |   const navigationResponse = await page.request.get(target('/dashboard'));
  100 |   expect(navigationResponse.status()).toBe(200);
  101 |   await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
  102 | }
  103 | 
  104 | test('CDB-DASH-01 signed-out dashboard route protection', async ({ page }) => {
  105 |   // Arrange: the built-in page fixture starts without an authenticated session.
  106 |   // Act.
  107 |   await page.goto(target('/dashboard'));
  108 |   // Assert.
  109 |   await expect(page).toHaveURL(target('/login'));
  110 |   await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  111 |   await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toHaveCount(0);
  112 | });
  113 | 
  114 | test('CDB-DASH-02 signed-in dashboard shell and sidebar links', async ({ page }) => {
  115 |   await openDashboard(page);
  116 |   await expect(page).toHaveTitle('SCA Contact Database');
  117 |   await expect(page.getByRole('main')).toBeVisible();
  118 |   const navigation = page.getByRole('navigation', { name: 'Main navigation' });
  119 |   await expect(navigation.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('aria-current', 'page');
  120 |   const logoLink = page.getByRole('link', { name: 'SCA Contact Database dashboard' });
  121 |   await expect(logoLink).toHaveAttribute('href', /^(?:\/dashboard)?$/);
  122 |   expect(await logoLink.evaluate((link: HTMLAnchorElement) => link.href)).toBe(target('/dashboard'));
  123 |   for (const [name, href] of [
  124 |     ['Attendees', '/contacts'], ['Companies', '/companies'], ['Tradeshows', '/tradeshows'],
  125 |     ['Users', '/users'], ['Templates', '/templates'], ['Authorization', '/authorization'],
  126 |     ['Media Library', '/media-library'],
  127 |   ]) await expect(navigation.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  128 | });
  129 | 
  130 | test('CDB-DASH-03 sidebar and account menus', async ({ page }) => {
  131 |   await openDashboard(page);
  132 |   const campaigns = page.getByRole('button', { name: 'Email Campaigns' });
  133 |   await campaigns.click();
  134 |   await expect(campaigns).toHaveAttribute('aria-expanded', 'true');
  135 |   const navigation = page.getByRole('navigation', { name: 'Main navigation' });
  136 |   for (const [name, href] of [
  137 |     ['Compose email', '/send-mail?view=compose'], ['Campaigns', '/send-mail?view=campaigns'],
  138 |     ['Scheduled emails', '/send-mail?view=scheduled'],
  139 |   ]) await expect(navigation.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  140 |   await campaigns.click();
  141 |   await expect(campaigns).toHaveAttribute('aria-expanded', 'false');
  142 |   const account = page.getByRole('button', { name: 'Admin account menu' });
  143 |   await account.click();
  144 |   await expect(account).toHaveAttribute('aria-expanded', 'true');
  145 |   await expect(page.getByRole('menuitem', { name: 'Profile' })).toHaveAttribute('href', '/profile');
  146 |   await expect(page.getByRole('menuitem', { name: 'Logout' })).toBeVisible();
  147 |   await page.keyboard.press('Escape');
  148 |   await expect(account).toHaveAttribute('aria-expanded', 'false');
  149 | });
  150 | 
  151 | test('CDB-DASH-04 summary totals agree with dashboard APIs', async ({ page }, info) => {
  152 |   const responses = await signIn(page, ['/api/contacts', '/api/templates', '/api/mail/outbox']);
  153 |   const contactsResponse = responses.get('/api/contacts');
  154 |   const templatesResponse = responses.get('/api/templates');
  155 |   const outboxResponse = responses.get('/api/mail/outbox');
  156 |   for (const response of [contactsResponse, templatesResponse, outboxResponse]) expect(response?.status).toBe(200);
  157 |   const contacts = contactsResponse?.body as { total?: unknown };
  158 |   const templates = templatesResponse?.body as unknown[];
  159 |   const outbox = outboxResponse?.body as unknown[];
  160 |   expect(typeof contacts.total).toBe('number');
  161 |   expect(Array.isArray(templates)).toBe(true);
  162 |   expect(Array.isArray(outbox)).toBe(true);
  163 |   const attendees = page.getByRole('link', { name: /Total attendees/ });
  164 |   const saved = page.getByRole('link', { name: /Saved templates/ });
  165 |   await expect(attendees).toHaveAttribute('href', '/contacts');
  166 |   await expect(attendees.locator('strong')).toHaveText(String(contacts.total));
  167 |   await expect(saved).toHaveAttribute('href', '/templates');
  168 |   await expect(saved.locator('strong')).toHaveText(String(templates.length));
  169 |   if (outbox.length === 0) {
  170 |     await expect(page.getByRole('button', { name: /Emails sent/ }).locator('strong')).toHaveText('0');
  171 |     await expect(page.getByRole('button', { name: /Needs attention/ }).locator('strong')).toHaveText('0');
  172 |   } else info.annotations.push({ type: 'coverage', description: 'Populated-outbox totals await CDB-DASH-13 rules.' });
  173 | });
  174 | 
  175 | test('CDB-DASH-05 activity range and empty chart boundaries', async ({ page }) => {
  176 |   await openEmptyOutbox(page);
  177 |   const seven = page.getByRole('button', { name: 'Last 7 days' });
  178 |   const thirty = page.getByRole('button', { name: 'Last 30 days' });
> 179 |   await expect(seven).toHaveAttribute('aria-pressed', 'true');
      |                       ^ Error: expect(locator).toHaveAttribute(expected) failed
  180 |   await expect(dayBars(page)).toHaveCount(7);
  181 |   await expect(activity(page)).toContainText('Daily sending activity over the last 7 days.');
  182 |   await thirty.click();
  183 |   await expect(thirty).toHaveAttribute('aria-pressed', 'true');
  184 |   await expect(seven).toHaveAttribute('aria-pressed', 'false');
  185 |   await expect(dayBars(page)).toHaveCount(30);
  186 |   await expect(activity(page)).toContainText('Daily sending activity over the last 30 days.');
  187 |   await expect(activity(page)).toContainText('No sends in this period');
  188 |   await expect(activity(page)).toContainText('0 sent copies');
  189 |   await expect(activity(page)).toContainText('0 failed attempts');
  190 |   await seven.click();
  191 |   await expect(seven).toHaveAttribute('aria-pressed', 'true');
  192 |   await expect(dayBars(page)).toHaveCount(7);
  193 |   await expect(activity(page)).toContainText('No sends in this period');
  194 | });
  195 | 
  196 | test('CDB-DASH-06 chart day selection and reset', async ({ page }) => {
  197 |   await openEmptyOutbox(page);
  198 |   await page.getByRole('button', { name: 'Last 30 days' }).click();
  199 |   const day = dayBars(page).first();
  200 |   const label = await day.getAttribute('aria-label');
  201 |   const datePart = label?.match(/^[A-Za-z]{3}, ([A-Za-z]{3} \d+):/);
  202 |   expect(Boolean(datePart), 'Daily bar must name its month and day.').toBe(true);
  203 |   await day.click();
  204 |   await expect(day).toHaveAttribute('aria-pressed', 'true');
  205 |   await expect(recent(page)).toContainText(datePart![1]);
  206 |   await expect(recent(page).getByRole('heading', { name: 'No matching sends' })).toBeVisible();
  207 |   await recent(page).getByRole('button', { name: 'Clear selected day' }).click();
  208 |   await expect(day).toHaveAttribute('aria-pressed', 'false');
  209 |   await expect(recent(page).getByRole('button', { name: 'Clear selected day' })).toHaveCount(0);
  210 |   await expect(recent(page).getByRole('heading', { name: 'No email activity yet' })).toBeVisible();
  211 | });
  212 | 
  213 | test('CDB-DASH-07 recent-send search and clear filters', async ({ page }) => {
  214 |   await openEmptyOutbox(page);
  215 |   const mutations: string[] = [];
  216 |   page.on('request', request => {
  217 |     if (/^(POST|PUT|PATCH|DELETE)$/.test(request.method()) && new URL(request.url()).pathname.startsWith('/api/'))
  218 |       mutations.push(request.method());
  219 |   });
  220 |   await search(page).fill('qa-unmatched-dashboard-query');
  221 |   await expect(recent(page).getByRole('heading', { name: 'No matching sends' })).toBeVisible();
  222 |   await recent(page).getByRole('button', { name: 'Clear filters' }).click();
  223 |   await expect(search(page)).toHaveValue('');
  224 |   await expect(recent(page).getByRole('heading', { name: 'No email activity yet' })).toBeVisible();
  225 |   expect(mutations).toEqual([]);
  226 | });
  227 | 
  228 | test('CDB-DASH-08 recent-send status and summary card filters', async ({ page }) => {
  229 |   await openEmptyOutbox(page);
  230 |   await expect(status(page).locator('option')).toHaveText(['All statuses', 'Sent', 'Needs attention']);
  231 |   await status(page).selectOption({ label: 'Sent' });
  232 |   await expect(status(page).locator('option:checked')).toHaveText('Sent');
  233 |   await expect(page.getByRole('button', { name: /Emails sent/ })).toHaveAttribute('aria-pressed', 'true');
  234 |   await expect(recent(page).getByRole('heading', { name: 'No matching sends' })).toBeVisible();
  235 |   await recent(page).getByRole('button', { name: 'Clear filters' }).click();
  236 |   await expect(status(page).locator('option:checked')).toHaveText('All statuses');
  237 |   await page.getByRole('button', { name: /Needs attention/ }).click();
  238 |   await expect(status(page).locator('option:checked')).toHaveText('Needs attention');
  239 |   await expect(page.getByRole('button', { name: /Needs attention/ })).toHaveAttribute('aria-pressed', 'true');
  240 |   await expect(recent(page).getByRole('heading', { name: 'No matching sends' })).toBeVisible();
  241 |   await recent(page).getByRole('button', { name: 'Clear filters' }).click();
  242 |   await expect(status(page).locator('option:checked')).toHaveText('All statuses');
  243 |   await expect(recent(page).getByRole('heading', { name: 'No email activity yet' })).toBeVisible();
  244 | });
  245 | 
  246 | test('CDB-DASH-09 sender status agrees with API', async ({ page }) => {
  247 |   const responses = await signIn(page, ['/api/sender']);
  248 |   const response = responses.get('/api/sender');
  249 |   expect(response?.status).toBe(200);
  250 |   const sender = response?.body as { configured?: unknown };
  251 |   expect(typeof sender.configured).toBe('boolean');
  252 |   test.skip(!sender.configured, 'Blocked: unconfigured sender UI requires exploration.');
  253 |   const section = page.getByRole('region', { name: 'Sender account' });
  254 |   await expect(section).toContainText('Configured');
  255 |   await expect(section).toContainText('Connection verified');
  256 |   await expect(section.getByRole('link', { name: 'Manage authorization' }))
  257 |     .toHaveAttribute('href', '/authorization');
  258 | });
  259 | 
  260 | test('CDB-DASH-10 quick actions and recent templates', async ({ page }) => {
  261 |   const responses = await signIn(page, ['/api/templates']);
  262 |   const response = responses.get('/api/templates');
  263 |   expect(response?.status).toBe(200);
  264 |   const templates = response?.body as unknown[];
  265 |   expect(Array.isArray(templates)).toBe(true);
  266 |   test.skip(templates.length === 0, 'Blocked: empty-template presentation requires exploration.');
  267 |   const quick = page.getByRole('region', { name: 'Quick actions' });
  268 |   for (const [name, href] of [
  269 |     ['Write an email', '/send-mail?view=compose'], ['Create a template', '/templates?create=1'],
  270 |     ['Browse your images', '/media-library'],
  271 |   ]) await expect(quick.getByRole('link', { name: new RegExp(name) })).toHaveAttribute('href', href);
  272 |   const recentTemplates = page.getByRole('region', { name: 'Recent templates' });
  273 |   await expect(recentTemplates.getByRole('link', { name: 'View all templates' })).toHaveAttribute('href', '/templates');
  274 |   const editLinks = recentTemplates.locator('a[href^="/templates/"][href$="/edit"]');
  275 |   const useLinks = recentTemplates.locator('a[href^="/send-mail?template="]');
  276 |   const editCount = await editLinks.count();
  277 |   expect(editCount).toBeGreaterThan(0);
  278 |   expect(editCount).toBeLessThanOrEqual(templates.length);
  279 |   expect(await useLinks.count()).toBe(editCount);
```