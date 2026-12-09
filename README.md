# n8n-nodes-neckrez

An [n8n](https://n8n.io/) community node for [Neckrez](https://neckrez.tech): create, list, reboot and delete cloud servers and backups, and check your balance from an n8n workflow.

Neckrez rents hourly cloud VPS, dedicated CPU servers and bare metal on Vultr, DigitalOcean, Linode and Neckrez Cloud, paid for in crypto. An email is the whole account, no KYC.

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Compatibility](#compatibility) · [Usage](#usage) · [Resources](#resources)

## Installation

In n8n, open **Settings → Community Nodes → Install** and enter `n8n-nodes-neckrez`. See the [community nodes installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) for self-hosted setups.

## Operations

**Server**

- Create: deploy a server (name, plan, location; optional provider, OS, one-click app, root password)
- Get: one server, with its status and IP address
- Get Many: all your servers
- Reboot, Start, Stop
- Rename
- Delete: billing stops

**Backup**

- Create: snapshot a server (kept 7 days)
- Get Many
- Restore: a new server with a new IP address from a backup
- Delete

**Account**

- Get Balance: balance in US dollars and recent transactions

The node can also be used as a tool by the n8n AI Agent.

## Credentials

1. Sign up at [neckrez.tech](https://neckrez.tech) and top up the balance.
2. Create an API key at [neckrez.tech/dashboard/api-keys](https://neckrez.tech/dashboard/api-keys). It starts with `nek_` and is shown once.
3. In n8n, add a **Neckrez API** credential and paste the key. Leave **Base URL** as it is.

Pick only the permissions the workflow needs when you create the key: `read` for listing, `deploy` for create, reboot, start, stop and backups, `destroy` for delete. A request without the needed permission fails with 403.

## Compatibility

Requires n8n 2.46.1 or later. Built with `@n8n/node-cli` 1.5.

## Usage

- **Creating a server costs money.** The first hour is charged from the balance at once, and the server is billed hourly until it is deleted. A stopped server is still billed.
- A new server starts with status `installing`. Add a **Wait** node and a **Get** call in a loop until `status` is `running`; the IP address appears then (about a minute for a VPS, 10 to 30 minutes for bare metal).
- Plan IDs and location codes, with prices, are listed in the [catalog for agents](https://neckrez.tech/llms-full.txt). Common ones: plans `quark`, `ion`, `photon`; locations `AMS`, `FRA`, `NYC`.
- If the balance does not cover one hour of the plan, Create fails with 402.

Example: a workflow that deploys a test server every morning, runs a check over SSH, and deletes the server afterwards, so you pay for minutes, not a month.

## Resources

- [Neckrez API documentation](https://neckrez.tech/docs/api)
- [All Neckrez SDKs and tools](https://neckrez.tech/docs/sdk)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)

## Version history

See [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE)
