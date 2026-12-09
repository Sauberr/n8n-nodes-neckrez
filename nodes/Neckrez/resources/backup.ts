import type { INodeProperties } from 'n8n-workflow';

const showForBackup = { resource: ['backup'] };

export const backupOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: showForBackup },
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Snapshot a server. The backup is ready in a few minutes and kept for 7 days.',
				action: 'Create a backup',
				routing: { request: { method: 'POST', url: '/backups' } },
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a backup',
				action: 'Delete a backup',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/backups/{{ toPathSegment($parameter.backupId) }}',
					},
				},
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'List your backups',
				action: 'Get many backups',
				routing: {
					request: { method: 'GET', url: '/backups' },
					output: {
						postReceive: [{ type: 'rootProperty', properties: { property: 'backups' } }],
					},
				},
			},
			{
				name: 'Restore',
				value: 'restore',
				description: 'Create a new server with a new IP address from an available backup',
				action: 'Restore a backup',
				routing: {
					request: {
						method: 'POST',
						url: '=/backups/{{ toPathSegment($parameter.backupId) }}/restore',
					},
				},
			},
		],
		default: 'getAll',
	},
];

export const backupFields: INodeProperties[] = [
	{
		displayName: 'Server ID',
		name: 'serverId',
		type: 'string',
		required: true,
		default: '',
		description: 'ID of the server to snapshot',
		displayOptions: { show: { ...showForBackup, operation: ['create'] } },
		routing: { send: { type: 'body', property: 'server_id' } },
	},
	{
		displayName: 'Label',
		name: 'label',
		type: 'string',
		default: '',
		placeholder: 'nightly',
		description: 'Optional label to tell backups apart',
		displayOptions: { show: { ...showForBackup, operation: ['create'] } },
		routing: { send: { type: 'body', property: 'label' } },
	},
	{
		displayName: 'Backup ID',
		name: 'backupId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: { show: { ...showForBackup, operation: ['delete', 'restore'] } },
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: { show: { ...showForBackup, operation: ['getAll'] } },
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: { show: { ...showForBackup, operation: ['getAll'], returnAll: [false] } },
		routing: {
			output: { postReceive: [{ type: 'limit', properties: { maxResults: '={{$value}}' } }] },
		},
	},
];
