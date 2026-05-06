const state = {
  currentScreen: "dashboard",
  selectedAgentId: "agent_planner",
  activeToolTab: "MCP Servers",
  selectedNodeId: "planner",
  deployComplete: false,
  runningTest: false,
  activeCodeTab: "cURL",
  workflow: {
    name: "Customer Support Agent Mesh",
    description: "Resolve complex customer issues with planning, research, compliance review, and response generation.",
    businessUnit: "Customer Success",
    ownerTeam: "AI Platform Team",
    environment: "Sandbox"
  },
  agents: [
    {
      id: "agent_planner",
      name: "Planner Agent",
      description: "Breaks the business request into ordered execution steps.",
      role: "Planner",
      provider: "OpenAI",
      model: "GPT-4.1",
      temp: 0.3,
      maxTokens: 1800,
      topP: 0.9,
      systemPrompt: "Create a concise plan, identify required tools, and route work to the right agent.",
      inputSchema: '{\n  "request": "string",\n  "context": "object"\n}',
      outputSchema: '{\n  "plan": "array",\n  "requiredAgents": "array"\n}',
      memory: "Short-term",
      approval: false,
      retry: "1 Retry",
      timeout: 45
    },
    {
      id: "agent_research",
      name: "Research Agent",
      description: "Collects facts from approved internal and external tools.",
      role: "Researcher",
      provider: "Azure OpenAI",
      model: "GPT-4o",
      temp: 0.2,
      maxTokens: 2400,
      topP: 0.8,
      systemPrompt: "Research using only approved sources and return cited findings.",
      inputSchema: '{\n  "topic": "string",\n  "sources": "array"\n}',
      outputSchema: '{\n  "findings": "array",\n  "citations": "array"\n}',
      memory: "Vector Memory",
      approval: false,
      retry: "3 Retries",
      timeout: 60
    },
    {
      id: "agent_compliance",
      name: "Compliance Agent",
      description: "Checks output for privacy, policy, and responsible AI requirements.",
      role: "Compliance Reviewer",
      provider: "Anthropic",
      model: "Claude Sonnet",
      temp: 0.1,
      maxTokens: 1600,
      topP: 0.7,
      systemPrompt: "Evaluate safety, PII, hallucination risk, and escalation policies.",
      inputSchema: '{\n  "draft": "string",\n  "policyContext": "object"\n}',
      outputSchema: '{\n  "approved": "boolean",\n  "risks": "array"\n}',
      memory: "None",
      approval: true,
      retry: "1 Retry",
      timeout: 50
    },
    {
      id: "agent_writer",
      name: "Response Writer Agent",
      description: "Produces final business-ready recommendations and responses.",
      role: "Response Writer",
      provider: "OpenAI",
      model: "GPT-4.1",
      temp: 0.4,
      maxTokens: 2200,
      topP: 0.9,
      systemPrompt: "Write concise, actionable recommendations in enterprise tone.",
      inputSchema: '{\n  "approvedFindings": "array",\n  "audience": "string"\n}',
      outputSchema: '{\n  "summary": "string",\n  "recommendedAction": "string",\n  "confidence": "number"\n}',
      memory: "Short-term",
      approval: false,
      retry: "1 Retry",
      timeout: 45
    }
  ],
  tools: [
    { name: "Web Search MCP", type: "HTTP MCP Server", description: "Searches approved external web sources with citations.", auth: "API Key", status: "Connected", review: "Approved", agents: 2, tab: "MCP Servers" },
    { name: "Internal HR Policy MCP", type: "Custom MCP Server", description: "Queries internal HR policies and employee guidance.", auth: "OAuth2", status: "Connected", review: "Approved", agents: 1, tab: "MCP Servers" },
    { name: "Finance Risk API Tool", type: "Custom Tool", description: "Scores financial exposure and operational risk.", auth: "Bearer Token", status: "Review", review: "Pending", agents: 1, tab: "Custom Tools" },
    { name: "MongoDB Vector Search", type: "Vector Search", description: "Retrieves enterprise knowledge from vector indexes.", auth: "Secrets Manager", status: "Connected", review: "Approved", agents: 3, tab: "Vector Search" },
    { name: "Salesforce Connector", type: "Enterprise Connector", description: "Reads customer account data and opportunity context.", auth: "OAuth2", status: "Connected", review: "Approved", agents: 2, tab: "Enterprise Connectors" },
    { name: "Jira Ticket Creator", type: "Enterprise Connector", description: "Creates tickets when workflow output needs action.", auth: "OAuth2", status: "Connected", review: "Approved", agents: 1, tab: "Enterprise Connectors" },
    { name: "PDF Knowledge Search", type: "Vector Search", description: "Finds answers in governed policy and training PDFs.", auth: "API Key", status: "Connected", review: "Approved", agents: 2, tab: "Vector Search" }
  ],
  governance: {
    "Prompt Injection Detection": true,
    "Jailbreak Detection": true,
    "Bias Detection": true,
    "Toxicity Detection": true,
    "PII Redaction": true,
    "Hallucination Check": true,
    "Unsafe Tool Call Prevention": true,
    "Audit Logs": true,
    "Version History": true,
    "Approval Workflow": true,
    "Data Access Logs": true,
    "Model Usage Logs": true,
    "Exportable Compliance Report": false,
    "Explainability Summary": true,
    "Data Retention Policy": true,
    "Sensitive Data Masking": true,
    "Data Residency Rule": true,
    "Source Attribution": true,
    "Prompt and Response Traceability": true,
    "Latency Monitoring": true,
    "Token Usage Monitoring": true,
    "Cost Monitoring": true,
    "Drift Detection": false,
    "Safety Breach Alerts": true,
    "Failed Tool Call Alerts": true,
    "Real-time Observability Dashboard": true,
    "Human-in-the-loop Approval": true,
    "Fairness Review": false,
    "Responsible AI Checklist": true,
    "Business Owner Sign-off": false,
    "Legal Review": true,
    "Security Review": true
  },
  testStepsDone: [],
  logs: []
};

const screens = [
  { id: "dashboard", label: "Dashboard", short: "01" },
  { id: "agents", label: "Agent Builder", short: "02" },
  { id: "tools", label: "Tool Registry", short: "03" },
  { id: "graph", label: "Graph Builder", short: "04" },
  { id: "governance", label: "Governance", short: "05" },
  { id: "deploy", label: "Deploy", short: "06" },
  { id: "test", label: "Test", short: "07" },
  { id: "export", label: "Export API", short: "08" }
];

