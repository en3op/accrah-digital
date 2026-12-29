(function () {
  // Mobile / quick drawer menu
  const dotsBtn = document.getElementById("menu-dots-btn");
  const drawer = document.getElementById("mobile-drawer");

  if (dotsBtn && drawer) {
    dotsBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      dotsBtn.setAttribute("aria-expanded", String(open));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("open");
        dotsBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Smooth pre-select package on Contact Form from service buttons
  const pkgSelect = document.getElementById("package");
  document.querySelectorAll("[data-select-package]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-select-package");
      if (pkgSelect && val) {
        pkgSelect.value = val;
      }
    });
  });

  // Interactive AI Scope & Savings Builder
  const scopeButtons = document.querySelectorAll(".scope-toggle");
  const scopePkg = document.getElementById("scope-pkg");
  const scopePrice = document.getElementById("scope-price");
  const scopeDetail = document.getElementById("scope-detail");
  const scopeCta = document.getElementById("scope-cta");

  function updateScope() {
    if (!scopeButtons.length || !scopePkg) return;
    const selected = Array.from(scopeButtons)
      .filter((b) => b.classList.contains("active"))
      .map((b) => b.dataset.feature);

    if (selected.length === 0) {
      scopePkg.textContent = "$99 Landing Page";
      scopePrice.textContent = "$99 flat";
      scopeDetail.textContent = "Select one or more AI features on the left to match the right package.";
      scopeCta.setAttribute("data-select-package", "$99 Landing Page (48h)");
      return;
    }

    const hasWorkflow = selected.includes("followup") || selected.includes("crm");
    const hasBot = selected.includes("chatbot");
    const hasSite = selected.includes("site");

    if (selected.length === 1 && hasSite) {
      scopePkg.textContent = "$99 Landing Page";
      scopePrice.textContent = "$99 flat";
      scopeDetail.textContent = "Focused 1-page conversion site built in 48 hours and deployed free on Netlify.";
      scopeCta.setAttribute("data-select-package", "$99 Landing Page (48h)");
    } else if (hasWorkflow && (selected.length >= 3 || (hasBot && hasWorkflow))) {
      scopePkg.textContent = "Custom AI Automation Suite";
      scopePrice.textContent = "Custom quote";
      scopeDetail.textContent = "Full website + AI chatbot + automated follow-ups & booking workflows (typically saves 8–15 hrs/week).";
      scopeCta.setAttribute("data-select-package", "Custom AI Automation Suite");
    } else {
      scopePkg.textContent = "AI-Integrated Website";
      scopePrice.textContent = "From $299";
      scopeDetail.textContent = "Custom responsive website paired with a 24/7 AI assistant trained on your services, pricing, and FAQs.";
      scopeCta.setAttribute("data-select-package", "AI-Integrated Website");
    }
  }

  scopeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("active");
      updateScope();
    });
  });

  if (scopeCta) {
    scopeCta.addEventListener("click", () => {
      const val = scopeCta.getAttribute("data-select-package");
      if (pkgSelect && val) pkgSelect.value = val;
    });
  }

  // FAQ accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-q");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      faqItems.forEach((other) => {
        other.classList.remove("open");
        const ob = other.querySelector(".faq-q");
        if (ob) ob.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Copy email button
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = "accrahdigital@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        const orig = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        window.setTimeout(() => (copyBtn.textContent = orig), 1800);
      } catch {
        window.prompt("Copy this email:", email);
      }
    });
  }

  // Netlify-ready contact form with pre-filled email fallback
  const form = document.getElementById("project-form");
  const statusBox = document.getElementById("form-status");
  if (form && statusBox) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const origText = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending…";
      }

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const business = String(data.get("business") || "").trim();
      const pkg = String(data.get("package") || "").trim();
      const message = String(data.get("message") || "").trim();

      const subject = encodeURIComponent(`${pkg || "Website / AI Inquiry"} — ${business || name || "New Lead"}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nBusiness: ${business}\nPackage: ${pkg}\n\nDetails:\n${message}`
      );
      const mailto = `mailto:accrahdigital@gmail.com?subject=${subject}&body=${body}`;

      try {
        const res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(data).toString(),
        });
        if (!res.ok) throw new Error("Form backend unavailable");
        statusBox.innerHTML =
          `<strong>Inquiry received!</strong> Thanks${name ? ", " + escapeHtml(name) : ""}. We'll reply to <strong>${escapeHtml(email)}</strong> shortly to get your project moving.`;
        statusBox.classList.add("show");
        form.reset();
      } catch {
        statusBox.innerHTML =
          `<strong>Ready to send!</strong> Click below to open your pre-filled brief addressed to <strong>accrahdigital@gmail.com</strong> (once live on Netlify, this form submits directly in-page):<br><br><a class="underline-link" href="${mailto}">Open pre-filled email →</a>`;
        statusBox.classList.add("show");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = origText;
        }
      }
    });
  }

  // Live Interactive AI Assistant Widget (proof-of-concept demo of what Accrah builds)
  const fab = document.getElementById("chat-fab");
  const panel = document.getElementById("chat-panel");
  const closeBtn = document.getElementById("chat-close");
  const chatBody = document.getElementById("chat-body");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");

  function addMessage(text, who) {
    if (!chatBody) return;
    const div = document.createElement("div");
    div.className = `msg ${who === "user" ? "msg-user" : "msg-bot"}`;
    div.textContent = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function getBotReply(raw) {
    const q = raw.toLowerCase();
    if (q.includes("99") || q.includes("landing") || q.includes("included")) {
      return "The $99 Landing Page is delivered in 48 hours and includes: custom mobile-first design, copy polish, working lead/booking form, basic SEO tags, 1 round of edits, and free Netlify deployment setup.";
    }
    if (q.includes("chatbot") || q.includes("bot") || q.includes("ai website")) {
      return "AI-Integrated Websites start from $299 (far less than agency retainers). We train a 24/7 assistant on your services, pricing, and FAQs so it answers customers, qualifies leads, and books calls automatically.";
    }
    if (q.includes("price") || q.includes("cost") || q.includes("how much") || q.includes("cheaper")) {
      return "Three simple options: $99 flat for a 48-hour landing page, from $299 for an AI-integrated website with chatbot, and custom affordable quotes for full workflow automation. Zero bloated monthly retainers.";
    }
    if (q.includes("time") || q.includes("48") || q.includes("fast") || q.includes("long")) {
      return "Standalone landing pages ship within 48 hours. AI-integrated websites typically take 3–5 days depending on chatbot and automation integrations.";
    }
    if (q.includes("book") || q.includes("call") || q.includes("start") || q.includes("contact") || q.includes("email")) {
      return "Email accrahdigital@gmail.com or scroll down to the inquiry form with your business link and goal. You'll get a personal reply the same day!";
    }
    if (q.includes("automation") || q.includes("workflow") || q.includes("save") || q.includes("efficient")) {
      return "We automate repetitive tasks like instant lead follow-ups, WhatsApp/web replies, quote intake, appointment reminders, and CRM updates—so small teams save hours every week without hiring extra staff.";
    }
    return "Great question! Accrah Digital LLC builds $99 landing pages in 48 hours and affordable AI websites with chatbots and workflow automation. Ask me about pricing, chatbots, turnaround, or email accrahdigital@gmail.com to start.";
  }

  function toggleChat(force) {
    if (!panel || !fab) return;
    const isOpen = typeof force === "boolean" ? force : !panel.classList.contains("open");
    panel.classList.toggle("open", isOpen);
    fab.setAttribute("aria-expanded", String(isOpen));
    if (isOpen && chatInput) {
      window.setTimeout(() => chatInput.focus(), 120);
    }
  }

  if (fab && panel) {
    fab.addEventListener("click", () => toggleChat());
    if (closeBtn) closeBtn.addEventListener("click", () => toggleChat(false));

    document.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const prompt = chip.getAttribute("data-prompt") || chip.textContent;
        addMessage(prompt, "user");
        window.setTimeout(() => addMessage(getBotReply(prompt), "bot"), 260);
      });
    });

    if (chatForm && chatInput) {
      chatForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = chatInput.value.trim();
        if (!text) return;
        addMessage(text, "user");
        chatInput.value = "";
        window.setTimeout(() => addMessage(getBotReply(text), "bot"), 300);
      });
    }
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[ch]));
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }
})();
