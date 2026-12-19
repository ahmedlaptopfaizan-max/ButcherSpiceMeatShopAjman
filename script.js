/* Butcher Spice Meat Shop Ajman — Lightweight Interactive Helpers */
(function () {
  const WA_NUMBER = "971563119616";

  function openWhatsApp(message) {
    const url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank", "noopener");
  }

  // Mobile Menu Toggle
  const menuBtn = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.textContent = open ? "Close ✕" : "Menu ☰";
    });
  }

  // FAQ Accordions
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      const icon = btn.querySelector(".faq-icon");
      if (icon) icon.textContent = isOpen ? "−" : "+";
    });
  });

  // Quick WhatsApp Order Builder (Home & Contact pages)
  const orderForm = document.getElementById("quickOrderForm");
  if (orderForm) {
    orderForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = (document.getElementById("qName")?.value || "").trim();
      const area = (document.getElementById("qArea")?.value || "Ajman").trim();
      const meat = document.getElementById("qMeat")?.value || "Fresh Meat";
      const weight = document.getElementById("qWeight")?.value || "1 kg";
      const style = document.getElementById("qStyle")?.value || "Standard Cut";
      const notes = (document.getElementById("qNotes")?.value || "").trim();

      let msg = "Assalam-o-Alaikum Butcher Spice Ajman! I would like to order:\n";
      msg += "• Item: " + meat + "\n";
      msg += "• Quantity: " + weight + "\n";
      msg += "• Cutting Style: " + style + "\n";
      msg += "• Ajman Area: " + area + "\n";
      if (name) msg += "• Name: " + name + "\n";
      if (notes) msg += "• Notes: " + notes + "\n";
      msg += "Please share today's fresh rate and delivery time.";
      openWhatsApp(msg);
    });
  }

  // BBQ & Dawat Party Meat Calculator (bbq-specials & guides)
  const calcBtn = document.getElementById("calcMeatBtn");
  if (calcBtn) {
    const runCalc = function () {
      const guests = Math.max(2, parseInt(document.getElementById("calcGuests")?.value || "10", 10));
      const style = document.getElementById("calcStyle")?.value || "mixed";
      const resultEl = document.getElementById("calcResult");
      if (!resultEl) return;

      let summary = "";
      let waText = "Assalam-o-Alaikum Butcher Spice Ajman! Planning a gathering for " + guests + " guests. Please share today's rate for:\n";

      if (style === "bbq") {
        const tikkaKg = (guests * 0.22).toFixed(1);
        const kababKg = (guests * 0.16).toFixed(1);
        const chopsKg = (guests * 0.14).toFixed(1);
        summary = "<strong>Recommended BBQ Order for " + guests + " Guests:</strong><br>" +
          "• Boneless Chicken Thighs (Malai / Tikka Boti): <strong>" + tikkaKg + " kg</strong><br>" +
          "• Seekh Kabab Mince (80/20 fat ratio): <strong>" + kababKg + " kg</strong><br>" +
          "• Mutton Chaamp (BBQ Chops): <strong>" + chopsKg + " kg</strong>";
        waText += "• Boneless Chicken Thighs (Tikka): " + tikkaKg + " kg\n• Seekh Kabab Mince (80/20): " + kababKg + " kg\n• Mutton Chaamp: " + chopsKg + " kg";
      } else if (style === "biryani") {
        const mainKg = (guests * 0.28).toFixed(1);
        const starterKg = (guests * 0.12).toFixed(1);
        summary = "<strong>Recommended Biryani + Starter Order for " + guests + " Guests:</strong><br>" +
          "• Mutton or Beef Biryani Cut (large bone-in): <strong>" + mainKg + " kg</strong><br>" +
          "• Chicken Tikka / Shami Kabab Meat: <strong>" + starterKg + " kg</strong>";
        waText += "• Mutton/Beef Biryani Cut: " + mainKg + " kg\n• Starter Meat (Chicken/Kabab): " + starterKg + " kg";
      } else {
        const muttonKg = (guests * 0.20).toFixed(1);
        const chickenKg = (guests * 0.22).toFixed(1);
        const kababKg = (guests * 0.12).toFixed(1);
        summary = "<strong>Balanced Desi Dawat Order for " + guests + " Guests:</strong><br>" +
          "• Mutton Karahi / Qorma Cut (Dasti + Mix): <strong>" + muttonKg + " kg</strong><br>" +
          "• Chicken Biryani / Curry Cut: <strong>" + chickenKg + " kg</strong><br>" +
          "• Beef Seekh / Shami Kabab Mince: <strong>" + kababKg + " kg</strong>";
        waText += "• Mutton Karahi/Qorma Cut: " + muttonKg + " kg\n• Chicken Biryani/Curry Cut: " + chickenKg + " kg\n• Beef Kabab Mince: " + kababKg + " kg";
      }

      resultEl.innerHTML = summary +
        '<div style="margin-top:0.85rem;"><a class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener" href="https://wa.me/' +
        WA_NUMBER + '?text=' + encodeURIComponent(waText) + '">Send This Estimate on WhatsApp</a></div>';
      resultEl.style.display = "block";
    };
    calcBtn.addEventListener("click", runCalc);
    runCalc();
  }

  // Filter buttons for Cut Cards / Guides
  const filterBtns = document.querySelectorAll(".filter-btn");
  if (filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        const cat = btn.getAttribute("data-filter");
        document.querySelectorAll("[data-category]").forEach(function (card) {
          const c = card.getAttribute("data-category");
          card.style.display = (cat === "all" || c === cat) ? "" : "none";
        });
      });
    });
  }

  // Ajman Delivery Area Quick Search
  const areaInput = document.getElementById("areaSearchInput");
  if (areaInput) {
    areaInput.addEventListener("input", function () {
      const q = areaInput.value.trim().toLowerCase();
      let shown = 0;
      document.querySelectorAll(".area-card").forEach(function (el) {
        const txt = el.textContent.toLowerCase();
        const match = !q || txt.includes(q);
        el.style.display = match ? "" : "none";
        if (match) shown++;
      });
      const msgEl = document.getElementById("areaSearchMsg");
      if (msgEl) {
        msgEl.textContent = shown === 0
          ? "Area not listed? Message us on WhatsApp (+971 56 311 9616) — we confirm nearby Ajman & border areas directly!"
          : "";
      }
    });
  }
})();