const workflows = [
  { name: "Customer Support Agent Mesh", description: "Routes escalations through research, policy review, and response drafting.", agents: 4, tools: 5, governance: "Ready", deployment: "Draft", updated: "Today, 9:42 AM" },
  { name: "Sales Intelligence Orchestrator", description: "Enriches leads, researches accounts, and prepares sales briefs.", agents: 5, tools: 4, governance: "Secure", deployment: "Staging", updated: "Yesterday" },
  { name: "Finance Risk Review Agent", description: "Reviews vendor and transaction risk before approval.", agents: 3, tools: 3, governance: "Review", deployment: "Sandbox", updated: "Apr 28, 2026" },
  { name: "HR Policy Assistant", description: "Answers employee policy questions with governed HR knowledge.", agents: 2, tools: 2, governance: "Ready", deployment: "Production", updated: "Apr 21, 2026" }
];

const businessValues = [
  "70% faster agent workflow development",
  "Common orchestration framework across teams",
  "Lower governance and compliance risk",
  "Reusable tools and agents",
  "Reduced duplicated AI engineering effort",
  "Faster enterprise AI adoption",
  "API-first deployment for product integration"
];

const graphNodes = [
  { id: "start", label: "Start", type: "Start", className: "node-terminal", x: 34, y: 200 },
  { id: "planner", label: "Planner Agent", type: "Agent", className: "node-agent", x: 185, y: 200 },
  { id: "research", label: "Research Agent", type: "Agent", className: "node-agent", x: 345, y: 120 },
  { id: "web", label: "Web Search MCP", type: "Tool", className: "node-tool", x: 510, y: 120 },
  { id: "compliance", label: "Compliance Agent", type: "Agent", className: "node-agent", x: 670, y: 200 },
  { id: "approval", label: "Human Approval", type: "Human Approval", className: "node-human", x: 670, y: 350 },
  { id: "writer", label: "Response Writer", type: "Agent", className: "node-agent", x: 830, y: 200 },
  { id: "end", label: "End", type: "End", className: "node-terminal", x: 990, y: 200 }
];

const graphEdges = [
  ["start", "planner"],
  ["planner", "research"],
  ["research", "web"],
  ["web", "compliance"],
  ["compliance", "writer"],
  ["compliance", "approval"],
  ["approval", "writer"],
  ["writer", "end"]
];

const $ = (selector) => document.querySelector(selector);
const app = $("#app");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.remove("hidden");
  setTimeout(() => el.classList.add("hidden"), 2600);
}

function badge(label) {
  const map = {
    Ready: "badge-green",
    Secure: "badge-green",
    Deployed: "badge-green",
    Production: "badge-green",
    Connected: "badge-green",
    Approved: "badge-green",
    Live: "badge-green",
    Draft: "badge-blue",
    Sandbox: "badge-blue",
    Staging: "badge-indigo",
    Review: "badge-amber",
    Pending: "badge-amber",
    Warning: "badge-amber",
    Risk: "badge-red"
  };
  return `<span class="badge ${map[label] || "badge-blue"}">${label}</span>`;
}

function metric(label, value, detail) {
  return `
    <div class="metric-card p-5">
      <p class="text-sm font-bold text-slate-500">${label}</p>
      <p class="mt-2 text-3xl font-extrabold text-slate-950">${value}</p>
      <p class="mt-2 text-xs font-semibold text-slate-500">${detail}</p>
    </div>
  `;
}

function pageHeader(title, subtitle, action = "") {
  return `
    <section class="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:flex-row sm:items-center">
      <div>
        <h1 class="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">${title}</h1>
        <p class="mt-2 max-w-3xl text-sm leading-6 text-slate-600">${subtitle}</p>
      </div>
      <div class="flex flex-wrap gap-2">${action}</div>
    </section>
  `;
}

function renderNav() {
  $("#nav").innerHTML = screens.map((screen) => `
    <button class="nav-item ${state.currentScreen === screen.id ? "active" : ""}" data-screen="${screen.id}">
      <span class="nav-mark">${screen.short}</span>
      <span class="text-sm font-semibold">${screen.label}</span>
    </button>
  `).join("");
  $("#breadcrumb").textContent = `Studio / ${screens.find((s) => s.id === state.currentScreen).label}`;
  $("#sidebarWorkflow").textContent = state.workflow.name;
  $("#stepIndicator").innerHTML = screens.map((screen) => {
    const active = state.currentScreen === screen.id;
    return `<span class="${active ? "text-indigo-700 font-bold" : ""}">${screen.short}</span><span class="last:hidden">/</span>`;
  }).join("");
}

function renderDashboard() {
  app.innerHTML = `
    <div class="page-shell">
      ${pageHeader(
        "Multi-Agent Orchestrator Studio",
        "Build, govern, test, and deploy enterprise AI agent workflows without code.",
        `<button class="btn btn-primary" id="createWorkflowBtn">Create Workflow</button>`
      )}
      <div class="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        ${metric("Total Workflows", "24", "8 in active governance review")}
        ${metric("Active Agents", "118", "42 reusable across teams")}
        ${metric("Connected Tools", "36", "MCP, vector, APIs, connectors")}
        ${metric("Governance Policies", "31", "Mapped to enterprise controls")}
      </div>
      <div class="grid gap-4 xl:grid-cols-2">
        ${workflows.map((workflow) => `
          <article class="card p-5">
            <div class="flex flex-col justify-between gap-4 sm:flex-row">
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <h2 class="text-lg font-bold text-slate-950">${workflow.name}</h2>
                  ${badge(workflow.governance)}
                  ${badge(workflow.deployment)}
                </div>
                <p class="mt-2 text-sm leading-6 text-slate-600">${workflow.description}</p>
              </div>
              <button class="btn btn-secondary open-workflow" data-name="${workflow.name}">Open</button>
            </div>
            <div class="mt-5 grid gap-3 text-sm sm:grid-cols-4">
              <div><p class="font-bold text-slate-950">${workflow.agents}</p><p class="text-slate-500">Agents</p></div>
              <div><p class="font-bold text-slate-950">${workflow.tools}</p><p class="text-slate-500">Tools</p></div>
              <div><p class="font-bold text-slate-950">${workflow.governance}</p><p class="text-slate-500">Governance</p></div>
              <div><p class="font-bold text-slate-950">${workflow.updated}</p><p class="text-slate-500">Updated</p></div>
            </div>
          </article>
        `).join("")}
      </div>
    </div>
  `;
}

