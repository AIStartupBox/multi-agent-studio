const state = {
  screen: "workflows",
  workflowOpen: false,
  workflowName: "Demoworkflow",
  workflowId: "wf_f699acec",
  agents: [],
  tools: [],
  graphNodes: [],
  graphEdges: 0,
  deploymentCreated: false,
  activeMarketplaceTab: "Workflows",
  activeToolType: "HTTP",
  invokeMode: "form",
  chatMessages: [
    { role: "assistant", text: "Workflow is ready. Send a prompt to invoke the deployed agent mesh." }
  ],
  assistMessages: [
    { role: "assistant", text: "Hi, I can help inspect this workflow, explain the graph, or draft a test prompt." }
  ],
  lastToast: ""
};

const workflowCards = [
  ["Invoice Exception Router", "Classifies billing anomalies, assigns owners, and drafts finance follow-up notes.", "wf_a81c42d9", "Updated 4 hours ago"],
  ["Beta Partner Onboarding", "Builds launch checklists and tracks readiness signals for partner success teams.", "wf_b37e9104", "Updated 1 day ago"],
  ["Incident Debrief Builder", "Turns timeline notes into root-cause summaries, action items, and owner lists.", "wf_c9207a6e", "Updated 2 days ago"],
  ["Vendor Risk Intake", "Reviews supplier questionnaires and flags missing compliance evidence.", "wf_d14f83bb", "Updated 3 days ago"],
  ["Content Calendar Planner", "Generates weekly campaign drafts, channel assignments, and approval reminders.", "wf_e62a9c10", "Updated 5 days ago"],
  ["Support Escalation Coach", "Summarizes unresolved tickets and recommends next response paths for agents.", "wf_f05d72ac", "Updated 6 days ago"],
  ["Research Digest Compiler", "Clusters saved articles into short briefs with citations and open questions.", "wf_g48b13ef", "Updated 8 days ago"],
  ["Policy Change Monitor", "Compares draft policy updates and routes high-impact changes for review.", "wf_h79e40b2", "Updated 10 days ago"],
  ["Release Notes Generator", "Collects merged work, groups user-facing changes, and drafts release highlights.", "wf_j26a58cd", "Updated 12 days ago"]
];

const navItems = [
  ["overview", "Overview", "grid"],
  ["agents", "Agents", "bot"],
  ["tools", "Tools", "tool"],
  ["graph", "Graph Builder", "flow"],
  ["governance", "Governance", "check"],
  ["deployments", "Deployments", "rocket"],
  ["test", "Invoke / Test", "play"],
  ["history", "History", "clock"],
  ["schedule", "Schedule", "cal"]
];

const marketplace = {
  Agents: [["Research Assistant", "Reusable research agent", "1 model", "ag_market_01"]],
  Tools: [["HTTP Search Tool", "Call external APIs from an agent", "HTTP", "tool_market_01"]],
  Workflows: [
    ["Contract Review Sprint", "Extracts obligations and routes legal questions to the right reviewer.", "2 agents", "4 nodes", "wf_m12c4a88"],
    ["Hiring Loop Organizer", "Coordinates candidate summaries, interviewer notes, and decision packets.", "3 agents", "5 nodes", "wf_n75d0f31"],
    ["Launch Readiness Radar", "Checks milestones, risks, and stakeholder updates before release week.", "4 agents", "6 nodes", "wf_p94e8b26"]
  ]
};

const nodeTypes = [
  ["Agent Node", "Invoke an AI agent with configurable input/output modes", "bot"],
  ["Python Transform", "Run a Python script to transform, filter, or enrich data between nodes", "code"],
  ["Branch Node", "Conditionally route execution to different downstream nodes based on data", "branch"],
  ["HTTP Request", "Make an HTTP request to any URL with configurable method, headers, body, and query params", "HTTP"],
  ["Loop", "Repeat a group of nodes, iterate over an array, or run until a condition is met", "loop"],
  ["Workflow", "Execute another deployed workflow as a sub-workflow within this graph", "flow"]
];

const executionHistory = [
  ["Completed", "Manual", "Draft onboarding checklist for the beta partner rollout and flag missing owner assignments", "Today", "18.6s"],
  ["Failed", "Schedule", "Sync nightly invoice exceptions, enrich them with account notes, and notify finance operations", "Yesterday", "3.9s"]
];

const historyDetails = [
  {
    started: "5/7/2026, 9:18:12 AM",
    ended: "5/7/2026, 9:18:31 AM",
    deployment: "dep_onboarding_7f2a",
    title: "Partner Rollout Brief",
    summary: "The workflow created a concise onboarding checklist, grouped open work by owner, and highlighted three follow-up items for partner success.",
    sections: [
      ["Generated Assets", "Checklist, launch notes, owner matrix"],
      ["Next Action", "Confirm legal review owner before sending the beta kickoff packet"]
    ],
    trace: [["input_router", "1 tool", "1.1s"], ["checklist_writer", "2 tools", "9.4s"], ["governance_review", "", "2.8s"]]
  },
  {
    started: "5/6/2026, 11:30:00 PM",
    ended: "5/6/2026, 11:30:04 PM",
    deployment: "dep_finance_sync_31c9",
    title: "Invoice Exception Sync",
    summary: "The scheduled run stopped after the account notes connector timed out. No downstream notifications were sent.",
    sections: [
      ["Failure Point", "Account enrichment timed out after 3 retries"],
      ["Recommended Fix", "Validate connector credentials and rerun the schedule"]
    ],
    trace: [["invoice_loader", "1 tool", "824ms"], ["account_enrichment", "1 tool", "3.1s"], ["notification_gate", "", "skipped"]]
  }
];

