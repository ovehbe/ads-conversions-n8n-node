# Active context

## Current focus

Both Facebook Conversions and Google Ads resources are working in production.

## Recent changes

- Fixed Facebook non-purchase events (safeGetParam wrapper, better error handling)
- Fixed Google Ads OAuth2 (manual token refresh, v23 API, manual refresh token field)
- Published as @ovehbe/n8n-nodes-ads-conversions on npm (v0.1.9)
- Tested and confirmed working on n8n 1.122.4 self-hosted

## Account structure (for reference)

- **VDmanager** (442-532-5670) — MCC/Manager account, owns the developer token
- **VDads** (614-022-7756) — Sub-account, owns conversion actions
- **Vario Detectors** (609-672-9180) — Another sub-account

## Next steps

- Monitor for any issues in production usage
- Add more platforms or operations if needed
- Consider cleaning up debug error messages

## Open decisions

- Whether to add more ad platforms (LinkedIn, TikTok)
- Whether to submit for n8n community node verification