function renderAgents() {
  const selected = state.agents.find((agent) => agent.id === state.selectedAgentId) || state.agents[0];
  app.innerHTML = `
    <div class="page-shell">
      ${pageHeader(
        "Agent Builder",
        "Create specialized agents with model settings, prompts, schemas, and runtime behavior.",
        `<button class="btn btn-primary" id="addAgentBtn">Add Agent</button>`
      )}
      <div class="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div class="space-y-4">
          ${state.agents.map((agent) => agentCard(agent)).join("")}
        </div>
        <aside class="card h-fit p-5 xl:sticky xl:top-24">
          <div class="flex items-center justify-between gap-3">
            <h2 class="text-lg font-bold">Selected Agent Summary</h2>
            ${badge("Ready")}
          </div>
          <p class="mt-3 text-sm leading-6 text-slate-600">${selected.description}</p>
          <div class="mt-5 space-y-3 text-sm">
            ${summaryRow({ label: "Model Configuration", value: `${selected.provider} / ${selected.model}` })}
            ${summaryRow({ label: "Temperature", value: String(selected.temp) })}
            ${summaryRow({ label: "Memory", value: selected.memory })}
            ${summaryRow({ label: "Prompt Health Score", value: "92 / 100" })}
            ${summaryRow({ label: "Schema Validation Status", value: "Valid JSON schema" })}
            ${summaryRow({ label: "Human Approval", value: selected.approval ? "Required" : "Not required" })}
          </div>
          <div class="mt-6 grid gap-3">
            <button class="btn btn-secondary" id="saveAgentsBtn">Save Agents</button>
            <button class="btn btn-primary" data-screen="tools">Continue to Tools</button>
          </div>
        </aside>
      </div>
    </div>
  `;
}

function summaryRow({ label, value }) {
  return `
    <div class="rounded-lg border border-slate-200 bg-slate-50 p-3">
      <p class="text-xs font-bold uppercase text-slate-500">${label}</p>
      <p class="mt-1 font-semibold text-slate-950">${value}</p>
    </div>
  `;
}

function agentCard(agent) {
  const providers = ["OpenAI", "Azure OpenAI", "Anthropic", "Gemini", "Groq", "Internal Model"];
  const models = ["GPT-4.1", "GPT-4o", "Claude Sonnet", "Gemini Pro", "Llama 3.3"];
  const memories = ["None", "Short-term", "Long-term", "Vector Memory"];
  const retries = ["None", "1 Retry", "3 Retries"];
  return `
    <article class="card p-5 ${state.selectedAgentId === agent.id ? "ring-2 ring-indigo-300" : ""}" data-agent="${agent.id}">
      <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 class="text-lg font-bold">${agent.name}</h2>
          <p class="mt-1 text-sm text-slate-500">${agent.role}</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button class="btn btn-secondary select-agent" data-id="${agent.id}">Edit</button>
          <button class="btn btn-secondary duplicate-agent" data-id="${agent.id}">Duplicate</button>
          <button class="btn btn-danger delete-agent" data-id="${agent.id}">Delete</button>
        </div>
      </div>
      <div class="mt-5 grid gap-4 lg:grid-cols-2">
        <label class="field">Agent Name<input data-update-agent="${agent.id}" data-field="name" value="${escapeHtml(agent.name)}" /></label>
        <label class="field">Agent Role<input data-update-agent="${agent.id}" data-field="role" value="${escapeHtml(agent.role)}" /></label>
        <label class="field lg:col-span-2">Description<textarea rows="2" data-update-agent="${agent.id}" data-field="description">${escapeHtml(agent.description)}</textarea></label>
        <label class="field">LLM Provider<select data-update-agent="${agent.id}" data-field="provider">${providers.map((item) => `<option ${item === agent.provider ? "selected" : ""}>${item}</option>`).join("")}</select></label>
        <label class="field">LLM Model<select data-update-agent="${agent.id}" data-field="model">${models.map((item) => `<option ${item === agent.model ? "selected" : ""}>${item}</option>`).join("")}</select></label>
        <label class="field">Temperature<input type="range" min="0" max="1" step="0.1" data-update-agent="${agent.id}" data-field="temp" value="${agent.temp}" /></label>
        <label class="field">Max Tokens<input type="number" data-update-agent="${agent.id}" data-field="maxTokens" value="${agent.maxTokens}" /></label>
        <label class="field">Top P<input type="number" step="0.1" min="0" max="1" data-update-agent="${agent.id}" data-field="topP" value="${agent.topP}" /></label>
        <label class="field">Memory Type<select data-update-agent="${agent.id}" data-field="memory">${memories.map((item) => `<option ${item === agent.memory ? "selected" : ""}>${item}</option>`).join("")}</select></label>
        <label class="field lg:col-span-2">System Prompt<textarea rows="3" data-update-agent="${agent.id}" data-field="systemPrompt">${escapeHtml(agent.systemPrompt)}</textarea></label>
        <label class="field">Input Schema JSON<textarea rows="5" data-update-agent="${agent.id}" data-field="inputSchema">${escapeHtml(agent.inputSchema)}</textarea></label>
        <label class="field">Output Schema JSON<textarea rows="5" data-update-agent="${agent.id}" data-field="outputSchema">${escapeHtml(agent.outputSchema)}</textarea></label>
        <label class="field">Retry Policy<select data-update-agent="${agent.id}" data-field="retry">${retries.map((item) => `<option ${item === agent.retry ? "selected" : ""}>${item}</option>`).join("")}</select></label>
        <label class="field">Timeout in Seconds<input type="number" data-update-agent="${agent.id}" data-field="timeout" value="${agent.timeout}" /></label>
        <div class="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3 lg:col-span-2">
          <div>
            <p class="text-sm font-bold text-slate-700">Human Approval Required</p>
            <p class="text-xs text-slate-500">Route high-risk outputs to manual review.</p>
          </div>
          <button class="toggle ${agent.approval ? "on" : ""}" data-toggle-agent="${agent.id}" aria-label="Toggle human approval"></button>
        </div>
      </div>
    </article>
  `;
}

