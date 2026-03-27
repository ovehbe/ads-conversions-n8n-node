# Product context

## Why this exists

n8n has no dedicated Facebook Conversions or Google Ads conversion nodes. Users must use the generic HTTP Request node with manual JSON construction, data normalization, and SHA256 hashing — which is tedious and error-prone. Zapier has polished dedicated nodes for both. This project brings that same experience to n8n.

## Problems it solves

- **No more manual hashing**: PII fields (email, phone, name, city, etc.) are automatically normalized and SHA256-hashed per each platform's requirements
- **No more JSON construction**: Fill in form fields instead of constructing nested JSON payloads
- **Clean credential management**: Dedicated credential types for Facebook (access token) and Google Ads (OAuth2 + developer token)
- **Event type presets**: Purchase, Lead, CompleteRegistration come pre-wired with the right event names and custom data fields

## How it works

1. User adds the "Ads Conversions" node to their n8n workflow
2. Selects a resource: Facebook Conversions or Google Ads
3. Picks an operation (e.g. Send Purchase Event, Send Offline Conversion)
4. Fills in form fields — Pixel ID, user data, event details, etc.
5. The node normalizes PII, hashes it with SHA256, builds the API payload, and sends it

## User experience goals

- As simple as Zapier's Facebook Conversions and Google Ads nodes
- Users never see or think about hashing
- Errors from the APIs are surfaced clearly with the response