const $ = (selector) => document.querySelector(selector);
const app = $("#app");

function icon(kind) {
  const map = {
    grid: "fa-table-cells-large",
    bot: "fa-robot",
    tool: "fa-screwdriver-wrench",
    flow: "fa-diagram-project",
    check: "fa-shield-halved",
    rocket: "fa-rocket",
    play: "fa-play",
    clock: "fa-clock-rotate-left",
    cal: "fa-calendar-days",
    code: "fa-code",
    branch: "fa-code-branch",
    loop: "fa-arrows-rotate",
    HTTP: "fa-globe",
    trash: "fa-trash",
    save: "fa-floppy-disk",
    undo: "fa-rotate-left",
    redo: "fa-rotate-right",
    eye: "fa-eye",
    retry: "fa-rotate",
    delete: "fa-trash-can",
    close: "fa-xmark"
  };
  return `<i class="fa-solid ${map[kind] || "fa-circle"}" aria-hidden="true"></i>`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function badge(label, type = "green") {
  const cls = type === "draft" ? "badge-draft" : type === "accent" ? "badge-accent" : type === "blue" ? "badge-blue" : type === "gray" ? "badge-gray" : "badge-green";
  return `<span class="badge ${cls}">${label}</span>`;
}

function toast(message) {
  state.lastToast = message;
  const el = $("#toast");
  el.textContent = message;
  el.classList.remove("hidden");
  setTimeout(() => el.classList.add("hidden"), 2800);
}

function renderAssistMessages() {
  const messages = $("#assistMessages");
  if (!messages) return;
  messages.innerHTML = state.assistMessages.map((message) => `
    <div class="assist-message ${message.role}">
      ${escapeHtml(message.text)}
    </div>
  `).join("");
  messages.scrollTop = messages.scrollHeight;
}

function toggleAssistPanel(forceOpen) {
  const panel = $("#assistPanel");
  const button = $("#assistFab");
  const isOpen = !panel.classList.contains("hidden");
  const shouldOpen = forceOpen ?? !isOpen;
  panel.classList.toggle("hidden", !shouldOpen);
  button.setAttribute("aria-expanded", String(shouldOpen));
  if (shouldOpen) {
    renderAssistMessages();
    setTimeout(() => $("#assistInput")?.focus(), 0);
  }
}

function sendAssistMessage() {
  const input = $("#assistInput");
  const text = input?.value.trim();
  if (!text) return;
  state.assistMessages.push({ role: "user", text });
  state.assistMessages.push({
    role: "assistant",
    text: `I can help with "${text}". This demo keeps responses local, so I would route this to the active workflow context and show trace details here.`
  });
  input.value = "";
  renderAssistMessages();
}

function setScreen(screen) {
  state.screen = screen;
  state.workflowOpen = !["workflows", "marketplace"].includes(screen);
  $("#sidebar").classList.toggle("hidden", !state.workflowOpen);
  $("#main").classList.toggle("with-sidebar", state.workflowOpen);
  $("#sidebar").classList.remove("open");
  render();
}

function renderNav() {
  $("#sidebarWorkflow").textContent = state.workflowName;
  $("#nav").innerHTML = navItems.map(([id, label, kind]) => `
    <button class="nav-item ${state.screen === id ? "active" : ""}" data-screen="${id}">
      <span class="nav-icon">${icon(kind)}</span>
      <span>${label}</span>
    </button>
  `).join("");
}

function backRow() {
  return `
    <div class="back-row">
      <button data-screen="workflows" aria-label="Back">&lt;</button>
      <span>${state.workflowName}</span>
      <button class="ml-auto text-gray-500" aria-label="layout">${icon("grid")}</button>
    </div>
  `;
}

function pageScaffold(title, subtitle, actions = "", body = "") {
  return `
    ${backRow()}
    <section class="workspace-page">
      <div class="mb-8 flex items-start justify-between gap-6">
        <div>
          <h1>${title}</h1>
          <p class="subtitle">${subtitle}</p>
        </div>
        <div class="flex flex-wrap gap-3">${actions}</div>
      </div>
      ${body}
    </section>
  `;
}

function renderWorkflows() {
  app.innerHTML = `
    <section class="library-page">
      <div class="mb-12 flex flex-col gap-8">
        <div>
          <h1>Workflows</h1>
          <p class="subtitle">Create and manage multi-agent orchestration workflows</p>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-6">
          <div class="space-y-5">
            <div class="tabs">
              <button class="tab active">All Workflows</button>
              <button class="tab">Scheduled</button>
            </div>
            <label class="search-box"><span>Q</span><input placeholder="Search workflows..." /></label>
          </div>
          <button class="btn btn-primary" id="createWorkflowBtn">+ Create Workflow</button>
        </div>
      </div>
      <div class="workflow-grid">
        ${workflowCards.map(([name, description, id, updated]) => workflowCard(name, description, id, updated)).join("")}
      </div>
    </section>
  `;
}

function workflowCard(name, description, id, updated) {
  return `
    <article class="card workflow-card">
      <div class="flex items-start justify-between gap-4">
        <h2>${escapeHtml(name)}</h2>
        <div class="flex items-center gap-3">${badge("Deployed")}<button class="text-xl text-slate-500">:</button></div>
      </div>
      <p class="subtitle line-clamp-2">${escapeHtml(description)}</p>
      <p class="workflow-id">${id} <span class="text-slate-400">copy</span></p>
      <div class="mt-auto flex items-center justify-between">
        <span class="text-sm text-slate-600">${updated}</span>
        <button class="open-builder" data-open-workflow="${escapeHtml(name)}">Open Builder &gt;</button>
      </div>
    </article>
  `;
}

function renderOverview() {
  app.innerHTML = pageScaffold(
    "",
    "",
    "",
    `
      <div class="mb-8">
        <div class="flex items-center gap-4">
          <h1>${state.workflowName}</h1>
          ${badge("Draft", "draft")}
        </div>
        <p class="mt-4 text-sm text-slate-600">${state.workflowId}</p>
      </div>
      <div class="mb-9 flex flex-wrap gap-4">
        ${metric("Agents", state.agents.length, "bot")}
        ${metric("Nodes", graphNodeCount(), "flow")}
        ${metric("Edges", state.graphEdges, "flow")}
        ${metric("Deployments", state.deploymentCreated ? 1 : 0, "rocket")}
      </div>
      <h2 class="mb-5">Quick Actions</h2>
      <div class="flex max-w-4xl flex-wrap gap-3">
        <button class="btn btn-primary" id="openAgentDrawer">+ Add Agent</button>
        <button class="btn btn-outline" data-screen="graph">${icon("flow")} Graph Builder</button>
        <button class="btn btn-outline" data-screen="governance">${icon("check")} Governance</button>
        <button class="btn btn-outline" data-screen="deployments">${icon("rocket")} Deploy</button>
        <button class="btn btn-outline" data-screen="test">${icon("play")} Test Invoke</button>
        <button class="btn btn-outline" id="publishMarketplace">Marketplace</button>
        <button class="btn btn-outline" id="shareWorkflow">Share Workflow</button>
        <button class="btn btn-outline" id="cloneWorkflow">Clone Workflow</button>
        <button class="btn btn-danger" id="deleteWorkflow">Delete Workflow</button>
      </div>
    `
  );
}

function metric(label, value, kind) {
  return `
    <article class="card metric-card">
      <div class="metric-label"><span class="tiny-icon">${icon(kind)}</span>${label}</div>
      <div class="value">${value}</div>
    </article>
  `;
}

function renderAgents() {
  const body = state.agents.length ? `
    <div class="flex flex-wrap gap-5">
      ${state.agents.map((agent) => `
        <article class="card agent-card">
          <div class="flex items-start gap-4">
            <div class="agent-avatar">${icon("bot")}</div>
            <div>
              <h2>${escapeHtml(agent.name)}</h2>
              <div class="mt-5">${badge(`Temp: ${agent.temp}`, "gray")}</div>
              <p class="mt-3 text-xs text-slate-600">${agent.id}</p>
            </div>
          </div>
        </article>
      `).join("")}
    </div>
  ` : `
    <div class="empty-state">
      <div>
        <div class="empty-icon">${icon("bot")}</div>
        <h2 class="mt-6">No agents yet</h2>
        <p class="mx-auto mt-3 max-w-sm text-slate-600">Create your first agent to start building your workflow. Agents are the AI-powered steps in your orchestration pipeline.</p>
        <button class="btn btn-primary mt-7" id="openAgentDrawerEmpty">Create Agent</button>
      </div>
    </div>
  `;
  app.innerHTML = pageScaffold(
    "Agents",
    "Define the AI agents that power your workflow",
    `<button class="btn btn-primary" id="openAgentDrawer">+ Create Agent</button>`,
    body
  );
}

function renderTools() {
  const agent = state.agents[0]?.name || "demo_agent";
  const body = `
    <article class="card tool-agent-card">
      <div class="flex items-start justify-between gap-6">
        <div class="flex items-center gap-3">
          <span class="tiny-icon">${icon("bot")}</span>
          <h2>${escapeHtml(agent)}</h2>
          ${badge(`${state.tools.length} tools`, "gray")}
        </div>
        <button class="top-link" id="openToolDrawer">+ Add Tool</button>
      </div>
      ${state.tools.length ? `
        <div class="mt-7 grid gap-3">
          ${state.tools.map((tool) => `
            <div class="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
              <div><b>${escapeHtml(tool.name)}</b><p class="text-sm text-slate-500">${tool.type} request tool</p></div>
              ${badge("Ready")}
            </div>
          `).join("")}
        </div>
      ` : `
        <p class="mt-12 text-center text-slate-600">No tools yet. Add a tool to give this agent external capabilities.</p>
      `}
    </article>
  `;
  app.innerHTML = pageScaffold("Tools", "External capabilities attached to agents - grouped by agent", "", body);
}

function graphNodeCount() {
  return state.graphNodes.length ? state.graphNodes.length : 0;
}

function renderGraph() {
  app.innerHTML = `
    ${backRow()}
    <section>
      <div class="graph-toolbar">
        <button class="tool-btn primary" id="openNodeModal">${icon("flow")} Add Node</button>
        <button class="tool-btn ${state.graphNodes.length ? "" : "disabled"}" id="addEdgeBtn">${icon("branch")} Add Edge</button>
        <button class="tool-btn success" id="validateGraph">${icon("check")} Validate</button>
        <button class="tool-btn ghost" aria-label="Undo">${icon("undo")}</button>
        <button class="tool-btn ghost" aria-label="Redo">${icon("redo")}</button>
        <button class="tool-btn primary" id="saveGraph">${icon("save")} Save</button>
        <button class="tool-btn warning">Discard</button>
        <span class="graph-counts">${badge(`${graphNodeCount()} node`, "gray")}</span>
        <span>${badge(`${state.graphEdges} edges`, "gray")}</span>
        <button class="tool-btn danger ml-auto" aria-label="Delete graph">${icon("trash")}</button>
      </div>
      <div class="graph-shell">
        <div class="graph-canvas">
          ${state.graphNodes.length ? renderFilledGraph() : renderEmptyGraph()}
        </div>
        ${renderInspector()}
      </div>
    </section>
  `;
}

function renderEmptyGraph() {
  return `
    <div class="graph-empty">
      <div>
        <div class="empty-icon">${icon("flow")}</div>
        <h2 class="mt-4">Empty Graph</h2>
        <p class="mx-auto mt-4 max-w-sm">Add agent nodes and connect them to build your workflow execution graph. Nodes execute top to bottom.</p>
      </div>
    </div>
  `;
}

function renderFilledGraph() {
  const withEdges = state.graphEdges > 0;
  return `
    <div class="graph-flow">
      ${withEdges ? `<div class="start-node">${icon("play")} <span>Start</span></div><div class="flow-connector"></div>` : ""}
      <div class="graph-node">
        <span class="pin top"></span><span class="pin bottom"></span>
        <div class="flex items-center gap-3"><span class="tiny-icon">${icon("bot")}</span><h2>${escapeHtml(state.agents[0]?.name || "demo_agent")}</h2></div>
        <div class="mt-3 flex flex-wrap gap-2">${badge(state.agents[0]?.name || "demo_agent", "gray")} ${badge("agent", "accent")}</div>
      </div>
      ${withEdges ? `<div class="flow-connector"></div><div class="end-node">End</div>` : ""}
    </div>
    <div class="zoom-controls"><button>+</button><button>-</button><button>${icon("grid")}</button><button>${icon("flow")}</button></div>
    <div class="mini-map"><div class="mx-auto mt-12 h-5 w-14 bg-slate-200"></div><div class="mx-auto mt-6 h-4 w-28 bg-slate-200"></div></div>
  `;
}

function renderInspector() {
  if (!state.graphNodes.length) {
    return `
      <aside class="inspector">
        <div class="inspector-header"><span>Inspector</span><button>x</button></div>
        <div class="inspector-body grid min-h-80 place-items-center text-center text-slate-500">
          <div>
            <div class="empty-icon text-4xl">${icon("flow")}</div>
            <p class="mt-6">Click a node or edge on the canvas to inspect it.</p>
            <p class="mt-5 text-sm text-slate-400">Select a node to edit its execution settings.</p>
          </div>
        </div>
      </aside>
    `;
  }
  const agent = state.agents[0] || { name: "demo_agent", id: "ag_8b43184c" };
  return `
    <aside class="inspector">
      <div class="inspector-header"><span>Node Settings</span><button>x</button></div>
      <div class="inspector-body">
        <div class="mb-5 flex items-center gap-3"><span class="tiny-icon">${icon("bot")}</span><h2>${escapeHtml(agent.name)}</h2></div>
        <div class="mb-5 flex gap-2">${badge(agent.name, "gray")} ${badge("agent", "accent")} ${state.graphEdges ? badge("1 in", "gray") + badge("1 out", "accent") : ""}</div>
        <hr class="mb-5">
        <h3 class="mb-4 text-sm font-black text-slate-500">SETTINGS</h3>
        ${selectLike("Display Name", agent.name)}
        ${selectLike("Input Mode", "Workflow Input Only")}
        ${selectLike("Output Mode", "Namespaced State")}
        ${selectLike("Execution Mode", "Auto (parallel)")}
        <hr class="my-5">
        <h3 class="mb-4 text-sm font-black text-slate-500">IDENTIFIERS</h3>
        <p class="text-sm text-slate-500">Agent ID</p><p class="mb-5 text-sm">${agent.id}</p>
        <p class="text-sm text-slate-500">Node ID</p><p class="text-sm">temp_86e75c65-cdef-4aa6-8d5a-fec61a4006cf</p>
      </div>
    </aside>
  `;
}

function selectLike(label, value) {
  return `
    <label class="floating-field">
      <span>${label}</span>
      <input value="${escapeHtml(value)}" readonly />
    </label>
  `;
}

function renderGovernance() {
  app.innerHTML = pageScaffold(
    "Governance",
    "Validate the execution graph before deploying",
    "",
    `
      <button class="btn btn-primary" id="runGovernance">${icon("play")} Run Governance Rules</button>
      <div id="governanceResult" class="mt-8 hidden max-w-3xl card p-6">
        <h2>Validation Results</h2>
        <div class="mt-4 grid gap-3">
          ${["Start node exists", "End node exists", "Agent node configured", "No disconnected nodes", "Deployment readiness check"].map((item) => `
            <div class="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3"><span>${item}</span>${badge("Passed")}</div>
          `).join("")}
        </div>
      </div>
    `
  );
}

function renderDeployments() {
  app.innerHTML = pageScaffold(
    "Deployments",
    "Deploy snapshots of this workflow to make it invocable",
    `<button class="btn btn-primary" id="deployNow">${icon("rocket")} Deploy Now</button>`,
    state.deploymentCreated ? `
      <article class="card deployment-row">
        <div class="flex items-center gap-5">
          <div class="rounded-lg bg-primaryx px-5 py-3 font-black text-white">v1</div>
          <div><h2>Deployment dep_45be...</h2><p class="subtitle">in less than a minute</p></div>
        </div>
        ${badge("Active")}
      </article>
    ` : `<div class="empty-state"><div><div class="empty-icon">${icon("rocket")}</div><h2>No deployments yet</h2><p class="mt-3">Deploy a snapshot to make this workflow invocable.</p></div></div>`
  );
}

function renderTest() {
  const actions = `
    <div class="segmented">
      <button class="${state.invokeMode === "form" ? "active" : ""}" data-invoke-mode="form">Form</button>
      <button class="${state.invokeMode === "chat" ? "active" : ""}" data-invoke-mode="chat">Conversation</button>
    </div>
  `;
  app.innerHTML = pageScaffold(
    "Test & Invoke",
    "Send a test input to the deployed workflow and inspect the execution trace",
    actions,
    state.invokeMode === "chat" ? renderChatInvoke() : `
      <article class="card invoke-card">
        <label class="floating-field mb-2">
          <span>User Input</span>
          <textarea id="invokeInput" class="invoke-input" placeholder="Type a message to send to the workflow..."></textarea>
        </label>
        <p class="mb-5 ml-4 text-sm text-slate-600">Ctrl+Enter to send</p>
        <button class="accordion-row mb-5" type="button">Product Headers (optional)<span>v</span></button>
        <div class="flex justify-end"><button id="invokeBtn" class="btn btn-disabled" disabled>Invoke &gt;</button></div>
      </article>
      <div id="invokeResult" class="mt-6 hidden max-w-3xl card p-5">
        <h2>Execution Trace</h2>
        <p class="subtitle">Planner Agent completed, governance passed, response returned.</p>
      </div>
    `
  );
}

function renderChatInvoke() {
  return `
    <article class="card chat-card">
      <div class="chat-header">
        <div>
          <h2>Conversation</h2>
          <p class="subtitle">Chat with the deployed workflow and inspect each response trace.</p>
        </div>
        ${badge(state.deploymentCreated ? "Active" : "Sandbox", state.deploymentCreated ? "green" : "accent")}
      </div>
      <div id="chatMessages" class="chat-messages">
        ${state.chatMessages.map((message) => `
          <div class="chat-row ${message.role}">
            <div class="chat-bubble">
              <p>${escapeHtml(message.text)}</p>
              ${message.role === "assistant" && state.chatMessages.length > 1 ? `
                <div class="chat-trace">
                  <span>${badge("completed")}</span>
                  <span>${badge("4 steps", "gray")}</span>
                  <span>${badge("6.8s", "gray")}</span>
                </div>
              ` : ""}
            </div>
          </div>
        `).join("")}
      </div>
      <div class="chat-composer">
        <textarea id="chatInput" placeholder="Message the workflow..."></textarea>
        <button id="sendChatBtn" class="btn btn-primary">Send</button>
      </div>
      <p class="mt-3 text-xs font-semibold text-slate-500">Press Ctrl+Enter to send. Responses are simulated locally.</p>
    </article>
  `;
}

function renderMarketplace() {
  const rows = marketplace[state.activeMarketplaceTab];
  app.innerHTML = `
    <section class="library-page">
      <div class="mb-10">
        <h1>Marketplace</h1>
        <p class="subtitle">Browse published agents, tools, and workflows - hire (clone) them into your workspace.</p>
      </div>
      <label class="search-box"><span>Q</span><input placeholder="Search marketplace..." /></label>
      <div class="tabs mt-10">
        ${Object.keys(marketplace).map((tab) => `<button class="tab ${state.activeMarketplaceTab === tab ? "active" : ""}" data-market-tab="${tab}">${tab} (${marketplace[tab].length})</button>`).join("")}
      </div>
      <div class="market-grid mt-7">
        ${rows.map((item) => renderMarketCard(item)).join("")}
      </div>
    </section>
  `;
}

function renderMarketCard(item) {
  const [name, description, tag1, tag2, id] = item;
  return `
    <article class="card workflow-card">
      <div class="flex gap-4">
        <div class="market-avatar">${icon(state.activeMarketplaceTab === "Tools" ? "tool" : "flow")}</div>
        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-4">
            <h2>${escapeHtml(name)}</h2>
            <button class="top-link">hire</button>
          </div>
          <p class="subtitle line-clamp-2">${escapeHtml(description)}</p>
          <div class="mt-4 flex gap-2">${badge(tag1, "accent")} ${tag2 ? badge(tag2, "blue") : ""}</div>
          <p class="workflow-id">${id || "market_item"}</p>
        </div>
      </div>
    </article>
  `;
}

function renderHistory() {
  app.innerHTML = pageScaffold(
    "Execution History",
    "View and inspect past workflow invocations, outputs, and execution traces",
    "",
    `
      <div class="history-table card">
        <table>
          <thead>
            <tr>
              <th>Status</th>
              <th>Trigger</th>
              <th>User Input</th>
              <th>Started</th>
              <th>Duration</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${executionHistory.map((row, index) => renderHistoryRow(row, index)).join("")}
          </tbody>
        </table>
        <div class="history-pagination">
          <span>Rows per page:</span>
          <b>2</b>
          <span>1-2 of 2</span>
          <button class="text-slate-300">&lt;</button>
          <button>&gt;</button>
        </div>
      </div>
    `
  );
}

function renderHistoryRow(row, index) {
  const [status, trigger, input, started, duration] = row;
  return `
    <tr class="${index === 0 ? "selected" : ""}">
      <td>${historyStatus(status)}</td>
      <td>${badge(trigger, "blue")}</td>
      <td><button class="history-input" data-history-open="${index}">${escapeHtml(input)}</button></td>
      <td>${started}</td>
      <td>${duration}</td>
      <td>
        <div class="history-actions">
          <button data-history-open="${index}" title="View">${icon("eye")}</button>
          <button title="Retry">${icon("retry")}</button>
          <button title="Delete">${icon("delete")}</button>
        </div>
      </td>
    </tr>
  `;
}

function historyStatus(status) {
  return status === "Failed" ? `<span class="run-status failed">Failed</span>` : `<span class="run-status completed">Completed</span>`;
}

function openHistoryDetail(index = 0) {
  const row = executionHistory[index] || executionHistory[0];
  const [status, , input, started, duration] = row;
  const detail = historyDetails[index] || historyDetails[0];
  const existing = $("#historyDetailLayer");
  if (existing) existing.remove();
  const layer = document.createElement("div");
  layer.id = "historyDetailLayer";
  layer.className = "history-detail-layer";
  layer.innerHTML = `
    <div class="history-detail-backdrop" data-close-history></div>
    <aside class="history-detail-panel">
      <div class="history-detail-content">
        <div class="run-meta">
          ${historyStatus(status)}
          <span>${started}</span>
          <span class="duration-pill">${duration}</span>
        </div>
        <div class="run-grid">
          <div><p>Started</p><b>${detail.started}</b></div>
          <div><p>Ended</p><b>${detail.ended}</b></div>
          <div><p>Deployment</p><b>${detail.deployment}</b></div>
        </div>
        <hr>
        <h3>User Input</h3>
        <pre class="user-input-box">${escapeHtml(input)}</pre>
        <div class="final-output-head">
          <h3>Final Output</h3>
          <div class="segmented mini"><button class="active">Rendered</button><button>Raw</button></div>
        </div>
        <div class="rendered-output">
          <h1>${detail.title}</h1>
          <p>${detail.summary}</p>
          <hr>
          ${detail.sections.map(([title, copy]) => `<h2>${title}</h2><p>${copy}</p>`).join("")}
        </div>
        <section class="trace-section">
          <h3>Execution Trace <span>(${detail.trace.length} steps)</span></h3>
          ${traceWave("RUN", status === "Failed" ? "blocked" : "completed", detail.trace)}
        </section>
      </div>
    </aside>
  `;
  document.body.appendChild(layer);
}

function traceWave(title, count, steps) {
  return `
    <div class="trace-wave">
      <div class="wave-title">${title} ${badge(count, "blue")}</div>
      <div class="wave-steps">
        ${steps.map(([name, tools, time]) => `
          <div class="trace-step">
            <div class="flex items-center gap-3"><span class="tiny-icon">${icon("bot")}</span><b>${name}</b></div>
            <div class="flex gap-2">${historyStatus("Completed")} ${tools ? badge(tools, "gray") : ""} ${badge(time, "gray")}</div>
            <span>v</span>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderSchedule() {
  app.innerHTML = pageScaffold(
    "Schedule",
    "Configure scheduled runs for this workflow",
    `<button class="btn btn-primary" id="createSchedule">+ Create Schedule</button>`,
    `
      <div class="empty-state">
        <div>
          <div class="empty-icon">${icon("cal")}</div>
          <h2>No scheduled runs yet</h2>
          <p class="mt-3">Create a schedule to run this workflow automatically.</p>
        </div>
      </div>
    `
  );
}

function render() {
  if (state.workflowOpen) renderNav();
  const renderers = {
    workflows: renderWorkflows,
    overview: renderOverview,
    agents: renderAgents,
    tools: renderTools,
    graph: renderGraph,
    governance: renderGovernance,
    deployments: renderDeployments,
    test: renderTest,
    marketplace: renderMarketplace,
    history: renderHistory,
    schedule: renderSchedule
  };
  renderers[state.screen]();
}

function openWorkflow(name = "Demoworkflow") {
  state.workflowName = name === "Demoworkflow" ? name : name;
  state.workflowId = name === "Demoworkflow" ? "wf_f699acec" : "wf_a81c42d9";
  setScreen("overview");
}

function openAgentDrawer() {
  $("#agentName").value = "";
  $("#agentDescription").value = "";
  $("#agentModel").value = "";
  $("#agentTemp").value = "0.7";
  $("#agentTempValue").textContent = "0.7";
  $("#agentDrawer").classList.remove("hidden");
}

function openToolDrawer() {
  renderToolTypes();
  renderToolDynamicFields();
  $("#toolDrawer").classList.remove("hidden");
}

function renderToolTypes() {
  $("#toolTypeTabs").innerHTML = ["HTTP", "MCP", "Function", "Vector Search"].map((type) => `
    <button type="button" class="${state.activeToolType === type ? "active" : ""}" data-tool-type="${type}">${type}</button>
  `).join("");
}

function renderToolDynamicFields() {
  const fields = {
    HTTP: `
      <h3>HTTP Configuration</h3>
      <label class="floating-field"><span>Method</span><select><option>GET</option><option>POST</option><option>PUT</option><option>DELETE</option></select></label>
      <label class="floating-field"><input placeholder="URL" /></label>
      <label class="floating-field"><textarea placeholder="Headers"></textarea><small>e.g., {"Authorization": "Bearer xxx"}</small></label>
      <label class="floating-field"><textarea placeholder="Query Parameters"></textarea><small>e.g., {"limit": "10"}</small></label>
    `,
    MCP: `
      <h3>MCP Configuration</h3>
      <label class="floating-field"><input placeholder="Server URL or Command" /></label>
      <label class="floating-field"><input placeholder="Transport: HTTP / SSE / WebSocket" /></label>
      <label class="floating-field"><textarea placeholder="Environment Variables"></textarea></label>
    `,
    Function: `
      <h3>Function Configuration</h3>
      <label class="floating-field"><input placeholder="Function Name" /></label>
      <label class="floating-field"><textarea placeholder="Input Schema"></textarea></label>
      <label class="floating-field"><textarea placeholder="Output Schema"></textarea></label>
    `,
    "Vector Search": `
      <h3>Vector Search Configuration</h3>
      <label class="floating-field"><input placeholder="Vector DB" /></label>
      <label class="floating-field"><input placeholder="Index Name" /></label>
      <label class="floating-field"><input placeholder="Top K" /></label>
    `
  };
  $("#toolDynamicFields").innerHTML = fields[state.activeToolType];
}

function renderNodeChoices() {
  $("#nodeChoices").innerHTML = nodeTypes.map(([name, description, kind]) => `
    <button class="node-choice" data-node-choice="${name}">
      <span class="choice-icon">${icon(kind)}</span>
      <span class="text-left"><h3 class="font-black">${name}</h3><p class="text-sm text-slate-500">${description}</p></span>
    </button>
  `).join("");
}

document.addEventListener("click", (event) => {
  const screenBtn = event.target.closest("[data-screen]");
  if (screenBtn) setScreen(screenBtn.dataset.screen);

  if (event.target.closest("#mobileMenuBtn")) $("#sidebar").classList.toggle("open");
  if (event.target.closest("#createWorkflowBtn")) $("#workflowModal").classList.remove("hidden");
  if (event.target.closest("[data-close-modal]")) $("#workflowModal").classList.add("hidden");
  if (event.target.closest("[data-open-workflow]")) openWorkflow(event.target.closest("[data-open-workflow]").dataset.openWorkflow);
  if (event.target.closest("#openAgentDrawer") || event.target.closest("#openAgentDrawerEmpty")) openAgentDrawer();
  if (event.target.closest("[data-close-drawer]")) $("#agentDrawer").classList.add("hidden");
  if (event.target.closest("#openToolDrawer")) openToolDrawer();
  if (event.target.closest("[data-close-tool]")) $("#toolDrawer").classList.add("hidden");
  const toolType = event.target.closest("[data-tool-type]");
  if (toolType) {
    state.activeToolType = toolType.dataset.toolType;
    renderToolTypes();
    renderToolDynamicFields();
  }
  if (event.target.closest("#openNodeModal")) {
    renderNodeChoices();
    $("#nodeModal").classList.remove("hidden");
  }
  const nodeChoice = event.target.closest("[data-node-choice]");
  if (nodeChoice) {
    if (!state.agents.length) {
      state.agents.push({ name: "demo_agent", temp: 0.7, id: "ag_8b43184c" });
    }
    state.graphNodes = ["demo_agent"];
    $("#nodeModal").classList.add("hidden");
    toast("Node added - configure settings in the inspector panel");
    render();
  }
  if (event.target.closest("#addEdgeBtn") && state.graphNodes.length) {
    state.graphEdges = 2;
    toast("Edge created");
    render();
  }
  if (event.target.closest("#validateGraph")) toast("Graph validation passed");
  if (event.target.closest("#saveGraph")) toast("Graph saved");
  if (event.target.closest("#runGovernance")) {
    $("#governanceResult").classList.remove("hidden");
    toast("Governance rules passed");
  }
  if (event.target.closest("#deployNow")) {
    state.deploymentCreated = true;
    toast("Workflow deployed successfully!");
    render();
  }
  if (event.target.closest("#publishMarketplace")) {
    toast("Workflow published to marketplace");
    setScreen("marketplace");
  }
  if (event.target.closest("#shareWorkflow")) toast("Share link copied");
  if (event.target.closest("#cloneWorkflow")) toast("Workflow cloned");
  if (event.target.closest("#deleteWorkflow")) toast("Delete blocked in demo mode");
  if (event.target.closest("#createSchedule")) toast("Schedule created");
  const invokeMode = event.target.closest("[data-invoke-mode]");
  if (invokeMode) {
    state.invokeMode = invokeMode.dataset.invokeMode;
    render();
  }
  if (event.target.closest("#sendChatBtn")) sendChatMessage();
  if (event.target.closest("#assistFab")) toggleAssistPanel();
  if (event.target.closest("#closeAssistPanel")) toggleAssistPanel(false);
  const historyOpen = event.target.closest("[data-history-open]");
  if (historyOpen) openHistoryDetail(Number(historyOpen.dataset.historyOpen));
  if (event.target.closest("[data-close-history]")) $("#historyDetailLayer")?.remove();
  const marketTab = event.target.closest("[data-market-tab]");
  if (marketTab) {
    state.activeMarketplaceTab = marketTab.dataset.marketTab;
    render();
  }
});

$("#assistForm").addEventListener("submit", (event) => {
  event.preventDefault();
  sendAssistMessage();
});

document.addEventListener("input", (event) => {
  if (event.target.id === "workflowName") {
    $("#createWorkflowSubmit").classList.toggle("btn-disabled", !event.target.value.trim());
    $("#createWorkflowSubmit").classList.toggle("btn-primary", Boolean(event.target.value.trim()));
  }
  if (event.target.id === "agentName") {
    $("#createAgentSubmit").classList.toggle("btn-disabled", !event.target.value.trim());
    $("#createAgentSubmit").classList.toggle("btn-primary", Boolean(event.target.value.trim()));
  }
  if (event.target.id === "toolName") {
    $("#createToolSubmit").classList.toggle("btn-disabled", !event.target.value.trim());
    $("#createToolSubmit").classList.toggle("btn-primary", Boolean(event.target.value.trim()));
  }
  if (event.target.id === "agentTemp") $("#agentTempValue").textContent = event.target.value;
  if (event.target.id === "invokeInput") {
    const enabled = Boolean(event.target.value.trim());
    $("#invokeBtn").disabled = !enabled;
    $("#invokeBtn").classList.toggle("btn-disabled", !enabled);
    $("#invokeBtn").classList.toggle("btn-primary", enabled);
  }
});

$("#workflowForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#workflowName").value.trim();
  if (!name) return;
  state.workflowName = name;
  state.workflowId = "wf_f699acec";
  $("#workflowModal").classList.add("hidden");
  toast("Workflow created successfully");
  setScreen("overview");
});

