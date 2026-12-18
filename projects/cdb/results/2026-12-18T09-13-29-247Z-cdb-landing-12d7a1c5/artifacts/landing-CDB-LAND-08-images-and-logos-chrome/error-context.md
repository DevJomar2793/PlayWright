# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: landing.spec.ts >> CDB-LAND-08 images and logos
- Location: tests/cdb/landing/landing.spec.ts:94:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false

Call Log:
- Timeout 60000ms exceeded while waiting on the predicate
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - link "Skip to content" [ref=e3] [cursor=pointer]:
      - /url: "#main"
    - banner [ref=e5]:
      - link "SCA Contact Database home" [ref=e6] [cursor=pointer]:
        - /url: ""
        - generic [ref=e8]:
          - strong [ref=e9]: SCA
          - generic [ref=e10]: Contact Database
      - navigation "Site navigation" [ref=e11]:
        - link "Home" [ref=e12] [cursor=pointer]:
          - /url: "#page-top"
        - link "The workspace" [ref=e13] [cursor=pointer]:
          - /url: "#workspace"
        - link "How it works" [ref=e14] [cursor=pointer]:
          - /url: "#how-it-works"
        - link "Log in" [ref=e15] [cursor=pointer]:
          - /url: login
    - main [ref=e19]:
      - region "Good connections. Great follow-ups." [ref=e20]:
        - generic [ref=e21]:
          - generic [ref=e22]:
            - generic [ref=e23]: A LITTLE LESS ADMIN. A LOT MORE CONNECTION.
            - heading "Good connections. Great follow-ups." [level=1] [ref=e25]: Good connections.Great follow-ups.
            - paragraph [ref=e26]: Every contact has a story. Keep the details, craft a thoughtful email, and turn that first hello into the next conversation.
            - generic [ref=e27]:
              - link "Open your workspace" [ref=e28] [cursor=pointer]:
                - /url: login
              - link "See how it works" [ref=e31] [cursor=pointer]:
                - /url: "#how-it-works"
            - generic [ref=e34]: Your people. Your designs. All in one place.
          - generic [ref=e39]:
            - generic [ref=e40]: SCROLL THROUGH YOUR WORKSPACE
            - generic [ref=e45]:
              - generic [ref=e46]:
                - generic [ref=e51]: YOUR WORKSPACE
                - generic [ref=e52]: Interactive preview
              - generic [ref=e53]:
                - complementary [aria-hidden] [ref=e54]:
                  - generic [ref=e78]: JD
                - generic [ref=e79]:
                  - generic [ref=e80]:
                    - generic [ref=e81]: A LITTLE MORE CONNECTED
                    - generic [ref=e82]: Your workspace
                  - heading "Your attendees." [level=2] [ref=e86]
                  - paragraph [ref=e92]: Good conversations start with a familiar face.
                  - tablist "Explore the example workspace" [ref=e93]:
                    - tab "Attendees 3" [active] [selected] [ref=e94] [cursor=pointer]:
                      - text: Attendees
                      - generic [ref=e95]: "3"
                    - tab "Templates" [ref=e96] [cursor=pointer]
                    - tab "Campaigns" [ref=e97] [cursor=pointer]
                  - tabpanel "Attendees 3" [ref=e99]:
                    - generic [ref=e100]:
                      - generic [ref=e104]: Find an attendee...
                      - generic [ref=e105]: 3 attendees
                    - generic [ref=e106]:
                      - generic [ref=e107]: NAME / COMPANY
                      - generic [ref=e108]: WHERE YOU CONNECTED
                    - generic [ref=e109]:
                      - generic [ref=e110]: CKT
                      - generic [ref=e111]:
                        - strong [ref=e112]: Team CKT
                        - generic [ref=e113]: Studio North
                      - generic [ref=e114]: Design Week
                    - generic [ref=e119]:
                      - generic [ref=e120]: ML
                      - generic [ref=e121]:
                        - strong [ref=e122]: Morgan Lee
                        - generic [ref=e123]: Bright Ideas
                      - generic [ref=e124]: Tech Expo
                    - generic [ref=e129]:
                      - generic [ref=e130]: JP
                      - generic [ref=e131]:
                        - strong [ref=e132]: Jordan Parker
                        - generic [ref=e133]: Form & Field
                      - generic [ref=e134]: Design Week
                    - generic [ref=e139]: Little details. Better connections.
              - generic [ref=e143]:
                - generic [ref=e144]: Your attendee directory
                - generic [ref=e146]: Illustrative workspace
            - generic [ref=e153]:
              - text: KEEP THE DETAILS CLOSE
              - strong [ref=e154]: Team CKT · Studio North
              - paragraph [ref=e155]: A familiar face. A new possibility.
            - generic [ref=e159]:
              - generic [ref=e162]: Scroll to explore
              - generic [ref=e163]: 01 / 03
        - generic [ref=e164]:
          - generic [ref=e165]: ONE CONNECTED WORKSPACE
          - generic [ref=e166]: Your contacts
          - generic [ref=e171]: Their companies
          - generic [ref=e176]: Shared events
          - generic [ref=e179]: Personal emails
      - region "Small details. Stronger connections." [ref=e183]:
        - generic [ref=e184]:
          - generic [ref=e185]:
            - generic [ref=e186]: BUILT AROUND YOUR PEOPLE
            - heading "Small details. Stronger connections." [level=2] [ref=e187]: Small details.Stronger connections.
          - paragraph [ref=e188]: A name, a place, a conversation worth continuing. Give it all a home, then make your next move.
        - generic [ref=e189]:
          - article [ref=e190]:
            - heading "More than a name in a list." [level=3] [ref=e196]
            - paragraph [ref=e197]: Bring people, companies, and events together. Pick up where the conversation left off.
            - generic "Example contact details" [ref=e198]:
              - generic [ref=e199]: CKT
              - generic [ref=e200]:
                - strong [ref=e201]: Team CKT
                - generic [ref=e202]: Studio North
              - generic [ref=e203]: Connected
              - generic [ref=e205]:
                - generic [ref=e206]: Milan, Italy
                - generic [ref=e210]: Design Week
          - article [ref=e213]:
            - heading "A little more you." [level=3] [ref=e218]
            - paragraph [ref=e219]: Your words. Your images. Email designs with a personal touch.
            - generic "Illustrative email design" [ref=e220]:
              - generic [ref=e221]: YOUR SIGNATURE STYLE
              - generic [ref=e226]:
                - text: A NOTE FROM STUDIO NORTH
                - strong [ref=e227]: Lovely to meet you.
                - paragraph [ref=e228]: Here’s to the next conversation.
                - generic [ref=e229]: Let’s keep in touch
          - article [ref=e233]:
            - heading "Send it with intention." [level=3] [ref=e238]
            - paragraph [ref=e239]: A quick hello now, or a follow-up for later. Find the right moment.
            - generic "Example scheduled follow-up" [ref=e240]:
              - generic [ref=e244]:
                - generic [ref=e245]: A THOUGHTFUL FOLLOW-UP
                - strong [ref=e246]: On your schedule.
              - generic [ref=e247]: Ready for the next hello
        - paragraph [ref=e253]: A glimpse of what’s possible. All preview contacts and messages are illustrative.
      - region "Behind every email, there’s a person." [ref=e254]:
        - generic [ref=e256]:
          - generic [ref=e257]:
            - generic [ref=e258]:
              - generic [ref=e259]: A PERSONAL EMAIL. A LASTING CONNECTION.
              - heading "Behind every email, there’s a person." [level=2] [ref=e260]: Behind every email,there’s a person.
            - paragraph [ref=e261]: Compose a thoughtful follow-up, add your recipients, and send a little hello straight to their inboxes.
          - img "A boy representing Team CKT on the left composes an email on a mobile phone. An envelope travels to a group of three boys on the right. Morgan’s phone shows the new-email notification and received email, illustrating the recipients’ inboxes." [ref=e262]:
            - generic [ref=e291]:
              - text: Team CKT
              - generic [ref=e292]: Composing an email
            - generic [ref=e370]:
              - text: Morgan & friends
              - generic [ref=e371]: Your email recipients
            - generic [ref=e372]:
              - generic [ref=e374]: 9:41
              - strong [ref=e385]: Compose email
              - generic [ref=e390]:
                - generic [ref=e391]:
                  - generic [ref=e392]: From
                  - strong [ref=e393]: Team CKT
                - generic [ref=e394]:
                  - generic [ref=e395]: To
                  - strong [ref=e396]: Morgan + 2 recipients
                - generic [ref=e397]:
                  - generic [ref=e398]: Subject
                  - strong [ref=e399]: Great meeting you
              - generic [ref=e400]:
                - generic [ref=e401]:
                  - paragraph [ref=e402]: Hi Morgan,
                  - paragraph [ref=e403]: Lovely meeting you at Design Week. Let’s keep in touch.
                  - paragraph [ref=e404]: Best,Team CKT
                - generic [ref=e406]: Writing email…
              - generic [ref=e408]:
                - generic [ref=e409]: Send email
                - generic [ref=e413]: Sent
            - generic [ref=e419]:
              - generic [ref=e421]: 9:41
              - generic [ref=e428]:
                - strong [ref=e432]: Inbox
                - generic [ref=e433]: "1"
              - generic [ref=e434]:
                - generic [ref=e435]: You’re all caught up.
                - generic [ref=e440]:
                  - generic [ref=e441]:
                    - generic [ref=e442]: CKT
                    - generic [ref=e443]:
                      - strong [ref=e444]: Team CKT
                      - generic [ref=e445]: to me · Just now
                  - generic [ref=e447]: teamckt@studionorth.example
                  - heading "Great meeting you" [level=3] [ref=e448]
                  - generic [ref=e449]:
                    - paragraph [ref=e450]: Hi Morgan,
                    - paragraph [ref=e451]: Lovely meeting you at Design Week. Let’s keep in touch.
                    - paragraph [ref=e452]: Best,Team CKT
              - generic [ref=e454]: 1 new email
            - generic: A personal email
            - generic [ref=e465]:
              - strong [ref=e466]: New email from Team CKT
              - generic [ref=e467]: Great meeting you
          - generic [ref=e471]:
            - generic [ref=e472]: Scroll to follow the email
            - list [ref=e476]:
              - listitem [ref=e477]:
                - generic [ref=e478]: "01"
                - text: Compose email
              - listitem [ref=e479]:
                - generic [ref=e480]: "02"
                - text: Send email
              - listitem [ref=e481]:
                - generic [ref=e482]: "03"
                - text: Arrives in inbox
            - status [ref=e483]: Team CKT is composing a personal follow-up email…
            - generic [ref=e485]: An illustrative email journey.
      - generic [ref=e487]:
        - region "Less busywork. More possibility." [ref=e488]:
          - generic [ref=e489]:
            - generic [ref=e490]: FROM HELLO TO WHAT’S NEXT
            - heading "Less busywork. More possibility." [level=2] [ref=e491]: Less busywork.More possibility.
            - paragraph [ref=e492]: A simple flow that leaves more room for the human part.
            - link "Find your flow" [ref=e493] [cursor=pointer]:
              - /url: login
          - generic [ref=e496]:
            - article [ref=e497]:
              - generic [ref=e498]: "01"
              - generic [ref=e499]:
                - heading "Start with your people" [level=3] [ref=e500]
                - paragraph [ref=e505]: Find the right person by company, location, or tradeshow. Keep the little details close.
            - article [ref=e506]:
              - generic [ref=e507]: "02"
              - generic [ref=e508]:
                - heading "Add your own touch" [level=3] [ref=e509]
                - paragraph [ref=e513]: Choose a saved template or start fresh. Make your message feel like it came from you.
            - article [ref=e514]:
              - generic [ref=e515]: "03"
              - generic [ref=e516]:
                - heading "Keep it going" [level=3] [ref=e517]
                - paragraph [ref=e521]: Preview, send, or schedule your follow-up. See your sending activity in one place.
        - region "Your next great conversation starts with a little hello." [ref=e522]:
          - generic [ref=e530]: THOUGHTFULLY CONNECTED
          - heading "Your next great conversation starts with a little hello." [level=2] [ref=e531]: Your next great conversationstarts with a little hello.
          - paragraph [ref=e532]: Make a little room for better follow-ups.
          - link "Open your workspace" [ref=e533] [cursor=pointer]:
            - /url: login
    - contentinfo [ref=e537]:
      - link "SCA Contact Database home" [ref=e538] [cursor=pointer]:
        - /url: ""
        - generic [ref=e540]:
          - strong [ref=e541]: SCA
          - generic [ref=e542]: Contact Database
      - generic [ref=e543]: A little more personal. A lot more connected.
      - link "Back to top" [ref=e544] [cursor=pointer]:
        - /url: "#page-top"
  - alert [ref=e548]
