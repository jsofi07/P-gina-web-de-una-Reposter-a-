const TIENDA_WHATSAPP = "5215512345678";

const DANA_RECIPE = {
  title: "Receta Oficial: “Para Dana” (Sin Gluten, con Chocolate, Azúcar y Fresa)",
  subtitle: "Base tipo brownie fudge de almendra y cacao, chantilly de vainilla y fresas caramelizadas.",
  ingredients: [
    "180 g de chocolate oscuro 70% cacao (certificado sin gluten)",
    "110 g de mantequilla sin sal derretida",
    "140 g de azúcar mascabado o azúcar estándar de caña",
    "2 huevos grandes a temperatura ambiente",
    "85 g de harina de almendra fina (100% libre de gluten)",
    "25 g de cacao puro en polvo sin azúcar y 1 pizca de sal de mar",
    "200 ml de crema para batir fría + 2 cdas de azúcar glass y extracto de vainilla",
    "250 g de fresas frescas lavadas, cortadas en mitades y glaseadas con 1 cda de azúcar"
  ],
  steps: [
    "Precalienta el horno a 175 °C y forra un molde cuadrado de 20 cm con papel encerado.",
    "Derrite el chocolate oscuro junto con la mantequilla a baño María y deja entibiar 3 minutos.",
    "Bate los huevos con el azúcar hasta que espumen ligeramente; incorpora el chocolate tibio.",
    "Integra con movimientos envolventes la harina de almendra, el cacao en polvo y la pizca de sal.",
    "Hornea durante 22 a 25 minutos (el centro debe quedar húmedo tipo fudge) y deja enfriar por completo.",
    "Cubre con crema chantilly batida con azúcar y corona con las fresas frescas caramelizadas."
  ]
};

const PRODUCTS = [
  {
    id: "para-dana",
    name: "Para Dana",
    category: "dana",
    tag: "Sin Gluten · Especial Dana",
    isGf: true,
    price: 135,
    desc: "Brownie fudge de chocolate 70% con harina de almendra, azúcar de caña, crema chantilly y fresas frescas.",
    notes: "Elaborado en utensilios exclusivos sin gluten. Intenso sabor a cacao con dulzor equilibrado y fresas jugosas.",
    pairing: "Flat White de tueste medio o Espresso Cortado.",
    color: "#321B13",
    accent: "#B52B3B"
  },
  {
    id: "saint-honore",
    name: "Saint-Honoré Caramelo",
    category: "pasteles",
    tag: "Clásico de la Casa",
    isGf: false,
    price: 125,
    desc: "Base de hojaldre invertido, profiteroles bañados en caramelo ámbar y crema chiboust de vainilla.",
    notes: "Crujiente por fuera, cremoso por dentro con notas tostadas de caramelo artesanal.",
    pairing: "Americano de filtro o Cappuccino clásico.",
    color: "#C59B5F",
    accent: "#8F4A24"
  },
  {
    id: "opera-70",
    name: "Pastel Ópera 70%",
    category: "pasteles",
    tag: "Alta Pastelería",
    isGf: false,
    price: 120,
    desc: "Capas finas de bizcocho Joconde embebidas en espresso, crema de mantequilla al café y ganache oscuro.",
    notes: "Equilibrio perfecto entre el amargor elegante del cacao y nuestro café espresso.",
    pairing: "Espresso doble o Latte de vainilla.",
    color: "#2B1912",
    accent: "#D9B37C"
  },
  {
    id: "croissant-almendras",
    name: "Croissant de Almendras",
    category: "panaderia",
    tag: "Horneado Matinal",
    isGf: false,
    price: 78,
    desc: "Hojaldre de 27 capas con mantequilla francesa, relleno de frangipane tostado y láminas de almendra.",
    notes: "Tibia corteza dorada con interior suave y aromático.",
    pairing: "Café au Lait tradicional.",
    color: "#C88A4B",
    accent: "#F3DFC1"
  },
  {
    id: "cinnamon-roll",
    name: "Rol de Canela & Cardamomo",
    category: "panaderia",
    tag: "Favorito del Salón",
    isGf: false,
    price: 74,
    desc: "Masa brioche fermentada 24 horas con canela Ceylán, azúcar morena y glaseado ligero de queso crema.",
    notes: "Esponjoso, aromático y recién salido del horno cada mañana.",
    pairing: "Cold Brew con notas achocolatadas.",
    color: "#9E5834",
    accent: "#FFF9F0"
  },
  {
    id: "tiramisu-casa",
    name: "Tiramisú Maison Caramel",
    category: "pasteles",
    tag: "Receta Italiana",
    isGf: false,
    price: 118,
    desc: "Soletillas artesanales remojadas en espresso intenso, crema de mascarpone y cacao holandés espolvoreado.",
    notes: "Textura aérea con aroma profundo a café recién extraído.",
    pairing: "Macchiato o Té Negro Earl Grey.",
    color: "#5C3A28",
    accent: "#F5EAD8"
  },
  {
    id: "flat-white",
    name: "Flat White de Especialidad",
    category: "cafe",
    tag: "Barra de Café",
    isGf: true,
    price: 68,
    desc: "Doble carga de espresso de altura (notas a avellana y cacao) con microespuma sedosa de leche entera.",
    notes: "Tostado semanalmente en pequeños lotes para resaltar su dulzor natural.",
    pairing: "Ideal junto al postre “Para Dana” o un Croissant de Almendras.",
    color: "#6B422E",
    accent: "#FAF4EB"
  },
  {
    id: "mocha-vintage",
    name: "Mocha Antiguo con Cacao",
    category: "cafe",
    tag: "Barra de Café",
    isGf: true,
    price: 76,
    desc: "Chocolate oscuro derretido al momento, espresso recién extraído, leche vaporizada y crema batida.",
    notes: "Reconfortante y aterciopelado, sin saborizantes artificiales.",
    pairing: "Rol de Canela o Saint-Honoré.",
    color: "#3F2419",
    accent: "#E5D1B0"
  }
];