$("#agentForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#agentName").value.trim();
  if (!name) return;
  state.agents.push({
    name,
    temp: Number($("#agentTemp").value),
    id: "ag_8b43184c"
  });
  $("#agentDrawer").classList.add("hidden");
  toast("Agent created");
  setScreen("agents");
});

$("#toolForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#toolName").value.trim();
  if (!name) return;
  state.tools.push({ name, type: state.activeToolType });
  $("#toolDrawer").classList.add("hidden");
  toast("Tool created");
  setScreen("tools");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    $("#workflowModal").classList.add("hidden");
    $("#agentDrawer").classList.add("hidden");
    $("#toolDrawer").classList.add("hidden");
    $("#nodeModal").classList.add("hidden");
    $("#historyDetailLayer")?.remove();
    toggleAssistPanel(false);
  }
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter" && state.screen === "test") {
    const chatInput = $("#chatInput");
    const input = $("#invokeInput");
    if (chatInput?.value.trim()) {
      sendChatMessage();
    } else if (input?.value.trim()) {
      $("#invokeResult").classList.remove("hidden");
      toast("Workflow invoked successfully");
    }
  }
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter" && event.target.id === "assistInput") {
    sendAssistMessage();
  }
});

document.addEventListener("click", (event) => {
  if (event.target.closest("#invokeBtn") && !$("#invokeBtn").disabled) {
    $("#invokeResult").classList.remove("hidden");
    toast("Workflow invoked successfully");
  }
});

function sendChatMessage() {
  const input = $("#chatInput");
  const text = input?.value.trim();
  if (!text) return;
  state.chatMessages.push({ role: "user", text });
  state.chatMessages.push({
    role: "assistant",
    text: "Completed. The workflow planned the request, checked available context, applied governance rules, and returned a concise response with trace metadata."
  });
  toast("Chat invocation completed");
  render();
  setTimeout(() => {
    const messages = $("#chatMessages");
    if (messages) messages.scrollTop = messages.scrollHeight;
  }, 0);
}

render();
