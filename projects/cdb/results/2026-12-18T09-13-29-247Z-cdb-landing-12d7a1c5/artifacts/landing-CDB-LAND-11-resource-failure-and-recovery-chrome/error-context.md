# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: landing.spec.ts >> CDB-LAND-11 resource failure and recovery
- Location: tests/cdb/landing/landing.spec.ts:129:1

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
- generic [active] [ref=f2e1]:
  - generic [ref=f2e2]:
    - link "Skip to content" [ref=f2e3] [cursor=pointer]:
      - /url: "#main"
    - banner [ref=f2e5]:
      - link "SCA Contact Database home" [ref=f2e6] [cursor=pointer]:
        - /url: ""
        - generic [ref=f2e8]:
          - strong [ref=f2e9]: SCA
          - generic [ref=f2e10]: Contact Database
      - navigation "Site navigation" [ref=f2e11]:
        - link "Home" [ref=f2e12] [cursor=pointer]:
          - /url: "#page-top"
        - link "The workspace" [ref=f2e13] [cursor=pointer]:
          - /url: "#workspace"
        - link "How it works" [ref=f2e14] [cursor=pointer]:
          - /url: "#how-it-works"
        - link "Log in" [ref=f2e15] [cursor=pointer]:
          - /url: login
    - main [ref=f2e19]:
      - region "Good connections. Great follow-ups." [ref=f2e20]:
        - generic [ref=f2e21]:
          - generic [ref=f2e22]:
            - generic [ref=f2e23]: A LITTLE LESS ADMIN. A LOT MORE CONNECTION.
            - heading "Good connections. Great follow-ups." [level=1] [ref=f2e25]: Good connections.Great follow-ups.
            - paragraph [ref=f2e26]: Every contact has a story. Keep the details, craft a thoughtful email, and turn that first hello into the next conversation.
            - generic [ref=f2e27]:
              - link "Open your workspace" [ref=f2e28] [cursor=pointer]:
                - /url: login
              - link "See how it works" [ref=f2e31] [cursor=pointer]:
                - /url: "#how-it-works"
            - generic [ref=f2e34]: Your people. Your designs. All in one place.
          - generic [ref=f2e39]:
            - generic [ref=f2e40]: SCROLL THROUGH YOUR WORKSPACE
            - generic [ref=f2e45]:
              - generic [ref=f2e46]:
                - generic [ref=f2e51]: YOUR WORKSPACE
                - generic [ref=f2e52]: Interactive preview
              - generic [ref=f2e53]:
                - complementary [aria-hidden] [ref=f2e54]:
                  - generic [ref=f2e78]: JD
                - generic [ref=f2e79]:
                  - generic [ref=f2e80]:
                    - generic [ref=f2e81]: A LITTLE MORE CONNECTED
                    - generic [ref=f2e82]: Your workspace
                  - heading "Your attendees." [level=2] [ref=f2e86]
                  - paragraph [ref=f2e92]: Good conversations start with a familiar face.
                  - tablist "Explore the example workspace" [ref=f2e93]:
                    - tab "Attendees 3" [selected] [ref=f2e94] [cursor=pointer]:
                      - text: Attendees
                      - generic [ref=f2e95]: "3"
                    - tab "Templates" [ref=f2e96] [cursor=pointer]
                    - tab "Campaigns" [ref=f2e97] [cursor=pointer]
                  - tabpanel "Attendees 3" [ref=f2e99]:
                    - generic [ref=f2e100]:
                      - generic [ref=f2e104]: Find an attendee...
                      - generic [ref=f2e105]: 3 attendees
                    - generic [ref=f2e106]:
                      - generic [ref=f2e107]: NAME / COMPANY
                      - generic [ref=f2e108]: WHERE YOU CONNECTED
                    - generic [ref=f2e109]:
                      - generic [ref=f2e110]: CKT
                      - generic [ref=f2e111]:
                        - strong [ref=f2e112]: Team CKT
                        - generic [ref=f2e113]: Studio North
                      - generic [ref=f2e114]: Design Week
                    - generic [ref=f2e119]:
                      - generic [ref=f2e120]: ML
                      - generic [ref=f2e121]:
                        - strong [ref=f2e122]: Morgan Lee
                        - generic [ref=f2e123]: Bright Ideas
                      - generic [ref=f2e124]: Tech Expo
                    - generic [ref=f2e129]:
                      - generic [ref=f2e130]: JP
                      - generic [ref=f2e131]:
                        - strong [ref=f2e132]: Jordan Parker
                        - generic [ref=f2e133]: Form & Field
                      - generic [ref=f2e134]: Design Week
                    - generic [ref=f2e139]: Little details. Better connections.
              - generic [ref=f2e143]:
                - generic [ref=f2e144]: Your attendee directory
                - generic [ref=f2e146]: Illustrative workspace
            - generic [ref=f2e153]:
              - text: KEEP THE DETAILS CLOSE
              - strong [ref=f2e154]: Team CKT · Studio North
              - paragraph [ref=f2e155]: A familiar face. A new possibility.
            - generic [ref=f2e159]:
              - generic [ref=f2e162]: Scroll to explore
              - generic [ref=f2e163]: 01 / 03
        - generic [ref=f2e164]:
          - generic [ref=f2e165]: ONE CONNECTED WORKSPACE
          - generic [ref=f2e166]: Your contacts
          - generic [ref=f2e171]: Their companies
          - generic [ref=f2e176]: Shared events
          - generic [ref=f2e179]: Personal emails
      - region "Small details. Stronger connections." [ref=f2e183]:
        - generic [ref=f2e184]:
          - generic [ref=f2e185]:
            - generic [ref=f2e186]: BUILT AROUND YOUR PEOPLE
            - heading "Small details. Stronger connections." [level=2] [ref=f2e187]: Small details.Stronger connections.
          - paragraph [ref=f2e188]: A name, a place, a conversation worth continuing. Give it all a home, then make your next move.
        - generic [ref=f2e189]:
          - article [ref=f2e190]:
            - heading "More than a name in a list." [level=3] [ref=f2e196]
            - paragraph [ref=f2e197]: Bring people, companies, and events together. Pick up where the conversation left off.
            - generic "Example contact details" [ref=f2e198]:
              - generic [ref=f2e199]: CKT
              - generic [ref=f2e200]:
                - strong [ref=f2e201]: Team CKT
                - generic [ref=f2e202]: Studio North
              - generic [ref=f2e203]: Connected
              - generic [ref=f2e205]:
                - generic [ref=f2e206]: Milan, Italy
                - generic [ref=f2e210]: Design Week
          - article [ref=f2e213]:
            - heading "A little more you." [level=3] [ref=f2e218]
            - paragraph [ref=f2e219]: Your words. Your images. Email designs with a personal touch.
            - generic "Illustrative email design" [ref=f2e220]:
              - generic [ref=f2e221]: YOUR SIGNATURE STYLE
              - generic [ref=f2e226]:
                - text: A NOTE FROM STUDIO NORTH
                - strong [ref=f2e227]: Lovely to meet you.
                - paragraph [ref=f2e228]: Here’s to the next conversation.
                - generic [ref=f2e229]: Let’s keep in touch
          - article [ref=f2e233]:
            - heading "Send it with intention." [level=3] [ref=f2e238]
            - paragraph [ref=f2e239]: A quick hello now, or a follow-up for later. Find the right moment.
            - generic "Example scheduled follow-up" [ref=f2e240]:
              - generic [ref=f2e244]:
                - generic [ref=f2e245]: A THOUGHTFUL FOLLOW-UP
                - strong [ref=f2e246]: On your schedule.
              - generic [ref=f2e247]: Ready for the next hello
        - paragraph [ref=f2e253]: A glimpse of what’s possible. All preview contacts and messages are illustrative.
      - region "Behind every email, there’s a person." [ref=f2e254]:
        - generic [ref=f2e256]:
          - generic [ref=f2e257]:
            - generic [ref=f2e258]:
              - generic [ref=f2e259]: A PERSONAL EMAIL. A LASTING CONNECTION.
              - heading "Behind every email, there’s a person." [level=2] [ref=f2e260]: Behind every email,there’s a person.
            - paragraph [ref=f2e261]: Compose a thoughtful follow-up, add your recipients, and send a little hello straight to their inboxes.
          - img "A boy representing Team CKT on the left composes an email on a mobile phone. An envelope travels to a group of three boys on the right. Morgan’s phone shows the new-email notification and received email, illustrating the recipients’ inboxes." [ref=f2e262]:
            - generic [ref=f2e291]:
              - text: Team CKT
              - generic [ref=f2e292]: Composing an email
            - generic [ref=f2e370]:
              - text: Morgan & friends
              - generic [ref=f2e371]: Your email recipients
            - generic [ref=f2e372]:
              - generic [ref=f2e374]: 9:41
              - strong [ref=f2e385]: Compose email
              - generic [ref=f2e390]:
                - generic [ref=f2e391]:
                  - generic [ref=f2e392]: From
                  - strong [ref=f2e393]: Team CKT
                - generic [ref=f2e394]:
                  - generic [ref=f2e395]: To
                  - strong [ref=f2e396]: Morgan + 2 recipients
                - generic [ref=f2e397]:
                  - generic [ref=f2e398]: Subject
                  - strong [ref=f2e399]: Great meeting you
              - generic [ref=f2e400]:
                - generic [ref=f2e401]:
                  - paragraph [ref=f2e402]: Hi Morgan,
                  - paragraph [ref=f2e403]: Lovely meeting you at Design Week. Let’s keep in touch.
                  - paragraph [ref=f2e404]: Best,Team CKT
                - generic [ref=f2e406]: Writing email…
              - generic [ref=f2e408]:
                - generic [ref=f2e409]: Send email
                - generic [ref=f2e413]: Sent
            - generic [ref=f2e419]:
              - generic [ref=f2e421]: 9:41
              - generic [ref=f2e428]:
                - strong [ref=f2e432]: Inbox
                - generic [ref=f2e433]: "1"
              - generic [ref=f2e434]:
                - generic [ref=f2e435]: You’re all caught up.
                - generic [ref=f2e440]:
                  - generic [ref=f2e441]:
                    - generic [ref=f2e442]: CKT
                    - generic [ref=f2e443]:
                      - strong [ref=f2e444]: Team CKT
                      - generic [ref=f2e445]: to me · Just now
                  - generic [ref=f2e447]: teamckt@studionorth.example
                  - heading "Great meeting you" [level=3] [ref=f2e448]
                  - generic [ref=f2e449]:
                    - paragraph [ref=f2e450]: Hi Morgan,
                    - paragraph [ref=f2e451]: Lovely meeting you at Design Week. Let’s keep in touch.
                    - paragraph [ref=f2e452]: Best,Team CKT
              - generic [ref=f2e454]: 1 new email
            - generic: A personal email
            - generic [ref=f2e465]:
              - strong [ref=f2e466]: New email from Team CKT
              - generic [ref=f2e467]: Great meeting you
          - generic [ref=f2e471]:
            - generic [ref=f2e472]: Scroll to follow the email
            - list [ref=f2e476]:
              - listitem [ref=f2e477]:
                - generic [ref=f2e478]: "01"
                - text: Compose email
              - listitem [ref=f2e479]:
                - generic [ref=f2e480]: "02"
                - text: Send email
              - listitem [ref=f2e481]:
                - generic [ref=f2e482]: "03"
                - text: Arrives in inbox
            - status [ref=f2e483]: Team CKT is composing a personal follow-up email…
            - generic [ref=f2e485]: An illustrative email journey.
      - generic [ref=f2e487]:
        - region "Less busywork. More possibility." [ref=f2e488]:
          - generic [ref=f2e489]:
            - generic [ref=f2e490]: FROM HELLO TO WHAT’S NEXT
            - heading "Less busywork. More possibility." [level=2] [ref=f2e491]: Less busywork.More possibility.
            - paragraph [ref=f2e492]: A simple flow that leaves more room for the human part.
            - link "Find your flow" [ref=f2e493] [cursor=pointer]:
              - /url: login
          - generic [ref=f2e496]:
            - article [ref=f2e497]:
              - generic [ref=f2e498]: "01"
              - generic [ref=f2e499]:
                - heading "Start with your people" [level=3] [ref=f2e500]
                - paragraph [ref=f2e505]: Find the right person by company, location, or tradeshow. Keep the little details close.
            - article [ref=f2e506]:
              - generic [ref=f2e507]: "02"
              - generic [ref=f2e508]:
                - heading "Add your own touch" [level=3] [ref=f2e509]
                - paragraph [ref=f2e513]: Choose a saved template or start fresh. Make your message feel like it came from you.
            - article [ref=f2e514]:
              - generic [ref=f2e515]: "03"
              - generic [ref=f2e516]:
                - heading "Keep it going" [level=3] [ref=f2e517]
                - paragraph [ref=f2e521]: Preview, send, or schedule your follow-up. See your sending activity in one place.
        - region "Your next great conversation starts with a little hello." [ref=f2e522]:
          - generic [ref=f2e530]: THOUGHTFULLY CONNECTED
          - heading "Your next great conversation starts with a little hello." [level=2] [ref=f2e531]: Your next great conversationstarts with a little hello.
          - paragraph [ref=f2e532]: Make a little room for better follow-ups.
          - link "Open your workspace" [ref=f2e533] [cursor=pointer]:
            - /url: login
    - contentinfo [ref=f2e537]:
      - link "SCA Contact Database home" [ref=f2e538] [cursor=pointer]:
        - /url: ""
        - generic [ref=f2e540]:
          - strong [ref=f2e541]: SCA
          - generic [ref=f2e542]: Contact Database
      - generic [ref=f2e543]: A little more personal. A lot more connected.
      - link "Back to top" [ref=f2e544] [cursor=pointer]:
        - /url: "#page-top"
  - alert [ref=f2e548]
```

# Test source

```ts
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
  103 |   }).toPass({ timeout: 60_000 });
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
> 138 |   }).toPass({ timeout: 60_000 });
      |      ^ Error: expect(received).toBe(expected) // Object.is equality
  139 | });
  140 | 
```