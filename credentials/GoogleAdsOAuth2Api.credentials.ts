import type {
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class GoogleAdsOAuth2Api implements ICredentialType {
	name = 'googleAdsOAuth2Api';

	displayName = 'Google Ads OAuth2 API';

	extends = ['oAuth2Api'];

	documentationUrl = 'https://developers.google.com/google-ads/api/docs/oauth/overview';

	properties: INodeProperties[] = [
		{
			displayName: 'Grant Type',
			name: 'grantType',
			type: 'hidden',
			default: 'authorizationCode',
		},
		{
			displayName: 'Authorization URL',
			name: 'authUrl',
			type: 'hidden',
			default: 'https://accounts.google.com/o/oauth2/v2/auth',
		},
		{
			displayName: 'Access Token URL',
			name: 'accessTokenUrl',
			type: 'hidden',
			default: 'https://oauth2.googleapis.com/token',
		},
		{
			displayName: 'Scope',
			name: 'scope',
			type: 'hidden',
			default: 'https://www.googleapis.com/auth/adwords',
		},
		{
			displayName: 'Auth URI Query Parameters',
			name: 'authQueryParameters',
			type: 'hidden',
			default: 'access_type=offline&prompt=consent',
		},
		{
			displayName: 'Authentication',
			name: 'authentication',
			type: 'hidden',
			default: 'body',
		},
		{
			displayName: 'Developer Token',
			name: 'developerToken',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description: 'Google Ads API developer token from your Manager account (API Center)',
		},
		{
			displayName: 'Login Customer ID (Manager Account)',
			name: 'loginCustomerId',
			type: 'string',
			default: '',
			description: 'Required if using a Manager (MCC) account. The customer ID of the Manager account (no dashes).',
		},
		{
			displayName: 'Refresh Token (Manual Override)',
			name: 'manualRefreshToken',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description: 'Optional. If the Connect button doesn\'t work, paste your refresh token here. It will be used instead of the OAuth2 flow token.',
		},
	];
}