function renderTools() {
  const tabs = ["MCP Servers", "Custom Tools", "Vector Search", "Enterprise Connectors"];
  const filtered = state.tools.filter((tool) => tool.tab === state.activeToolTab);
  app.innerHTML = `
    <div class="page-shell">
      ${pageHeader(
        "Tool Registry",
        "Connect MCP servers, custom tools, APIs, vector search, and enterprise systems.",
        `<button class="btn btn-primary" id="addToolBtn">Add Tool</button>`
      )}
      <div class="card">
        <div class="flex overflow-x-auto border-b border-slate-200 px-3">
          ${tabs.map((tab) => `<button class="tab ${state.activeToolTab === tab ? "active" : ""}" data-tool-tab="${tab}">${tab}</button>`).join("")}
        </div>
        <div class="grid gap-4 p-5 lg:grid-cols-2">
          ${filtered.map((tool) => `
            <article class="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <h2 class="font-bold text-slate-950">${tool.name}</h2>
                  <p class="mt-1 text-xs font-bold uppercase tracking-wide text-slate-500">${tool.type}</p>
                </div>
                ${badge(tool.status)}
              </div>
              <p class="mt-3 text-sm leading-6 text-slate-600">${tool.description}</p>
              <div class="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                <div><p class="font-bold">${tool.auth}</p><p class="text-slate-500">Authentication</p></div>
                <div><p class="font-bold">${tool.review}</p><p class="text-slate-500">Security Review</p></div>
                <div><p class="font-bold">${tool.agents}</p><p class="text-slate-500">Agents</p></div>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
      <div class="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
        <section class="card p-5">
          <div class="flex items-center justify-between">
            <h2 class="text-lg font-bold">Add Tool Form</h2>
            ${badge(state.activeToolTab)}
          </div>
          <div id="toolForm" class="mt-5 grid gap-4 md:grid-cols-2">${toolFormFields(state.activeToolTab)}</div>
        </section>
        <aside class="card p-5">
          <h2 class="text-lg font-bold">Enterprise Connectors</h2>
          <div class="mt-4 grid grid-cols-2 gap-3">
            ${["Salesforce", "ServiceNow", "Jira", "Confluence", "SharePoint", "Google Drive", "Slack", "Teams"].map((name) => `
              <div class="rounded-lg border border-slate-200 bg-white p-3 text-sm font-bold text-slate-700">${name}</div>
            `).join("")}
          </div>
          <div class="mt-6 grid gap-3">
            <button class="btn btn-secondary" id="saveToolsBtn">Save Tools</button>
            <button class="btn btn-primary" data-screen="graph">Continue to Graph Builder</button>
          </div>
        </aside>
      </div>
    </div>
  `;
}

function toolFormFields(tab) {
  const base = {
    "MCP Servers": [
      ["Tool Name", "Web Research MCP"], ["Server URL", "https://mcp.company.com/search"], ["Transport Type", "HTTP / SSE / WebSocket"], ["Authentication", "API Key / OAuth2 / Bearer Token"], ["Headers JSON", "{ \"x-env\": \"sandbox\" }"], ["Allowed Actions", "search, fetch, summarize"], ["Rate Limit", "600 calls / hour"], ["Runtime", "HTTP MCP Server"]
    ],
    "Custom Tools": [
      ["Tool Name", "Finance Risk API Tool"], ["Description", "Scores credit and operational risk"], ["Input Schema", "{ \"vendorId\": \"string\" }"], ["Output Schema", "{ \"riskScore\": \"number\" }"], ["Execution Type", "REST API"], ["Endpoint URL", "https://api.company.com/risk"], ["Method", "POST"], ["Timeout", "30"]
    ],
    "Vector Search": [
      ["Tool Name", "MongoDB Vector Search"], ["Vector DB", "MongoDB Atlas / Pinecone / Weaviate"], ["Index Name", "enterprise_knowledge"], ["Embedding Model", "text-embedding-3-large"], ["Top K", "8"], ["Similarity Threshold", "0.78"], ["Metadata Filters", "businessUnit, sensitivity"], ["Namespace / Collection", "customer_success"], ["Reranking Enabled", "On"]
    ],
    "Enterprise Connectors": [
      ["Connector", "Salesforce"], ["Authentication", "OAuth2"], ["Permission Scope", "read:accounts write:tasks"], ["Connected Object", "Account, Opportunity, Case"], ["Allowed Actions", "read, create task"], ["Rate Limit", "1,000 calls / hour"]
    ]
  };
  return base[tab].map(([label, value]) => `<label class="field">${label}<input value="${escapeHtml(value)}" /></label>`).join("");
}

function renderGraph() {
  app.innerHTML = `
    <div class="page-shell">
      ${pageHeader(
        "Graph Builder",
        "Design multi-agent workflows by connecting agents, tools, decision nodes, and approval gates.",
        `<button class="btn btn-secondary graph-add" data-kind="Agent">Add Agent Node</button>
         <button class="btn btn-secondary graph-add" data-kind="Tool">Add Tool Node</button>
         <button class="btn btn-secondary graph-add" data-kind="Decision">Add Decision Node</button>
         <button class="btn btn-secondary graph-add" data-kind="Human Approval">Add Human Approval Node</button>`
      )}
      <div class="grid gap-6 xl:grid-cols-[1fr_340px]">
        <section class="space-y-4">
          <div class="card p-4">
            <div class="mb-4 flex flex-wrap gap-2">
              <button class="btn btn-secondary" id="autoArrangeBtn">Auto Arrange</button>
              <button class="btn btn-primary" id="validateGraphBtn">Validate Graph</button>
            </div>
            <div class="graph-canvas">
              <div class="graph-inner">
                ${renderGraphSvg()}
                ${graphNodes.map((node) => `
                  <button class="graph-node ${node.className} ${state.selectedNodeId === node.id ? "selected" : ""}" data-node="${node.id}" style="left:${node.x}px;top:${node.y}px">
                    <p class="text-xs font-bold uppercase opacity-80">${node.type}</p>
                    <p class="mt-2 text-sm font-extrabold leading-tight">${node.label}</p>
                  </button>
                `).join("")}
              </div>
            </div>
          </div>
          <div class="card p-5">
            <h2 class="text-lg font-bold">Graph Validation</h2>
            <div class="mt-4 grid gap-3 md:grid-cols-2">
              ${["Start node exists", "End node exists", "All agents connected", "Tools have auth configured", "Governance rules pending"].map((item, index) => `
                <div class="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <span class="text-sm font-semibold">${item}</span>
                  ${badge(index === 4 ? "Pending" : "Ready")}
                </div>
              `).join("")}
            </div>
          </div>
        </section>
        <aside class="space-y-4">
          ${nodeDetailsPanel()}
          <div class="card p-5">
            <div class="grid gap-3">
              <button class="btn btn-secondary" id="saveGraphBtn">Save Graph</button>
              <button class="btn btn-primary" data-screen="governance">Continue to Governance</button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;
}

function renderGraphSvg() {
  const nodeMap = Object.fromEntries(graphNodes.map((node) => [node.id, node]));
  const paths = graphEdges.map(([from, to]) => {
    const a = nodeMap[from];
    const b = nodeMap[to];
    const x1 = a.x + 150;
    const y1 = a.y + 38;
    const x2 = b.x;
    const y2 = b.y + 38;
    const mid = x1 + (x2 - x1) / 2;
    return `<path d="M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}" stroke="#64748b" stroke-width="2.5" fill="none" marker-end="url(#arrow)" />`;
  }).join("");
  return `
    <svg class="graph-svg" viewBox="0 0 1160 510" preserveAspectRatio="none">
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth">
          <path d="M0,0 L0,6 L9,3 z" fill="#64748b"></path>
        </marker>
      </defs>
      ${paths}
    </svg>
  `;
}