```

# Test source

```ts
  3   | 
  4   | test.beforeEach(async ({ page }) => {
  5   |   const base = process.env.CDB_BASE_URL;
  6   |   if (!base) throw new Error('Blocked: missing CDB_BASE_URL');
  7   |   if (new URL(base).origin !== 'https://cdb.dev.ckt.ph') throw new Error('Blocked: unapproved CDB_BASE_URL');
  8   |   await page.goto('/');
  9   | });
  10  | 
  11  | test.afterEach(async ({ page }, info) => {
  12  |   if (info.status !== 'failed' && info.status !== 'timedOut') return;
  13  |   await page.screenshot({ path: path.resolve('projects/cdb/screen_shots', process.env.CDB_LANDING_RUN_ID!, `${info.project.name}-${info.testId}.png`), fullPage: true });
  14  | });
  15  | 
  16  | async function checkTabs(page: Page) {
  17  |   for (const name of ['Templates', 'Campaigns', 'Attendees 3']) {
  18  |     await page.getByRole('tab', { name, exact: true }).click();
  19  |     await expect(page.getByRole('tab', { name, exact: true })).toHaveAttribute('aria-selected', 'true');
  20  |     await expect(page.getByRole('tab', { selected: true })).toHaveCount(1);
  21  |     await expect(page.getByRole('tabpanel')).toHaveCount(1);
  22  |     const panel = page.getByRole('tabpanel');
  23  |     await expect(panel).toBeVisible();
  24  |     await expect(panel).toContainText(name === 'Templates' ? 'The first follow-up' : name === 'Campaigns' ? 'Sending activity' : 'Morgan Lee');
  25  |   }
  26  | }
  27  | 
  28  | test('CDB-LAND-01 structure and content', async ({ page }) => {
  29  |   await expect(page).toHaveTitle('SCA Contact Database');
  30  |   await expect(page.getByRole('main')).toHaveCount(1);
  31  |   await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  32  |   await expect(page.getByRole('heading', { level: 1 })).toContainText('Good connections.');
  33  |   await expect(page.getByRole('navigation', { name: 'Site navigation' })).toBeVisible();
  34  |   await expect(page.getByRole('contentinfo')).toBeVisible();
  35  |   await expect(page.getByText('A glimpse of what’s possible. All preview contacts and messages are illustrative.')).toBeVisible();
  36  | });
  37  | 
  38  | test('CDB-LAND-02 desktop section navigation', async ({ page }) => {
  39  |   for (const name of ['The workspace', 'How it works', 'See how it works', 'Back to top', 'Home']) {
  40  |     const link = page.getByRole('link', { name, exact: true });
  41  |     const href = await link.getAttribute('href');
  42  |     expect(href).toMatch(/^#/);
  43  |     await link.click();
  44  |     await expect(page).toHaveURL(new RegExp(`${href}$`));
  45  |     await expect(page.locator(href!)).toBeInViewport();
  46  |   }
  47  | });
  48  | 
  49  | test('CDB-LAND-03 login entry links', async ({ page }) => {
  50  |   for (const [name, index] of [['Log in', 0], ['Open your workspace', 0], ['Open your workspace', 1], ['Find your flow', 0]] as const) {
  51  |     await page.getByRole('link', { name, exact: true }).nth(index).click();
  52  |     await expect(page).toHaveURL(/\/login$/);
  53  |     await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
  54  |     await page.goto('/');
  55  |   }
  56  | });
  57  | 
  58  | test('CDB-LAND-04 brand home navigation', async ({ page }) => {
  59  |   for (const landmark of ['banner', 'contentinfo'] as const) {
  60  |     await page.getByRole(landmark).getByRole('link', { name: 'SCA Contact Database home' }).click();
  61  |     await expect(page).toHaveURL(/\/$/);
  62  |     await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  63  |   }
  64  |   await page.goto('/login');
  65  |   await page.getByRole('link', { name: 'Back to home', exact: true }).click();
  66  |   await expect(page).toHaveURL(/\/$/);
  67  | });
  68  | 
  69  | test('CDB-LAND-05 preview tab states', async ({ page }) => {
  70  |   await checkTabs(page);
  71  | });
  72  | 
  73  | test('CDB-LAND-06 keyboard accessibility', async ({ page }, info) => {
  74  |   const tabKey = String(info.project.metadata.tabToAllControls || 'Tab');
  75  |   await page.keyboard.press(tabKey);
  76  |   await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  77  |   await page.keyboard.press('Enter');
  78  |   await expect(page).toHaveURL(/#main$/);
  79  |   const tab = page.getByRole('tab', { name: 'Templates', exact: true });
  80  |   await tab.focus();
  81  |   await expect(tab).toBeFocused();
  82  |   await page.keyboard.press('Enter');
  83  |   await expect(tab).toHaveAttribute('aria-selected', 'true');
  84  |   await info.attach('keyboard-scope.txt', { body: 'Skip link and Enter activation verified. Arrow/Home/End model and focus contrast require confirmation.', contentType: 'text/plain' });
  85  | });
  86  | 
  87  | test('CDB-LAND-07 responsive layout @mobile', async ({ page }) => {
  88  |   await expect(page.getByRole('link', { name: 'Log in', exact: true })).toBeVisible();
  89  |   await checkTabs(page);
  90  |   expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  91  |   await expect(page.getByRole('link', { name: 'Open your workspace', exact: true }).last()).toBeVisible();
  92  | });
  93  | 
  94  | test('CDB-LAND-08 images and logos', async ({ page }, info) => {
  95  |   await checkTabs(page);
  96  |   await expect(async () => {
  97  |     const images = await page.locator('img:visible').evaluateAll(elements => elements.map(element => {
  98  |       const image = element as HTMLImageElement;
  99  |       return { loaded: image.complete && image.naturalWidth > 0, fit: getComputedStyle(image).objectFit };
  100 |     }));
  101 |     expect(images.length).toBeGreaterThan(0);
  102 |     for (const image of images) expect(image.loaded).toBe(true);
> 103 |   }).toPass({ timeout: 60_000 });
      |      ^ Error: expect(received).toBe(expected) // Object.is equality
  104 |   await expect(page.getByRole('link', { name: 'SCA Contact Database home' })).toHaveCount(2);
  105 |   await info.attach('image-accessibility.txt', { body: 'Empty alt attributes were observed during exploration. Decorative intent requires design confirmation; automated visual distortion certification is not claimed.', contentType: 'text/plain' });
  106 | });
  107 | 
  108 | test('CDB-LAND-09 email journey and motion', async ({ page }, info) => {
  109 |   await page.emulateMedia({ reducedMotion: 'reduce' });
  110 |   const journey = page.getByRole('region', { name: 'Behind every email, there’s a person.' });
  111 |   await journey.scrollIntoViewIfNeeded();
  112 |   await expect(journey.getByRole('img')).toHaveAccessibleName(/composes an email/);
  113 |   await expect(journey.getByRole('status')).not.toBeEmpty();
  114 |   await expect(page.locator('video,audio,iframe')).toHaveCount(0);
  115 |   await info.attach('motion-limit.txt', { body: 'Reduced-motion rendering and accessible status checked. Exact animation transitions and motion suppression require confirmed design expectations; no email is sent.', contentType: 'text/plain' });
  116 | });
  117 | 
  118 | test('CDB-LAND-10 network and console', async ({ page }, info) => {
  119 |   const errors: string[] = [];
  120 |   page.on('pageerror', error => errors.push(error.message));
  121 |   const response = await page.reload();
  122 |   expect(response?.status()).toBe(200);
  123 |   expect(await response!.text()).toContain('Good connections.');
  124 |   await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  125 |   expect(errors, 'Uncaught application errors after reload').toEqual([]);
  126 |   await info.attach('api-scope.txt', { body: 'Actual document GET and HTML body checked. No landing business API was observed or invented. Asset-by-asset verification and preload warnings require further review.', contentType: 'text/plain' });
  127 | });
  128 | 
  129 | test('CDB-LAND-11 resource failure and recovery', async ({ page }) => {
  130 |   await page.route('**/_next/image?**', route => route.abort('failed'));
  131 |   await page.reload();
  132 |   await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  133 |   await expect(page.getByRole('link', { name: 'Log in', exact: true })).toBeVisible();
  134 |   await page.unroute('**/_next/image?**');
  135 |   await page.reload();
  136 |   await expect(async () => {
  137 |     expect(await page.locator('img:visible').evaluateAll(images => images.every(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
  138 |   }).toPass({ timeout: 60_000 });
  139 | });
  140 | 
```