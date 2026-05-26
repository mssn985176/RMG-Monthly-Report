const customers = [
  { name: "Acme HR Group", industry: "Technology", revenue: "$42,500", status: "Active", owner: "Priya Shah" },
  { name: "NovaTech Systems", industry: "SaaS", revenue: "$31,200", status: "Active", owner: "Rahul Mehta" },
  { name: "Vertex Health", industry: "Healthcare", revenue: "$28,900", status: "Pending", owner: "Ananya Rao" },
  { name: "Summit Retail", industry: "Retail", revenue: "$18,400", status: "At risk", owner: "Karan Gill" },
  { name: "BluePeak Finance", industry: "Financial services", revenue: "$19,600", status: "Active", owner: "Mira Sen" }
];

const employees = [
  { name: "Priya Shah", role: "Senior Recruiter", revenue: "$48,200", target: 82 },
  { name: "Rahul Mehta", role: "Account Manager", revenue: "$39,900", target: 74 },
  { name: "Ananya Rao", role: "Recruiter", revenue: "$27,800", target: 58 },
  { name: "Karan Gill", role: "Business Development", revenue: "$35,100", target: 68 },
  { name: "Mira Sen", role: "Client Partner", revenue: "$44,500", target: 79 },
  { name: "Dev Arora", role: "Delivery Lead", revenue: "$33,600", target: 71 }
];

const pipeline = {
  Lead: [
    { title: "FinOps hiring sprint", customer: "BluePeak Finance", value: "$16,000" },
    { title: "Sales leadership search", customer: "Summit Retail", value: "$24,000" }
  ],
  Qualified: [
    { title: "Data engineering team", customer: "NovaTech Systems", value: "$38,000" },
    { title: "People operations role", customer: "Acme HR Group", value: "$9,500" }
  ],
  Proposal: [
    { title: "Clinical product director", customer: "Vertex Health", value: "$28,000" }
  ],
  Won: [
    { title: "VP Customer Success", customer: "Acme HR Group", value: "$44,000" },
    { title: "Security architect", customer: "NovaTech Systems", value: "$31,000" }
  ]
};

const invoices = [
  { id: "RMG-1048", customer: "Acme HR Group", amount: "$12,450", due: "May 30, 2026", status: "Due soon" },
  { id: "RMG-1049", customer: "NovaTech Systems", amount: "$18,000", due: "Jun 05, 2026", status: "Open" },
  { id: "RMG-1050", customer: "Summit Retail", amount: "$6,800", due: "May 18, 2026", status: "Overdue" },
  { id: "RMG-1051", customer: "Vertex Health", amount: "$14,200", due: "Jun 12, 2026", status: "Open" }
];

const pageTitle = document.querySelector("#pageTitle");
const navItems = document.querySelectorAll(".nav-item");
const sections = document.querySelectorAll(".content-section");
const modal = document.querySelector("#recordModal");
const modalTitle = document.querySelector("#modalTitle");

function statusClass(status) {
  return status.toLowerCase().includes("risk") || status.toLowerCase().includes("overdue") ? " risk overdue" : "";
}

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

function renderCustomers() {
  document.querySelector("#customerRows").innerHTML = customers
    .map(
      (customer) => `
        <tr data-search="${Object.values(customer).join(" ").toLowerCase()}">
          <td><strong>${customer.name}</strong></td>
          <td>${customer.industry}</td>
          <td>${customer.revenue}</td>
          <td><span class="status${statusClass(customer.status)}">${customer.status}</span></td>
          <td>${customer.owner}</td>
        </tr>`
    )
    .join("");
}

function renderEmployees() {
  document.querySelector("#employeeCards").innerHTML = employees
    .map(
      (employee) => `
        <article class="employee-card" data-search="${Object.values(employee).join(" ").toLowerCase()}">
          <div class="avatar">${initials(employee.name)}</div>
          <h3>${employee.name}</h3>
          <p>${employee.role}</p>
          <strong>${employee.revenue}</strong>
          <p>${employee.target}% of monthly target</p>
          <div class="meter"><span style="width: ${employee.target}%"></span></div>
        </article>`
    )
    .join("");
}

function renderPipeline() {
  document.querySelector("#pipelineBoard").innerHTML = Object.entries(pipeline)
    .map(
      ([stage, deals]) => `
        <section class="pipeline-column">
          <h3>${stage}</h3>
          ${deals
            .map(
              (deal) => `
                <article class="deal-card" data-search="${Object.values(deal).join(" ").toLowerCase()} ${stage.toLowerCase()}">
                  <strong>${deal.title}</strong>
                  <span>${deal.customer}</span>
                  <b>${deal.value}</b>
                </article>`
            )
            .join("")}
        </section>`
    )
    .join("");
}

function renderInvoices() {
  document.querySelector("#invoiceRows").innerHTML = invoices
    .map(
      (invoice) => `
        <tr data-search="${Object.values(invoice).join(" ").toLowerCase()}">
          <td><strong>${invoice.id}</strong></td>
          <td>${invoice.customer}</td>
          <td>${invoice.amount}</td>
          <td>${invoice.due}</td>
          <td><span class="status${statusClass(invoice.status)}">${invoice.status}</span></td>
        </tr>`
    )
    .join("");
}

function renderLeaderboard() {
  document.querySelector("#leaderboard").innerHTML = [...employees]
    .sort((a, b) => Number(b.revenue.replace(/\D/g, "")) - Number(a.revenue.replace(/\D/g, "")))
    .slice(0, 5)
    .map((employee) => `<li><span>${employee.name}</span><strong>${employee.revenue}</strong></li>`)
    .join("");
}

function setSection(sectionId) {
  navItems.forEach((item) => item.classList.toggle("active", item.dataset.section === sectionId));
  sections.forEach((section) => section.classList.toggle("active", section.id === sectionId));
  pageTitle.textContent = document.querySelector(`[data-section="${sectionId}"]`).textContent.trim();
}

navItems.forEach((item) => {
  item.addEventListener("click", () => setSection(item.dataset.section));
});

document.querySelector("#globalSearch").addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  document.querySelectorAll("[data-search]").forEach((item) => {
    item.classList.toggle("is-filtered-out", query && !item.dataset.search.includes(query));
  });
});

document.querySelector("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const icon = document.body.classList.contains("dark") ? "sun" : "moon";
  document.querySelector("#themeToggle").innerHTML = `<i data-lucide="${icon}"></i>`;
  lucide.createIcons();
});

document.querySelectorAll("[data-open-modal], #newRecordButton").forEach((button) => {
  button.addEventListener("click", () => {
    const type = button.dataset.openModal || "record";
    modalTitle.textContent = `Add ${type}`;
    modal.showModal();
  });
});

document.querySelector("#saveRecord").addEventListener("click", (event) => {
  event.preventDefault();
  const name = document.querySelector("#recordName").value.trim();
  if (!name) return;
  customers.unshift({
    name,
    industry: document.querySelector("#recordValue").value || "General",
    revenue: "$0",
    status: document.querySelector("#recordStatus").value,
    owner: "Unassigned"
  });
  renderCustomers();
  modal.close();
  event.target.form.reset();
  setSection("customers");
});

renderCustomers();
renderEmployees();
renderPipeline();
renderInvoices();
renderLeaderboard();
lucide.createIcons();
