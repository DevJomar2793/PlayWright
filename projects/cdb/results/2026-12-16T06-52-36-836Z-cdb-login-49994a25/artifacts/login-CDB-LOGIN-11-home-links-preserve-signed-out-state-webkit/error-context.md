# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> CDB-LOGIN-11 home links preserve signed-out state
- Location: tests/cdb/login/login.spec.ts:244:1

# Error details

```
Error: page.goto: Navigation to "https://cdb.dev.ckt.ph/login" is interrupted by another navigation to "https://cdb.dev.ckt.ph/"
Call log:
  - navigating to "https://cdb.dev.ckt.ph/login", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - link "Skip to content" [ref=f1e3]:
    - /url: "#main"
  - banner [ref=f1e5]:
    - link "SCA Contact Database home" [ref=f1e6]:
      - /url: ""
      - generic [ref=f1e8]:
        - strong [ref=f1e9]: SCA
        - generic [ref=f1e10]: Contact Database
    - navigation "Site navigation" [ref=f1e11]:
      - link "Home" [ref=f1e12]:
        - /url: "#page-top"
      - link "The workspace" [ref=f1e13]:
        - /url: "#workspace"
      - link "How it works" [ref=f1e14]:
        - /url: "#how-it-works"
      - link "Log in" [ref=f1e15]:
        - /url: login
  - main [ref=f1e19]:
    - region "Good connections. Great follow-ups." [ref=f1e20]:
      - generic [ref=f1e21]:
        - generic [ref=f1e22]:
          - generic [ref=f1e23]: A LITTLE LESS ADMIN. A LOT MORE CONNECTION.
          - heading "Good connections. Great follow-ups." [level=1] [ref=f1e25]: Good connections.Great follow-ups.
          - paragraph [ref=f1e26]: Every contact has a story. Keep the details, craft a thoughtful email, and turn that first hello into the next conversation.
          - generic [ref=f1e27]:
            - link "Open your workspace" [ref=f1e28]:
              - /url: login
            - link "See how it works" [ref=f1e31]:
              - /url: "#how-it-works"
          - generic [ref=f1e34]: Your people. Your designs. All in one place.
        - generic [ref=f1e39]:
          - generic [ref=f1e40]: SCROLL THROUGH YOUR WORKSPACE
          - generic [ref=f1e45]:
            - generic [ref=f1e46]:
              - generic [ref=f1e51]: YOUR WORKSPACE
              - generic [ref=f1e52]: Interactive preview
            - generic [ref=f1e53]:
              - complementary [aria-hidden] [ref=f1e54]:
                - generic [ref=f1e78]: JD
              - generic [ref=f1e79]:
                - generic [ref=f1e80]:
                  - generic [ref=f1e81]: A LITTLE MORE CONNECTED
                  - generic [ref=f1e82]: Your workspace
                - heading "Your attendees." [level=2] [ref=f1e86]
                - paragraph [ref=f1e92]: Good conversations start with a familiar face.
                - tablist "Explore the example workspace" [ref=f1e93]:
                  - tab "Attendees 3" [selected] [ref=f1e94] [cursor=pointer]:
                    - text: Attendees
                    - generic [ref=f1e95]: "3"
                  - tab "Templates" [ref=f1e96] [cursor=pointer]
                  - tab "Campaigns" [ref=f1e97] [cursor=pointer]
                - tabpanel "Attendees 3" [ref=f1e99]:
                  - generic [ref=f1e100]:
                    - generic [ref=f1e104]: Find an attendee...
                    - generic [ref=f1e105]: 3 attendees
                  - generic [ref=f1e106]:
                    - generic [ref=f1e107]: NAME / COMPANY
                    - generic [ref=f1e108]: WHERE YOU CONNECTED
                  - generic [ref=f1e109]:
                    - generic [ref=f1e110]: CKT
                    - generic [ref=f1e111]:
                      - strong [ref=f1e112]: Team CKT
                      - generic [ref=f1e113]: Studio North
                    - generic [ref=f1e114]: Design Week
                  - generic [ref=f1e119]:
                    - generic [ref=f1e120]: ML
                    - generic [ref=f1e121]:
                      - strong [ref=f1e122]: Morgan Lee
                      - generic [ref=f1e123]: Bright Ideas
                    - generic [ref=f1e124]: Tech Expo
                  - generic [ref=f1e129]:
                    - generic [ref=f1e130]: JP
                    - generic [ref=f1e131]:
                      - strong [ref=f1e132]: Jordan Parker
                      - generic [ref=f1e133]: Form & Field
                    - generic [ref=f1e134]: Design Week
                  - generic [ref=f1e139]: Little details. Better connections.
            - generic [ref=f1e143]:
              - generic [ref=f1e144]: Your attendee directory
              - generic [ref=f1e146]: Illustrative workspace
          - generic [ref=f1e153]:
            - text: KEEP THE DETAILS CLOSE
            - strong [ref=f1e154]: Team CKT · Studio North
            - paragraph [ref=f1e155]: A familiar face. A new possibility.
          - generic [ref=f1e159]:
            - generic [ref=f1e162]: Scroll to explore
            - generic [ref=f1e163]: 01 / 03
      - generic [ref=f1e164]:
        - generic [ref=f1e165]: ONE CONNECTED WORKSPACE
        - generic [ref=f1e166]: Your contacts
        - generic [ref=f1e171]: Their companies
        - generic [ref=f1e176]: Shared events
        - generic [ref=f1e179]: Personal emails
    - region "Small details. Stronger connections." [ref=f1e183]:
      - generic [ref=f1e184]:
        - generic [ref=f1e185]:
          - generic [ref=f1e186]: BUILT AROUND YOUR PEOPLE
          - heading "Small details. Stronger connections." [level=2] [ref=f1e187]: Small details.Stronger connections.
        - paragraph [ref=f1e188]: A name, a place, a conversation worth continuing. Give it all a home, then make your next move.
      - generic [ref=f1e189]:
        - article [ref=f1e190]:
          - heading "More than a name in a list." [level=3] [ref=f1e196]
          - paragraph [ref=f1e197]: Bring people, companies, and events together. Pick up where the conversation left off.
          - generic "Example contact details" [ref=f1e198]:
            - generic [ref=f1e199]: CKT
            - generic [ref=f1e200]:
              - strong [ref=f1e201]: Team CKT
              - generic [ref=f1e202]: Studio North
            - generic [ref=f1e203]: Connected
            - generic [ref=f1e205]:
              - generic [ref=f1e206]: Milan, Italy
              - generic [ref=f1e210]: Design Week
        - article [ref=f1e213]:
          - heading "A little more you." [level=3] [ref=f1e218]
          - paragraph [ref=f1e219]: Your words. Your images. Email designs with a personal touch.
          - generic "Illustrative email design" [ref=f1e220]:
            - generic [ref=f1e221]: YOUR SIGNATURE STYLE
            - generic [ref=f1e226]:
              - text: A NOTE FROM STUDIO NORTH
              - strong [ref=f1e227]: Lovely to meet you.
              - paragraph [ref=f1e228]: Here’s to the next conversation.
              - generic [ref=f1e229]: Let’s keep in touch
        - article [ref=f1e233]:
          - heading "Send it with intention." [level=3] [ref=f1e238]
          - paragraph [ref=f1e239]: A quick hello now, or a follow-up for later. Find the right moment.
          - generic "Example scheduled follow-up" [ref=f1e240]:
            - generic [ref=f1e244]:
              - generic [ref=f1e245]: A THOUGHTFUL FOLLOW-UP
              - strong [ref=f1e246]: On your schedule.
            - generic [ref=f1e247]: Ready for the next hello
      - paragraph [ref=f1e253]: A glimpse of what’s possible. All preview contacts and messages are illustrative.
    - region "Behind every email, there’s a person." [ref=f1e254]:
      - generic [ref=f1e256]:
        - generic [ref=f1e257]:
          - generic [ref=f1e258]:
            - generic [ref=f1e259]: A PERSONAL EMAIL. A LASTING CONNECTION.
            - heading "Behind every email, there’s a person." [level=2] [ref=f1e260]: Behind every email,there’s a person.
          - paragraph [ref=f1e261]: Compose a thoughtful follow-up, add your recipients, and send a little hello straight to their inboxes.
        - img "A boy representing Team CKT on the left composes an email on a mobile phone. An envelope travels to a group of three boys on the right. Morgan’s phone shows the new-email notification and received email, illustrating the recipients’ inboxes." [ref=f1e262]:
          - generic [ref=f1e291]:
            - text: Team CKT
            - generic [ref=f1e292]: Composing an email
          - generic [ref=f1e370]:
            - text: Morgan & friends
            - generic [ref=f1e371]: Your email recipients
          - generic [ref=f1e372]:
            - generic [ref=f1e374]: 9:41
            - strong [ref=f1e385]: Compose email
            - generic [ref=f1e390]:
              - generic [ref=f1e391]:
                - generic [ref=f1e392]: From
                - strong [ref=f1e393]: Team CKT
              - generic [ref=f1e394]:
                - generic [ref=f1e395]: To
                - strong [ref=f1e396]: Morgan + 2 recipients
              - generic [ref=f1e397]:
                - generic [ref=f1e398]: Subject
                - strong [ref=f1e399]: Great meeting you
            - generic [ref=f1e400]:
              - generic [ref=f1e401]:
                - paragraph [ref=f1e402]: Hi Morgan,
                - paragraph [ref=f1e403]: Lovely meeting you at Design Week. Let’s keep in touch.
                - paragraph [ref=f1e404]: Best,Team CKT
              - generic [ref=f1e406]: Writing email…
            - generic [ref=f1e408]:
              - generic [ref=f1e409]: Send email
              - generic [ref=f1e413]: Sent
          - generic [ref=f1e419]:
            - generic [ref=f1e421]: 9:41
            - generic [ref=f1e428]:
              - strong [ref=f1e432]: Inbox
              - generic [ref=f1e433]: "1"
            - generic [ref=f1e434]:
              - generic [ref=f1e435]: You’re all caught up.
              - generic [ref=f1e440]:
                - generic [ref=f1e441]:
                  - generic [ref=f1e442]: CKT
                  - generic [ref=f1e443]:
                    - strong [ref=f1e444]: Team CKT
                    - generic [ref=f1e445]: to me · Just now
                - generic [ref=f1e447]: teamckt@studionorth.example
                - heading "Great meeting you" [level=3] [ref=f1e448]
                - generic [ref=f1e449]:
                  - paragraph [ref=f1e450]: Hi Morgan,
                  - paragraph [ref=f1e451]: Lovely meeting you at Design Week. Let’s keep in touch.
                  - paragraph [ref=f1e452]: Best,Team CKT
            - generic [ref=f1e454]: 1 new email
          - generic: A personal email
          - generic [ref=f1e465]:
            - strong [ref=f1e466]: New email from Team CKT
            - generic [ref=f1e467]: Great meeting you
        - generic [ref=f1e471]:
          - generic [ref=f1e472]: Scroll to follow the email
          - list [ref=f1e476]:
            - listitem [ref=f1e477]:
              - generic [ref=f1e478]: "01"
              - text: Compose email
            - listitem [ref=f1e479]:
              - generic [ref=f1e480]: "02"
              - text: Send email
            - listitem [ref=f1e481]:
              - generic [ref=f1e482]: "03"
              - text: Arrives in inbox
          - status [ref=f1e483]: Team CKT is composing a personal follow-up email…
          - generic [ref=f1e485]: An illustrative email journey.
    - generic [ref=f1e487]:
      - region "Less busywork. More possibility." [ref=f1e488]:
        - generic [ref=f1e489]:
          - generic [ref=f1e490]: FROM HELLO TO WHAT’S NEXT
          - heading "Less busywork. More possibility." [level=2] [ref=f1e491]: Less busywork.More possibility.
          - paragraph [ref=f1e492]: A simple flow that leaves more room for the human part.
          - link "Find your flow" [ref=f1e493]:
            - /url: login
        - generic [ref=f1e496]:
          - article [ref=f1e497]:
            - generic [ref=f1e498]: "01"
            - generic [ref=f1e499]:
              - heading "Start with your people" [level=3] [ref=f1e500]
              - paragraph [ref=f1e505]: Find the right person by company, location, or tradeshow. Keep the little details close.
          - article [ref=f1e506]:
            - generic [ref=f1e507]: "02"
            - generic [ref=f1e508]:
              - heading "Add your own touch" [level=3] [ref=f1e509]
              - paragraph [ref=f1e513]: Choose a saved template or start fresh. Make your message feel like it came from you.
          - article [ref=f1e514]:
            - generic [ref=f1e515]: "03"
            - generic [ref=f1e516]:
              - heading "Keep it going" [level=3] [ref=f1e517]
              - paragraph [ref=f1e521]: Preview, send, or schedule your follow-up. See your sending activity in one place.
      - region "Your next great conversation starts with a little hello." [ref=f1e522]:
        - generic [ref=f1e530]: THOUGHTFULLY CONNECTED
        - heading "Your next great conversation starts with a little hello." [level=2] [ref=f1e531]: Your next great conversationstarts with a little hello.
        - paragraph [ref=f1e532]: Make a little room for better follow-ups.
        - link "Open your workspace" [ref=f1e533]:
          - /url: login
  - contentinfo [ref=f1e537]:
    - link "SCA Contact Database home" [ref=f1e538]:
      - /url: ""
      - generic [ref=f1e540]:
        - strong [ref=f1e541]: SCA
        - generic [ref=f1e542]: Contact Database
    - generic [ref=f1e543]: A little more personal. A lot more connected.
    - link "Back to top" [ref=f1e544]:
      - /url: "#page-top"
```

