import type { INodeProperties } from 'n8n-workflow';

const operationField: INodeProperties = {
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['facebookConversions'],
		},
	},
	options: [
		{
			name: 'Send Purchase Event',
			value: 'sendPurchase',
			description: 'Send a Purchase conversion event to Facebook',
			action: 'Send a purchase event',
		},
		{
			name: 'Send Lead Event',
			value: 'sendLead',
			description: 'Send a Lead conversion event to Facebook',
			action: 'Send a lead event',
		},
		{
			name: 'Send Complete Registration Event',
			value: 'sendCompleteRegistration',
			description: 'Send a CompleteRegistration event to Facebook',
			action: 'Send a complete registration event',
		},
		{
			name: 'Send Custom Event',
			value: 'sendCustom',
			description: 'Send a custom-named event to Facebook',
			action: 'Send a custom event',
		},
	],
	default: 'sendPurchase',
};

const commonFields: INodeProperties[] = [
	{
		displayName: 'Pixel ID',
		name: 'pixelId',
		type: 'string',
		required: true,
		default: '',
		description: 'The Facebook Pixel ID to send events to',
		displayOptions: {
			show: {
				resource: ['facebookConversions'],
			},
		},
	},
	{
		displayName: 'Action Source',
		name: 'actionSource',
		type: 'options',
		required: true,
		default: 'website',
		description: 'Where the conversion took place',
		options: [
			{ name: 'Website', value: 'website' },
			{ name: 'Email', value: 'email' },
			{ name: 'App', value: 'app' },
			{ name: 'Phone Call', value: 'phone_call' },
			{ name: 'Chat', value: 'chat' },
			{ name: 'Physical Store', value: 'physical_store' },
			{ name: 'System Generated', value: 'system_generated' },
			{ name: 'Business Messaging', value: 'business_messaging' },
			{ name: 'Other', value: 'other' },
		],
		displayOptions: {
			show: {
				resource: ['facebookConversions'],
			},
		},
	},
	{
		displayName: 'Event Time',
		name: 'eventTime',
		type: 'dateTime',
		required: true,
		default: '',
		description: 'When the event occurred (converted to Unix timestamp automatically)',
		displayOptions: {
			show: {
				resource: ['facebookConversions'],
			},
		},
	},
];

const customEventNameField: INodeProperties = {
	displayName: 'Event Name',
	name: 'customEventName',
	type: 'string',
	required: true,
	default: '',
	placeholder: 'e.g. MyCustomEvent',
	description: 'The custom event name to send',
	displayOptions: {
		show: {
			resource: ['facebookConversions'],
			operation: ['sendCustom'],
		},
	},
};

const eventMetadataFields: INodeProperties[] = [
	{
		displayName: 'Event ID',
		name: 'eventId',
		type: 'string',
		default: '',
		description: 'Unique ID for deduplication between Pixel and server events',
		displayOptions: {
			show: {
				resource: ['facebookConversions'],
			},
		},
	},
	{
		displayName: 'Event Source URL',
		name: 'eventSourceUrl',
		type: 'string',
		default: '',
		description: 'The browser URL where the event happened (required for website action source)',
		displayOptions: {
			show: {
				resource: ['facebookConversions'],
			},
		},
	},
	{
		displayName: 'Test Event Code',
		name: 'testEventCode',
		type: 'string',
		default: '',
		placeholder: 'e.g. TEST12345',
		description: 'Test event code from Facebook Events Manager for testing (events won\'t be used for ads)',
		displayOptions: {
			show: {
				resource: ['facebookConversions'],
			},
		},
	},
	{
		displayName: 'Opt-Out of Ads Delivery Optimization',
		name: 'optOut',
		type: 'boolean',
		default: false,
		description: 'Whether to only use this event for attribution, not for ads delivery optimization',
		displayOptions: {
			show: {
				resource: ['facebookConversions'],
			},
		},
	},
	{
		displayName: 'Data Processing Options Country',
		name: 'dataProcessingOptionsCountry',
		type: 'number',
		default: 0,
		description: 'Country for data processing options (1 = US, 0 = geolocate)',
		displayOptions: {
			show: {
				resource: ['facebookConversions'],
			},
		},
	},
	{
		displayName: 'Data Processing Options State',
		name: 'dataProcessingOptionsState',
		type: 'number',
		default: 0,
		description: 'State for data processing options (1000 = California, 0 = geolocate)',
		displayOptions: {
			show: {
				resource: ['facebookConversions'],
			},
		},
	},
];

