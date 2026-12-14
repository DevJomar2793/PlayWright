import { test, expect, type Locator, type Page, type Request } from '@playwright/test';

const desktop = { width: 1440, height: 900 };
const expectedURL = 'https://www-test.scrapcatapp.com/';
const metals = ['PLATINUM', 'PALLADIUM', 'RHODIUM'];
const blankFeedback = 'Username & Password Required!';
const navigation = [
  { id: '04', role: 'button', name: /See How.*ScrapCATapp Works/i, path: '/what_is_sca' },
  { id: '05', role: 'button', name: /What is the ScrapCATapp Index/i, path: '/what_is_sca_price_index' },
  { id: '06', role: 'button', name: /Learn more about ScrapCATapp/i, path: '/learn_about_us' },
  { id: '07', role: 'button', name: /Sign-Up for a New Account/i, path: '/signup' },
  { id: '08', role: 'link', name: 'Sign up here!', path: '/signup' },
  { id: '09', role: 'link', name: 'Forgot Username/Password?', path: '/forgot_password' },
  { id: '10', role: 'link', name: 'Contact Us', path: '/contact-us' },
] as const;

function linkControl(page: Page, entry: typeof navigation[number]) {
  return page.getByRole(entry.role, { name: entry.name, exact: true }).filter({ visible: true });
}

const login = (page: Page) => page.getByRole('button', { name: /Log in/ });
const username = (page: Page) => page.getByRole('textbox', { name: 'Username', exact: true });
const password = (page: Page) => page.getByPlaceholder('Password', { exact: true });
const mask = (page: Page) => page.getByText('$**,***,***', { exact: true });
const library = (page: Page) => page.getByRole('button', { name: /Learn About Us!.*ScrapCATapp Videos/i });

async function openPage(page: Page, path = '/') {
  const response = await page.goto(path);
  expect(response?.status()).toBe(200);
  await expect(page).toHaveURL(new URL(path, expectedURL).href);
}

async function follow(page: Page, path: string, activate: () => Promise<void>) {
  const destination = new URL(path, expectedURL).href;
  const [response] = await Promise.all([
    page.waitForResponse(r => r.url() === destination
      && r.request().isNavigationRequest() && r.request().frame() === page.mainFrame()),
    activate(),
  ]);
  expect(response.status()).toBe(200);
  await expect(page).toHaveURL(destination);
  await page.waitForLoadState('load');
}

async function checkPlayback(video: Locator) {
  await expect(video).toBeVisible();
  await expect(video).toHaveCount(1);
  await expect(video).toHaveJSProperty('controls', true);
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.readyState)).toBeGreaterThanOrEqual(1);
  const start = await video.evaluate((el: HTMLVideoElement) => el.currentTime);
  await video.evaluate((el: HTMLVideoElement) => el.play());
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(start);
  await video.evaluate((el: HTMLVideoElement) => el.pause());
  await expect(video).toHaveJSProperty('paused', true);
}

test.beforeEach(({ baseURL }) => {
  test.skip(!baseURL, 'Blocked: missing or empty SCA_BASE_URL.');
  let authorized = false;
  try {
    authorized = new URL(baseURL ?? '').href === expectedURL;
  } catch {
    // Keep rejected environment values out of test output.
  }
  test.skip(!authorized, 'Blocked: SCA_BASE_URL must identify the authorized SCA test homepage.');
});