# Test source

```ts
  1   | import { test, expect, type Page, type Request, type Response } from '@playwright/test';
  2   | import { createHash } from 'node:crypto';
  3   | import { mkdirSync } from 'node:fs';
  4   | import path from 'node:path';
  5   | 
  6   | const base = process.env.CDB_BASE_URL?.trim();
  7   | const username = process.env.CDB_USERNAME?.trim();
  8   | const password = process.env.CDB_PASSWORD;
  9   | const invalidEmail = 'nonexistent-cdb-qa@example.invalid';
  10  | const invalidPassword = 'CDB-QA-invalid-password-only';
  11  | const errorText = 'Incorrect email or password.';
  12  | 
  13  | test.use({ viewport: { width: 1440, height: 900 } });
  14  | 
  15  | test.beforeEach(() => {
  16  |   test.skip(!base, 'Blocked: missing CDB_BASE_URL.');
  17  |   let url: URL;
  18  |   try { url = new URL(base!); }
  19  |   catch { test.skip(true, 'Blocked: CDB_BASE_URL is not a valid URL.'); return; }
  20  |   test.skip(url.protocol !== 'https:', 'Blocked: CDB_BASE_URL must use HTTPS.');
  21  | });
  22  | 
  23  | test.afterEach(async ({ page }, info) => {
  24  |   if (info.status !== 'failed' && info.status !== 'timedOut') return;
  25  |   if (new URL(page.url()).pathname !== '/login') {
  26  |     info.annotations.push({ type: 'evidence', description: 'Failure screenshot withheld outside login to avoid account data exposure.' });
  27  |     return;
  28  |   }
  29  |   const runId = process.env.CDB_LOGIN_RUN_ID;
  30  |   if (!runId) return;
  31  |   const folder = path.resolve('projects/cdb/screen_shots', runId);
  32  |   mkdirSync(folder, { recursive: true });
  33  |   const id = createHash('sha256').update(info.testId).digest('hex').slice(0, 12);
  34  |   const file = path.join(folder, `${info.project.name}-${id}-${info.retry}.png`);
  35  |   try {
  36  |     await page.screenshot({ path: file, fullPage: true, mask: [page.locator('input')] });
  37  |     info.annotations.push({ type: 'screenshot', description: file });
  38  |   } catch {
  39  |     info.annotations.push({ type: 'evidence', description: 'Failure screenshot unavailable.' });
  40  |   }
  41  | });
  42  | 
  43  | function target(pathname: string) { return new URL(pathname, base!).href; }
  44  | async function expectPath(page: Page, pathname: string) {
  45  |   await expect.poll(() => new URL(page.url()).pathname).toBe(pathname);
  46  |   await expect.poll(() => new URL(page.url()).origin).toBe(new URL(base!).origin);
  47  | }
  48  | function email(page: Page) { return page.getByLabel('Email address', { exact: true }); }
  49  | function secret(page: Page) { return page.getByLabel('Password', { exact: true }); }
  50  | function submit(page: Page) { return page.getByRole('button', { name: 'Log in', exact: true }); }
  51  | function loginAlert(page: Page) {
  52  |   return page.getByRole('region', { name: 'Log in to your workspace' }).getByRole('alert');
  53  | }
  54  | 
  55  | async function open(page: Page) {
> 56  |   const response = await page.goto(target('/login'));
      |                               ^ Error: page.goto: Navigation to "https://cdb.dev.ckt.ph/login" is interrupted by another navigation to "https://cdb.dev.ckt.ph/"
  57  |   expect(response?.status()).toBe(200);
  58  |   await expectPath(page, '/login');
  59  |   await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  60  | }
  61  | 
  62  | function requireCredentials() {
  63  |   test.skip(!username || !password, [
  64  |     'Blocked: missing',
  65  |     ...(!username ? ['CDB_USERNAME'] : []),
  66  |     ...(!password ? ['CDB_PASSWORD'] : []),
  67  |   ].join(' '));
  68  |   return { username: username!, password: password! };
  69  | }
  70  | 
  71  | function loginResponses(page: Page) {
  72  |   const posts: Request[] = [];
  73  |   const record = (request: Request) => {
  74  |     if (request.method() === 'POST' && new URL(request.url()).pathname === '/api/session/login') posts.push(request);
  75  |   };
  76  |   page.on('request', record);
  77  |   return { posts, stop: () => page.off('request', record) };
  78  | }
  79  | 
  80  | function isLogin(response: Response) {
  81  |   return response.request().method() === 'POST' && new URL(response.url()).pathname === '/api/session/login';
  82  | }
  83  | 
  84  | async function fillAndSubmit(page: Page, user: string, pass: string) {
  85  |   await email(page).fill(user);
  86  |   await secret(page).fill(pass);
  87  |   const tracker = loginResponses(page);
  88  |   const responsePromise = page.waitForResponse(isLogin);
  89  |   await submit(page).click();
  90  |   const response = await responsePromise;
  91  |   expect(await response.request().headerValue('content-type')).toContain('application/json');
  92  |   const payload = response.request().postDataJSON();
  93  |   expect(Object.keys(payload).sort()).toEqual(['email', 'password']);
  94  |   expect(typeof payload.email).toBe('string');
  95  |   expect(typeof payload.password).toBe('string');
  96  |   return { response, tracker };
  97  | }
  98  | 
  99  | async function assertUnauthenticated(page: Page) {
  100 |   await page.goto(target('/dashboard'));
  101 |   await expectPath(page, '/login');
  102 |   await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  103 | }
  104 | 
  105 | async function assertRejected(page: Page, user: string, pass: string) {
  106 |   await open(page);
  107 |   const { response, tracker } = await fillAndSubmit(page, user, pass);
  108 |   expect(response.status()).toBe(401);
  109 |   const body = await response.json();
  110 |   expect(body.detail === errorText).toBe(true);
  111 |   await expect(loginAlert(page)).toHaveText(errorText);
  112 |   await expectPath(page, '/login');
  113 |   await assertUnauthenticated(page);
  114 |   expect(tracker.posts).toHaveLength(1);
  115 |   tracker.stop();
  116 | }
  117 | 
  118 | async function assertNativeBlock(page: Page, user: string, pass: string, field: 'email' | 'password') {
  119 |   await open(page);
  120 |   await email(page).fill(user);
  121 |   await secret(page).fill(pass);
  122 |   const tracker = loginResponses(page);
  123 |   await submit(page).click();
  124 |   const input = field === 'email' ? email(page) : secret(page);
  125 |   await expect(input).toBeFocused();
  126 |   expect(await input.evaluate((element: HTMLInputElement) => element.validity.valueMissing)).toBe(true);
  127 |   expect(await input.evaluate((element: HTMLInputElement) => element.validationMessage.length)).toBeGreaterThan(0);
  128 |   await expectPath(page, '/login');
  129 |   await expect(loginAlert(page)).toHaveCount(0);
  130 |   expect(tracker.posts).toHaveLength(0);
  131 |   tracker.stop();
  132 |   await assertUnauthenticated(page);
  133 | }
  134 | 
  135 | test('CDB-LOGIN-01 page content and controls', async ({ page }) => {
  136 |   await open(page);
  137 |   await expect(page).toHaveTitle('Log in · SCA Contact Database');
  138 |   await expect(page.getByText('Use your workspace email and password to log in.')).toBeVisible();
  139 |   await expect(email(page)).toBeVisible();
  140 |   await expect(secret(page)).toBeVisible();
  141 |   await expect(page.getByRole('button', { name: 'Show password' })).toBeVisible();
  142 |   await expect(submit(page)).toBeVisible();
  143 |   await expect(page.getByRole('link', { name: 'Back to home' })).toBeVisible();
  144 |   await expect(page.getByRole('link', { name: 'SCA Contact Database home', exact: true })).toBeVisible();
  145 |   const image = page.locator('img').first();
  146 |   await expect.poll(() => image.evaluate((element: HTMLImageElement) =>
  147 |     element.complete && element.naturalWidth > 0 && element.naturalHeight > 0)).toBe(true);
  148 |   await expect(page.getByRole('checkbox')).toHaveCount(0);
  149 |   await expect(page.getByRole('link', { name: /forgot password/i })).toHaveCount(0);
  150 |   await expect(page.locator('select,video,iframe,embed,object')).toHaveCount(0);
  151 | });
  152 | 
  153 | test('CDB-LOGIN-02 show and hide password', async ({ page }) => {
  154 |   await open(page);
  155 |   const tracker = loginResponses(page);
  156 |   await secret(page).fill('synthetic-only');
```