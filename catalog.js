const products = [
  {
    id: "kit-arrastre-428",
    name: "Kit de arrastre 428 para motocicleta",
    category: "motor-transmision",
    categoryLabel: "Motor y transmisión",
    price: 2800,
    image: "assets/photos/motorcycle-chain.jpg",
    imageAlt: "Detalle de cadena para motocicleta",
    description: "Cadena y piñones para reemplazar el conjunto de transmisión.",
    details: "Kit de arrastre de ejemplo con paso 428. Verifica el número de eslabones, los dientes de los piñones y la compatibilidad con el modelo de tu motocicleta."
  },
  {
    id: "bujia-moto-4t",
    name: "Bujía estándar para motor 4T",
    category: "motor-transmision",
    categoryLabel: "Motor y transmisión",
    price: 350,
    image: "assets/photos/spark-plug.jpg",
    imageAlt: "Bujías de motocicleta de varios electrodos",
    description: "Bujía de repuesto para motocicletas de cuatro tiempos.",
    details: "Bujía de ejemplo para motocicleta 4T. El grado térmico, alcance de rosca y separación deben coincidir con las especificaciones del fabricante."
  },
  {
    id: "aceite-moto-20w50",
    name: "Filtro de aceite para motocicleta",
    category: "motor-transmision",
    categoryLabel: "Motor y transmisión",
    price: 650,
    image: "assets/photos/motorcycle-oil-filter.jpg",
    imageAlt: "Filtro de aceite para motocicleta",
    description: "Filtro de repuesto para el mantenimiento periódico del motor.",
    details: "Filtro de aceite de ejemplo para motocicleta. Revisa el modelo, las dimensiones y el intervalo de cambio indicados por el fabricante."
  },
  {
    id: "filtro-aire-moto",
    name: "Filtro de aire para motocicleta",
    category: "motor-transmision",
    categoryLabel: "Motor y transmisión",
    price: 450,
    image: "assets/photos/motorcycle-air-filter.jpg",
    imageAlt: "Filtro de aire de espuma para motocicleta",
    description: "Repuesto de mantenimiento para el sistema de admisión.",
    details: "Filtro de aire de ejemplo. La forma y el montaje dependen del modelo y año de la motocicleta; compara la pieza con la original."
  },
  {
    id: "pastillas-freno-moto",
    name: "Pastillas de freno delanteras",
    category: "frenos-suspension",
    categoryLabel: "Frenos y suspensión",
    price: 550,
    image: "assets/photos/motorcycle-brake-pads.jpg",
    imageAlt: "Pastilla de freno de motocicleta",
    description: "Juego de pastillas para freno de disco delantero.",
    details: "Pastillas de freno de ejemplo para motocicleta. Compara la forma y el código de la pieza con la pinza instalada; un técnico debe revisar el sistema antes de circular."
  },
  {
    id: "zapata-freno-trasero",
    name: "Zapata de freno trasero",
    category: "frenos-suspension",
    categoryLabel: "Frenos y suspensión",
    price: 400,
    image: "assets/photos/motorcycle-drum-brake.jpg",
    imageAlt: "Componentes de un freno de tambor de motocicleta",
    description: "Repuesto de fricción para sistema de tambor trasero.",
    details: "Zapata de freno de ejemplo para sistemas de tambor. Confirma el diámetro y la forma del conjunto con la pieza original o el manual de servicio."
  },
  {
    id: "amortiguador-trasero",
    name: "Amortiguador trasero para motocicleta",
    category: "frenos-suspension",
    categoryLabel: "Frenos y suspensión",
    price: 2900,
    image: "assets/photos/motorcycle-shock.jpg",
    imageAlt: "Amortiguador trasero montado en una motocicleta",
    description: "Amortiguador de reemplazo para suspensión trasera.",
    details: "Amortiguador de ejemplo. Mide la distancia entre centros y revisa los anclajes y la carga recomendada para confirmar compatibilidad con tu motocicleta."
  },
  {
    id: "camara-moto-18",
    name: "Neumático para motocicleta aro 18",
    category: "ruedas-electricos",
    categoryLabel: "Ruedas y eléctricos",
    price: 650,
    image: "assets/photos/motorcycle-tires.jpg",
    imageAlt: "Neumáticos para motocicleta apilados",
    description: "Neumático de reemplazo para motocicleta aro 18.",
    details: "Neumático de ejemplo para aro 18. Confirma las medidas, el índice de carga y el tipo de uso recomendado para tu motocicleta."
  },
  {
    id: "bateria-moto-12v",
    name: "Batería para motocicleta 12 V",
    category: "ruedas-electricos",
    categoryLabel: "Ruedas y eléctricos",
    price: 2250,
    image: "assets/photos/motorcycle-battery.jpg",
    imageAlt: "Batería de 12 voltios para motocicleta",
    description: "Batería de reemplazo para sistema eléctrico de 12 voltios.",
    details: "Batería de 12 V de ejemplo. Comprueba dimensiones, polaridad, capacidad y tipo de terminales que requiere el modelo de tu motocicleta."
  },
  {
    id: "luces-led-moto",
    name: "Juego de luces LED para motocicleta",
    category: "ruedas-electricos",
    categoryLabel: "Ruedas y eléctricos",
    price: 850,
    image: "assets/photos/motorcycle-light.jpg",
    imageAlt: "Faro delantero encendido en una motocicleta",
    description: "Luces auxiliares LED de ejemplo para motocicleta.",
    details: "Juego de luces LED auxiliar de ejemplo. Confirma voltaje, consumo y normativa local; la instalación eléctrica debe realizarse correctamente para evitar daños."
  }
];