const userDataFields: INodeProperties = {
	displayName: 'User Data',
	name: 'userData',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	description: 'Customer information — PII fields are automatically normalized and SHA256-hashed before sending',
	displayOptions: {
		show: {
			resource: ['facebookConversions'],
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
			placeholder: '16505551212',
			description: 'Include country code. Auto-hashed with SHA256.',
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
			displayName: 'Date of Birth',
			name: 'dateOfBirth',
			type: 'string',
			default: '',
			placeholder: 'YYYYMMDD',
			description: 'Format: YYYYMMDD. Auto-hashed with SHA256.',
		},
		{
			displayName: 'Gender',
			name: 'gender',
			type: 'string',
			default: '',
			placeholder: 'f or m',
			description: 'Use "f" for female, "m" for male. Auto-hashed with SHA256.',
		},
		{
			displayName: 'City',
			name: 'city',
			type: 'string',
			default: '',
			description: 'Auto-hashed with SHA256',
		},
		{
			displayName: 'State Code',
			name: 'state',
			type: 'string',
			default: '',
			placeholder: 'e.g. ca, ny',
			description: 'Two-letter abbreviation. Auto-hashed with SHA256.',
		},
		{
			displayName: 'Country Code',
			name: 'country',
			type: 'string',
			default: '',
			placeholder: 'e.g. us, tr',
			description: 'Two-letter ISO 3166-1 alpha-2 code. Auto-hashed with SHA256.',
		},
		{
			displayName: 'Zip Code',
			name: 'zip',
			type: 'string',
			default: '',
			description: 'Auto-hashed with SHA256',
		},
		{
			displayName: 'External ID',
			name: 'externalId',
			type: 'string',
			default: '',
			description: 'Any unique ID (e.g. CRM ID). Hashed with SHA256.',
		},
		{
			displayName: 'Click ID (fbc)',
			name: 'fbc',
			type: 'string',
			default: '',
			description: 'Facebook click ID from _fbc cookie. Not hashed.',
		},
		{
			displayName: 'Browser ID (fbp)',
			name: 'fbp',
			type: 'string',
			default: '',
			description: 'Facebook browser ID from _fbp cookie. Not hashed.',
		},
		{
			displayName: 'Client IP Address',
			name: 'clientIpAddress',
			type: 'string',
			default: '',
			description: 'IP address of the user\'s browser. Not hashed.',
		},
		{
			displayName: 'Client User Agent',
			name: 'clientUserAgent',
			type: 'string',
			default: '',
			description: 'User agent string of the user\'s browser. Not hashed.',
		},
	],
};

const purchaseFields: INodeProperties = {
	displayName: 'Purchase Data',
	name: 'purchaseData',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['facebookConversions'],
			operation: ['sendPurchase'],
		},
	},
	options: [
		{
			displayName: 'Value',
			name: 'value',
			type: 'number',
			default: 0,
			typeOptions: { numberPrecision: 2 },
			description: 'The monetary value of the purchase',
		},
		{
			displayName: 'Currency',
			name: 'currency',
			type: 'string',
			default: 'USD',
			placeholder: 'e.g. USD, EUR, TRY',
			description: 'ISO 4217 currency code',
		},
		{
			displayName: 'Content Name',
			name: 'contentName',
			type: 'string',
			default: '',
			description: 'Name of the product or service purchased',
		},
		{
			displayName: 'Content IDs',
			name: 'contentIds',
			type: 'string',
			default: '',
			placeholder: 'e.g. product123, product456',
			description: 'Comma-separated product IDs',
		},
		{
			displayName: 'Content Type',
			name: 'contentType',
			type: 'options',
			default: 'product',
			options: [
				{ name: 'Product', value: 'product' },
				{ name: 'Product Group', value: 'product_group' },
			],
		},
		{
			displayName: 'Number of Items',
			name: 'numItems',
			type: 'number',
			default: 0,
			description: 'Total number of items in the order',
		},
		{
			displayName: 'Order ID',
			name: 'orderId',
			type: 'string',
			default: '',
			description: 'Unique order/transaction ID',
		},
	],
};

const customEventDataFields: INodeProperties = {
	displayName: 'Custom Data',
	name: 'customData',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['facebookConversions'],
			operation: ['sendCustom', 'sendLead', 'sendCompleteRegistration'],
		},
	},
	options: [
		{
			displayName: 'Value',
			name: 'value',
			type: 'number',
			default: 0,
			typeOptions: { numberPrecision: 2 },
			description: 'A numeric value associated with this event',
		},
		{
			displayName: 'Currency',
			name: 'currency',
			type: 'string',
			default: '',
			placeholder: 'e.g. USD, EUR, TRY',
			description: 'ISO 4217 currency code',
		},
		{
			displayName: 'Content Name',
			name: 'contentName',
			type: 'string',
			default: '',
		},
		{
			displayName: 'Content Category',
			name: 'contentCategory',
			type: 'string',
			default: '',
		},
		{
			displayName: 'Status',
			name: 'status',
			type: 'string',
			default: '',
			description: 'Status of the registration or lead (e.g. "complete")',
		},
	],
};

export const facebookConversionsDescription: INodeProperties[] = [
	operationField,
	...commonFields,
	customEventNameField,
	...eventMetadataFields,
	userDataFields,
	purchaseFields,
	customEventDataFields,
];
