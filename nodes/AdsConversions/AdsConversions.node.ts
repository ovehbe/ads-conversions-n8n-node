import type {
	IDataObject,
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';
import { NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';
import { facebookConversionsDescription } from './resources/facebookConversions';
import { googleAdsConversionsDescription } from './resources/googleAdsConversions';
import { sendFacebookConversionEvent } from './helpers/facebookApi';
import { sendGoogleAdsOfflineConversion } from './helpers/googleAdsApi';

export class AdsConversions implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Ads Conversions',
		name: 'adsConversions',
		icon: 'file:../../icons/ads-conversions.svg',
		group: ['output'],
		version: 1,
		subtitle: '={{$parameter["operation"] + " (" + $parameter["resource"] + ")"}}',
		description: 'Send conversion events to Facebook (Meta) Conversions API and Google Ads. Auto-hashes PII fields.',
		defaults: {
			name: 'Ads Conversions',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'facebookConversionsApi',
				required: true,
				displayOptions: {
					show: {
						resource: ['facebookConversions'],
					},
				},
			},
			{
				name: 'googleAdsOAuth2Api',
				required: true,
				displayOptions: {
					show: {
						resource: ['googleAds'],
					},
				},
			},
		],
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Facebook Conversions',
						value: 'facebookConversions',
						description: 'Send events via Meta Conversions API (CAPI)',
					},
					{
						name: 'Google Ads',
						value: 'googleAds',
						description: 'Upload offline click conversions to Google Ads',
					},
				],
				default: 'facebookConversions',
			},
			...facebookConversionsDescription,
			...googleAdsConversionsDescription,
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const resource = this.getNodeParameter('resource', i) as string;
				const operation = this.getNodeParameter('operation', i) as string;
				let responseData: IDataObject;

				if (resource === 'facebookConversions') {
					responseData = await sendFacebookConversionEvent.call(this, i);
				} else if (resource === 'googleAds') {
					if (operation === 'sendOfflineConversion') {
						responseData = await sendGoogleAdsOfflineConversion.call(this, i);
					} else {
						throw new NodeOperationError(
							this.getNode(),
							`Unknown Google Ads operation: ${operation}`,
							{ itemIndex: i },
						);
					}
				} else {
					throw new NodeOperationError(
						this.getNode(),
						`Unknown resource: ${resource}`,
						{ itemIndex: i },
					);
				}

				returnData.push({
					json: responseData,
					pairedItem: { item: i },
				});
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: {
							error: (error as Error).message,
							stack: (error as Error).stack,
						},
						pairedItem: { item: i },
					});
					continue;
				}
				if ((error as NodeOperationError).context) {
					throw error;
				}
				throw new NodeOperationError(
					this.getNode(),
					error as Error,
					{ itemIndex: i },
				);
			}
		}

		return [returnData];
	}
}
