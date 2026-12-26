import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function open(page) {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
}

test('desktop sections render and the page is accessible', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await open(page);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Websites ThatGrow YourBusiness.');
  await expect(page.locator('.benefit-card')).toHaveCount(8);
  await expect(page.locator('.service-card')).toHaveCount(6);
  await expect(page.locator('.project-card')).toHaveCount(3);
  await expect(page.locator('.process-step')).toHaveCount(4);
  await expect(page.locator('.testimonial-card')).toHaveCount(3);
  await expect(page.locator('.pricing-card')).toHaveCount(3);
  await expect(page.locator('.faq-item')).toHaveCount(6);
  await page.screenshot({ path: '.artifacts/desktop.png' });
  await page.screenshot({ path: '.artifacts/full-page.png', fullPage: true });
  const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  expect(accessibility.violations.map((violation) => ({ id: violation.id, nodes: violation.nodes.map((node) => ({ target: node.target, summary: node.failureSummary })) }))).toEqual([]);
  expect(errors).toEqual([]);
});

test('DigiDex branding is consistent across the site', async ({ page }) => {
  await open(page);
  await expect(page).toHaveTitle('DigiDex | Websites That Grow Your Business');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /^DigiDex builds/);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /^DigiDex/);
  await expect(page.locator('header .logo')).toHaveText('DigiDex.');
  await expect(page.locator('footer .logo')).toHaveText('DigiDex.');
  await expect(page.locator('.hero__description')).toContainText('DigiDex');
  await expect(page.getByRole('navigation').getByRole('link', { name: 'Why DigiDex' })).toHaveAttribute('href', '#why-digidex');
  await expect(page.locator('#why-digidex')).toHaveCount(1);
  await expect(page.locator('#why-digidev')).toHaveCount(1);
  await expect(page.locator('.contact__details a').first()).toHaveAttribute('href', 'mailto:hello@digidex.studio');
  expect(decodeURIComponent(await page.locator('.whatsapp-button').getAttribute('href'))).toContain('Hi DigiDex!');
  await expect(page.locator('body')).not.toContainText(/DigiDev|digidev/i);
  const socialCard = await page.request.get('/social-card.svg');
  expect(await socialCard.text()).toContain('DigiDex');
});

test('portfolio filters, FAQ, and pricing selection work', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: 'Landing pages', exact: true }).click();
  await expect(page.locator('.project-card')).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'Orbit Analytics' })).toBeVisible();
  await page.getByRole('button', { name: 'All work', exact: true }).click();
  await expect(page.locator('.project-card')).toHaveCount(3);
  await expect(page.getByRole('heading', { name: 'Luma Wellness' })).toBeVisible();
  const question = page.getByRole('button', { name: /How long does it take/ });
  await question.click();
  await expect(question).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByText(/Most small business websites take around/)).toBeVisible();
  await question.click();
  await expect(question).toHaveAttribute('aria-expanded', 'false');
  await page.getByRole('link', { name: 'Let’s talk growth' }).click();
  await expect(page.getByLabel('What do you need?')).toHaveValue('Growth package');
});

test('the quote form validates and submits a real lead', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: 'Let’s get growing' }).click();
  await expect(page.getByText('Please enter your name.')).toBeVisible();
  await expect(page.getByText('Please enter your email address.')).toBeVisible();
  await page.locator('#name').fill('Browser Tester');
  await page.locator('#email').fill('browser@example.com');
  await page.locator('#business').fill('Example Studio');
  await page.locator('#service').selectOption('Business website');
  await page.locator('#message').fill('I would like to discuss a new website for my growing business.');
  await page.getByRole('button', { name: 'Let’s get growing' }).click();
  await expect(page.getByRole('status')).toContainText('Good things are on the way, Browser!');
});

test('mobile navigation and layout work without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page);
  await page.screenshot({ path: '.artifacts/mobile.png' });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  const toggle = page.getByRole('button', { name: 'Open menu' });
  await toggle.click();
  await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Services' }).click();
  await expect(page.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false');
  await expect(page).toHaveURL(/#services$/);
});