function nodeDetailsPanel() {
  const node = graphNodes.find((item) => item.id === state.selectedNodeId) || graphNodes[0];
  const incoming = graphEdges.filter((edge) => edge[1] === node.id).length;
  const outgoing = graphEdges.filter((edge) => edge[0] === node.id).length;
  return `
    <div class="card p-5">
      <div class="flex items-center justify-between gap-3">
        <h2 class="text-lg font-bold">Selected Node Details</h2>
        ${badge(node.type === "Tool" ? "Connected" : "Ready")}
      </div>
      <div class="mt-5 space-y-3 text-sm">
        ${summaryRow({ label: "Node Name", value: node.label })}
        ${summaryRow({ label: "Node Type", value: node.type })}
        ${summaryRow({ label: "Connected Inputs", value: String(incoming) })}
        ${summaryRow({ label: "Connected Outputs", value: String(outgoing) })}
        ${summaryRow({ label: "Execution Order", value: node.id === "start" ? "1" : node.id === "end" ? "Final" : "Managed by graph runtime" })}
        ${summaryRow({ label: "Failure Policy", value: node.type === "Human Approval" ? "Escalate to owner" : "Retry then route to review" })}
      </div>
    </div>
  `;
}

function renderGovernance() {
  const groups = [
    {
      title: "Risk Management",
      description: "Developing guardrails to prevent AI from producing discriminatory, biased, harmful, or unsafe outputs.",
      controls: ["Prompt Injection Detection", "Jailbreak Detection", "Bias Detection", "Toxicity Detection", "PII Redaction", "Hallucination Check", "Unsafe Tool Call Prevention"]
    },
    {
      title: "Compliance & Audit",
      description: "Ensuring AI tools meet legal, regulatory, and internal requirements while documenting the full development process.",
      controls: ["Audit Logs", "Version History", "Approval Workflow", "Data Access Logs", "Model Usage Logs", "Exportable Compliance Report"]
    },
    {
      title: "Transparency & Data Handling",
      description: "Implementing data privacy guidelines and explaining how models make decisions.",
      controls: ["Explainability Summary", "Data Retention Policy", "Sensitive Data Masking", "Data Residency Rule", "Source Attribution", "Prompt and Response Traceability"]
    },
    {
      title: "Model Monitoring",
      description: "Continuously auditing AI workflows for performance drift, cost spikes, latency issues, and safety breaches.",
      controls: ["Latency Monitoring", "Token Usage Monitoring", "Cost Monitoring", "Drift Detection", "Safety Breach Alerts", "Failed Tool Call Alerts", "Real-time Observability Dashboard"]
    },
    {
      title: "Responsible AI Policies",
      description: "Setting ethical standards for AI use across the organization to build stakeholder trust.",
      controls: ["Human-in-the-loop Approval", "Fairness Review", "Responsible AI Checklist", "Business Owner Sign-off", "Legal Review", "Security Review"]
    }
  ];
  app.innerHTML = `
    <div class="page-shell">
      ${pageHeader(
        "Governance & Observability",
        "Apply responsible AI, compliance, security, audit, and monitoring standards before deployment."
      )}
      <div class="mb-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <section class="card p-5">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-lg font-bold">Governance Readiness Score</h2>
              <p class="mt-1 text-sm text-slate-500">86% Ready for Deployment</p>
            </div>
            ${badge("Ready")}
          </div>
          <div class="progress-track mt-5"><div class="progress-bar" style="width:86%"></div></div>
          <div class="mt-5 grid gap-3 sm:grid-cols-3">
            ${summaryRow({ label: "Medium Risks", value: "2" })}
            ${summaryRow({ label: "Approval Pending", value: "1" })}
            ${summaryRow({ label: "Critical Risks", value: "0" })}
          </div>
        </section>
        <aside class="card p-5">
          <h2 class="text-lg font-bold">Observability Tools</h2>
          <div class="mt-4 flex flex-wrap gap-2">
            ${["LangSmith", "OpenTelemetry", "Datadog", "Grafana", "Azure Monitor", "Custom Logs", "Prompt Trace Viewer"].map((item) => badge(item)).join("")}
          </div>
          <div class="mt-6 grid gap-3">
            <button class="btn btn-secondary" id="saveGovernanceBtn">Save Governance</button>
            <button class="btn btn-primary" data-screen="deploy">Continue to Deploy</button>
          </div>
        </aside>
      </div>
      <div class="grid gap-4 xl:grid-cols-2">
        ${groups.map((group) => `
          <article class="card p-5">
            <h2 class="text-lg font-bold text-slate-950">${group.title}</h2>
            <p class="mt-2 text-sm leading-6 text-slate-600">${group.description}</p>
            <div class="mt-5 grid gap-3">
              ${group.controls.map((control) => `
                <div class="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div>
                    <p class="text-sm font-bold text-slate-800">${control}</p>
                    <p class="text-xs text-slate-500">${state.governance[control] ? "Enabled policy control" : "Requires owner review"}</p>
                  </div>
                  <button class="toggle ${state.governance[control] ? "on" : ""}" data-governance="${control}" aria-label="Toggle ${control}"></button>
                </div>
              `).join("")}
            </div>
          </article>
        `).join("")}
      </div>
    </div>
  `;
}

