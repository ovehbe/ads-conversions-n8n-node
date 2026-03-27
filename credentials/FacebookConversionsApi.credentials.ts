import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class FacebookConversionsApi implements ICredentialType {
	name = 'facebookConversionsApi';

	displayName = 'Facebook Conversions API';

	documentationUrl = 'https://developers.facebook.com/docs/marketing-api/conversions-api/get-started';

	properties: INodeProperties[] = [
		{
			displayName: 'Access Token',
			name: 'accessToken',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description: 'System User Access Token from Meta Business Manager with ads_management permission',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			qs: {
				access_token: '={{$credentials.accessToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://graph.facebook.com/v21.0',
			url: '/me',
			method: 'GET',
		},
	};
}
