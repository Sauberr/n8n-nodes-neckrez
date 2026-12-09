import type { INodeProperties } from 'n8n-workflow';

const showForServer = { resource: ['server'] };

const serverIdField = (operations: string[]): INodeProperties => ({
	displayName: 'Server ID',
	name: 'serverId',
	type: 'string',
	required: true,
	default: '',
	description: 'ID of the server, as returned by Create or Get Many',
	displayOptions: { show: { ...showForServer, operation: operations } },
});

export const serverOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: showForServer },
		options: [
			{
				name: 'Create',
				value: 'create',
				description:
					'Deploy a server. Billing starts at once and the first hour is charged from the balance.',
				action: 'Create a server',
				routing: { request: { method: 'POST', url: '/servers' } },
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a server. Hourly billing stops.',
				action: 'Delete a server',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/servers/{{ toPathSegment($parameter.serverId) }}',
					},
				},
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get one server. Poll it after Create until the status is running.',
				action: 'Get a server',
				routing: {
					request: {
						method: 'GET',
						url: '=/servers/{{ toPathSegment($parameter.serverId) }}',
					},
				},
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'List your servers',
				action: 'Get many servers',
				routing: {
					request: { method: 'GET', url: '/servers' },
					output: {
						postReceive: [{ type: 'rootProperty', properties: { property: 'servers' } }],
					},
				},
			},
			{
				name: 'Reboot',
				value: 'reboot',
				description: 'Reboot a server',
				action: 'Reboot a server',
				routing: {
					request: {
						method: 'POST',
						url: '=/servers/{{ toPathSegment($parameter.serverId) }}/reboot',
					},
				},
			},
			{
				name: 'Rename',
				value: 'rename',
				description: 'Change the name of a server',
				action: 'Rename a server',
				routing: {
					request: {
						method: 'PATCH',
						url: '=/servers/{{ toPathSegment($parameter.serverId) }}',
					},
				},
			},
			{
				name: 'Start',
				value: 'start',
				description: 'Start a stopped server',
				action: 'Start a server',
				routing: {
					request: {
						method: 'POST',
						url: '=/servers/{{ toPathSegment($parameter.serverId) }}/start',
					},
				},
			},
			{
				name: 'Stop',
				value: 'stop',
				description: 'Stop a server. A stopped server is still billed until it is deleted.',
				action: 'Stop a server',
				routing: {
					request: {
						method: 'POST',
						url: '=/servers/{{ toPathSegment($parameter.serverId) }}/stop',
					},
				},
			},
		],
		default: 'getAll',
	},
];

export const serverFields: INodeProperties[] = [
	serverIdField(['delete', 'get', 'reboot', 'rename', 'start', 'stop']),

	// Create
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'web-1',
		description: 'Server name: 1 to 60 characters, letters, digits, dot, underscore and hyphen',
		displayOptions: { show: { ...showForServer, operation: ['create'] } },
		routing: { send: { type: 'body', property: 'name' } },
	},
	{
		displayName: 'Plan ID',
		name: 'planId',
		type: 'string',
		required: true,
		default: 'quark',
		placeholder: 'ion',
		description:
			'Plan to deploy, for example quark, ion, photon. Every plan and price is listed at https://neckrez.tech/llms-full.txt.',
		displayOptions: { show: { ...showForServer, operation: ['create'] } },
		routing: { send: { type: 'body', property: 'plan_id' } },
	},
	{
		displayName: 'Location Code',
		name: 'locationCode',
		type: 'string',
		required: true,
		default: 'AMS',
		placeholder: 'AMS',
		description: 'City code of the data centre, for example AMS, FRA, NYC',
		displayOptions: { show: { ...showForServer, operation: ['create'] } },
		routing: { send: { type: 'body', property: 'location_code' } },
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: { ...showForServer, operation: ['create'] } },
		options: [
			{
				displayName: 'App ID',
				name: 'appId',
				type: 'string',
				default: '',
				description: 'One-click app to install instead of a plain OS',
				routing: { send: { type: 'body', property: 'app_id' } },
			},
			{
				displayName: 'OS ID',
				name: 'osId',
				type: 'string',
				default: '',
				placeholder: 'ubuntu',
				description:
					'Operating system, for example ubuntu or debian. The provider default is used when empty.',
				routing: { send: { type: 'body', property: 'os_id' } },
			},
			{
				displayName: 'OS Version',
				name: 'osVersion',
				type: 'string',
				default: '',
				placeholder: '24.04 LTS',
				routing: { send: { type: 'body', property: 'os_version' } },
			},
			{
				displayName: 'Provider',
				name: 'provider',
				type: 'options',
				default: 'vultr',
				description: 'Cloud the server runs on',
				options: [
					{ name: 'DigitalOcean', value: 'digitalocean' },
					{ name: 'Hetzner', value: 'hetzner' },
					{ name: 'Linode', value: 'linode' },
					{ name: 'Neckrez Cloud', value: 'ncloud' },
					{ name: 'Vultr', value: 'vultr' },
				],
				routing: { send: { type: 'body', property: 'provider' } },
			},
			{
				displayName: 'Root Password',
				name: 'rootPassword',
				type: 'string',
				typeOptions: { password: true },
				default: '',
				description:
					'Password for the root login. Set it so you can log in; when empty a random password is generated.',
				routing: { send: { type: 'body', property: 'root_password' } },
			},
		],
	},

	// Rename
	{
		displayName: 'New Name',
		name: 'newName',
		type: 'string',
		required: true,
		default: '',
		description: 'Letters, digits, dot, underscore and hyphen, up to 63 characters',
		displayOptions: { show: { ...showForServer, operation: ['rename'] } },
		routing: { send: { type: 'body', property: 'name' } },
	},

	// Get Many
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: { show: { ...showForServer, operation: ['getAll'] } },
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: { show: { ...showForServer, operation: ['getAll'], returnAll: [false] } },
		routing: {
			output: { postReceive: [{ type: 'limit', properties: { maxResults: '={{$value}}' } }] },
		},
	},
];
