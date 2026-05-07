# Multi-Agent Orchestrator Studio

## Purposee

Multi-Agent Orchestrator Studio is a static investor-demo frontend for an enterprise AI platform. It shows how organizations can build, govern, test, deploy, and expose no-code multi-agent workflows using a common orchestration layer.

This demo uses HTML, Tailwind CSS, vanilla JavaScript, and local mock data only. There is no backend and no real API integration.

## How to Run Locally

Open `index.html` directly in a browser.

No installation, build step, or server is required.

## Screens Included

- Home / Workflow Dashboard
- Agent Builder
- Tool Registry
- Graph Builder
- Governance & Observability
- Deploy Workflow
- Test Workflow
- Export as REST API
- Business Value modal

## Demo Flow

1. Start on the dashboard and review existing workflow cards and platform metrics.
2. Click `Create Workflow` to open the workflow creation modal.
3. Continue to `Agent Builder` and configure mock agents, prompts, schemas, model settings, memory, retries, and approval rules.
4. Move to `Tool Registry` and browse MCP servers, custom tools, vector search, and enterprise connectors.
5. Use `Graph Builder` to inspect a multi-agent workflow with agent, tool, approval, start, and end nodes.
6. Enable or review governance controls in `Governance & Observability`.
7. Simulate deployment from `Deploy Workflow`.
8. Run a mock execution in `Test Workflow`.
9. Export the deployed workflow as a secure REST API in `Export Workflow`.

## Future Production Roadmap

- Real backend API
- Authentication and RBAC
- Workflow persistence
- Real graph builder using React Flow or similar
- Real MCP server integration
- Secrets management
- Governance policy engine
- Observability integration
- Deployment runtime
- API gateway
- Audit log storage