const money = new Intl.NumberFormat("es-DO", {
  style: "currency",
  currency: "DOP",
  maximumFractionDigits: 0
});
const root = document.body.dataset.pageRoot || "";
const cartKey = "motopiezas-cart";
const grid = document.querySelector("[data-product-grid]");

function productCard(product) {
  const productUrl = `${root}productos/${product.id}.html`;
  return `
    <div class="col-12 col-sm-6 col-xl-4 product-column" data-category="${product.category}" data-search="${product.name.toLowerCase()} ${product.categoryLabel.toLowerCase()}">
      <article class="product-card">
        <a class="product-art text-decoration-none" href="${productUrl}" aria-label="Ver ${product.name}">
          <img class="product-image" src="${root}${product.image}" alt="${product.imageAlt}" loading="lazy" decoding="async">
        </a>
        <div class="product-body">
          <p class="product-category">${product.categoryLabel}</p>
          <h3 class="product-name"><a class="text-decoration-none link-dark" href="${productUrl}">${product.name}</a></h3>
          <p class="product-description">${product.description}</p>
          <div class="product-card-bottom">
            <span class="product-price">${money.format(product.price)}<small>Precio de ejemplo</small></span>
            <div class="product-actions">
              <a class="btn btn-outline-success rounded-pill" href="${productUrl}">Detalles</a>
              <button class="btn btn-success rounded-pill" type="button" data-add-to-cart="${product.id}" aria-label="Agregar ${product.name} al carrito">+</button>
            </div>
          </div>
        </div>
      </article>
    </div>`;
}

function renderGrid(category) {
  if (!grid) return;
  const matches = products.filter((product) => category === "all" || product.category === category);
  grid.innerHTML = matches.map(productCard).join("");
}

