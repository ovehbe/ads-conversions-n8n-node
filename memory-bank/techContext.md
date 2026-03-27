# Tech context

## Primary technology

- **TypeScript** — all source code
- **n8n-workflow** — peer dependency providing INodeType, IExecuteFunctions, etc.
- **Node.js crypto** — SHA256 hashing (built-in, no external deps)

## Project structure

```
n8n-nodes-ads-conversions/
├── package.json              # npm package config with n8n node/credential registrations
├── tsconfig.json             # TypeScript config targeting es2019 / commonjs
├── gulpfile.js               # Copies SVG icons to dist/
├── .gitignore
├── README.md
├── credentials/
│   ├── FacebookConversionsApi.credentials.ts    # Access token auth
│   └── GoogleAdsOAuth2Api.credentials.ts        # OAuth2 + developer token
├── nodes/
│   └── AdsConversions/
│       ├── AdsConversions.node.ts               # Main node class with execute()
│       ├── AdsConversions.node.json             # Codex metadata for n8n search
│       ├── resources/
│       │   ├── facebookConversions.ts           # FB resource property definitions
│       │   └── googleAdsConversions.ts          # Google Ads resource property definitions
│       └── helpers/
│           ├── hashUtils.ts                     # SHA256 normalization + hashing utilities
│           ├── facebookApi.ts                   # FB CAPI request builder
│           └── googleAdsApi.ts                  # Google Ads request builder
├── icons/
│   └── ads-conversions.svg
└── memory-bank/                                 # Project documentation
```

## Dependencies

- **devDependencies**: typescript ~5.7.0, gulp ^5.0.0, @types/node@18
- **peerDependencies**: n8n-workflow (provided by n8n at runtime)

## API versions

- Facebook Graph API: v21.0
- Google Ads API: v19

## Development setup

```bash
npm install --ignore-scripts   # --ignore-scripts needed due to isolated-vm native dep
npm run build                  # tsc + gulp build:icons
```

## Constraints

- Node.js 18 on this dev machine — n8n-workflow needs --ignore-scripts to install (isolated-vm requires Node >= 22)
- Secrets (access tokens, OAuth credentials) stay in n8n credential store, never in code
