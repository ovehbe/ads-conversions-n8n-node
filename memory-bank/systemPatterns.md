# System patterns

## Architecture

```
[n8n Workflow Input] → [Ads Conversions Node]
                            ├── Resource: Facebook Conversions
                            │     ├── Operation: Send Purchase Event
                            │     ├── Operation: Send Lead Event
                            │     ├── Operation: Send CompleteRegistration Event
                            │     └── Operation: Send Custom Event
                            │           ↓
                            │     [hashUtils: normalize + SHA256]
                            │           ↓
                            │     [facebookApi: build payload → POST to Graph API]
                            │
                            └── Resource: Google Ads
                                  └── Operation: Send Offline Conversion
                                        ↓
                                  [hashUtils: normalize + SHA256]
                                        ↓
                                  [googleAdsApi: build payload → POST to Ads API]
```

## Design patterns

- **Resource + Operation pattern**: Standard n8n convention. One top-level "Resource" dropdown, then "Operation" dropdowns that show/hide based on selected resource via `displayOptions`.
- **Programmatic node style**: Using `execute()` method (not declarative routing) because we need custom hashing logic that can't be expressed declaratively.
- **Collection fields**: User data and optional fields use `type: 'collection'` so users only fill in what they have.
- **Auto-hashing pipeline**: All PII goes through normalize → SHA256 hash. Non-PII fields pass through. Per-field normalization rules match each platform's requirements.

## Key technical decisions

- **Hashing in the node, not in a separate function node**: Users shouldn't need Code nodes or Function nodes for PII hashing
- **Both platforms in one node**: n8n convention groups related functionality under one node with resources, rather than separate nodes
- **API helpers are separate files**: Each platform's request-building logic is isolated for testability and readability
- **`this` binding**: API helper functions use `this: IExecuteFunctions` so they can access `getNodeParameter()` and `helpers.httpRequestWithAuthentication()`