function mountHeader() {
  const mount = document.querySelector("[data-site-header]");
  if (!mount) return;
  const home = root ? `${root}index.html` : "";
  const start = home || "#inicio";
  mount.innerHTML = `
    <header class="store-header">
      <nav class="navbar navbar-expand-lg container store-nav" aria-label="Navegación principal">
        <a class="store-brand" href="${start}"><span class="brand-mark" aria-hidden="true">⚙</span> MotoPiezas</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#storeNavigation" aria-controls="storeNavigation" aria-expanded="false" aria-label="Abrir navegación">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="storeNavigation">
          <div class="navbar-nav ms-auto align-items-lg-center">
            <a class="nav-link" href="${home ? `${home}#catalogo` : "#catalogo"}">Catálogo</a>
            <a class="nav-link" href="${root}categorias/motor-transmision.html">Motor y transmisión</a>
            <a class="nav-link" href="${root}categorias/frenos-suspension.html">Frenos y suspensión</a>
            <a class="nav-link" href="${root}categorias/ruedas-electricos.html">Ruedas y eléctricos</a>
            <button class="btn btn-success rounded-pill ms-lg-2" type="button" data-bs-toggle="modal" data-bs-target="#cartModal">
              Carrito <span class="badge rounded-pill bg-light text-success cart-badge ms-1" data-cart-count>0</span>
            </button>
          </div>
        </div>
      </nav>
    </header>`;
}

function mountFooter() {
  const mount = document.querySelector("[data-site-footer]");
  if (!mount) return;
  const home = root ? `${root}index.html` : "";
  mount.innerHTML = `
    <footer class="store-footer">
      <div class="container">
        <div class="d-flex flex-column flex-md-row justify-content-between gap-3">
          <div><a class="footer-brand text-decoration-none" href="${home || "#inicio"}">MotoPiezas</a><p class="mt-1">Repuestos para motocicletas · Catálogo de ejemplo</p></div>
          <p>Precios ilustrativos expresados en DOP.<br>Verifica compatibilidad, precio y disponibilidad antes de comprar.<br><a href="${root}creditos.html">Créditos y licencias de las fotos</a></p>
        </div>
        <div class="footer-location mt-4">
          <div>
            <p class="footer-heading">Universidad Tecnológica del Sur (UTESUR)</p>
            <p>Azua de Compostela, República Dominicana · <a href="https://www.google.com/maps/search/?api=1&amp;query=Universidad+Tecnologica+del+Sur+UTESUR+Azua+Republica+Dominicana" target="_blank" rel="noopener noreferrer">Ver ubicación en Google Maps</a></p>
          </div>
          <iframe title="Mapa de Google con la ubicación de UTESUR en Azua" src="https://maps.google.com/maps?q=Universidad%20Tecnol%C3%B3gica%20del%20Sur%20UTESUR%20Azua%20Rep%C3%BAblica%20Dominicana&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
        </div>
      </div>
    </footer>
    <div class="modal fade" id="cartModal" tabindex="-1" aria-labelledby="cartModalTitle" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 rounded-4">
          <div class="modal-header border-0 pb-0">
            <h2 class="modal-title fs-5 fw-bold" id="cartModalTitle">Tu carrito de repuestos</h2>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
          </div>
          <div class="modal-body" data-cart-items></div>
          <div class="modal-footer flex-column align-items-stretch border-0 pt-0">
            <div class="d-flex justify-content-between fw-bold"><span>Total de ejemplo</span><span data-cart-total>${money.format(0)}</span></div>
            <button class="btn btn-success rounded-pill" type="button" data-copy-order>Copiar lista del pedido</button>
            <p class="small text-secondary mb-0">No se procesa ningún pago. Copia la lista para consultar disponibilidad con la tienda.</p>
          </div>
        </div>
      </div>
    </div>
    <div class="toast-container position-fixed bottom-0 end-0 p-3" data-toast-container></div>`;
}

function readCart() {
  const saved = localStorage.getItem(cartKey);
  return saved ? JSON.parse(saved) : {};
}

function saveCart(cart) {
  localStorage.setItem(cartKey, JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const cart = readCart();
  const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach((badge) => {
    badge.textContent = String(count);
  });
  const items = Object.entries(cart)
    .map(([id, quantity]) => ({ product: products.find((item) => item.id === id), quantity }))
    .filter((entry) => entry.product);
  const total = items.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  const list = document.querySelector("[data-cart-items]");
  const totalNode = document.querySelector("[data-cart-total]");
  if (list) {
    list.innerHTML = items.length
      ? items.map(({ product, quantity }) => `
        <div class="cart-line">
          <div><p class="cart-line-title">${product.name}</p><span class="cart-line-price">${money.format(product.price)} c/u</span></div>
          <div class="d-flex align-items-center gap-2">
            <button class="btn btn-sm btn-outline-secondary rounded-circle" type="button" data-cart-change="${product.id}" data-change="-1" aria-label="Quitar una unidad de ${product.name}">−</button>
            <span class="cart-quantity">${quantity}</span>
            <button class="btn btn-sm btn-outline-secondary rounded-circle" type="button" data-cart-change="${product.id}" data-change="1" aria-label="Agregar una unidad de ${product.name}">+</button>
          </div>
        </div>`).join("")
      : '<p class="text-secondary mb-0">Tu carrito está vacío. Agrega un repuesto del catálogo.</p>';
  }
  if (totalNode) totalNode.textContent = money.format(total);
}

function showToast(message) {
  const container = document.querySelector("[data-toast-container]");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = "toast align-items-center text-bg-dark border-0";
  toast.setAttribute("role", "status");
  toast.innerHTML = `<div class="d-flex"><div class="toast-body"></div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Cerrar"></button></div>`;
  toast.querySelector(".toast-body").textContent = message;
  container.append(toast);
  const instance = new bootstrap.Toast(toast, { delay: 2200 });
  instance.show();
  toast.addEventListener("hidden.bs.toast", () => toast.remove());
}