function renderDeploy() {
  const steps = ["Graph validated", "Tools authenticated", "Governance approved", "Sample test completed", "Audit logging enabled"];
  app.innerHTML = `
    <div class="page-shell">
      ${pageHeader(
        "Deploy Workflow",
        "Package and deploy your governed multi-agent workflow into enterprise runtime."
      )}
      <div class="grid gap-6 xl:grid-cols-[1fr_380px]">
        <section class="space-y-6">
          <div class="card p-5">
            <h2 class="text-lg font-bold">Deployment Summary</h2>
            <div class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              ${summaryRow({ label: "Workflow Name", value: state.workflow.name })}
              ${summaryRow({ label: "Agents Count", value: String(state.agents.length) })}
              ${summaryRow({ label: "Tools Count", value: String(state.tools.length) })}
              ${summaryRow({ label: "Governance Score", value: "86%" })}
              ${summaryRow({ label: "Graph Validation", value: "Passed" })}
              ${summaryRow({ label: "Estimated Cost", value: "$42 / 1,000 runs" })}
            </div>
          </div>
          <div class="card p-5">
            <h2 class="text-lg font-bold">Deployment Configuration</h2>
            <div class="mt-5 grid gap-5 lg:grid-cols-2">
              <label class="field">Deployment Environment
                <select><option>Sandbox</option><option>Staging</option><option>Production</option></select>
              </label>
              <label class="field">Runtime
                <select><option>Serverless</option><option>Kubernetes</option><option>Internal AI Runtime</option><option>Edge Runtime</option></select>
              </label>
              <label class="field">Min Instances<input type="number" value="2" /></label>
              <label class="field">Max Instances<input type="number" value="12" /></label>
            </div>
            <div class="mt-5 grid gap-3 sm:grid-cols-2">
              ${["Auto Scale", "Private Endpoint", "VPC Enabled", "Secrets Manager", "Role-Based Access Control"].map((item) => `
                <div class="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <span class="text-sm font-bold">${item}</span>
                  <button class="toggle on" data-simple-toggle aria-label="Toggle ${item}"></button>
                </div>
              `).join("")}
            </div>
          </div>
        </section>
        <aside class="space-y-6">
          <div class="card p-5">
            <h2 class="text-lg font-bold">Deployment Checklist</h2>
            <div class="mt-4 grid gap-3">
              ${steps.map((step) => `
                <div class="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <span class="text-sm font-semibold">${step}</span>
                  ${badge("Ready")}
                </div>
              `).join("")}
            </div>
            <button class="btn btn-primary mt-5 w-full" id="deployBtn">Deploy Workflow</button>
          </div>
          <div class="card p-5">
            <h2 class="text-lg font-bold">Deployment Progress</h2>
            <div id="deployProgress" class="mt-4 space-y-3">
              ${state.deployComplete ? deploySuccessHtml() : `<p class="text-sm text-slate-500">Ready to deploy.</p>`}
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;
}

function deploySuccessHtml() {
  return `
    ${badge("Live")}
    ${summaryRow({ label: "Deployment URL", value: "https://api.company.ai/workflows/customer-support-agent/run" })}
    ${summaryRow({ label: "Version", value: "v1.0.3" })}
    ${summaryRow({ label: "Runtime Status", value: "Live" })}
  `;
}

function renderTest() {
  const timeline = ["Start", "Planner Agent", "Research Agent", "Web Search MCP", "Compliance Agent", "Response Writer Agent", "End"];
  app.innerHTML = `
    <div class="page-shell">
      ${pageHeader(
        "Test Workflow",
        "Run test scenarios and inspect agent reasoning, tool usage, latency, and outputs."
      )}
      <div class="grid gap-6 xl:grid-cols-[320px_1fr_340px]">
        <section class="card p-5">
          <h2 class="text-lg font-bold">Sample Input</h2>
          <textarea id="sampleInput" class="textarea mt-4 min-h-44">Analyze this customer escalation and recommend next action. The customer has opened four tickets in seven days and renewal is at risk.</textarea>
          <div class="mt-4 grid gap-2">
            ${["Customer escalation analysis", "Finance risk review", "HR policy question", "Sales lead enrichment"].map((item) => `
              <button class="btn btn-secondary justify-start template-btn" data-template="${item}">${item}</button>
            `).join("")}
          </div>
          <button id="runTestBtn" class="btn btn-primary mt-5 w-full">Run Test</button>
        </section>
        <section class="card p-5">
          <h2 class="text-lg font-bold">Execution Timeline</h2>
          <div id="timeline" class="mt-5">
            ${timeline.map((step, index) => {
              const done = state.testStepsDone.includes(index);
              const running = state.runningTest && state.testStepsDone.length === index;
              return `
                <div class="timeline-step ${done ? "done" : ""} ${running ? "running" : ""}">
                  <p class="font-bold">${step}</p>
                  <p class="text-sm text-slate-500">${done ? "Completed" : running ? "Running" : "Waiting"}</p>
                </div>
              `;
            }).join("")}
          </div>
          <div class="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h3 class="font-bold">Execution Logs</h3>
            <div id="logs" class="mt-3 max-h-56 overflow-auto text-sm">
              ${(state.logs.length ? state.logs : [{ time: "--", node: "System", status: "Idle", message: "No test run yet." }]).map((log) => `
                <div class="grid gap-2 border-b border-slate-200 py-2 sm:grid-cols-[90px_150px_90px_1fr]">
                  <span class="text-slate-500">${log.time}</span>
                  <span class="font-semibold">${log.node}</span>
                  <span>${badge(log.status)}</span>
                  <span class="text-slate-600">${log.message}</span>
                </div>
              `).join("")}
            </div>
          </div>
        </section>
        <aside class="card p-5">
          <h2 class="text-lg font-bold">Final Output</h2>
          <div id="testOutput" class="mt-4 space-y-3">
            ${state.testStepsDone.length === 7 ? finalOutputHtml() : `<p class="text-sm leading-6 text-slate-500">Run a scenario to inspect output, confidence, tokens, cost, latency, and governance result.</p>`}
          </div>
          <div class="mt-6 grid gap-3">
            <button class="btn btn-secondary" id="saveTestBtn">Save Test Result</button>
            <button class="btn btn-primary" data-screen="export">Continue to Export</button>
          </div>
        </aside>
      </div>
    </div>
  `;
}

function finalOutputHtml() {
  return `
    <div class="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm leading-6 text-emerald-950">
      The issue requires priority handling. Escalate to Tier 2 support, attach account health context, and trigger a customer success follow-up within four business hours.
    </div>
    ${summaryRow({ label: "Confidence Score", value: "91%" })}
    ${summaryRow({ label: "Tool Calls", value: "3" })}
    ${summaryRow({ label: "Token Usage", value: "8,420" })}
    ${summaryRow({ label: "Cost", value: "$0.74" })}
    ${summaryRow({ label: "Latency", value: "7.8 seconds" })}
    ${summaryRow({ label: "Governance Result", value: "Passed with medium-risk note" })}
  `;
}

function renderExport() {
  const snippets = {
    cURL: `curl -X POST "https://api.company.ai/api/workflows/customer-support-agent/run" \\
  -H "Authorization: Bearer $AGENTMESH_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "input": "Analyze this customer escalation and recommend next action",
    "context": {
      "businessUnit": "Customer Success",
      "priority": "High"
    }
  }'`,
    "JavaScript fetch": `const response = await fetch("https://api.company.ai/api/workflows/customer-support-agent/run", {
  method: "POST",
  headers: {
    "Authorization": "Bearer " + apiKey,
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    input: "Analyze this customer escalation and recommend next action",
    context: { businessUnit: "Customer Success", priority: "High" }
  })
});`,
    "Python requests": `import requests

response = requests.post(
    "https://api.company.ai/api/workflows/customer-support-agent/run",
    headers={"Authorization": f"Bearer {api_key}"},
    json={
        "input": "Analyze this customer escalation and recommend next action",
        "context": {"businessUnit": "Customer Success", "priority": "High"}
    }
)`,
    "Node.js Axios": `const axios = require("axios");

const { data } = await axios.post(
  "https://api.company.ai/api/workflows/customer-support-agent/run",
  {
    input: "Analyze this customer escalation and recommend next action",
    context: { businessUnit: "Customer Success", priority: "High" }
  },
  { headers: { Authorization: \`Bearer \${apiKey}\` } }
);`
  };
  const requestBody = `{
  "input": "Analyze this customer escalation and recommend next action",
  "context": {
    "businessUnit": "Customer Success",
    "priority": "High"
  }
}`;
  const responseBody = `{
  "workflowId": "wf_enterprise_001",
  "status": "completed",
  "output": {
    "summary": "The issue requires priority handling...",
    "recommendedAction": "Escalate to Tier 2 support",
    "confidence": 0.91
  },
  "traceId": "trace_abc123"
}`;
  app.innerHTML = `
    <div class="page-shell">
      ${pageHeader(
        "Export Workflow",
        "Expose this agent workflow as a secure REST API for other teams and applications.",
        `<button class="btn btn-primary" id="copyEndpointBtn">Copy Endpoint</button>
         <button class="btn btn-secondary" id="generateKeyBtn">Generate API Key</button>
         <button class="btn btn-secondary" id="downloadSpecBtn">Download OpenAPI Spec</button>`
      )}
      <div class="grid gap-6 xl:grid-cols-[1fr_360px]">
        <section class="space-y-6">
          <div class="card p-5">
            <h2 class="text-lg font-bold">API Summary</h2>
            <div class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              ${summaryRow({ label: "API Name", value: "Customer Support Agent Mesh API" })}
              ${summaryRow({ label: "Endpoint URL", value: "/api/workflows/customer-support-agent/run" })}
              ${summaryRow({ label: "Method", value: "POST" })}
              ${summaryRow({ label: "Authentication", value: "API Key / OAuth2 / JWT" })}
              ${summaryRow({ label: "Version", value: "v1.0.3" })}
              ${summaryRow({ label: "Rate Limit", value: "1,000 requests / hour" })}
              ${summaryRow({ label: "Status", value: "Live" })}
            </div>
          </div>
          <div class="card p-5">
            <div class="flex overflow-x-auto border-b border-slate-200">
              ${Object.keys(snippets).map((tab) => `<button class="tab ${state.activeCodeTab === tab ? "active" : ""}" data-code-tab="${tab}">${tab}</button>`).join("")}
            </div>
            <pre class="code-block mt-5"><code>${escapeHtml(snippets[state.activeCodeTab])}</code></pre>
          </div>
          <div class="grid gap-6 lg:grid-cols-2">
            <div class="card p-5">
              <h2 class="text-lg font-bold">Example Request Body</h2>
              <pre class="code-block mt-4"><code>${escapeHtml(requestBody)}</code></pre>
            </div>
            <div class="card p-5">
              <h2 class="text-lg font-bold">Example Response Body</h2>
              <pre class="code-block mt-4"><code>${escapeHtml(responseBody)}</code></pre>
            </div>
          </div>
        </section>
        <aside class="space-y-6">
          <div class="card p-5">
            <h2 class="text-lg font-bold">SDK Generation</h2>
            <div class="mt-4 grid gap-3">
              ${["JavaScript SDK", "Python SDK", "Java SDK"].map((item) => `<button class="btn btn-secondary justify-start sdk-btn">${item}</button>`).join("")}
            </div>
          </div>
          <div class="card p-5">
            <h2 class="text-lg font-bold">API Access Controls</h2>
            <div class="mt-4 space-y-3">
              ${summaryRow({ label: "Allowed Teams", value: "Customer Success, Support Ops, AI Platform" })}
              ${summaryRow({ label: "API Keys", value: "4 active keys" })}
              ${summaryRow({ label: "Usage Quotas", value: "25,000 monthly runs" })}
              ${summaryRow({ label: "Audit Logs", value: "Enabled" })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;
}

function renderBusinessValue() {
  $("#businessValueGrid").innerHTML = businessValues.map((value, index) => `
    <div class="rounded-xl border border-slate-200 bg-slate-50 p-5">
      <div class="grid h-9 w-9 place-items-center rounded-lg bg-indigo-100 text-sm font-extrabold text-indigo-700">${index + 1}</div>
      <p class="mt-4 text-lg font-extrabold text-slate-950">${value}</p>
      <p class="mt-2 text-sm leading-6 text-slate-600">A board-level value driver for repeatable, governed AI delivery.</p>
    </div>
  `).join("");
}

function render() {
  renderNav();
  const map = {
    dashboard: renderDashboard,
    agents: renderAgents,
    tools: renderTools,
    graph: renderGraph,
    governance: renderGovernance,
    deploy: renderDeploy,
    test: renderTest,
    export: renderExport
  };
  map[state.currentScreen]();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function navigate(screen) {
  state.currentScreen = screen;
  $("#sidebar").classList.remove("open");
  render();
}

document.addEventListener("click", (event) => {
  const screenButton = event.target.closest("[data-screen]");
  if (screenButton) navigate(screenButton.dataset.screen);

  if (event.target.closest("#mobileMenuBtn")) $("#sidebar").classList.toggle("open");
  if (event.target.closest("#businessValueBtn")) {
    renderBusinessValue();
    $("#businessModal").classList.remove("hidden");
  }
  if (event.target.closest("[data-close-business]")) $("#businessModal").classList.add("hidden");
  if (event.target.closest("#createWorkflowBtn")) $("#workflowModal").classList.remove("hidden");
  if (event.target.closest("[data-close-modal]")) $("#workflowModal").classList.add("hidden");
  if (event.target.closest(".open-workflow")) {
    state.workflow.name = event.target.closest(".open-workflow").dataset.name;
    toast("Workflow opened");
    navigate("agents");
  }
  if (event.target.closest("#addAgentBtn")) addAgent();
  if (event.target.closest(".select-agent")) {
    state.selectedAgentId = event.target.closest(".select-agent").dataset.id;
    render();
  }
  if (event.target.closest(".duplicate-agent")) duplicateAgent(event.target.closest(".duplicate-agent").dataset.id);
  if (event.target.closest(".delete-agent")) deleteAgent(event.target.closest(".delete-agent").dataset.id);
  if (event.target.closest("[data-toggle-agent]")) toggleAgentApproval(event.target.closest("[data-toggle-agent]").dataset.toggleAgent);
  if (event.target.closest("#saveAgentsBtn")) toast("Agents saved");
  if (event.target.closest("[data-tool-tab]")) {
    state.activeToolTab = event.target.closest("[data-tool-tab]").dataset.toolTab;
    render();
  }
  if (event.target.closest("#addToolBtn")) addTool();
  if (event.target.closest("#saveToolsBtn")) toast("Tool registry saved");
  if (event.target.closest("[data-node]")) {
    state.selectedNodeId = event.target.closest("[data-node]").dataset.node;
    render();
  }
  if (event.target.closest(".graph-add")) toast(`${event.target.closest(".graph-add").dataset.kind} node added to mock canvas`);
  if (event.target.closest("#autoArrangeBtn")) toast("Graph auto-arranged");
  if (event.target.closest("#validateGraphBtn")) toast("Graph validation passed with governance pending");
  if (event.target.closest("#saveGraphBtn")) toast("Workflow graph saved");
  if (event.target.closest("[data-governance]")) {
    const key = event.target.closest("[data-governance]").dataset.governance;
    state.governance[key] = !state.governance[key];
    render();
    toast(`${key} ${state.governance[key] ? "enabled" : "disabled"}`);
  }
  if (event.target.closest("[data-simple-toggle]")) event.target.closest("[data-simple-toggle]").classList.toggle("on");
  if (event.target.closest("#saveGovernanceBtn")) toast("Governance controls saved");
  if (event.target.closest("#deployBtn")) simulateDeploy();
  if (event.target.closest(".template-btn")) setTemplate(event.target.closest(".template-btn").dataset.template);
  if (event.target.closest("#runTestBtn")) simulateTest();
  if (event.target.closest("#saveTestBtn")) toast("Test result saved to audit history");
  if (event.target.closest("[data-code-tab]")) {
    state.activeCodeTab = event.target.closest("[data-code-tab]").dataset.codeTab;
    render();
  }
  if (event.target.closest("#copyEndpointBtn")) copyEndpoint();
  if (event.target.closest("#generateKeyBtn")) toast("Mock API key generated");
  if (event.target.closest("#downloadSpecBtn")) toast("OpenAPI spec prepared for download");
  if (event.target.closest(".sdk-btn")) toast(`${event.target.textContent.trim()} generation queued`);
});

document.addEventListener("input", (event) => {
  const el = event.target.closest("[data-update-agent]");
  if (!el) return;
  const agent = state.agents.find((item) => item.id === el.dataset.updateAgent);
  if (!agent) return;
  const numeric = ["temp", "maxTokens", "topP", "timeout"].includes(el.dataset.field);
  agent[el.dataset.field] = numeric ? Number(el.value) : el.value;
  state.selectedAgentId = agent.id;
});

$("#workflowForm").addEventListener("submit", (event) => {
  event.preventDefault();
  state.workflow = {
    name: $("#workflowName").value,
    description: $("#workflowDescription").value,
    businessUnit: $("#businessUnit").value,
    ownerTeam: $("#ownerTeam").value,
    environment: $("#environment").value
  };
  $("#workflowModal").classList.add("hidden");
  toast("Workflow created");
  navigate("agents");
});

function addAgent() {
  const id = `agent_${Date.now()}`;
  state.agents.push({
    id,
    name: "New Specialist Agent",
    description: "Configure this agent for a specialized enterprise task.",
    role: "Specialist",
    provider: "OpenAI",
    model: "GPT-4.1",
    temp: 0.3,
    maxTokens: 1600,
    topP: 0.9,
    systemPrompt: "Follow enterprise policy and produce structured output.",
    inputSchema: '{\n  "input": "string"\n}',
    outputSchema: '{\n  "result": "string"\n}',
    memory: "Short-term",
    approval: false,
    retry: "1 Retry",
    timeout: 45
  });
  state.selectedAgentId = id;
  render();
  toast("Agent added");
}

function duplicateAgent(id) {
  const agent = state.agents.find((item) => item.id === id);
  if (!agent) return;
  const copy = { ...agent, id: `agent_${Date.now()}`, name: `${agent.name} Copy` };
  state.agents.push(copy);
  state.selectedAgentId = copy.id;
  render();
  toast("Agent duplicated");
}

function deleteAgent(id) {
  if (state.agents.length === 1) {
    toast("At least one agent is required");
    return;
  }
  state.agents = state.agents.filter((agent) => agent.id !== id);
  state.selectedAgentId = state.agents[0].id;
  render();
  toast("Agent deleted");
}

function toggleAgentApproval(id) {
  const agent = state.agents.find((item) => item.id === id);
  if (!agent) return;
  agent.approval = !agent.approval;
  state.selectedAgentId = id;
  render();
}

function addTool() {
  const toolByTab = {
    "MCP Servers": { name: "New MCP Server", type: "HTTP MCP Server", auth: "API Key" },
    "Custom Tools": { name: "New Custom Tool", type: "REST API Tool", auth: "Bearer Token" },
    "Vector Search": { name: "New Vector Search", type: "Vector Search", auth: "Secrets Manager" },
    "Enterprise Connectors": { name: "New Enterprise Connector", type: "Enterprise Connector", auth: "OAuth2" }
  };
  const template = toolByTab[state.activeToolTab];
  state.tools.push({
    ...template,
    description: "New tool connection ready for configuration.",
    status: "Review",
    review: "Pending",
    agents: 0,
    tab: state.activeToolTab
  });
  render();
  toast("Tool added");
}

function simulateDeploy() {
  const container = $("#deployProgress");
  const steps = ["Packaging workflow", "Validating tools", "Applying governance policies", "Creating runtime", "Deployment successful"];
  container.innerHTML = "";
  state.deployComplete = false;
  steps.forEach((step, index) => {
    setTimeout(() => {
      container.innerHTML += `
        <div class="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3">
          <span class="text-sm font-bold">${step}</span>
          ${badge(index === steps.length - 1 ? "Live" : "Ready")}
        </div>
      `;
      if (index === steps.length - 1) {
        state.deployComplete = true;
        container.innerHTML += deploySuccessHtml();
        toast("Deployment successful");
      }
    }, index * 650);
  });
}

function setTemplate(template) {
  const templates = {
    "Customer escalation analysis": "Analyze this customer escalation and recommend next action. The customer has opened four tickets in seven days and renewal is at risk.",
    "Finance risk review": "Review this vendor renewal for risk exposure, policy exceptions, and approval requirements.",
    "HR policy question": "Answer whether a remote employee can expense coworking space under the current HR policy.",
    "Sales lead enrichment": "Research this target account and prepare a short sales intelligence brief for the account executive."
  };
  $("#sampleInput").value = templates[template];
}

function simulateTest() {
  if (state.runningTest) return;
  state.runningTest = true;
  state.testStepsDone = [];
  state.logs = [];
  const nodes = ["Start", "Planner Agent", "Research Agent", "Web Search MCP", "Compliance Agent", "Response Writer Agent", "End"];
  nodes.forEach((node, index) => {
    setTimeout(() => {
      state.testStepsDone.push(index);
      state.logs.push({
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
        node,
        status: "Ready",
        message: index === 0 ? "Execution started" : index === nodes.length - 1 ? "Workflow completed" : "Node completed successfully"
      });
      if (index === nodes.length - 1) {
        state.runningTest = false;
        toast("Test execution completed");
      }
      if (state.currentScreen === "test") render();
    }, index * 520);
  });
  render();
}

function copyEndpoint() {
  const endpoint = "https://api.company.ai/api/workflows/customer-support-agent/run";
  if (navigator.clipboard) {
    navigator.clipboard.writeText(endpoint).then(() => toast("Endpoint copied"));
  } else {
    toast("Endpoint ready to copy");
  }
}

render();
