from playwright.sync_api import sync_playwright

def verify_frontend():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(record_video_dir="videos/")
        page = context.new_page()

        # Navigate to the login page
        page.goto("http://localhost:3000/login")

        # Take a screenshot before interaction
        page.screenshot(path="login_before.png", full_page=True)

        # Wait for the email input and click it (which should focus it)
        page.wait_for_selector('input#email')
        page.click('input#email')

        # Take a screenshot after focusing the email input
        page.screenshot(path="login_focus.png", full_page=True)

        # Fill the form
        page.fill('input#email', 'test@example.com')
        page.fill('input#password', 'password123')

        # Intercept the login request and delay it indefinitely to capture the "Signing in..." state
        def handle_route(route):
            # Do nothing to cause the request to hang indefinitely
            pass

        page.route('**/api/Auth/login', handle_route)

        # Click the Sign In button
        page.click('button[type="submit"]')

        # Wait a moment for the state to update
        page.wait_for_timeout(1000)

        # Take a screenshot of the loading state
        page.screenshot(path="login_loading.png", full_page=True)

        # Verify button text has changed to "Signing in..."
        button = page.query_selector('button[type="submit"]')
        print(f"Button text: {button.inner_text()}")
        print(f"Button disabled: {button.is_disabled()}")

        # Verify inputs are disabled
        email_input = page.query_selector('input#email')
        password_input = page.query_selector('input#password')
        print(f"Email disabled: {email_input.is_disabled()}")
        print(f"Password disabled: {password_input.is_disabled()}")

        # Clean up
        context.close()
        browser.close()

if __name__ == "__main__":
    verify_frontend()