function initSearchAndFilters() {
  if (!grid) return;
  let activeCategory = grid.dataset.category || "all";
  const search = document.querySelector("#product-search");
  const columns = () => [...grid.querySelectorAll(".product-column")];
  const filterProducts = () => {
    const query = search ? search.value.trim().toLowerCase() : "";
    let visible = 0;
    columns().forEach((column) => {
      const matchesCategory = activeCategory === "all" || column.dataset.category === activeCategory;
      const matchesQuery = column.dataset.search.includes(query);
      column.classList.toggle("d-none", !(matchesCategory && matchesQuery));
      if (matchesCategory && matchesQuery) visible += 1;
    });
    const empty = document.querySelector("[data-empty-state]");
    if (empty) empty.classList.toggle("d-none", visible > 0);
  };
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((item) => item.classList.toggle("active", item === button));
      filterProducts();
    });
  });
  if (search) search.addEventListener("input", filterProducts);
  filterProducts();
}

function renderProductDetail() {
  const mount = document.querySelector("[data-product-detail]");
  if (!mount) return;
  const product = products.find((item) => item.id === document.body.dataset.productPage);
  if (!product) {
    mount.innerHTML = '<div class="alert alert-warning">No encontramos este repuesto en el catálogo.</div>';
    return;
  }
  document.title = `${product.name} | MotoPiezas`;
  const categoryUrl = `${root}categorias/${product.category}.html`;
  mount.innerHTML = `
    <div class="row align-items-center g-4 g-lg-5">
      <div class="col-lg-5">
        <div class="product-detail-art"><img class="product-detail-image" src="${root}${product.image}" alt="${product.imageAlt}" decoding="async"></div>
      </div>
      <div class="col-lg-7">
        <p class="eyebrow"><a class="text-decoration-none" href="${categoryUrl}">${product.categoryLabel}</a></p>
        <h1 class="section-title">${product.name}</h1>
        <p class="detail-price">${money.format(product.price)} <span class="fs-6 fw-normal text-secondary">DOP</span></p>
        <p class="detail-description">${product.details}</p>
        <p class="small text-secondary">Precio de ejemplo; confirma compatibilidad y disponibilidad.</p>
        <button class="btn btn-success btn-lg rounded-pill px-4" type="button" data-add-to-cart="${product.id}">Agregar al carrito</button>
        <a class="btn btn-outline-success btn-lg rounded-pill px-4 ms-2" href="${categoryUrl}">Ver categoría</a>
      </div>
    </div>`;
}

function bindCartActions() {
  document.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-to-cart]");
    if (addButton) {
      const cart = readCart();
      const id = addButton.dataset.addToCart;
      cart[id] = (cart[id] || 0) + 1;
      saveCart(cart);
      showToast("Repuesto agregado al carrito.");
      return;
    }
    const changeButton = event.target.closest("[data-cart-change]");
    if (changeButton) {
      const cart = readCart();
      const id = changeButton.dataset.cartChange;
      cart[id] = (cart[id] || 0) + Number(changeButton.dataset.change);
      if (cart[id] <= 0) delete cart[id];
      saveCart(cart);
      return;
    }
    const copyButton = event.target.closest("[data-copy-order]");
    if (copyButton) {
      const cart = readCart();
      const lines = Object.entries(cart)
        .map(([id, quantity]) => {
          const product = products.find((item) => item.id === id);
          return product ? `${quantity} x ${product.name} - ${money.format(product.price * quantity)}` : "";
        })
        .filter(Boolean);
      if (!lines.length) {
        showToast("Agrega un repuesto antes de copiar tu pedido.");
        return;
      }
      const total = Object.entries(cart).reduce((sum, [id, quantity]) => {
        const product = products.find((item) => item.id === id);
        return sum + (product ? product.price * quantity : 0);
      }, 0);
      const order = `Consulta de repuestos - MotoPiezas\n${lines.join("\n")}\nTotal de ejemplo: ${money.format(total)} DOP`;
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        showToast("La copia no está disponible en este navegador. Revisa los repuestos en el carrito.");
        return;
      }
      navigator.clipboard.writeText(order)
        .then(() => showToast("Lista copiada. Ya puedes pegarla en tu mensaje."))
        .catch(() => showToast("No se pudo copiar la lista. Revisa los repuestos en el carrito."));
    }
  });
}

mountHeader();
mountFooter();
renderProductDetail();
if (grid) renderGrid(grid.dataset.category || "all");
initSearchAndFilters();
renderCart();
bindCartActions();
