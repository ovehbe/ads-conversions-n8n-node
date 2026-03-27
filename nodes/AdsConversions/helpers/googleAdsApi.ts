import type { IDataObject, IExecuteFunctions, IHttpRequestMethods, IHttpRequestOptions } from 'n8n-workflow';
import { buildGoogleAdsUserIdentifiers } from './hashUtils';

const GOOGLE_ADS_API_VERSION = 'v23';
const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';

async function getAccessToken(
	context: IExecuteFunctions,
): Promise<string> {
	const credentials = await context.getCredentials('googleAdsOAuth2Api');

	const manualRefreshToken = (credentials.manualRefreshToken as string) || '';

	let oauthRefreshToken = '';
	let oauthAccessToken = '';
	const tokenDataRaw = credentials.oauthTokenData;
	let tokenData: Record<string, unknown> | undefined;

	if (typeof tokenDataRaw === 'string') {
		try { tokenData = JSON.parse(tokenDataRaw) as Record<string, unknown>; } catch { /* ignore */ }
	} else if (tokenDataRaw && typeof tokenDataRaw === 'object') {
		tokenData = tokenDataRaw as Record<string, unknown>;
	}

	if (tokenData) {
		oauthRefreshToken = (tokenData.refresh_token as string) || '';
		oauthAccessToken = (tokenData.access_token as string) || '';
	}

	const refreshToken = manualRefreshToken || oauthRefreshToken;

	const clientId = credentials.clientId as string;
	const clientSecret = credentials.clientSecret as string;

	if (!clientId || !clientSecret || !refreshToken) {
		const credKeys = Object.keys(credentials);
		const tokenKeys = tokenData ? Object.keys(tokenData) : [];
		throw new Error(
			`Google Ads credential incomplete. ` +
			`clientId: ${clientId ? 'set' : 'MISSING'}, ` +
			`clientSecret: ${clientSecret ? 'set' : 'MISSING'}, ` +
			`manualRefreshToken: ${manualRefreshToken ? 'set' : 'empty'}, ` +
			`oauthRefreshToken: ${oauthRefreshToken ? 'set' : 'empty'}, ` +
			`oauthAccessToken: ${oauthAccessToken ? 'set' : 'empty'}, ` +
			`oauthTokenData type: ${typeof tokenDataRaw}, ` +
			`credential keys: [${credKeys.join(', ')}], ` +
			`tokenData keys: [${tokenKeys.join(', ')}]. ` +
			`Paste a refresh token in the "Refresh Token (Manual Override)" field or reconnect.`,
		);
	}

	const options: IHttpRequestOptions = {
		method: 'POST' as IHttpRequestMethods,
		url: GOOGLE_TOKEN_URL,
		headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
		body: `client_id=${encodeURIComponent(clientId)}&client_secret=${encodeURIComponent(clientSecret)}&refresh_token=${encodeURIComponent(refreshToken)}&grant_type=refresh_token`,
	};

	const rawResponse = await context.helpers.httpRequest(options);
	const response = (typeof rawResponse === 'string' ? JSON.parse(rawResponse) : rawResponse) as { access_token?: string; error?: string; error_description?: string };

	if (response.error) {
		throw new Error(`Google OAuth2 token refresh failed: ${response.error_description || response.error}`);
	}

	if (!response.access_token) {
		throw new Error(`Google OAuth2 token refresh returned no access_token. Response: ${JSON.stringify(response)}`);
	}

	return response.access_token;
}

export async function sendGoogleAdsOfflineConversion(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IDataObject> {
	const customerId = (this.getNodeParameter('customerId', itemIndex) as string).replace(/-/g, '');
	const conversionAction = this.getNodeParameter('conversionAction', itemIndex) as string;
	const conversionDateTime = this.getNodeParameter('conversionDateTime', itemIndex) as string;
	const conversionValue = this.getNodeParameter('conversionValue', itemIndex, 0) as number;
	const currencyCode = this.getNodeParameter('currencyCode', itemIndex, '') as string;
	const orderId = this.getNodeParameter('orderId', itemIndex, '') as string;

	const clickIdentifiers = this.getNodeParameter('clickIdentifiers', itemIndex, {}) as Record<string, string>;
	const consent = this.getNodeParameter('consent', itemIndex, {}) as Record<string, string>;
	const userIdentifiersRaw = this.getNodeParameter('userIdentifiers', itemIndex, {}) as Record<string, string>;

	const conversion: Record<string, unknown> = {
		conversionAction,
		conversionDateTime,
	};

	if (clickIdentifiers.gclid) conversion.gclid = clickIdentifiers.gclid;
	if (clickIdentifiers.gbraid) conversion.gbraid = clickIdentifiers.gbraid;
	if (clickIdentifiers.wbraid) conversion.wbraid = clickIdentifiers.wbraid;

	if (conversionValue) conversion.conversionValue = conversionValue;
	if (currencyCode) conversion.currencyCode = currencyCode;
	if (orderId) conversion.orderId = orderId;

	if (consent.adUserData || consent.adPersonalization) {
		const consentObj: Record<string, string> = {};
		if (consent.adUserData && consent.adUserData !== 'UNSPECIFIED') {
			consentObj.adUserData = consent.adUserData;
		}
		if (consent.adPersonalization && consent.adPersonalization !== 'UNSPECIFIED') {
			consentObj.adPersonalization = consent.adPersonalization;
		}
		if (Object.keys(consentObj).length > 0) {
			conversion.consent = consentObj;
		}
	}

	const userIdentifiers = buildGoogleAdsUserIdentifiers({
		email: userIdentifiersRaw.email,
		phone: userIdentifiersRaw.phone,
		firstName: userIdentifiersRaw.firstName,
		lastName: userIdentifiersRaw.lastName,
		streetAddress: userIdentifiersRaw.streetAddress,
		city: userIdentifiersRaw.city,
		state: userIdentifiersRaw.state,
		country: userIdentifiersRaw.country,
		postalCode: userIdentifiersRaw.postalCode,
	});

	if (userIdentifiers.length > 0) {
		conversion.userIdentifiers = userIdentifiers;
	}

	const credentials = await this.getCredentials('googleAdsOAuth2Api');
	const developerToken = credentials.developerToken as string;
	const loginCustomerId = credentials.loginCustomerId as string;

	const accessToken = await getAccessToken(this);

	const headers: Record<string, string> = {
		'Authorization': `Bearer ${accessToken}`,
		'developer-token': developerToken,
		'Content-Type': 'application/json',
	};

	if (loginCustomerId) {
		headers['login-customer-id'] = loginCustomerId.replace(/-/g, '');
	}

	const options: IHttpRequestOptions = {
		method: 'POST' as IHttpRequestMethods,
		url: `https://googleads.googleapis.com/${GOOGLE_ADS_API_VERSION}/customers/${customerId}:uploadClickConversions`,
		headers,
		body: {
			conversions: [conversion],
			partialFailure: true,
		},
		json: true,
	};

	try {
		return await this.helpers.httpRequest(options) as IDataObject;
	} catch (error) {
		const err = error as { response?: { data?: unknown }; message?: string };
		const detail = err.response?.data
			? JSON.stringify(err.response.data)
			: err.message || 'Unknown error';
		throw new Error(
			`Google Ads API error: ${detail}. ` +
			`Endpoint: ${options.url}. ` +
			`Developer token set: ${!!developerToken}. ` +
			`Login customer ID: ${loginCustomerId || '(none)'}. ` +
			`Customer ID: ${customerId}.`,
		);
	}
}