let cart = [];

function renderProductSvg(product) {
  if (product.category === "cafe") {
    return `
      <svg width="110" height="100" viewBox="0 0 110 100" fill="none">
        <ellipse cx="55" cy="84" rx="38" ry="8" fill="#E5D1B0"/>
        <path d="M76 42C85 42 89 48 89 54C89 60 84 65 76 65" stroke="#2E1D16" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M32 36H76V60C76 72 66 80 54 80C42 80 32 72 32 60V36Z" fill="#FFFBF4" stroke="#2E1D16" stroke-width="2"/>
        <ellipse cx="54" cy="36" rx="22" ry="6" fill="${product.color}"/>
        <circle cx="54" cy="36" r="6" fill="${product.accent}" opacity="0.8"/>
      </svg>
    `;
  }
  return `
    <svg width="120" height="100" viewBox="0 0 120 100" fill="none">
      <ellipse cx="60" cy="84" rx="44" ry="9" fill="#E5D1B0"/>
      <rect x="28" y="46" width="64" height="32" rx="7" fill="${product.color}" stroke="#2E1D16" stroke-width="1.8"/>
      <path d="M28 60H92" stroke="${product.accent}" stroke-width="4"/>
      <circle cx="48" cy="41" r="7" fill="${product.accent}"/>
      <circle cx="60" cy="39" r="8" fill="${product.accent}"/>
      <circle cx="72" cy="41" r="7" fill="${product.accent}"/>
    </svg>
  `;
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const activeFilter = document.querySelector(".pill.active")?.dataset.filter || "todos";
  const query = document.getElementById("searchInput").value.trim().toLowerCase();

  const filtered = PRODUCTS.filter((p) => {
    const matchesCat = activeFilter === "todos" || p.category === activeFilter;
    const matchesText =
      p.name.toLowerCase().includes(query) ||
      p.desc.toLowerCase().includes(query) ||
      p.tag.toLowerCase().includes(query);
    return matchesCat && matchesText;
  });

  if (!filtered.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--mocha);">No encontramos coincidencias con esa búsqueda. Prueba con "Dana", "fresa", "chocolate" o "café".</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card">
        <div>
          <div class="product-art">
            <span class="product-tag ${p.isGf ? "gf" : ""}">${p.tag}</span>
            ${renderProductSvg(p)}
          </div>
          <h3>${p.name}</h3>
          <p class="product-desc">${p.desc}</p>
        </div>
        <div class="product-footer">
          <span class="product-price">$${p.price} MXN</span>
          <div class="card-btns">
            <button class="btn-sm" type="button" onclick="openProductDetail('${p.id}')">Detalles</button>
            <button class="btn-sm add" type="button" onclick="addToCart('${p.id}')">+ Agregar</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function openProductDetail(id) {
  const p = PRODUCTS.find((item) => item.id === id);
  if (!p) return;

  const modal = document.getElementById("infoModal");
  const body = document.getElementById("modalBody");
  const extraRecipeBtn =
    p.id === "para-dana"
      ? `<button class="btn-outline" type="button" onclick="openDanaRecipe()">Ver Receta Completa</button>`
      : "";

  body.innerHTML = `
    <span class="badge-gf" style="margin-bottom:8px;">${p.tag}</span>
    <h2 id="modalTitle" style="font-size:2rem;margin-bottom:8px;">${p.name}</h2>
    <p style="margin-bottom:14px;color:var(--roast);">${p.desc}</p>
    <p style="margin-bottom:10px;"><strong>Notas de Cata:</strong> ${p.notes}</p>
    <p style="margin-bottom:20px;"><strong>Maridaje Sugerido:</strong> ${p.pairing}</p>
    <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
      <button class="btn-primary" type="button" onclick="addToCart('${p.id}'); closeModal();">
        Agregar a la Cajita ($${p.price} MXN)
      </button>
      ${extraRecipeBtn}
    </div>
  `;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function openDanaRecipe() {
  const modal = document.getElementById("infoModal");
  const body = document.getElementById("modalBody");
  body.innerHTML = `
    <span class="badge-gf">Cuaderno Secreto · Sin Gluten</span>
    <h2 id="modalTitle" style="font-size:1.85rem;margin:8px 0;">${DANA_RECIPE.title}</h2>
    <p style="color:var(--mocha);margin-bottom:14px;">${DANA_RECIPE.subtitle}</p>
    <h3 style="font-size:1.3rem;">Ingredientes</h3>
    <ul class="recipe-list">
      ${DANA_RECIPE.ingredients.map((i) => `<li>${i}</li>`).join("")}
    </ul>
    <h3 style="font-size:1.3rem;">Preparación Paso a Paso</h3>
    <ol class="recipe-list">
      ${DANA_RECIPE.steps.map((s) => `<li>${s}</li>`).join("")}
    </ol>
    <button class="btn-primary" type="button" onclick="addToCart('para-dana'); closeModal();">
      Pedir “Para Dana” ya horneado ($135 MXN)
    </button>
  `;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  const modal = document.getElementById("infoModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function addToCart(id, customItem = null) {
  if (customItem) {
    cart.push({ ...customItem, qty: 1 });
  } else {
    const existing = cart.find((item) => item.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      const prod = PRODUCTS.find((p) => p.id === id);
      if (prod) cart.push({ id: prod.id, name: prod.name, price: prod.price, qty: 1 });
    }
  }
  updateCartUI();
  openCart();
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const listEl = document.getElementById("cartItemsList");
  const totalEl = document.getElementById("cartTotal");
  const shipEl = document.getElementById("shippingNote");

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalMoney = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  countEl.textContent = totalItems;
  totalEl.textContent = `$${totalMoney} MXN`;

  if (totalMoney >= 450) {
    shipEl.textContent = "¡Tu pedido incluye envío artesanal sin costo!";
  } else {
    shipEl.textContent = `Agrega $${450 - totalMoney} MXN más para envío sin costo.`;
  }

  if (!cart.length) {
    listEl.innerHTML = `<p style="color:var(--mocha);text-align:center;margin-top:32px;">Tu cajita dulce aún está vacía.</p>`;
    return;
  }

  listEl.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <div style="font-size:0.84rem;color:var(--mocha);">$${item.price} MXN c/u</div>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn" type="button" onclick="changeQty(${idx}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" type="button" onclick="changeQty(${idx}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function openCart() {
  const drawer = document.getElementById("cartDrawer");
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  const drawer = document.getElementById("cartDrawer");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

/* Taller de Pasteles en Vivo */
function updateCakeBuilderPreview() {
  const sizeSelect = document.getElementById("cakeSize");
  const sponge = document.getElementById("cakeSponge").value;
  const filling = document.getElementById("cakeFilling").value;
  const frostingSelect = document.getElementById("cakeFrosting");
  const msg = document.getElementById("cakeMessage").value.trim() || "Maison Caramel";

  const price = Number(sizeSelect.value);
  const sizeLabel = sizeSelect.options[sizeSelect.selectedIndex].dataset.label;
  const frostingColor = frostingSelect.value;

  document.getElementById("builderPrice").textContent = `$${price}`;
  document.getElementById("cakeBodyShape").setAttribute("fill", frostingColor);
  document.getElementById("cakeTopShape").setAttribute("fill", frostingColor);
  document.getElementById("cakeTextPreview").textContent = msg;
  document.getElementById("builderSummary").textContent = `${sizeLabel} · ${sponge} · ${filling}`;
}

/* Chat de Pay (Único acceso mediante clic en la gatita) */
function getPayReply(text) {
  const q = text.toLowerCase();
  if (q.includes("dana") || q.includes("gluten") || q.includes("receta") || q.includes("fresa")) {
    return "Miau~ El postre estrella “Para Dana” ($135 MXN) es 100% sin gluten: lleva base húmeda tipo brownie fudge de chocolate 70% con harina de almendra y azúcar de caña, crema chantilly y fresas frescas caramelizadas. ¡Puedes ver su receta completa paso a paso en la sección Especial Dana!";
  }
  if (q.includes("cafe") || q.includes("café") || q.includes("maridaje") || q.includes("tomar")) {
    return "Para acompañar postres con chocolate intenso y fresas frescas, te recomiendo nuestro Flat White de especialidad ($68 MXN) o un Mocha Antiguo con cacao ($76 MXN).";
  }
  if (q.includes("favorito") || q.includes("recomienda") || q.includes("hoy")) {
    return "Hoy salieron calientitos el Croissant de Almendras ($78 MXN), el Saint-Honoré de Caramelo ($125 MXN) y nuestro favorito sin gluten: “Para Dana” ($135 MXN).";
  }
  return "¡Miau! Con gusto te ayudo a elegir entre nuestra vitrina de pasteles, el postre sin gluten “Para Dana” o nuestra barra de café artesanal.";
}

function appendChatMessage(text, sender) {
  const box = document.getElementById("payChatMessages");
  const div = document.createElement("div");
  div.className = `msg ${sender}`;
  div.innerHTML = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartUI();
  updateCakeBuilderPreview();

  document.getElementById("filterPills").addEventListener("click", (e) => {
    if (!e.target.classList.contains("pill")) return;
    document.querySelectorAll(".pill").forEach((b) => b.classList.remove("active"));
    e.target.classList.add("active");
    renderProducts();
  });

  document.getElementById("searchInput").addEventListener("input", renderProducts);

  document.getElementById("addDanaBtn").addEventListener("click", () => addToCart("para-dana"));
  document.getElementById("openDanaRecipeBtn").addEventListener("click", openDanaRecipe);

  document.getElementById("closeModalBtn").addEventListener("click", closeModal);
  document.getElementById("infoModal").addEventListener("click", (e) => {
    if (e.target.id === "infoModal") closeModal();
  });

  document.getElementById("openCartBtn").addEventListener("click", openCart);
  document.getElementById("closeCartBtn").addEventListener("click", closeCart);

  document.getElementById("checkoutWhatsappBtn").addEventListener("click", () => {
    if (!cart.length) return;
    const lines = cart.map((i) => `- ${i.qty}x ${i.name} ($${i.price * i.qty} MXN)`).join("%0A");
    const total = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
    const url = `https://wa.me/${TIENDA_WHATSAPP}?text=Hola%20Maison%20Caramel,%20quisiera%20pedir:%0A${lines}%0ATotal:%20$${total}%20MXN`;
    window.open(url, "_blank");
  });

  ["cakeSize", "cakeSponge", "cakeFilling", "cakeFrosting", "cakeMessage"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateCakeBuilderPreview);
  });

  document.getElementById("cakeBuilderForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const sizeSelect = document.getElementById("cakeSize");
    const price = Number(sizeSelect.value);
    const sizeLabel = sizeSelect.options[sizeSelect.selectedIndex].dataset.label;
    const sponge = document.getElementById("cakeSponge").value;
    const filling = document.getElementById("cakeFilling").value;
    const msg = document.getElementById("cakeMessage").value.trim();

    addToCart("custom", {
      id: `custom-${Date.now()}`,
      name: `Pastel Personalizado (${sizeLabel}, ${sponge}, ${filling}${msg ? `, "${msg}"` : ""})`,
      price
    });
  });

  // Único evento que abre el chat de Pay: tocar la gatita
  const payTrigger = document.getElementById("payCatTrigger");
  const payWindow = document.getElementById("payChatWindow");
  const closePayBtn = document.getElementById("closePayChatBtn");

  payTrigger.addEventListener("click", () => {
    const isOpen = payWindow.classList.toggle("open");
    payWindow.setAttribute("aria-hidden", String(!isOpen));
  });

  closePayBtn.addEventListener("click", () => {
    payWindow.classList.remove("open");
    payWindow.setAttribute("aria-hidden", "true");
  });

  document.getElementById("payQuickPrompts").addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") return;
    const prompt = e.target.dataset.prompt;
    appendChatMessage(prompt, "user");
    setTimeout(() => appendChatMessage(getPayReply(prompt), "bot"), 280);
  });

  document.getElementById("payChatForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("payChatInput");
    const val = input.value.trim();
    if (!val) return;
    appendChatMessage(val, "user");
    input.value = "";
    setTimeout(() => appendChatMessage(getPayReply(val), "bot"), 300);
  });
});