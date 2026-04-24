import asyncio
import os
from playwright.async_api import async_playwright

async def verify_performance():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        context = await browser.new_context(viewport={'width': 1440, 'height': 900}, record_video_dir="verification/videos")
        page = await context.new_page()

        file_path = "file://" + os.path.join(os.getcwd(), "index.html")
        await page.goto(file_path)

        # 1. Verify Header Image Attributes
        header_img = page.locator("header img")
        await header_img.wait_for()

        # Check fetchpriority
        fetch_priority = await header_img.get_attribute("fetchpriority")
        print(f"Header Image fetchpriority: {fetch_priority}")
        assert fetch_priority == "high"

        # Check decoding
        decoding = await header_img.get_attribute("decoding")
        print(f"Header Image decoding: {decoding}")
        assert decoding == "async"

        # Check loading (should NOT be lazy)
        loading = await header_img.get_attribute("loading")
        print(f"Header Image loading: {loading}")
        assert loading is None or loading != "lazy"

        # 2. Verify Search Interactivity (optimized)
        search_input = page.locator("#package-search")
        await search_input.fill("QueryGuard")

        # Wait for debounce (150ms)
        await page.wait_for_timeout(300)

        query_guard_card = page.locator(".package-card:has-text('QueryGuard')")
        await query_guard_card.wait_for()
        assert await query_guard_card.is_visible()

        # Verify filtering
        pulse_card = page.locator(".package-card:has-text('Pulse Visualizer')")
        assert not await pulse_card.is_visible()

        # 3. Take screenshot
        await page.screenshot(path="verification/screenshots/optimized_view.png", full_page=True)

        await context.close()
        await browser.close()

if __name__ == "__main__":
    asyncio.run(verify_performance())
