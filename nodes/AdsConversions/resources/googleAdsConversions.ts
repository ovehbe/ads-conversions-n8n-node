import type { INodeProperties } from 'n8n-workflow';

const operationField: INodeProperties = {
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['googleAds'],
		},
	},
	options: [
		{
			name: 'Send Offline Conversion',
			value: 'sendOfflineConversion',
			description: 'Upload an offline click conversion to Google Ads',
			action: 'Send an offline conversion',
		},
	],
	default: 'sendOfflineConversion',
};

const conversionFields: INodeProperties[] = [
	{
		displayName: 'Customer ID',
		name: 'customerId',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. 1234567890',
		description: 'Google Ads customer ID (10 digits, no dashes)',
		displayOptions: {
			show: {
				resource: ['googleAds'],
			},
		},
	},
	{
		displayName: 'Conversion Action',
		name: 'conversionAction',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. customers/1234567890/conversionActions/987654321',
		description: 'The resource name of the conversion action. Format: customers/{customer_id}/conversionActions/{conversion_action_id}',
		displayOptions: {
			show: {
				resource: ['googleAds'],
			},
		},
	},
	{
		displayName: 'Conversion Date Time',
		name: 'conversionDateTime',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. 2026-03-27 15:30:00+03:00',
		description: 'Date/time of the conversion. Format: yyyy-mm-dd hh:mm:ss+|-hh:mm',
		displayOptions: {
			show: {
				resource: ['googleAds'],
			},
		},
	},
];

const identifierFields: INodeProperties = {
	displayName: 'Click Identifiers',
	name: 'clickIdentifiers',
	type: 'collection',
	placeholder: 'Add Identifier',
	default: {},
	description: 'At least one click identifier is recommended (GCLID, GBRAID, or WBRAID)',
	displayOptions: {
		show: {
			resource: ['googleAds'],
		},
	},
	options: [
		{
			displayName: 'Google Click ID (GCLID)',
			name: 'gclid',
			type: 'string',
			default: '',
			description: 'The Google Click Identifier from the ad click',
		},
		{
			displayName: 'GBRAID',
			name: 'gbraid',
			type: 'string',
			default: '',
			description: 'Click identifier for iOS app conversions',
		},
		{
			displayName: 'WBRAID',
			name: 'wbraid',
			type: 'string',
			default: '',
			description: 'Click identifier for iOS web conversions',
		},
	],
};

const consentFields: INodeProperties = {
	displayName: 'Consent',
	name: 'consent',
	type: 'collection',
	placeholder: 'Add Consent Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['googleAds'],
		},
	},
	options: [
		{
			displayName: 'Consent for Ad User Data',
			name: 'adUserData',
			type: 'options',
			default: 'UNSPECIFIED',
			options: [
				{ name: 'Granted', value: 'GRANTED' },
				{ name: 'Denied', value: 'DENIED' },
				{ name: 'Unspecified', value: 'UNSPECIFIED' },
			],
			description: 'Whether the user consented to their data being used for ad targeting',
		},
		{
			displayName: 'Consent for Ad Personalization',
			name: 'adPersonalization',
			type: 'options',
			default: 'UNSPECIFIED',
			options: [
				{ name: 'Granted', value: 'GRANTED' },
				{ name: 'Denied', value: 'DENIED' },
				{ name: 'Unspecified', value: 'UNSPECIFIED' },
			],
			description: 'Whether the user consented to personalized advertising',
		},
	],
};

const valueFields: INodeProperties[] = [
	{
		displayName: 'Value',
		name: 'conversionValue',
		type: 'number',
		default: 0,
		typeOptions: { numberPrecision: 2 },
		description: 'The monetary value of the conversion',
		displayOptions: {
			show: {
				resource: ['googleAds'],
			},
		},
	},
	{
		displayName: 'Currency',
		name: 'currencyCode',
		type: 'string',
		default: '',
		placeholder: 'e.g. USD, EUR, TRY',
		description: 'ISO 4217 currency code for the conversion value',
		displayOptions: {
			show: {
				resource: ['googleAds'],
			},
		},
	},
	{
		displayName: 'Order ID',
		name: 'orderId',
		type: 'string',
		default: '',
		description: 'Unique transaction ID for deduplication',
		displayOptions: {
			show: {
				resource: ['googleAds'],
			},
		},
	},
];

const enhancedConversionsFields: INodeProperties = {
	displayName: 'Enhanced Conversions (User Identifiers)',
	name: 'userIdentifiers',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	description: 'User data for enhanced conversions — PII fields are automatically normalized and SHA256-hashed',
	displayOptions: {
		show: {
			resource: ['googleAds'],
		},
	},
	options: [
		{
			displayName: 'Email',
			name: 'email',
			type: 'string',
			default: '',
			placeholder: 'user@example.com',
			description: 'Auto-hashed with SHA256',
		},
		{
			displayName: 'Phone Number',
			name: 'phone',
			type: 'string',
			default: '',
			placeholder: '+16505551212',
			description: 'Include country code with +. Auto-hashed with SHA256.',
		},
		{
			displayName: 'First Name',
			name: 'firstName',
			type: 'string',
			default: '',
			description: 'Auto-hashed with SHA256',
		},
		{
			displayName: 'Last Name',
			name: 'lastName',
			type: 'string',
			default: '',
			description: 'Auto-hashed with SHA256',
		},
		{
			displayName: 'Street Address',
			name: 'streetAddress',
			type: 'string',
			default: '',
			description: 'Auto-hashed with SHA256',
		},
		{
			displayName: 'City',
			name: 'city',
			type: 'string',
			default: '',
		},
		{
			displayName: 'State',
			name: 'state',
			type: 'string',
			default: '',
		},
		{
			displayName: 'Country Code',
			name: 'country',
			type: 'string',
			default: '',
			placeholder: 'e.g. US, TR',
			description: 'Two-letter ISO country code',
		},
		{
			displayName: 'Postal Code',
			name: 'postalCode',
			type: 'string',
			default: '',
		},
	],
};

export const googleAdsConversionsDescription: INodeProperties[] = [
	operationField,
	...conversionFields,
	identifierFields,
	consentFields,
	...valueFields,
	enhancedConversionsFields,
];
