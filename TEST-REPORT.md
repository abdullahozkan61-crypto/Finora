# V72 test report
- 11 core assertions passed (existing test-core.cjs).
- External and inline JavaScript syntax checked.
- Both preference-theme restore branches removed; original backup untouched.
- Browser tests attempted with Chromium/Playwright on localhost and intercepted HTTPS; both blocked by administrator. No real iPhone or end-to-end restore test completed.
- Existing CSS layers retained; targeted overrides added. iOS may retain installed icon independently of new PNG assets.
