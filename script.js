const samplePatients = [];
  const sampleVisits = [];
  const STORAGE_KEY = "careClinic_state_v2";

  const money = value => new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP" }).format(Number(value) || 0);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
  const localDateValue = () => {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    return new Date(now.getTime() - offset * 60000).toISOString().slice(0, 10);
  };
  const formatDate = value => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(String(value))) {
      const [year, month, day] = value.split("-").map(Number);
      return new Date(year, month - 1, day).toLocaleDateString("en-PH", { month: "short", day: "numeric", year: "numeric" });
    }
    return String(value ?? "—");
  };
  function readLocalData() {
    try {
      const current = localStorage.getItem(STORAGE_KEY);
      if (current !== null) {
        const parsed = JSON.parse(current);
        if (parsed && Array.isArray(parsed.patients) && Array.isArray(parsed.visits)) {
          return { patients: parsed.patients, visits: parsed.visits };
        }
      }

      // Keep existing records from earlier versions when upgrading this page.
      const oldPatients = localStorage.getItem("careClinic_patients_v1");
      const oldVisits = localStorage.getItem("careClinic_visits_v1");
      if (oldPatients !== null || oldVisits !== null) {
        const patients = oldPatients === null ? [] : JSON.parse(oldPatients);
        const visits = oldVisits === null ? [] : JSON.parse(oldVisits);
        if (Array.isArray(patients) && Array.isArray(visits)) return { patients, visits };
      }
    } catch (error) {
      console.warn("Could not read saved clinic records:", error);
    }
    return { patients: samplePatients.map(row => ({ ...row })), visits: sampleVisits.map(row => ({ ...row })) };
  }

  const savedData = readLocalData();
  let patients = savedData.patients;
  let visits = savedData.visits;
  let activePage = "dashboard";

  function saveData() {
    try {
      // Save both record collections together so one write cannot leave them out of sync.
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        patients,
        visits,
        savedAt: new Date().toISOString()
      }));
      return true;
    } catch (error) {
      console.error("Could not save clinic records:", error);
      alert("This browser could not save the change. Check available device storage. The change was not kept.");
      return false;
    }
  }
  function patientLabel(id) {
    const patient = patients.find(item => item.id === id);
    return patient ? `${patient.first} ${patient.last}`.trim() : "Unknown patient";
  }
  function statusFor(total, paid) {
    const balance = Math.max(0, Number(total) - Number(paid));
    if (balance <= 0) return "Paid";
    if (Number(paid) <= 0) return "Unpaid";
    return "Partial";
  }
  function statusBadge(status) {
    const key = String(status).toLowerCase();
    return `<span class="status-badge ${esc(key)}">${esc(status)}</span>`;
  }
  function nextId(prefix, records) {
    const max = records.reduce((highest, record) => {
      const number = Number(String(record.id).replace(/\D/g, "")) || 0;
      return Math.max(highest, number);
    }, 0);
    return prefix + String(max + 1).padStart(3, "0");
  }
  function sumField(records, field) {
    return records.reduce((sum, record) => sum + (Number(record[field]) || 0), 0);
  }

  function renderDashboard() {
    document.getElementById("kpi-patients").textContent = patients.length.toLocaleString("en-PH");
    document.getElementById("kpi-visits").textContent = visits.length.toLocaleString("en-PH");
    document.getElementById("kpi-billed").textContent = money(sumField(visits, "total"));
    document.getElementById("kpi-balance").textContent = money(sumField(visits, "balance"));
    document.getElementById("amount-collected").textContent = money(sumField(visits, "paid"));
    document.getElementById("amount-outstanding").textContent = money(sumField(visits, "balance"));

    const departments = {};
    visits.forEach(visit => departments[visit.department] = (departments[visit.department] || 0) + 1);
    const departmentItems = Object.entries(departments).sort((a,b) => b[1] - a[1]);
    const highest = Math.max(1, ...departmentItems.map(([, count]) => count));
    document.getElementById("department-chart").innerHTML = departmentItems.length
      ? departmentItems.map(([name, count]) => `<div class="department-row"><span class="department-name">${esc(name)}</span><div class="bar-track"><div class="bar-fill" style="width:${(count / highest) * 100}%"></div></div><span class="department-count">${count}</span></div>`).join("")
      : `<div class="empty-state">No visits have been recorded.</div>`;

    const statuses = ["Paid", "Partial", "Unpaid"];
    document.getElementById("payment-summary").innerHTML = statuses.map(status => {
      const count = visits.filter(visit => visit.status === status).length;
      return `<div class="status-row"><div class="status-left"><span class="status-dot ${status.toLowerCase()}"></span>${status}</div><strong class="status-number">${count}</strong></div>`;
    }).join("");

    document.getElementById("recent-visits").innerHTML = visits.length
      ? visits.slice().reverse().slice(0, 6).map(visit => `<tr>
          <td class="cell-strong">${esc(visit.id)}</td>
          <td>${esc(patientLabel(visit.patientId))}</td>
          <td>${esc(formatDate(visit.date))}</td>
          <td>${esc(visit.department)}</td>
          <td class="amount">${money(visit.total)}</td>
          <td>${statusBadge(visit.status)}</td>
        </tr>`).join("")
      : `<tr><td colspan="6"><div class="empty-state"><strong>No visit records yet</strong>Use “Record a visit” to add the first entry.</div></td></tr>`;
  }

  function renderPatients() {
    const query = document.getElementById("patient-search").value.trim().toLowerCase();
    const filtered = patients.filter(patient => [
      patient.id, patient.first, patient.last, patient.sex, patient.contact
    ].join(" ").toLowerCase().includes(query));
    document.getElementById("patients-table").innerHTML = filtered.length
      ? filtered.map(patient => `<tr>
          <td class="cell-strong">${esc(patient.id)}</td>
          <td class="cell-strong">${esc(`${patient.first} ${patient.last}`.trim())}</td>
          <td>${esc(patient.sex)}</td>
          <td>${esc(patient.age)}</td>
          <td>${esc(formatDate(patient.registered))}</td>
          <td>${esc(patient.contact)}</td>
        </tr>`).join("")
      : `<tr><td colspan="6"><div class="empty-state"><strong>No matching patients</strong>Try a different search or add a patient.</div></td></tr>`;
    document.getElementById("patient-count").textContent = `${filtered.length} of ${patients.length} records`;
    updatePatientOptions();
  }

  function renderVisits() {
    const query = document.getElementById("visit-search").value.trim().toLowerCase();
    const department = document.getElementById("department-filter").value;
    const status = document.getElementById("status-filter").value;
    const filtered = visits.slice().reverse().filter(visit => {
      const haystack = [visit.id, visit.patientId, patientLabel(visit.patientId), visit.doctor, visit.reason, visit.department].join(" ").toLowerCase();
      return haystack.includes(query) && (!department || visit.department === department) && (!status || visit.status === status);
    });
    document.getElementById("visits-table").innerHTML = filtered.length
      ? filtered.map(visit => `<tr>
          <td class="cell-strong">${esc(visit.id)}</td>
          <td><span class="cell-strong">${esc(patientLabel(visit.patientId))}</span><br><span class="muted">${esc(visit.patientId)}</span></td>
          <td>${esc(formatDate(visit.date))}</td>
          <td>${esc(visit.department)}</td>
          <td>${esc(visit.doctor)}</td>
          <td>${esc(visit.reason)}</td>
          <td class="amount">${money(visit.total)}</td>
          <td class="amount">${money(visit.paid)}</td>
          <td class="amount">${money(visit.balance)}</td>
          <td>${statusBadge(visit.status)}</td>
          <td>${Number(visit.balance) > 0 ? `<button class="row-action" type="button" data-payment="${esc(visit.id)}">Record payment</button>` : `<span class="muted">Settled</span>`}</td>
        </tr>`).join("")
      : `<tr><td colspan="11"><div class="empty-state"><strong>No matching visit records</strong>Change the filters or record a new visit.</div></td></tr>`;
    document.getElementById("visit-count").textContent = `Showing ${filtered.length} of ${visits.length} visit records`;
    const departments = [...new Set(visits.map(visit => visit.department))].sort();
    const select = document.getElementById("department-filter");
    const selected = select.value;
    select.innerHTML = `<option value="">All departments</option>` + departments.map(item => `<option value="${esc(item)}">${esc(item)}</option>`).join("");
    select.value = departments.includes(selected) ? selected : "";
  }

  function updatePatientOptions() {
    const select = document.getElementById("visit-patient");
    const selected = select.value;
    select.innerHTML = patients.length
      ? `<option value="">Choose a patient</option>` + patients.map(patient => `<option value="${esc(patient.id)}">${esc(patient.id)} — ${esc(`${patient.first} ${patient.last}`.trim())}</option>`).join("")
      : `<option value="">Add a patient first</option>`;
    if (patients.some(patient => patient.id === selected)) select.value = selected;
  }

  function renderAll() {
    renderDashboard();
    renderPatients();
    renderVisits();
  }

  function setPage(page) {
    activePage = page;
    document.querySelectorAll(".page-view").forEach(section => section.hidden = section.id !== `page-${page}`);
    document.querySelectorAll(".nav-button").forEach(button => {
      const active = button.dataset.page === page;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    const titles = { dashboard: "Overview", patients: "Patient Records", visits: "Visit Records & Billing" };
    document.getElementById("topbar-title").textContent = titles[page] || "Overview";
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function openDialog(id) {
    if (id === "patient-dialog") {
      document.getElementById("patient-date").value = localDateValue();
    }
    if (id === "visit-dialog") {
      updatePatientOptions();
      document.getElementById("visit-date").value = localDateValue();
      if (!patients.length) {
        alert("Register a patient before recording a visit.");
        setPage("patients");
        return;
      }
    }
    document.getElementById(id).showModal();
  }
  function closeDialog(dialog) {
    const target = dialog || document.querySelector("dialog[open]");
    if (target) target.close();
  }

  document.querySelectorAll("[data-page]").forEach(button => button.addEventListener("click", () => setPage(button.dataset.page)));
  document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => setPage(button.dataset.go)));
  document.querySelectorAll("[data-open]").forEach(button => button.addEventListener("click", () => openDialog(button.dataset.open)));
  document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => closeDialog(button.closest("dialog"))));
  document.querySelectorAll("dialog").forEach(dialog => dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  }));

  document.getElementById("patient-search").addEventListener("input", renderPatients);
  document.getElementById("visit-search").addEventListener("input", renderVisits);
  document.getElementById("department-filter").addEventListener("change", renderVisits);
  document.getElementById("status-filter").addEventListener("change", renderVisits);

  document.getElementById("patient-form").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const patient = {
      id: nextId("P", patients),
      first: String(form.get("first")).trim(),
      last: String(form.get("last")).trim(),
      sex: String(form.get("sex")),
      age: Number(form.get("age")),
      registered: String(form.get("registered")),
      contact: String(form.get("contact")).trim()
    };
    if (!patient.first || !patient.last || !patient.registered || !patient.contact || !Number.isInteger(patient.age) || patient.age < 0 || patient.age > 120) {
      alert("Check the patient details and try again.");
      return;
    }
    patients.push(patient);
    if (!saveData()) {
      patients.pop();
      return;
    }
    renderAll();
    event.currentTarget.reset();
    closeDialog(document.getElementById("patient-dialog"));
    setPage("patients");
  });

  document.getElementById("visit-form").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const total = Number(form.get("consultationFee")) + Number(form.get("labFee") || 0);
    const paid = Number(form.get("paid") || 0);
    if (!form.get("patientId") || !form.get("date") || !form.get("department") || !String(form.get("doctor")).trim() || !String(form.get("reason")).trim()) {
      alert("Complete all required visit details.");
      return;
    }
    if (![total, paid].every(Number.isFinite) || total < 0 || paid < 0 || paid > total) {
      alert("The amount paid must be between ₱0 and the total bill.");
      return;
    }
    const visit = {
      id: nextId("V", visits),
      patientId: String(form.get("patientId")),
      date: String(form.get("date")),
      department: String(form.get("department")),
      doctor: String(form.get("doctor")).trim(),
      reason: String(form.get("reason")).trim(),
      consultationFee: Number(form.get("consultationFee")),
      labFee: Number(form.get("labFee") || 0),
      total,
      paid,
      balance: Math.max(0, total - paid),
      status: statusFor(total, paid)
    };
    visits.push(visit);
    if (!saveData()) {
      visits.pop();
      return;
    }
    renderAll();
    event.currentTarget.reset();
    closeDialog(document.getElementById("visit-dialog"));
    setPage("visits");
  });

  document.getElementById("visits-table").addEventListener("click", event => {
    const button = event.target.closest("[data-payment]");
    if (!button) return;
    const visit = visits.find(item => item.id === button.dataset.payment);
    if (!visit) return;
    document.getElementById("payment-visit-id").value = visit.id;
    document.getElementById("payment-description").textContent = `${visit.id} · ${patientLabel(visit.patientId)}`;
    document.getElementById("payment-balance-help").textContent = `Remaining balance: ${money(visit.balance)}`;
    const amount = document.getElementById("payment-amount");
    amount.value = "";
    amount.max = Number(visit.balance).toFixed(2);
    document.getElementById("payment-dialog").showModal();
  });

  document.getElementById("payment-form").addEventListener("submit", event => {
    event.preventDefault();
    const id = document.getElementById("payment-visit-id").value;
    const visit = visits.find(item => item.id === id);
    const amount = Number(document.getElementById("payment-amount").value);
    if (!visit || !Number.isFinite(amount) || amount <= 0 || amount > Number(visit.balance)) {
      alert("Enter a payment greater than ₱0 and not more than the remaining balance.");
      return;
    }
    const previous = { paid: visit.paid, balance: visit.balance, status: visit.status };
    visit.paid = Number((Number(visit.paid) + amount).toFixed(2));
    visit.balance = Math.max(0, Number((Number(visit.total) - visit.paid).toFixed(2)));
    visit.status = statusFor(visit.total, visit.paid);
    if (!saveData()) {
      Object.assign(visit, previous);
      return;
    }
    renderAll();
    closeDialog(document.getElementById("payment-dialog"));
  });

  document.getElementById("current-date").textContent = new Date().toLocaleDateString("en-PH", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
  renderAll();
