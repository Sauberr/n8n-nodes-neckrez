import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { accountOperations } from './resources/account';
import { backupFields, backupOperations } from './resources/backup';
import { serverFields, serverOperations } from './resources/server';

export class Neckrez implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Neckrez',
		name: 'neckrez',
		icon: { light: 'file:neckrez.svg', dark: 'file:neckrez.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Create and manage cloud servers on Neckrez, paid for in crypto',
		defaults: {
			name: 'Neckrez',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'neckrezApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{$credentials.baseUrl.replace(/\\/+$/, "")}}/api/v1',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Account', value: 'account' },
					{ name: 'Backup', value: 'backup' },
					{ name: 'Server', value: 'server' },
				],
				default: 'server',
			},
			...serverOperations,
			...serverFields,
			...backupOperations,
			...backupFields,
			...accountOperations,
		],
	};
}
