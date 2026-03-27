# Project brief

## Name

n8n-nodes-ads-conversions

## Purpose

A custom n8n community node package that provides a Zapier-like experience for sending conversion events to Facebook (Meta) Conversions API and Google Ads Offline Conversions — with automatic PII hashing and a clean form-based UI.

## Goals

- One node ("Ads Conversions") with two resources: Facebook Conversions and Google Ads
- Automatic normalization and SHA256 hashing of PII fields (email, phone, name, etc.)
- Clean field-by-field UI — no manual JSON construction needed
- Publishable as an npm community node package

## Scope

- Facebook Conversions API (CAPI): Purchase, Lead, CompleteRegistration, Custom events
- Google Ads: Offline click conversion uploads with enhanced conversions support
- Auto-hashing pipeline for both platforms

## Out of scope (until stated otherwise)

- Other ad platforms (LinkedIn, TikTok, etc.) — could be added as resources later
- Declarative node style — using programmatic for custom hashing logic
- n8n Cloud marketplace submission — can be done later

## Success criteria

- `npm run build` compiles without errors
- Node appears in n8n after installation with both resources working
- PII is correctly normalized and SHA256-hashed before being sent to APIs
