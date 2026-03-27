# Progress

## What works

- Full project scaffolding and npm publishing as `@ovehbe/n8n-nodes-ads-conversions`
- **Facebook Conversions API**: Purchase, Lead, CompleteRegistration, Custom events
  - Auto-hashing of PII (email, phone, name, city, state, zip, country, gender, DOB)
  - `_sentPayload` diagnostic output shows what was sent
  - `_warnings` for missing event_source_url or empty user_data
- **Google Ads Offline Conversions**: uploadClickConversions via v23 API
  - OAuth2 Connect button + manual Refresh Token override field
  - Manual token refresh (exchanges refresh token for fresh access token on every call)
  - Enhanced conversions with auto-hashed user identifiers
  - Consent fields (ad user data, ad personalization)
  - Detailed error messages from Google Ads API surfaced to the user
- Both platforms tested and confirmed working in production (n8n 1.122.4 self-hosted)

## Version history

- 0.1.0 — Initial release (unscoped, unpublished)
- 0.1.1 — Scoped as @ovehbe, first fix attempt
- 0.1.2 — safeGetParam for FB, manual refresh token for Google
- 0.1.3 — Restored OAuth2 Connect button (extends oAuth2Api)
- 0.1.4 — Fixed Google Ads API version (v19 sunset → v23)
- 0.1.5 — Manual access token refresh instead of relying on n8n auto-injection
- 0.1.6 — Always refresh token (don't use stale stored access token)
- 0.1.7 — Added manual Refresh Token override field in credential
- 0.1.8 — Debug diagnostics for credential token extraction
- 0.1.9 — Detailed Google Ads API error messages (current)

## What's left

- Clean up debug diagnostics in error messages (optional, they're helpful)
- Consider adding more ad platforms (LinkedIn, TikTok) as resources
- Consider adding batch event support
- npm community node verification submission (optional)

## Known issues

- Google Ads OAuth2 Connect button stores tokens but the auto-injection via httpRequestWithAuthentication doesn't work — manual token refresh is used instead
- Development requires `npm install --ignore-scripts` due to isolated-vm native dep on Node 18
