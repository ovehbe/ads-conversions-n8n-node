import type { IDataObject, IExecuteFunctions, IHttpRequestMethods, IHttpRequestOptions } from 'n8n-workflow';
import { buildFacebookUserData } from './hashUtils';

const FB_GRAPH_API_VERSION = 'v21.0';

interface FacebookEventData {
	event_name: string;
	event_time: number;
	action_source: string;
	user_data: Record<string, unknown>;
	event_source_url?: string;
	event_id?: string;
	opt_out?: boolean;
	custom_data?: Record<string, unknown>;
	data_processing_options?: string[];
	data_processing_options_country?: number;
	data_processing_options_state?: number;
}

function parseEventTime(eventTime: string): number {
	const parsed = Date.parse(eventTime);
	if (isNaN(parsed)) {
		const asNumber = Number(eventTime);
		if (!isNaN(asNumber)) {
			return asNumber > 1e12 ? Math.floor(asNumber / 1000) : asNumber;
		}
		throw new Error(`Invalid event time: "${eventTime}". Provide a date string or Unix timestamp.`);
	}
	return Math.floor(parsed / 1000);
}

function safeGetParam<T>(
	context: IExecuteFunctions,
	name: string,
	itemIndex: number,
	fallback: T,
): T {
	try {
		return context.getNodeParameter(name, itemIndex, fallback) as T;
	} catch {
		return fallback;
	}
}

export async function sendFacebookConversionEvent(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IDataObject> {
	const operation = this.getNodeParameter('operation', itemIndex) as string;
	const pixelId = this.getNodeParameter('pixelId', itemIndex) as string;
	const actionSource = this.getNodeParameter('actionSource', itemIndex) as string;
	const eventTimeRaw = this.getNodeParameter('eventTime', itemIndex) as string;

	const eventId = safeGetParam(this, 'eventId', itemIndex, '');
	const eventSourceUrl = safeGetParam(this, 'eventSourceUrl', itemIndex, '');
	const testEventCode = safeGetParam(this, 'testEventCode', itemIndex, '');
	const optOut = safeGetParam(this, 'optOut', itemIndex, false);
	const dpoCountry = safeGetParam(this, 'dataProcessingOptionsCountry', itemIndex, 0);
	const dpoState = safeGetParam(this, 'dataProcessingOptionsState', itemIndex, 0);

	const userData = safeGetParam<Record<string, string>>(this, 'userData', itemIndex, {});

	let eventName: string;
	switch (operation) {
		case 'sendPurchase':
			eventName = 'Purchase';
			break;
		case 'sendLead':
			eventName = 'Lead';
			break;
		case 'sendCompleteRegistration':
			eventName = 'CompleteRegistration';
			break;
		case 'sendCustom':
			eventName = this.getNodeParameter('customEventName', itemIndex) as string;
			break;
		default:
			throw new Error(`Unknown Facebook operation: ${operation}`);
	}

	const hashedUserData = buildFacebookUserData({
		email: userData.email,
		phone: userData.phone,
		firstName: userData.firstName,
		lastName: userData.lastName,
		city: userData.city,
		state: userData.state,
		zip: userData.zip,
		country: userData.country,
		dateOfBirth: userData.dateOfBirth,
		gender: userData.gender,
		externalId: userData.externalId,
		fbc: userData.fbc,
		fbp: userData.fbp,
		clientIpAddress: userData.clientIpAddress,
		clientUserAgent: userData.clientUserAgent,
	});

	const eventData: FacebookEventData = {
		event_name: eventName,
		event_time: parseEventTime(eventTimeRaw),
		action_source: actionSource,
		user_data: hashedUserData,
	};

	if (eventSourceUrl) eventData.event_source_url = eventSourceUrl;
	if (eventId) eventData.event_id = eventId;
	if (optOut) eventData.opt_out = true;

	if (dpoCountry > 0 || dpoState > 0) {
		eventData.data_processing_options = ['LDU'];
		eventData.data_processing_options_country = dpoCountry;
		eventData.data_processing_options_state = dpoState;
	}

	const customData: Record<string, unknown> = {};

	if (operation === 'sendPurchase') {
		const purchaseData = safeGetParam<Record<string, unknown>>(this, 'purchaseData', itemIndex, {});
		if (purchaseData.value) customData.value = purchaseData.value;
		if (purchaseData.currency) customData.currency = purchaseData.currency;
		if (purchaseData.contentName) customData.content_name = purchaseData.contentName;
		if (purchaseData.contentType) customData.content_type = purchaseData.contentType;
		if (purchaseData.numItems) customData.num_items = purchaseData.numItems;
		if (purchaseData.orderId) customData.order_id = purchaseData.orderId;
		if (purchaseData.contentIds) {
			customData.content_ids = (purchaseData.contentIds as string)
				.split(',')
				.map((id: string) => id.trim())
				.filter(Boolean);
		}
	} else if (operation === 'sendLead' || operation === 'sendCompleteRegistration' || operation === 'sendCustom') {
		const extraData = safeGetParam<Record<string, unknown>>(this, 'customData', itemIndex, {});
		if (extraData.value) customData.value = extraData.value;
		if (extraData.currency) customData.currency = extraData.currency;
		if (extraData.contentName) customData.content_name = extraData.contentName;
		if (extraData.contentCategory) customData.content_category = extraData.contentCategory;
		if (extraData.status) customData.status = extraData.status;
	}

	if (Object.keys(customData).length > 0) {
		eventData.custom_data = customData;
	}

	const body: Record<string, unknown> = {
		data: [eventData],
	};

	if (testEventCode) {
		body.test_event_code = testEventCode;
	}

	const options: IHttpRequestOptions = {
		method: 'POST' as IHttpRequestMethods,
		url: `https://graph.facebook.com/${FB_GRAPH_API_VERSION}/${pixelId}/events`,
		body,
		json: true,
	};

	const response = await this.helpers.httpRequestWithAuthentication.call(
		this,
		'facebookConversionsApi',
		options,
	) as IDataObject;

	const warnings: string[] = [];
	if (actionSource === 'website' && !eventSourceUrl) {
		warnings.push('event_source_url is required for website action source — Facebook may silently drop this event');
	}
	if (Object.keys(hashedUserData).length === 0) {
		warnings.push('user_data is empty — Facebook needs at least one identifier for matching');
	}

	return {
		...response,
		_sentPayload: {
			event_name: eventName,
			event_time: eventData.event_time,
			action_source: actionSource,
			pixel_id: pixelId,
			user_data_fields: Object.keys(hashedUserData),
			custom_data_fields: Object.keys(customData),
			test_event_code: testEventCode || '(none)',
			event_source_url: eventSourceUrl || '(none)',
			event_id: eventId || '(none)',
		} as unknown as IDataObject,
		...(warnings.length > 0 ? { _warnings: warnings as unknown as IDataObject } : {}),
	};
}
