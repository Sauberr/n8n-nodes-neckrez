import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class NeckrezApi implements ICredentialType {
	name = 'neckrezApi';

	displayName = 'Neckrez API';

	icon: Icon = {
		light: 'file:../nodes/Neckrez/neckrez.svg',
		dark: 'file:../nodes/Neckrez/neckrez.dark.svg',
	};

	documentationUrl = 'https://neckrez.tech/docs/sdk';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Create a key in the Neckrez dashboard under API keys. Keys start with nek_ and carry scopes: read, deploy, destroy, support, billing.',
		},
		{
			displayName: 'Base URL',
			name: 'baseUrl',
			type: 'string',
			default: 'https://neckrez.tech',
			description: 'Only change this for a staging environment',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.baseUrl.replace(/\\/+$/, "")}}',
			url: '/api/v1/billing',
			method: 'GET',
		},
	};
}
