import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";

// Run against an already-running dev or built-output server. Only local targets.
const url = process.argv[2] ?? "http://127.0.0.1:8080/";
if (!["127.0.0.1", "localhost"].includes(new URL(url).hostname))
  throw new Error("Acceptance target must be local");
const out = process.argv[3] ?? "/workspace/screenshots";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const errors = [],
  failedRequests = [],
  checks = [];
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("requestfailed", (request) =>
    failedRequests.push({ url: request.url(), error: request.failure()?.errorText }),
  );
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Learn", exact: true }).waitFor();
  await page.waitForFunction(() =>
    Object.keys(document.querySelector('button[data-z="1"]')).some((key) =>
      key.startsWith("__reactProps"),
    ),
  );
  assert.equal(await page.locator("button[data-z]").count(), 118);
  await page.screenshot({ path: `${out}/pt-explore.png`, fullPage: true });
  const h = page.locator('button[data-z="1"]');
  await h.focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute("data-z")), "2");
  await page.keyboard.press("ArrowDown");
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute("data-z")), "10");
  await page.keyboard.press("Enter");
  await page.getByRole("dialog").waitFor();
  await page.getByRole("heading", { name: "Neon", exact: true }).waitFor();
  // Shift-Tab from close must loop inside the modal, not enter the table.
  await page.keyboard.press("Shift+Tab");
  assert.ok(await page.evaluate(() => Boolean(document.activeElement?.closest('[role="dialog"]'))));
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "detached" });
  await page.waitForFunction(() => document.activeElement?.getAttribute("data-z") === "10");
  checks.push("arrow navigation, Enter, focus trap, Escape, focus restoration");

  const search = page.getByRole("searchbox", { name: "Search elements" });
  await search.fill("  oxygen  ");
  await page.waitForFunction(() =>
    document.querySelector(".filter-status")?.textContent.includes("1 match"),
  );
  await search.press("Enter");

  await page.getByRole("heading", { name: "Oxygen", exact: true }).waitFor();
  await page.waitForTimeout(250);
  await page.screenshot({ path: `${out}/pt-detail.png` });
  await page.getByRole("button", { name: "Next element", exact: true }).click();
  await page.getByRole("heading", { name: "Fluorine", exact: true }).waitFor();
  await page.getByRole("button", { name: "Previous element", exact: true }).click();
  await page.getByRole("heading", { name: "Oxygen", exact: true }).waitFor();
  await page.getByRole("button", { name: "Close element details", exact: true }).click();
  await search.fill("unobtainium");
  await page
    .getByText("0 matches. Try another name, symbol, or atomic number.", { exact: true })
    .waitFor();
  await page.getByRole("button", { name: "Reset filters", exact: true }).click();
  assert.equal(await search.inputValue(), "");
  await page.getByRole("button", { name: "Alkali metal", exact: true }).click();
  assert.equal(await page.locator("button[data-z]:not(.opacity-35)").count(), 6);
  await page.getByRole("button", { name: "Reset filters", exact: true }).click();
  checks.push("search Enter, zero results, reset, category intersection, element stepping");

  await page.getByRole("button", { name: "Learn", exact: true }).click();
  await page.getByRole("button", { name: "6 electrons", exact: true }).click();
  await page.getByText("A useful distinction.", { exact: true }).waitFor();
  assert.equal(
    await page.getByRole("button", { name: "8 electrons", exact: true }).isDisabled(),
    true,
  );
  await page.getByRole("button", { name: "Try again", exact: true }).click();
  await page.getByRole("button", { name: "8 electrons", exact: true }).click();
  await page.getByText("1/4 understood", { exact: true }).waitFor();
  await page.getByRole("button", { name: "Next lesson", exact: true }).click();
  await page.getByRole("button", { name: "Potassium", exact: true }).click();
  await page.getByRole("button", { name: "Next lesson", exact: true }).click();
  await page.getByRole("button", { name: "They share a horizontal row", exact: true }).click();
  await page.getByRole("button", { name: "Next lesson", exact: true }).click();
  await page.getByRole("button", { name: "8 neutrons", exact: true }).click();
  await page.getByText("4/4 understood", { exact: true }).waitFor();
  assert.equal(
    await page.getByRole("button", { name: "Next lesson", exact: true }).isDisabled(),
    true,
  );
  await page.getByRole("button", { name: "Previous lesson", exact: true }).click();
  await page.screenshot({ path: `${out}/pt-learn.png`, fullPage: true });
  checks.push(
    "all four lessons, incorrect answer, retry, answer locking, progress and navigation boundaries",
  );

  await page.getByRole("button", { name: "Compare", exact: true }).click();
  await page.getByRole("combobox", { name: "First element", exact: true }).selectOption("43");
  await page.getByRole("combobox", { name: "Second element", exact: true }).selectOption("118");
  await page.getByRole("cell", { name: "[97] · Isotope mass number", exact: true }).waitFor();
  await page.getByRole("button", { name: "Same family · Na / K", exact: true }).click();
  assert.equal(
    await page.getByRole("combobox", { name: "First element", exact: true }).inputValue(),
    "11",
  );
  assert.equal(
    await page.getByRole("combobox", { name: "Second element", exact: true }).inputValue(),
    "19",
  );
  await page.screenshot({ path: `${out}/pt-compare.png`, fullPage: true });
  await page.getByRole("button", { name: "Explore", exact: true }).click();
  await page.locator('button[data-z="6"]').click();
  await page.getByRole("button", { name: "Compare this element", exact: true }).click();
  await page.getByRole("dialog").waitFor({ state: "detached" });
  assert.equal(
    await page.getByRole("combobox", { name: "First element", exact: true }).inputValue(),
    "6",
  );
  await page.getByRole("button", { name: "Learn", exact: true }).click();
  await page.getByText("4/4 understood", { exact: true }).waitFor();
  checks.push(
    "comparison selectors, presets, mass convention, compare from element drawer, retained lesson progress",
  );

  // Revisit both endpoint atoms and ensure arrow limits are disabled.
  await page.getByRole("button", { name: "Explore", exact: true }).click();
  await page.locator('button[data-z="1"]').click();
  assert.ok(await page.getByRole("button", { name: "Previous element", exact: true }).isDisabled());
  await page.keyboard.press("Escape");
  await page.locator('button[data-z="118"]').click();
  assert.ok(await page.getByRole("button", { name: "Next element", exact: true }).isDisabled());
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.ok(
    await page.evaluate(
      () =>
        parseFloat(getComputedStyle(document.querySelector(".mode-button")).transitionDuration) <
        0.01,
    ),
  );
  checks.push("endpoint bounds and reduced-motion preference");

  await page.setViewportSize({ width: 390, height: 844 });
  for (const mode of ["Explore", "Learn", "Compare"]) {
    await page.getByRole("button", { name: mode, exact: true }).click();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    await page.screenshot({ path: `${out}/pt-${mode.toLowerCase()}-mobile.png`, fullPage: true });
  }
  checks.push("all three modes without document overflow at 390px");
  assert.deepEqual(errors, []);
  const internalFailures = failedRequests.filter(
    (r) => new URL(r.url).origin === new URL(url).origin,
  );
  assert.deepEqual(internalFailures, []);
  const verdict = { ok: true, url, checks, pageErrors: errors, externalFailures: failedRequests };
  writeFileSync(`${out}/pt-acceptance.json`, JSON.stringify(verdict, null, 2));
  console.log(JSON.stringify(verdict, null, 2));
} finally {
  await browser.close();
}
