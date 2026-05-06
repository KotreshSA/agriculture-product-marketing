(function () {
  const SUPABASE_URL = "https://wuaqlnhfpzeaojrmwwno.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Ac852HHvQjJdPdUPI2-Y7A_RGDkLBZR";
  const ADMIN = { username: "kotresh", password: "kotresh@123" };
  const WHATSAPP_NUMBER = "919380891001";
  const TEST_SENDER_NUMBER = "8139938089";
  const MANAGER_EMAIL = "kotreshsangadi1001@gmail.com";
  const KARNATAKA_DISTRICTS = {
    "Bagalkote": ["Bagalkote", "Jamkhandi", "Mudhola", "Badami", "Bilagi", "Hunagunda", "Ilkal", "Rabkavi Banhatti", "Guledgudda"],
    "Ballari": ["Ballari", "Kurugodu", "Kampli", "Sanduru", "Siraguppa"],
    "Belagavi": ["Belagavi", "Athani", "Bailhongal", "Chikkodi", "Gokak", "Khanapura", "Mudalgi", "Nippani", "Rayabaga", "Savadatti", "Ramadurga", "Kagawada", "Hukkeri", "Kitturu", "Yargatti"],
    "Bengaluru Urban": ["Bengaluru", "Kengeri", "Krishnarajapura", "Anekal", "Yelahanka"],
    "Bengaluru Rural": ["Nelamangala", "Doddaballapura", "Devanahalli", "Hosakote"],
    "Bidar": ["Aurad", "Basavakalyana", "Bhalki", "Bidar", "Chitgoppa", "Hulsuru", "Humnabad", "Kamalanagara"],
    "Chamarajanagara": ["Chamarajanagara", "Gundlupete", "Kollegala", "Yelanduru", "Hanuru"],
    "Chikkaballapura": ["Chikkaballapura", "Bagepalli", "Chintamani", "Gauribidanuru", "Gudibanda", "Sidlaghatta", "Cheluru", "Manchenahalli"],
    "Chikkamagaluru": ["Chikkamagaluru", "Kaduru", "Koppa", "Mudigere", "Narasimharajapura", "Sringeri", "Tarikere", "Ajjampura", "Kalasa"],
    "Chitradurga": ["Chitradurga", "Challakere", "Hiriyur", "Holalkere", "Hosadurga", "Molakalmuru"],
    "Dakshina Kannada": ["Mangaluru", "Ullal", "Mulki", "Moodbidri", "Bantwala", "Belathangadi", "Putturu", "Sulya", "Kadaba"],
    "Davanagere": ["Davanagere", "Harihara", "Channagiri", "Honnali", "Nyamathi", "Jagaluru"],
    "Dharwad": ["Kalghatgi", "Dharwad", "Hubballi Rural", "Hubballi Urban", "Kundagolu", "Navalgunda", "Alnavara", "Annigeri"],
    "Gadag": ["Gadag", "Naragunda", "Mundaragi", "Rona", "Gajendragada", "Lakshmeshwara", "Shirahatti"],
    "Hassan": ["Hassan", "Arasikere", "Channarayapattana", "Holenarsipura", "Sakleshpura", "Aluru", "Arakalagudu", "Beluru"],
    "Haveri": ["Ranibennur", "Byadgi", "Hangala", "Haveri", "Savanuru", "Hirekeruru", "Shiggavi", "Rattihalli"],
    "Kalaburagi": ["Kalaburagi", "Afzalpura", "Alanda", "Chincholi", "Chitapura", "Jevargi", "Sedam", "Kamalapura", "Shahabad", "Kalgi", "Yedrami"],
    "Kodagu": ["Madikeri", "Somawarapete", "Virajapete", "Ponnammapete", "Kushalnagara"],
    "Kolar": ["Kolar", "Bangarapete", "Maluru", "Mulabagilu", "Srinivasapura", "Kolar Gold Fields"],
    "Koppala": ["Koppala", "Gangavathi", "Kushtagi", "Yelaburga", "Kanakagiri", "Karatagi", "Kukanuru"],
    "Mandya": ["Mandya", "Madduru", "Malavalli", "Srirangapattana", "Krishnarajapete", "Nagamangala", "Pandavapura"],
    "Mysuru": ["Mysuru", "Hunasuru", "Krishnarajanagara", "Nanjanagodu", "Heggadadevanakote", "Piriyapattana", "Tirumakudalu Narasipura", "Saraguru", "Saligrama"],
    "Raichuru": ["Raichuru", "Sindhanuru", "Manvi", "Devadurga", "Lingasaguru", "Mudgal", "Maski", "Sirawara"],
    "Ramanagara": ["Ramanagara", "Magadi", "Kanakapura", "Channapattana", "Harohalli"],
    "Shivamogga": ["Shivamogga", "Sagara", "Bhadravathi", "Hosanagara", "Shikaripura", "Soraba", "Tirthahalli"],
    "Tumakuru": ["Tumakuru", "Chikkanayakanahalli", "Kunigal", "Madhugiri", "Sira", "Tipturu", "Gubbi", "Koratagere", "Pavagada", "Turuvekere"],
    "Udupi": ["Udupi", "Kapu", "Bynduru", "Karkala", "Kundapura", "Hebri", "Brahmavara"],
    "Uttara Kannada": ["Karwara", "Sirsi", "Joida", "Dandeli", "Bhatkal", "Kumta", "Ankola", "Haliyal", "Honnavara", "Mundagodu", "Siddapura", "Yellapura"],
    "Vijayapura": ["Vijayapura", "Indi", "Basavana Bagewadi", "Sindgi", "Muddebihala", "Talikote", "Devara Hipparagi", "Chadchana", "Tikote", "Babaleshwara", "Kolhara", "Nidagundi", "Alamela"],
    "Yadagiri": ["Yadagiri", "Shahapura", "Surapura", "Gurmitkala", "Vadagera", "Hunsagi"],
    "Vijayanagara": ["Hosapete", "Hagaribommanahalli", "Harapanahalli", "Hoovina Hadagali", "Kudligi", "Kotturu"]
  };
  let editLocationControls;
  let currentDataView = "all";

  const customerStore = {
    lastMode: "supabase",
    lastError: "",
    headers(extraHeaders = {}) {
      return {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        "Content-Type": "application/json",
        ...extraHeaders
      };
    },
    toApp(row) {
      if (row.payment) return row;
      return {
        id: String(row.id),
        createdAt: row.created_at,
        updatedAt: row.updated_at,
        customerName: row.customer_name,
        contactNumber: row.contact_number,
        alternativeNumber: row.alternative_number || "",
        state: row.state,
        district: row.district,
        taluk: row.taluk,
        city: row.city,
        productName: row.product_name,
        paymentType: row.payment_type,
        payment: row.payment_type === "advance"
          ? {
              productTotalCost: row.product_total_cost,
              advanceAmount: row.advance_amount,
              advancePaidDate: row.advance_paid_date,
              receiverName: row.receiver_name,
              nextPaymentDate: row.next_payment_date,
              remainingAmount: row.remaining_amount
            }
          : {
              productCost: row.product_cost,
              paymentAmount: row.payment_amount,
              paidDate: row.paid_date,
              receiverNumber: row.receiver_number
            }
      };
    },
    toDb(customer) {
      const payment = customer.payment || {};
      return {
        updated_at: customer.updatedAt || null,
        customer_name: customer.customerName,
        contact_number: customer.contactNumber,
        alternative_number: customer.alternativeNumber || null,
        state: customer.state,
        district: customer.district,
        taluk: customer.taluk,
        city: customer.city,
        product_name: customer.productName,
        payment_type: customer.paymentType,
        product_total_cost: customer.paymentType === "advance" ? payment.productTotalCost : null,
        advance_amount: customer.paymentType === "advance" ? payment.advanceAmount : null,
        advance_paid_date: customer.paymentType === "advance" ? payment.advancePaidDate : null,
        receiver_name: customer.paymentType === "advance" ? payment.receiverName : null,
        next_payment_date: customer.paymentType === "advance" ? payment.nextPaymentDate : null,
        remaining_amount: customer.paymentType === "advance" ? payment.remainingAmount : null,
        product_cost: customer.paymentType === "full" ? payment.productCost : null,
        payment_amount: customer.paymentType === "full" ? payment.paymentAmount : null,
        paid_date: customer.paymentType === "full" ? payment.paidDate : null,
        receiver_number: customer.paymentType === "full" ? payment.receiverNumber : null
      };
    },
    async getAll() {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/customers?select=*&order=id.asc`, {
        headers: this.headers()
      });
      if (!response.ok) throw new Error(await response.text());
      this.lastMode = "supabase";
      this.lastError = "";
      return (await response.json()).map((row) => this.toApp(row));
    },
    async add(customer) {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/customers`, {
        method: "POST",
        headers: this.headers({ Prefer: "return=representation" }),
        body: JSON.stringify(this.toDb(customer))
      });
      if (!response.ok) throw new Error(await response.text());
      this.lastMode = "supabase";
      this.lastError = "";
      return this.toApp((await response.json())[0]);
    },
    async update(id, changes) {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/customers?id=eq.${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: this.headers({ Prefer: "return=representation" }),
        body: JSON.stringify(this.toDb(changes))
      });
      if (!response.ok) throw new Error(await response.text());
      this.lastMode = "supabase";
      this.lastError = "";
      return this.toApp((await response.json())[0]);
    },
    async remove(id) {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/customers?id=eq.${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: this.headers()
      });
      if (!response.ok) throw new Error(await response.text());
      this.lastMode = "supabase";
      this.lastError = "";
    }
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function isNumeric(value) {
    return /^\d+$/.test(String(value).trim());
  }

  function money(value) {
    const amount = Number(value || 0);
    return amount.toLocaleString("en-IN", {
      minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    });
  }

  function formatDate(value) {
    if (!value) return "-";
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-IN");
  }

  function todayInputDate() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
      }[char];
    });
  }

  function setRequired(container, required) {
    container.querySelectorAll("input").forEach((input) => {
      if (input.id !== "remainingAmount") {
        input.required = required;
      }
    });
  }

  function showMessage(element, message, isError) {
    element.textContent = message;
    element.classList.toggle("error-text", Boolean(isError));
  }

  function getValue(id) {
    return byId(id).value.trim();
  }

  function fillSelect(select, values, placeholder) {
    select.innerHTML = `<option value="">${placeholder}</option>`;
    values.forEach((value) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      select.appendChild(option);
    });
  }

  function initLocationControls(config) {
    const state = byId(config.stateId);
    const districtInput = byId(config.districtInputId);
    const talukInput = byId(config.talukInputId);
    const districtSelect = byId(config.districtSelectId);
    const talukSelect = byId(config.talukSelectId);
    const districtManualLabel = byId(config.districtManualLabelId);
    const talukManualLabel = byId(config.talukManualLabelId);
    const districtSelectLabel = byId(config.districtSelectLabelId);
    const talukSelectLabel = byId(config.talukSelectLabelId);

    fillSelect(districtSelect, Object.keys(KARNATAKA_DISTRICTS), "Select district");

    function setMode() {
      const isKarnataka = state.value === "Karnataka";
      districtManualLabel.classList.toggle("is-hidden", isKarnataka);
      talukManualLabel.classList.toggle("is-hidden", isKarnataka);
      districtSelectLabel.classList.toggle("is-hidden", !isKarnataka);
      talukSelectLabel.classList.toggle("is-hidden", !isKarnataka);
      districtInput.required = !isKarnataka;
      talukInput.required = !isKarnataka;
      districtSelect.required = isKarnataka;
      talukSelect.required = isKarnataka;

      if (isKarnataka) {
        districtInput.value = districtSelect.value;
        talukInput.value = talukSelect.value;
      } else {
        districtSelect.value = "";
        fillSelect(talukSelect, [], "Select taluk");
      }
    }

    state.addEventListener("change", setMode);
    districtSelect.addEventListener("change", () => {
      const district = districtSelect.value;
      districtInput.value = district;
      talukInput.value = "";
      fillSelect(talukSelect, district ? KARNATAKA_DISTRICTS[district] : [], "Select taluk");
    });
    talukSelect.addEventListener("change", () => {
      talukInput.value = talukSelect.value;
    });

    setMode();

    return {
      setValues(stateValue, districtValue, talukValue) {
        state.value = stateValue || "";
        setMode();
        if (state.value === "Karnataka") {
          districtSelect.value = districtValue || "";
          fillSelect(talukSelect, districtSelect.value ? KARNATAKA_DISTRICTS[districtSelect.value] : [], "Select taluk");
          talukSelect.value = talukValue || "";
          districtInput.value = districtSelect.value;
          talukInput.value = talukSelect.value;
        } else {
          districtInput.value = districtValue || "";
          talukInput.value = talukValue || "";
        }
      }
    };
  }

  function getPaymentType() {
    const selected = document.querySelector("input[name='paymentType']:checked");
    return selected ? selected.value : "";
  }

  function updateRemainingAndWhatsApp() {
    const total = Number(byId("productTotalCost").value || 0);
    const advance = Number(byId("advanceAmount").value || 0);
    const remaining = Math.max(total - advance, 0);
    byId("remainingAmount").value = remaining.toFixed(2);

    const name = getValue("customerName");
    const product = getValue("productName");
    const nextDate = getValue("nextPaymentDate");
    const button = byId("whatsappButton");
    const canSend = name && product && advance > 0 && nextDate;
    const message = [
      `Customer: ${name}`,
      `Product: ${product}`,
      `Advance Paid: Rs. ${money(advance)}`,
      `Remaining Amount: Rs. ${money(remaining)}`,
      `Next Payment Date: ${formatDate(nextDate)}`
    ].join("\n");

    button.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    button.classList.toggle("is-disabled", !canSend);
  }

  function buildSavedCustomerMessage(customer) {
    const payment = customer.payment || {};
    const lines = [
      "New customer saved",
      `From: ${TEST_SENDER_NUMBER}`,
      `Customer: ${customer.customerName}`,
      `Contact: ${customer.contactNumber}`,
      `Alternative: ${customer.alternativeNumber || "-"}`,
      `State: ${customer.state || "-"}`,
      `District: ${customer.district || "-"}`,
      `Taluk: ${customer.taluk || "-"}`,
      `City / Village: ${customer.city || "-"}`,
      `Product: ${customer.productName}`,
      `Payment Type: ${customer.paymentType === "advance" ? "Advance Payment" : "Full Settlement"}`
    ];

    if (customer.paymentType === "advance") {
      lines.push(
        `Product Total Cost: Rs. ${money(payment.productTotalCost)}`,
        `Advance Amount: Rs. ${money(payment.advanceAmount)}`,
        `Advance Paid Date: ${formatDate(payment.advancePaidDate)}`,
        `Receiver Name: ${payment.receiverName || "-"}`,
        `Next Payment Date: ${formatDate(payment.nextPaymentDate)}`,
        `Remaining Amount: Rs. ${money(payment.remainingAmount)}`
      );
    } else {
      lines.push(
        `Product Cost: Rs. ${money(payment.productCost)}`,
        `Payment Amount: Rs. ${money(payment.paymentAmount)}`,
        `Paid Date: ${formatDate(payment.paidDate)}`,
        `Receiver Number: ${payment.receiverNumber || "-"}`
      );
    }

    return lines.join("\n");
  }

  function openSavedCustomerWhatsApp(customer) {
    const message = buildSavedCustomerMessage(customer);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    const isMobile = /Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = url;
      return;
    }
    window.open(url, "_blank", "noopener");
  }

  function collectCustomer() {
    const paymentType = getPaymentType();
    const base = {
      createdAt: new Date().toISOString(),
      customerName: getValue("customerName"),
      contactNumber: getValue("contactNumber"),
      alternativeNumber: getValue("alternativeNumber"),
      state: getValue("state"),
      city: getValue("city"),
      taluk: getValue("taluk"),
      district: getValue("district"),
      productName: getValue("productName"),
      paymentType
    };

    if (paymentType === "advance") {
      return {
        ...base,
        payment: {
          productTotalCost: Number(getValue("productTotalCost")),
          advanceAmount: Number(getValue("advanceAmount")),
          advancePaidDate: getValue("advancePaidDate"),
          receiverName: getValue("receiverName"),
          nextPaymentDate: getValue("nextPaymentDate"),
          remainingAmount: Number(byId("remainingAmount").value || 0)
        }
      };
    }

    return {
      ...base,
      payment: {
        productCost: Number(getValue("productCost")),
        paymentAmount: Number(getValue("paymentAmount")),
        paidDate: getValue("paidDate"),
        receiverNumber: getValue("receiverNumber")
      }
    };
  }

  function validateEntryForm() {
    const form = byId("customerForm");
    if (!form.checkValidity()) {
      form.reportValidity();
      return "Please fill all required fields.";
    }

    if (!isNumeric(getValue("contactNumber"))) {
      return "Customer contact number must contain numbers only.";
    }

    if (getValue("alternativeNumber") && !isNumeric(getValue("alternativeNumber"))) {
      return "Alternative number must contain numbers only.";
    }

    if (getValue("alternativeNumber") && getValue("alternativeNumber") === getValue("contactNumber")) {
      return "Customer contact and alternative number should not be the same.";
    }

    if (getPaymentType() === "full" && !isNumeric(getValue("receiverNumber"))) {
      return "Receiver number must contain numbers only.";
    }

    if (getPaymentType() === "advance" && Number(getValue("advanceAmount")) > Number(getValue("productTotalCost"))) {
      return "Advance amount cannot be greater than product total cost.";
    }

    return "";
  }

  function initEntryPage() {
    const form = byId("customerForm");
    if (!form) return;

    const advanceFields = byId("advanceFields");
    const fullFields = byId("fullFields");
    const formMessage = byId("formMessage");
    const locationControls = initLocationControls({
      stateId: "state",
      districtInputId: "district",
      talukInputId: "taluk",
      districtSelectId: "districtSelect",
      talukSelectId: "talukSelect",
      districtManualLabelId: "districtManualLabel",
      talukManualLabelId: "talukManualLabel",
      districtSelectLabelId: "districtSelectLabel",
      talukSelectLabelId: "talukSelectLabel"
    });

    document.querySelectorAll("input[name='paymentType']").forEach((radio) => {
      radio.addEventListener("change", () => {
        const isAdvance = radio.value === "advance" && radio.checked;
        advanceFields.classList.toggle("is-hidden", !isAdvance);
        fullFields.classList.toggle("is-hidden", isAdvance);
        setRequired(advanceFields, isAdvance);
        setRequired(fullFields, !isAdvance);
        updateRemainingAndWhatsApp();
      });
    });

    ["productTotalCost", "advanceAmount", "customerName", "productName", "nextPaymentDate"].forEach((id) => {
      byId(id).addEventListener("input", updateRemainingAndWhatsApp);
      byId(id).addEventListener("change", updateRemainingAndWhatsApp);
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const error = validateEntryForm();
      if (error) {
        showMessage(formMessage, error, true);
        return;
      }

      const submitButton = form.querySelector("button[type='submit']");
      submitButton.disabled = true;
      submitButton.textContent = "Saving...";
      try {
        const savedCustomer = await customerStore.add(collectCustomer());
        form.reset();
        advanceFields.classList.add("is-hidden");
        fullFields.classList.add("is-hidden");
        setRequired(advanceFields, false);
        setRequired(fullFields, false);
        byId("remainingAmount").value = "";
        byId("whatsappButton").classList.add("is-disabled");
        window.setTimeout(() => {
          showMessage(formMessage, `Customer details saved to Supabase with ID ${savedCustomer.id}.`, false);
        }, 1);
      } catch (error) {
        showMessage(formMessage, `Supabase save failed. Data was not saved. Error: ${error.message}`, true);
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Save Customer";
      }
    });

    form.addEventListener("reset", () => {
      window.setTimeout(() => {
        advanceFields.classList.add("is-hidden");
        fullFields.classList.add("is-hidden");
        setRequired(advanceFields, false);
        setRequired(fullFields, false);
        locationControls.setValues("", "", "");
        showMessage(formMessage, "", false);
      }, 0);
    });

    initLoginModal();
  }

  function initLoginModal() {
    const modal = byId("loginModal");
    const loginForm = byId("loginForm");
    const message = byId("loginMessage");

    byId("adminLoginBtn").addEventListener("click", () => {
      modal.classList.remove("is-hidden");
      byId("username").focus();
    });

    byId("closeLoginBtn").addEventListener("click", () => {
      modal.classList.add("is-hidden");
      loginForm.reset();
      message.textContent = "";
    });

    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (byId("username").value === ADMIN.username && byId("password").value === ADMIN.password) {
        window.location.href = "data.html";
        return;
      }
      message.textContent = "Invalid username or password.";
    });
  }

  function paymentDetails(customer) {
    const payment = customer.payment || {};
    if (customer.paymentType === "advance") {
      return [
        `Total: Rs. ${money(payment.productTotalCost)}`,
        `Advance: Rs. ${money(payment.advanceAmount)}`,
        `Advance Date: ${formatDate(payment.advancePaidDate)}`,
        `Receiver: ${escapeHtml(payment.receiverName || "-")}`,
        `Next Date: ${formatDate(payment.nextPaymentDate)}`,
        `Remaining: Rs. ${money(payment.remainingAmount)}`
      ];
    }

    return [
      `Product Cost: Rs. ${money(payment.productCost)}`,
      `Paid: Rs. ${money(payment.paymentAmount)}`,
      `Paid Date: ${formatDate(payment.paidDate)}`,
      `Receiver Number: ${escapeHtml(payment.receiverNumber || "-")}`
    ];
  }

  async function getTodayPendingPayments() {
    const today = todayInputDate();
    const customers = await customerStore.getAll();
    return customers.filter((customer) => {
      const payment = customer.payment || {};
      return customer.paymentType === "advance" &&
        payment.nextPaymentDate === today &&
        Number(payment.remainingAmount || 0) > 0;
    });
  }

  function buildPendingMailBody(customers) {
    if (!customers.length) {
      return `No pending payments for today (${formatDate(todayInputDate())}).`;
    }

    const lines = [
      `Today pending payment list - ${formatDate(todayInputDate())}`,
      "",
      `Total customers: ${customers.length}`,
      ""
    ];

    customers.forEach((customer, index) => {
      const payment = customer.payment || {};
      lines.push(
        `${index + 1}. ${customer.customerName}`,
        `   Contact: ${customer.contactNumber}`,
        `   Alternative: ${customer.alternativeNumber || "-"}`,
        `   Product: ${customer.productName}`,
        `   Location: ${customer.city || "-"}, ${customer.taluk || "-"}, ${customer.district || "-"}, ${customer.state || "-"}`,
        `   Advance Paid: Rs. ${money(payment.advanceAmount)}`,
        `   Remaining: Rs. ${money(payment.remainingAmount)}`,
        `   Next Payment Date: ${formatDate(payment.nextPaymentDate)}`,
        `   Receiver: ${payment.receiverName || "-"}`,
        ""
      );
    });

    return lines.join("\n");
  }

  function pendingPaymentsToCsv(customers) {
    const rows = [
      ["ID", "Customer Name", "Contact", "Alternative", "State", "District", "Taluk", "City/Village", "Product", "Advance Amount", "Remaining Amount", "Next Payment Date", "Receiver Name"]
    ];

    customers.forEach((customer) => {
      const payment = customer.payment || {};
      rows.push([
        customer.id,
        customer.customerName,
        customer.contactNumber,
        customer.alternativeNumber || "",
        customer.state || "",
        customer.district || "",
        customer.taluk || "",
        customer.city || "",
        customer.productName,
        payment.advanceAmount || 0,
        payment.remainingAmount || 0,
        payment.nextPaymentDate || "",
        payment.receiverName || ""
      ]);
    });

    return rows.map((row) => {
      return row.map((value) => `"${String(value).replace(/"/g, "\"\"")}"`).join(",");
    }).join("\n");
  }

  function downloadCsv(filename, csvText) {
    const blob = new Blob([csvText], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  async function updatePendingPanel() {
    const summary = byId("pendingSummary");
    if (!summary) return;

    const pending = await getTodayPendingPayments();
    const hour = new Date().getHours();
    const windowText = hour >= 8 && hour < 10 ? "Mail window is active now." : "Mail window is 8 AM to 10 AM.";
    summary.textContent = pending.length
      ? `${pending.length} customer${pending.length === 1 ? "" : "s"} have payment pending today. ${windowText}`
      : `No advance payment pending for today. ${windowText}`;
  }

  async function getCurrentViewCustomers() {
    if (currentDataView === "pending") {
      return getTodayPendingPayments();
    }
    return customerStore.getAll();
  }

  async function refreshDataTable() {
    try {
      renderTable(await filteredCustomers());
      await updatePendingPanel();
    } catch (error) {
      renderTable([]);
      byId("emptyState").textContent = `Could not load Supabase data. Error: ${error.message}`;
      byId("emptyState").classList.remove("is-hidden");
    }
  }

  function updateDataViewUi() {
    const isPending = currentDataView === "pending";
    byId("tableTitle").textContent = isPending ? "Today Pending Payment" : "All Customer Data";
    byId("tableSubtitle").textContent = isPending
      ? "Showing only customers whose next payment date is today and remaining amount is pending."
      : "Showing every saved customer record.";
    byId("pendingTools").classList.toggle("is-hidden", !isPending);
    byId("allCustomersBtn").classList.toggle("active-view", !isPending);
    byId("todayPendingBtn").classList.toggle("active-view", isPending);
    byId("emptyState").textContent = isPending
      ? "No customer has pending payment for today."
      : "No customer records found.";
  }

  function renderTable(customers) {
    const tbody = byId("customerTableBody");
    const emptyState = byId("emptyState");
    const count = byId("recordCount");
    tbody.innerHTML = "";
    count.textContent = `${customers.length} record${customers.length === 1 ? "" : "s"}`;
    emptyState.classList.toggle("is-hidden", customers.length > 0);

    customers.forEach((customer) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${escapeHtml(customer.id)}</td>
        <td>${escapeHtml(customer.customerName)}</td>
        <td>${escapeHtml(customer.contactNumber)}</td>
        <td>${escapeHtml(customer.alternativeNumber || "-")}</td>
        <td>${escapeHtml(customer.state || "-")}</td>
        <td>${escapeHtml(customer.city)}</td>
        <td>${escapeHtml(customer.taluk)}</td>
        <td>${escapeHtml(customer.district)}</td>
        <td>${escapeHtml(customer.productName)}</td>
        <td>${customer.paymentType === "advance" ? "Advance Payment" : "Full Settlement"}</td>
        <td><div class="detail-list">${paymentDetails(customer).map((item) => `<span>${item}</span>`).join("")}</div></td>
        <td>
          <div class="table-actions">
            <button class="secondary-button small-button" type="button" data-action="edit" data-id="${escapeHtml(customer.id)}">Edit</button>
            <button class="danger-button small-button" type="button" data-action="delete" data-id="${escapeHtml(customer.id)}">Delete</button>
          </div>
        </td>
      `;
      tbody.appendChild(row);
    });
  }

  async function filteredCustomers() {
    const query = byId("searchInput").value.trim().toLowerCase();
    const customers = await getCurrentViewCustomers();
    if (!query) return customers;
    return customers.filter((customer) => {
      return customer.customerName.toLowerCase().includes(query) ||
        customer.contactNumber.includes(query) ||
        (customer.alternativeNumber || "").includes(query);
    });
  }

  function openEditModal(customer) {
    const payment = customer.payment || {};
    byId("editId").value = customer.id;
    byId("editCustomerName").value = customer.customerName;
    byId("editContactNumber").value = customer.contactNumber;
    byId("editAlternativeNumber").value = customer.alternativeNumber || "";
    byId("editCity").value = customer.city;
    editLocationControls.setValues(customer.state || "Other", customer.district, customer.taluk);
    byId("editProductName").value = customer.productName;
    document.querySelector(`input[name='editPaymentType'][value='${customer.paymentType}']`).checked = true;
    toggleEditPaymentFields(customer.paymentType);
    byId("editProductTotalCost").value = payment.productTotalCost ?? "";
    byId("editAdvanceAmount").value = payment.advanceAmount ?? "";
    byId("editAdvancePaidDate").value = payment.advancePaidDate || "";
    byId("editReceiverName").value = payment.receiverName || "";
    byId("editNextPaymentDate").value = payment.nextPaymentDate || "";
    byId("editRemainingAmount").value = payment.remainingAmount ?? "";
    byId("editProductCost").value = payment.productCost ?? "";
    byId("editPaymentAmount").value = payment.paymentAmount ?? "";
    byId("editPaidDate").value = payment.paidDate || "";
    byId("editReceiverNumber").value = payment.receiverNumber || "";
    byId("editMessage").textContent = "";
    byId("editModal").classList.remove("is-hidden");
  }

  function getEditPaymentType() {
    const selected = document.querySelector("input[name='editPaymentType']:checked");
    return selected ? selected.value : "";
  }

  function toggleEditPaymentFields(paymentType) {
    const advanceFields = byId("editAdvanceFields");
    const fullFields = byId("editFullFields");
    const isAdvance = paymentType === "advance";
    advanceFields.classList.toggle("is-hidden", !isAdvance);
    fullFields.classList.toggle("is-hidden", isAdvance);
    setRequired(advanceFields, isAdvance);
    setRequired(fullFields, !isAdvance);
  }

  function updateEditRemaining() {
    const total = Number(byId("editProductTotalCost").value || 0);
    const advance = Number(byId("editAdvanceAmount").value || 0);
    byId("editRemainingAmount").value = Math.max(total - advance, 0).toFixed(2);
  }

  async function initDataPage() {
    const tbody = byId("customerTableBody");
    if (!tbody) return;

    updateDataViewUi();
    await refreshDataTable();
    editLocationControls = initLocationControls({
      stateId: "editState",
      districtInputId: "editDistrict",
      talukInputId: "editTaluk",
      districtSelectId: "editDistrictSelect",
      talukSelectId: "editTalukSelect",
      districtManualLabelId: "editDistrictManualLabel",
      talukManualLabelId: "editTalukManualLabel",
      districtSelectLabelId: "editDistrictSelectLabel",
      talukSelectLabelId: "editTalukSelectLabel"
    });

    document.querySelectorAll("input[name='editPaymentType']").forEach((radio) => {
      radio.addEventListener("change", () => toggleEditPaymentFields(radio.value));
    });

    ["editProductTotalCost", "editAdvanceAmount"].forEach((id) => {
      byId(id).addEventListener("input", updateEditRemaining);
    });

    byId("searchInput").addEventListener("input", async () => {
      renderTable(await filteredCustomers());
    });

    byId("allCustomersBtn").addEventListener("click", async () => {
      currentDataView = "all";
      updateDataViewUi();
      await refreshDataTable();
    });

    byId("todayPendingBtn").addEventListener("click", async () => {
      currentDataView = "pending";
      updateDataViewUi();
      await refreshDataTable();
    });

    byId("sendPendingMailBtn").addEventListener("click", async () => {
      const pending = await getTodayPendingPayments();
      const subject = `Today pending payment list - ${formatDate(todayInputDate())}`;
      const body = buildPendingMailBody(pending);
      window.location.href = `mailto:${MANAGER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });

    byId("downloadPendingCsvBtn").addEventListener("click", async () => {
      const pending = await getTodayPendingPayments();
      downloadCsv(`pending-payments-${todayInputDate()}.csv`, pendingPaymentsToCsv(pending));
    });

    tbody.addEventListener("click", async (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      const id = button.dataset.id;

      if (button.dataset.action === "delete") {
        if (confirm("Delete this customer record?")) {
          try {
            await customerStore.remove(id);
            await refreshDataTable();
          } catch (error) {
            alert(`Supabase delete failed. Error: ${error.message}`);
          }
        }
        return;
      }

      try {
        const customer = (await customerStore.getAll()).find((item) => String(item.id) === String(id));
        if (customer) openEditModal(customer);
      } catch (error) {
        alert(`Could not load customer from Supabase. Error: ${error.message}`);
      }
    });

    byId("closeEditBtn").addEventListener("click", () => {
      byId("editModal").classList.add("is-hidden");
    });

    byId("editForm").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const message = byId("editMessage");
      if (!form.checkValidity()) {
        form.reportValidity();
        showMessage(message, "Please fill all required fields.", true);
        return;
      }
      if (!isNumeric(byId("editContactNumber").value)) {
        showMessage(message, "Contact number must contain numbers only.", true);
        return;
      }
      if (byId("editAlternativeNumber").value && !isNumeric(byId("editAlternativeNumber").value)) {
        showMessage(message, "Alternative number must contain numbers only.", true);
        return;
      }
      if (byId("editAlternativeNumber").value && byId("editAlternativeNumber").value === byId("editContactNumber").value) {
        showMessage(message, "Customer contact and alternative number should not be the same.", true);
        return;
      }
      if (getEditPaymentType() === "full" && !isNumeric(byId("editReceiverNumber").value)) {
        showMessage(message, "Receiver number must contain numbers only.", true);
        return;
      }
      if (getEditPaymentType() === "advance" && Number(byId("editAdvanceAmount").value) > Number(byId("editProductTotalCost").value)) {
        showMessage(message, "Advance amount cannot be greater than product total cost.", true);
        return;
      }

      const paymentType = getEditPaymentType();
      const payment = paymentType === "advance"
        ? {
            productTotalCost: Number(byId("editProductTotalCost").value),
            advanceAmount: Number(byId("editAdvanceAmount").value),
            advancePaidDate: byId("editAdvancePaidDate").value,
            receiverName: byId("editReceiverName").value.trim(),
            nextPaymentDate: byId("editNextPaymentDate").value,
            remainingAmount: Number(byId("editRemainingAmount").value || 0)
          }
        : {
            productCost: Number(byId("editProductCost").value),
            paymentAmount: Number(byId("editPaymentAmount").value),
            paidDate: byId("editPaidDate").value,
            receiverNumber: byId("editReceiverNumber").value.trim()
          };

      try {
        await customerStore.update(byId("editId").value, {
          customerName: byId("editCustomerName").value.trim(),
          contactNumber: byId("editContactNumber").value.trim(),
          alternativeNumber: byId("editAlternativeNumber").value.trim(),
          state: byId("editState").value,
          city: byId("editCity").value.trim(),
          taluk: byId("editTaluk").value.trim(),
          district: byId("editDistrict").value.trim(),
          productName: byId("editProductName").value.trim(),
          paymentType,
          payment,
          updatedAt: new Date().toISOString()
        });
        byId("editModal").classList.add("is-hidden");
        await refreshDataTable();
      } catch (error) {
        showMessage(message, `Supabase update failed. Error: ${error.message}`, true);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initEntryPage();
    initDataPage();
  });
})();
