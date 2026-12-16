# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> CDB-LOGIN-11 home links preserve signed-out state
- Location: tests/cdb/login/login.spec.ts:244:1

# Error details

```
Error: page.goto: NS_BINDING_ABORTED; maybe frame was detached?
Call log:
  - navigating to "https://cdb.dev.ckt.ph/login", waiting until "load"

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - generic [ref=f1e2]:
    - link "Skip to content" [ref=f1e3] [cursor=pointer]:
      - /url: "#main"
    - banner [ref=f1e5]:
      - link "SCA Contact Database home" [ref=f1e6] [cursor=pointer]:
        - /url: ""
        - generic [ref=f1e8]:
          - strong [ref=f1e9]: SCA
          - generic [ref=f1e10]: Contact Database
      - navigation "Site navigation" [ref=f1e11]:
        - link "Home" [ref=f1e12] [cursor=pointer]:
          - /url: "#page-top"
        - link "The workspace" [ref=f1e13] [cursor=pointer]:
          - /url: "#workspace"
        - link "How it works" [ref=f1e14] [cursor=pointer]:
          - /url: "#how-it-works"
        - link "Log in" [ref=f1e15] [cursor=pointer]:
          - /url: login
    - main [ref=f1e19]:
      - region "Good connections. Great follow-ups." [ref=f1e20]:
        - generic [ref=f1e21]:
          - generic [ref=f1e22]:
            - generic [ref=f1e23]: A LITTLE LESS ADMIN. A LOT MORE CONNECTION.
            - heading "Good connections. Great follow-ups." [level=1] [ref=f1e25]: Good connections.Great follow-ups.
            - paragraph [ref=f1e26]: Every contact has a story. Keep the details, craft a thoughtful email, and turn that first hello into the next conversation.
            - generic [ref=f1e27]:
              - link "Open your workspace" [ref=f1e28] [cursor=pointer]:
                - /url: login
              - link "See how it works" [ref=f1e32] [cursor=pointer]:
                - /url: "#how-it-works"
            - generic [ref=f1e36]: Your people. Your designs. All in one place.
          - generic [ref=f1e41]:
            - generic [ref=f1e42]: SCROLL THROUGH YOUR WORKSPACE
            - generic [ref=f1e47]:
              - generic [ref=f1e48]:
                - generic [ref=f1e53]: YOUR WORKSPACE
                - generic [ref=f1e54]: Interactive preview
              - generic [ref=f1e55]:
                - complementary [aria-hidden] [ref=f1e56]:
                  - generic [ref=f1e91]: JD
                - generic [ref=f1e92]:
                  - generic [ref=f1e93]:
                    - generic [ref=f1e94]: A LITTLE MORE CONNECTED
                    - generic [ref=f1e95]: Your workspace
                  - heading "Your attendees." [level=2] [ref=f1e99]
                  - paragraph [ref=f1e105]: Good conversations start with a familiar face.
                  - tablist "Explore the example workspace" [ref=f1e106]:
                    - tab "Attendees 3" [selected] [ref=f1e107] [cursor=pointer]:
                      - text: Attendees
                      - generic [ref=f1e108]: "3"
                    - tab "Templates" [ref=f1e109] [cursor=pointer]
                    - tab "Campaigns" [ref=f1e110] [cursor=pointer]
                  - tabpanel "Attendees 3" [ref=f1e112]:
                    - generic [ref=f1e113]:
                      - generic [ref=f1e117]: Find an attendee...
                      - generic [ref=f1e118]: 3 attendees
                    - generic [ref=f1e119]:
                      - generic [ref=f1e120]: NAME / COMPANY
                      - generic [ref=f1e121]: WHERE YOU CONNECTED
                    - generic [ref=f1e122]:
                      - generic [ref=f1e123]: CKT
                      - generic [ref=f1e124]:
                        - strong [ref=f1e125]: Team CKT
                        - generic [ref=f1e126]: Studio North
                      - generic [ref=f1e127]: Design Week
                    - generic [ref=f1e132]:
                      - generic [ref=f1e133]: ML
                      - generic [ref=f1e134]:
                        - strong [ref=f1e135]: Morgan Lee
                        - generic [ref=f1e136]: Bright Ideas
                      - generic [ref=f1e137]: Tech Expo
                    - generic [ref=f1e142]:
                      - generic [ref=f1e143]: JP
                      - generic [ref=f1e144]:
                        - strong [ref=f1e145]: Jordan Parker
                        - generic [ref=f1e146]: Form & Field
                      - generic [ref=f1e147]: Design Week
                    - generic [ref=f1e152]: Little details. Better connections.
              - generic [ref=f1e156]:
                - generic [ref=f1e157]: Your attendee directory
                - generic [ref=f1e159]: Illustrative workspace
            - generic [ref=f1e166]:
              - text: KEEP THE DETAILS CLOSE
              - strong [ref=f1e167]: Team CKT · Studio North
              - paragraph [ref=f1e168]: A familiar face. A new possibility.
            - generic [ref=f1e172]:
              - generic [ref=f1e176]: Scroll to explore
              - generic [ref=f1e177]: 01 / 03
        - generic [ref=f1e178]:
          - generic [ref=f1e179]: ONE CONNECTED WORKSPACE
          - generic [ref=f1e180]: Your contacts
          - generic [ref=f1e185]: Their companies
          - generic [ref=f1e192]: Shared events
          - generic [ref=f1e204]: Personal emails
      - region "Small details. Stronger connections." [ref=f1e208]:
        - generic [ref=f1e209]:
          - generic [ref=f1e210]:
            - generic [ref=f1e211]: BUILT AROUND YOUR PEOPLE
            - heading "Small details. Stronger connections." [level=2] [ref=f1e212]: Small details.Stronger connections.
          - paragraph [ref=f1e213]: A name, a place, a conversation worth continuing. Give it all a home, then make your next move.
        - generic [ref=f1e214]:
          - article [ref=f1e215]:
            - heading "More than a name in a list." [level=3] [ref=f1e221]
            - paragraph [ref=f1e222]: Bring people, companies, and events together. Pick up where the conversation left off.
            - generic "Example contact details" [ref=f1e223]:
              - generic [ref=f1e224]: CKT
              - generic [ref=f1e225]:
                - strong [ref=f1e226]: Team CKT
                - generic [ref=f1e227]: Studio North
              - generic [ref=f1e228]: Connected
              - generic [ref=f1e230]:
                - generic [ref=f1e231]: Milan, Italy
                - generic [ref=f1e235]: Design Week
          - article [ref=f1e247]:
            - heading "A little more you." [level=3] [ref=f1e252]
            - paragraph [ref=f1e253]: Your words. Your images. Email designs with a personal touch.
            - generic "Illustrative email design" [ref=f1e254]:
              - generic [ref=f1e255]: YOUR SIGNATURE STYLE
              - generic [ref=f1e260]:
                - text: A NOTE FROM STUDIO NORTH
                - strong [ref=f1e261]: Lovely to meet you.
                - paragraph [ref=f1e262]: Here’s to the next conversation.
                - generic [ref=f1e263]: Let’s keep in touch
          - article [ref=f1e267]:
            - heading "Send it with intention." [level=3] [ref=f1e272]
            - paragraph [ref=f1e273]: A quick hello now, or a follow-up for later. Find the right moment.
            - generic "Example scheduled follow-up" [ref=f1e274]:
              - generic [ref=f1e287]:
                - generic [ref=f1e288]: A THOUGHTFUL FOLLOW-UP
                - strong [ref=f1e289]: On your schedule.
              - generic [ref=f1e290]: Ready for the next hello
        - paragraph [ref=f1e296]: A glimpse of what’s possible. All preview contacts and messages are illustrative.
      - region "Behind every email, there’s a person." [ref=f1e297]:
        - generic [ref=f1e299]:
          - generic [ref=f1e300]:
            - generic [ref=f1e301]:
              - generic [ref=f1e302]: A PERSONAL EMAIL. A LASTING CONNECTION.
              - heading "Behind every email, there’s a person." [level=2] [ref=f1e303]: Behind every email,there’s a person.
            - paragraph [ref=f1e304]: Compose a thoughtful follow-up, add your recipients, and send a little hello straight to their inboxes.
          - img "A boy representing Team CKT on the left composes an email on a mobile phone. An envelope travels to a group of three boys on the right. Morgan’s phone shows the new-email notification and received email, illustrating the recipients’ inboxes." [ref=f1e305]:
            - generic [ref=f1e335]:
              - text: Team CKT
              - generic [ref=f1e336]: Composing an email
            - generic [ref=f1e420]:
              - text: Morgan & friends
              - generic [ref=f1e421]: Your email recipients
            - generic [ref=f1e422]:
              - generic [ref=f1e424]: 9:41
              - strong [ref=f1e435]: Compose email
              - generic [ref=f1e440]:
                - generic [ref=f1e441]:
                  - generic [ref=f1e442]: From
                  - strong [ref=f1e443]: Team CKT
                - generic [ref=f1e444]:
                  - generic [ref=f1e445]: To
                  - strong [ref=f1e446]: Morgan + 2 recipients
                - generic [ref=f1e447]:
                  - generic [ref=f1e448]: Subject
                  - strong [ref=f1e449]: Great meeting you
              - generic [ref=f1e450]:
                - generic [ref=f1e451]:
                  - paragraph [ref=f1e452]: Hi Morgan,
                  - paragraph [ref=f1e453]: Lovely meeting you at Design Week. Let’s keep in touch.
                  - paragraph [ref=f1e454]: Best,Team CKT
                - generic [ref=f1e456]: Writing email…
              - generic [ref=f1e458]:
                - generic [ref=f1e459]: Send email
                - generic [ref=f1e463]: Sent
            - generic [ref=f1e469]:
              - generic [ref=f1e471]: 9:41
              - generic [ref=f1e478]:
                - strong [ref=f1e482]: Inbox
                - generic [ref=f1e483]: "1"
              - generic [ref=f1e484]:
                - generic [ref=f1e485]: You’re all caught up.
                - generic [ref=f1e490]:
                  - generic [ref=f1e491]:
                    - generic [ref=f1e492]: CKT
                    - generic [ref=f1e493]:
                      - strong [ref=f1e494]: Team CKT
                      - generic [ref=f1e495]: to me · Just now
                  - generic [ref=f1e497]: teamckt@studionorth.example
                  - heading "Great meeting you" [level=3] [ref=f1e498]
                  - generic [ref=f1e499]:
                    - paragraph [ref=f1e500]: Hi Morgan,
                    - paragraph [ref=f1e501]: Lovely meeting you at Design Week. Let’s keep in touch.
                    - paragraph [ref=f1e502]: Best,Team CKT
              - generic [ref=f1e504]: 1 new email
            - generic: A personal email
            - generic [ref=f1e515]:
              - strong [ref=f1e516]: New email from Team CKT
              - generic [ref=f1e517]: Great meeting you
          - generic [ref=f1e521]:
            - generic [ref=f1e522]: Scroll to follow the email
            - list [ref=f1e527]:
              - listitem [ref=f1e528]:
                - generic [ref=f1e529]: "01"
                - text: Compose email
              - listitem [ref=f1e530]:
                - generic [ref=f1e531]: "02"
                - text: Send email
              - listitem [ref=f1e532]:
                - generic [ref=f1e533]: "03"
                - text: Arrives in inbox
            - status [ref=f1e534]: Team CKT is composing a personal follow-up email…
            - generic [ref=f1e536]: An illustrative email journey.
      - generic [ref=f1e538]:
        - region "Less busywork. More possibility." [ref=f1e539]:
          - generic [ref=f1e540]:
            - generic [ref=f1e541]: FROM HELLO TO WHAT’S NEXT
            - heading "Less busywork. More possibility." [level=2] [ref=f1e542]: Less busywork.More possibility.
            - paragraph [ref=f1e543]: A simple flow that leaves more room for the human part.
            - link "Find your flow" [ref=f1e544] [cursor=pointer]:
              - /url: login
          - generic [ref=f1e548]:
            - article [ref=f1e549]:
              - generic [ref=f1e550]: "01"
              - generic [ref=f1e551]:
                - heading "Start with your people" [level=3] [ref=f1e552]
                - paragraph [ref=f1e557]: Find the right person by company, location, or tradeshow. Keep the little details close.
            - article [ref=f1e558]:
              - generic [ref=f1e559]: "02"
              - generic [ref=f1e560]:
                - heading "Add your own touch" [level=3] [ref=f1e561]
                - paragraph [ref=f1e565]: Choose a saved template or start fresh. Make your message feel like it came from you.
            - article [ref=f1e566]:
              - generic [ref=f1e567]: "03"
              - generic [ref=f1e568]:
                - heading "Keep it going" [level=3] [ref=f1e569]
                - paragraph [ref=f1e573]: Preview, send, or schedule your follow-up. See your sending activity in one place.
        - region "Your next great conversation starts with a little hello." [ref=f1e574]:
          - generic [ref=f1e582]: THOUGHTFULLY CONNECTED
          - heading "Your next great conversation starts with a little hello." [level=2] [ref=f1e583]: Your next great conversationstarts with a little hello.
          - paragraph [ref=f1e584]: Make a little room for better follow-ups.
          - link "Open your workspace" [ref=f1e585] [cursor=pointer]:
            - /url: login
    - contentinfo [ref=f1e590]:
      - link "SCA Contact Database home" [ref=f1e591] [cursor=pointer]:
        - /url: ""
        - generic [ref=f1e593]:
          - strong [ref=f1e594]: SCA
          - generic [ref=f1e595]: Contact Database
      - generic [ref=f1e596]: A little more personal. A lot more connected.
      - link "Back to top" [ref=f1e597] [cursor=pointer]:
        - /url: "#page-top"
  - alert [ref=f1e601]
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
      |                               ^ Error: page.goto: NS_BINDING_ABORTED; maybe frame was detached?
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