test.describe('Desktop and viewport layout', () => {
  test.use({ viewport: desktop });

  test('LANDING-01 desktop homepage and masked sales total', async ({ page }) => {
    await openPage(page);

    await expect(page).toHaveTitle('Welcome to ScrapCATapp.com! - Homepage');
    await expect(page.getByText('The Premier Online Auction Marketplace', { exact: true })).toBeVisible();
    for (const entry of navigation.slice(0, 4)) await expect(linkControl(page, entry)).toBeVisible();
    for (const metal of metals) await expect(page.getByText(metal, { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'ScrapCATapp Marketplace Sales to Date' })).toBeVisible();
    await expect(mask(page)).toBeVisible();
    for (const control of [username(page), password(page), login(page)]) await expect(control).toBeVisible();
    const image = page.getByRole('img', { name: 'Auctions Work!', exact: true });
    await expect(image).toBeVisible();
    await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  });

  test('LANDING-02 narrow homepage fits the viewport', { tag: '@mobile' }, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openPage(page);

    for (const control of [linkControl(page, navigation[3]), username(page), password(page), login(page),
      linkControl(page, navigation[5]), linkControl(page, navigation[6]), mask(page)]) {
      await expect(control).toBeVisible();
    }
    await expect.poll(() => page.evaluate(() =>
      document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test('LANDING-03 live quotes show a dollar amount for each metal', async ({ page }) => {
    const [response] = await Promise.all([
      page.waitForResponse(r => new URL(r.url()).pathname === '/api/v4/pgm_logs/'
        && r.request().method() === 'GET'),
      openPage(page),
    ]);

    expect(response.status()).toBe(200);
    for (const metal of metals) {
      const label = page.locator('.metal-header').filter({ hasText: new RegExp('^' + metal + '$') });
      await expect(label).toBeVisible();
      await expect(label.locator('xpath=following-sibling::*[1]').and(page.locator('.metal-value')))
        .toHaveText(/^\$\s*\d[\d,]*(?:\.\d{2})?$/);
    }
  });

  for (const entry of navigation) {
    test('LANDING-' + entry.id + ' homepage navigation to ' + entry.path, async ({ page }) => {
      await openPage(page);
      await follow(page, entry.path, () => linkControl(page, entry).click());
    });
  }

  for (const width of [1440, 768, 390]) {
    test('LANDING-11 visible link and button inventory at ' + width + 'px', {
      tag: width === 390 ? '@mobile' : [],
    }, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await openPage(page);

      await expect(page.locator('a[href]:visible')).toHaveCount(width === 390 ? 6 : 7);
      await expect(page.locator('button:visible')).toHaveCount(5);
      for (const entry of navigation.slice(0, 4)) {
        const anchor = page.locator('a[href="' + entry.path + '"]:visible').filter({ has: linkControl(page, entry) });
        await expect(anchor).toBeVisible();
      }
      const secondarySignup = linkControl(page, navigation[4]);
      if (width === 390) await expect(secondarySignup).toBeHidden();
      else await expect(secondarySignup).toBeVisible();
    });
  }

  test('LANDING-12 blank login gives required-field feedback without sign-in', async ({ page }) => {
    await openPage(page);
    const userField = username(page);
    const passwordField = password(page);
    const feedback = page.locator('#logRes');
    await userField.fill('');
    await passwordField.fill('');
    await expect(userField).toHaveValue('');
    await expect(passwordField).toHaveValue('');

    const requests: string[] = [];
    const recordSignIn = (request: Request) => {
      if (request.method() === 'POST' && new URL(request.url()).pathname === '/api/web/signin') {
        requests.push('sign-in POST');
      }
    };
    page.on('request', recordSignIn);
    try {
      await login(page).click();

      await expect(feedback).toBeVisible();
      await expect(feedback).toHaveText(blankFeedback);
      await expect.poll(async () => {
        const [passwordBox, feedbackBox] = await Promise.all([passwordField.boundingBox(), feedback.boundingBox()]);
        return !!passwordBox && !!feedbackBox && feedbackBox.y >= passwordBox.y + passwordBox.height;
      }, { message: 'Validation message is below the password field' }).toBe(true);
      await expect(page).toHaveURL(expectedURL);
      await expect(login(page)).toBeVisible();
      expect(requests).toHaveLength(0);
    } finally {
      page.off('request', recordSignIn);
    }
  });

  test('LANDING-13 animation MP4 plays and pauses', async ({ page }) => {
    await openPage(page);
    await follow(page, navigation[0].path, () => linkControl(page, navigation[0]).click());

    const video = page.locator('video');
    await checkPlayback(video);
    const mediaURL = new URL(await video.evaluate((el: HTMLVideoElement) => el.currentSrc));
    expect(mediaURL.hostname).toBe('www.scrapcatapp.com');
    expect(decodeURIComponent(mediaURL.pathname)).toBe('/videos/1 - What is ScrapCATapp.mp4');
  });

  for (const from of ['/what_is_sca', '/learn_about_us']) {
    test('LANDING-14 video library has no visible player from ' + from, async ({ page }) => {
      await openPage(page, from);
      await follow(page, '/learn_about_us_videos', () => library(page).click());

      await expect(page.locator('video:visible, iframe:visible, embed:visible, object:visible')).toHaveCount(0);
    });
  }

  for (const [label, key, path] of [
    ['marketing link', 'Enter', '/what_is_sca'],
    ['marketing button', 'Space', '/what_is_sca'],
    ['recovery link', 'Enter', '/forgot_password'],
  ] as const) {
    test('LANDING-19 keyboard activates ' + label, async ({ page }, { project }) => {
      await openPage(page);
      const tabKey = project.metadata.tabToAllControls === 'Alt+Tab' ? 'Alt+Tab' : 'Tab';
      const target = label === 'marketing link' ? page.locator('a[href="/what_is_sca"]:visible')
        : linkControl(page, navigation[label === 'marketing button' ? 0 : 5]);
      for (let i = 0; i < 16; i++) {
        if (await target.evaluate(el => document.activeElement === el)) break;
        await page.keyboard.press(tabKey);
      }
      await expect(target).toBeFocused();
      await follow(page, path, () => page.keyboard.press(key));
    });
  }

  for (const [from, path] of [
    ['/what_is_sca', '/'],
    ['/learn_about_us', '/wwh_sca'],
    ['/learn_about_us', '/faq_sca'],
    ['/learn_about_us', '/sca_vs_trad'],
    ['/what_is_sca_price_index', '/sca_mailbox_archive'],
  ] as const) {
    test('LANDING-20 onward navigation from ' + from + ' to ' + path, async ({ page }) => {
      await openPage(page, from);
      const target = path === '/'
        ? page.getByRole('button', { name: /Back to ScrapCATapp.com/ })
        : path === '/sca_mailbox_archive'
          ? page.getByRole('button', { name: /View the ScrapCATapp Mailbox Archive/i })
          : page.locator('a[href="' + path + '"]:visible');
      await follow(page, path, () => target.click());
    });
  }

  test('LANDING-21 blank signup stays on the Personal step', async ({ page }, info) => {
    await openPage(page);
    await follow(page, '/signup', () => linkControl(page, navigation[3]).click());
    await page.getByRole('button', { name: 'Next', exact: true }).filter({ visible: true }).click();

    await expect(page.getByPlaceholder('First Name', { exact: true })).toBeVisible();
    await expect(page.getByPlaceholder('Business Name', { exact: true })).toBeHidden();
    const feedback = await page.locator('[role="alert"]:visible, .invalid-feedback:visible').allTextContents();
    if (feedback.length) await info.attach('signup-feedback', { body: feedback.join('\n'), contentType: 'text/plain' });
  });

  test('LANDING-22 recovery entry form', async ({ page }) => {
    await openPage(page);
    await follow(page, '/forgot_password', () => linkControl(page, navigation[5]).click());

    await expect(page.getByPlaceholder('Enter your Email Address Here!', { exact: true })).toBeVisible();
    await expect(page.locator('input#submit-button-forgot[type="submit"]')).toBeVisible();
  });

  test('LANDING-22 contact entry form', async ({ page }) => {
    await openPage(page);
    await follow(page, '/contact-us', () => linkControl(page, navigation[6]).click());

    for (const placeholder of ['First Name', 'Last Name', 'Business Name', 'Phone Number', 'Email Address']) {
      await expect(page.getByPlaceholder(placeholder, { exact: true })).toBeVisible();
    }
    await expect(page.getByPlaceholder(/Enter Message Here/)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Submit Message', exact: true })).toBeVisible();
  });
});

test('LANDING-15 browser smoke: homepage and animation', { tag: '@browser-smoke' }, async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await openPage(page);
  await expect(login(page)).toBeVisible();
  await follow(page, navigation[0].path, () => linkControl(page, navigation[0]).click());

  await checkPlayback(page.locator('video'));
});

test.describe('Mobile touch', { tag: ['@mobile', '@touch'] }, () => {
  for (const entry of navigation.filter(entry => entry.id !== '08')) {
    test('LANDING-16 tap navigates to ' + entry.path, async ({ page }) => {
      await openPage(page);
      await follow(page, entry.path, () => linkControl(page, entry).tap());
    });
  }

  test('LANDING-17 tap focuses username and blank login shows feedback', async ({ page }) => {
    await page.addInitScript(() => {
      document.addEventListener('touchstart', () => {
        document.documentElement.setAttribute('data-qa-touch-observed', 'true');
      }, { once: true });
    });
    await openPage(page);
    await username(page).tap();
    await expect(username(page)).toBeFocused();

    await login(page).tap();

    await expect(page.locator('html')).toHaveAttribute('data-qa-touch-observed', 'true');
    await expect(page.getByText(blankFeedback, { exact: true })).toBeVisible();
    await expect(page).toHaveURL(expectedURL);
  });

  test('LANDING-18 upward touch gesture scrolls the homepage', { tag: '@cdp-touch' }, async ({ page, context }) => {
    await openPage(page);
    const start = await page.evaluate(() => window.scrollY);
    const cdp = await context.newCDPSession(page);
    try {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 180, y: 650 }] });
      for (const y of [580, 500, 410, 330, 260]) {
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 180, y }] });
      }
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(start);
    } finally {
      await cdp.detach();
    }
  });
});

// LANDING-23 is a separate manual check on physical iPhone and Android devices.
