# Multi-Agent Orchestrator Studio

## Purpose

Multi-Agent Orchestrator Studio is a static frontend demo for an enterprise workflow-builder platform. It shows how organizations can create, manage, govern, deploy, and invoke no-code multi-agent workflows using a common orchestration layer.

This demo uses HTML, Tailwind CSS, vanilla JavaScript, and local mock data only. There is no backend and no real API integration.

## How to Run Locally

Open `index.html` directly in a browser.

No installation, build step, or server is required.

## Screens Included

- Workflow library
- Workflow overview
- Agent management
- Agent creation drawer
- Tool registry grouped by agent
- Tool creation drawer
- Graph builder empty and configured states
- Add node modal
- Governance validation
- Deployments
- Invoke / Test
- Marketplace
- History
- Schedule

## Demo Flow

1. Start in the workflow library and open or create a workflow.
2. Review workflow counts and quick actions in `Overview`.
3. Create an agent from the right-side drawer.
4. Attach a tool from the tool drawer.
5. Add nodes and edges in the graph builder.
6. Run governance validation.
7. Deploy the workflow.
8. Invoke the deployed workflow with test input.
9. Browse reusable agents, tools, and workflows in `Marketplace`.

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
