import { test, expect } from "@playwright/test";

const PAGE_URL = "https://siseveeb.voco.ee/veebivormid/tunniplaan";
const PAGE_URL2 = "https://siseveeb.voco.ee/";

// 1️⃣ VS24 tunniplaan
test("Open VS24 tunniplaan and take screenshot", async ({ page }) => {
	await page.goto(PAGE_URL);
	// Otsime VS24 lingi ja klikime
	await page.getByRole("link", { name: "VS24" }).click();
	// Oota, et valitud tunniplaan oleks nähtav
	await expect(page.locator(".chosen-single").getByText("VS24")).toBeVisible();
	// Tee screenshot
	await page.screenshot({ path: "vs24_tunniplaan.png", fullPage: true });
});

// 2️⃣ Mitme õpetaja tunniplaan
const teachers = ["Valvas, Aly", "Vaabel, Maret", "Frolov, Max"];

for (const teacher of teachers) {
	test(`Open ${teacher} timetable`, async ({ page }) => {
		await page.goto(PAGE_URL);
		// Ava õpetaja menüü (nt tab või link)
		await page.locator("#ui-id-2").click();
		await page.waitForTimeout(1000);
		// Klikime õige õpetaja nimele
		await page.getByRole("link", { name: teacher }).click();
		await page.waitForTimeout(2000);
		// Tee screenshot
		const fileName = teacher.replace(/, /g, "_").toLowerCase() + "_tunniplaan.png";
		await page.screenshot({ path: fileName, fullPage: true });
	});
}

// 4️⃣ Mõõda lehe laadimisaega
test("Measure page load time", async ({ page }) => {
	const start = performance.now();
	await page.goto(PAGE_URL);
	const end = performance.now();
	const loadTime = end - start;
	console.log(`Page load time: ${loadTime.toFixed(2)} ms`);
	expect(loadTime).toBeLessThan(5000); // 5s piirang
});

// 5️⃣ Vale parooliga sisselogimine
test("false credentials login test", async ({ page }) => {
	await page.goto(PAGE_URL2);
	await page.locator("#username").fill("ValeKasutaja");
	await page.locator("#password").fill("ValeParool");
	await page.locator("#form_submit").click();
	await page.waitForTimeout(1000);
	await page.screenshot({ path: "false.png", fullPage: true });
});
