from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.goto("http://localhost:3000")
        # Wait for the first dish to appear, indicating the data has loaded.
        page.wait_for_selector('text="Crispy French Fries"')
        page.screenshot(path="jules-scratch/verification/potato-shop-loaded.png")
        browser.close()

if __name__ == "__main__":
    run()
