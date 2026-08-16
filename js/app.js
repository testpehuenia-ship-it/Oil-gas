/**
 * adnqn Oil&Gas - APPLICATION CORE
 * Fast SPA Routing, Equipment Catalog, NovaTree AI Simulator & Geo Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  initRouter();
  initHeroSlider();
  initEquipmentCatalog();
  initNovaTreeSimulator();
  initContactForm();
  initHeaderScroll();
  initMobileDrawer();
  initGeoMapTabs();
}

/* ==========================================================================
   1. SPA ROUTING & NAVIGATION
   ========================================================================== */
const routes = ['inicio', 'la-empresa', 'equipos', 'meyer', 'fet', 'nova-tree', 'servicios', 'contacto'];

function initRouter() {
  // Handle click on all internal navigation links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetHash = link.getAttribute('href').substring(1);
      if (routes.includes(targetHash) || targetHash.startsWith('cat-')) {
        e.preventDefault();
        navigateTo(targetHash);
      }
    });
  });

  // Handle hash change from browser buttons (Back / Forward)
  window.addEventListener('hashchange', () => {
    const currentHash = window.location.hash.substring(1) || 'inicio';
    showView(currentHash);
  });

  // Initial load
  const initialHash = window.location.hash.substring(1) || 'inicio';
  showView(initialHash);
}

function navigateTo(hash) {
  if (hash === 'meyer') hash = 'equipos';

  if (hash.startsWith('cat-')) {
    const cat = hash.replace('cat-', '');
    window.location.hash = 'equipos';
    showView('equipos');
    filterProducts(cat);
    return;
  }

  window.location.hash = hash;
  showView(hash);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showView(viewId) {
  if (viewId === 'meyer') viewId = 'equipos';
  if (!routes.includes(viewId)) {
    viewId = 'inicio';
  }

  // Update sections visibility
  document.querySelectorAll('.view-section').forEach(section => {
    if (section.id === `view-${viewId}`) {
      section.classList.add('active-view');
      // Re-trigger banner entrance animations
      const heroContent = section.querySelector('.page-hero-content');
      if (heroContent) {
        heroContent.style.animation = 'none';
        void heroContent.offsetHeight; // Trigger reflow
        heroContent.style.animation = '';
      }
    } else {
      section.classList.remove('active-view');
    }
  });

  // Update active nav links
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === `#${viewId}` || (viewId === 'inicio' && href === '#inicio') || (viewId === 'equipos' && (href === '#equipos' || href === '#meyer'))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Close mobile drawer if open
  closeMobileDrawer();

  // Update document title for SEO & context
  updatePageTitle(viewId);
}

function updatePageTitle(viewId) {
  const titles = {
    'inicio': 'adnqn Oil&Gas | Soluciones Líderes en Petróleo y Gas',
    'la-empresa': 'La Empresa | adnqn Oil&Gas - Villa Pehuenia & Neuquén',
    'equipos': 'Equipos de Fractura & Estimulación | adnqn Oil&Gas',
    'meyer': 'Equipos de Fractura & Estimulación | adnqn Oil&Gas',
    'fet': 'FET (Forum Energy Technologies) | Componentes y Válvulas Petroleras',
    'nova-tree': 'NovaTree AI | Optimización Costo-Beneficio de Pescas, Workover y Pulling',
    'servicios': 'Servicios en Neuquén | Patagonia 360 & Taller Operativo Vaca Muerta',
    'contacto': 'Contacto & Cotizaciones | adnqn Oil&Gas'
  };
  document.title = titles[viewId] || titles['inicio'];
}

/* ==========================================================================
   2. EQUIPMENT CATALOG & MODAL (CONSTRUCTION)
   ========================================================================== */
const equipmentProducts = [
  {
    id: 'closing-units',
    name: 'Closing Units',
    category: 'actuadores',
    catLabel: 'Actuadores Hidráulicos',
    image: 'assets/images/productos/meyer/actuadores-hidraulicos/closing-units.png',
    desc: 'Unidades de cierre hidráulico diseñadas a medida para control de pozos y prevención de reventones en operaciones de alta exigencia.',
    fullDesc: 'Las Closing Units ofrecen máxima confiabilidad y respuesta inmediata para sistemas de actuación de válvulas en locación. Permiten a nuestro equipo de ingenieros trabajar junto a usted para diseñar unidades personalizadas que se adapten a sus requerimientos operacionales específicos.',
    specs: {
      'Capacidad de Presión': 'Hasta 15,000 PSI',
      'Configuración': 'Manual, Neumática y Electro-Hidráulica',
      'Norma de Fabricación': 'API 16D & ASME Sec. VIII',
      'Aplicación': 'Frac Stack, BOP y Cabezales de Pozo'
    }
  },
  {
    id: 'secure-access-lockout',
    name: 'SecureAccess Lockout System',
    category: 'actuadores',
    catLabel: 'Actuadores Hidráulicos',
    image: 'assets/images/productos/meyer/actuadores-hidraulicos/secure-access-lockout.png',
    desc: 'Sistema de bloqueo y seguridad que permite un acceso remoto confiable y aislamiento seguro durante maniobras de pozo.',
    fullDesc: 'El Secure Access Lockout System habilita a las cuadrillas a aislar de manera segura las líneas de fractura y válvulas de alta presión, eliminando el riesgo de accionamiento accidental y garantizando la integridad del personal operativo.',
    specs: {
      'Tipo de Bloqueo': 'Mecánico / Hidráulico positivo',
      'Certificación': 'OSHA LOTO compliant & API 6A',
      'Compatibilidad': 'Válvulas esféricas y compuertas de 2" a 7"',
      'Uso': 'Fractura hidráulica y wireline'
    }
  },
  {
    id: 'valve-skid',
    name: 'Valve Skid',
    category: 'actuadores',
    catLabel: 'Actuadores Hidráulicos',
    image: 'assets/images/productos/meyer/actuadores-hidraulicos/valve_skid.png',
    desc: 'Skids de válvulas compactos y modulares para optimizar la distribución de fluidos y control en locación de fractura.',
    fullDesc: 'Los Valve Skids proporcionan un tendido ordenado, menor cantidad de conexiones y reducción crítica de tiempos muertos (NPT) en yacimientos no convencionales de Vaca Muerta.',
    specs: {
      'Líneas de Presión': '15,000 PSI WP',
      'Estructura': 'Skid con cáncamos de izaje certificados',
      'Control': 'Panel centralizado de maniobras',
      'Mantenimiento': 'Válvulas de fácil desarme en campo'
    }
  },
  {
    id: 'grease-flowmeter',
    name: 'Grease FlowMeter v3',
    category: 'engrasadoras',
    catLabel: 'Engrasadoras & SPYDER™',
    image: 'assets/images/productos/meyer/engrasadoras/grease-flowmeter.png',
    desc: 'Medición precisa del volumen y caudal de grasa inyectada en sellos de válvulas sometidas a alta presión.',
    fullDesc: 'Los caudalímetros de lubricación están diseñados para medir con exactitud el volumen de grasa suministrado a cada válvula de fractura, optimizando el consumo y asegurando un sellado perfecto.',
    specs: {
      'Rango de Medición': '0.1 a 15 gal/min',
      'Salida de Señal': 'Digital 4-20mA / Modbus RS485',
      'Presión Máxima': '20,000 PSI',
      'Pantalla': 'LCD retroiluminada de alta visibilidad'
    }
  },
  {
    id: 'highflow-grease',
    name: 'HighFlow Grease Unit',
    category: 'engrasadoras',
    catLabel: 'Engrasadoras & SPYDER™',
    image: 'assets/images/productos/meyer/engrasadoras/highflow-grease.png',
    desc: 'Unidad de engrase de alto caudal líder en la industria, diseñada para operaciones continuas y múltiples etapas de fractura.',
    fullDesc: 'La High Flow Grease Unit entrega el mayor caudal de grasa sintética o pesada con presión constante, ideal para el engrase rápido de válvulas entre fracturas continuas (zipper frac).',
    specs: {
      'Capacidad del Tanque': '120 a 500 Galones',
      'Bomba Principal': 'Hidráulica de alta relación de presión',
      'Temperatura Operativa': '-20°C a +55°C',
      'Chasis': 'Tráiler para pozo o skid petrolero'
    }
  },
  {
    id: 'standard-greasing',
    name: 'Standard Greasing Unit',
    category: 'engrasadoras',
    catLabel: 'Engrasadoras & SPYDER™',
    image: 'assets/images/productos/meyer/engrasadoras/standard-greasing.png',
    desc: 'Unidad estándar de engrase versátil y de fácil movilidad para mantenimiento rutinario y preventivo en yacimiento.',
    fullDesc: 'Diseñada para brindar movilidad y simplicidad de operación, permitiendo al operador inyectar lubricante en válvulas, lubricadores de wireline y cabezales con mínimo esfuerzo.',
    specs: {
      'Presión de Trabajo': 'Hasta 15,000 PSI',
      'Accionamiento': 'Neumático / Hidráulico',
      'Mangueras': 'Líneas termoplásticas de ultra alta presión',
      'Movilidad': 'Ruedas todo terreno y manillar ergonómico'
    }
  },
  {
    id: 'spyder-multistation',
    name: 'SPYDER™ Multi-Station Greasing Manifold',
    category: 'engrasadoras',
    catLabel: 'Engrasadoras & SPYDER™',
    image: 'assets/images/productos/meyer/engrasadoras/spyder-multistation-greasing-manifold.png',
    desc: 'Manifold de engrase multiestación que permite lubricar múltiples válvulas simultáneamente desde un punto seguro.',
    fullDesc: 'Permite que una sola unidad de engrase atienda hasta 12 o más válvulas en el set de fractura, reduciendo la presencia humana en la zona roja (Red Zone) durante las operaciones.',
    specs: {
      'Estaciones': '4 a 12 puertos independientes',
      'Válvulas de Aislamiento': 'Aguja de alta presión 20K PSI',
      'Manómetros': 'Glicerina de alta precisión por estación',
      'Montaje': 'Marco tubular con deflectores protectores'
    }
  },
  {
    id: 'spyder-gen3',
    name: 'SPYDER™ GEN3 Greasing Manifold',
    category: 'engrasadoras',
    catLabel: 'Engrasadoras & SPYDER™',
    image: 'assets/images/productos/meyer/engrasadoras/spyder-gen3-greasing-manifold.png',
    desc: 'El manifold de engrase más inteligente del mercado con telemetría integrada y monitoreo digital en tiempo real.',
    fullDesc: 'La 3ª generación del SPYDER™ Manifold incorpora sensores de presión digitales por línea, registro de volumen automático y conectividad con la cabina de control de fractura (Data Van).',
    specs: {
      'Conectividad': 'Ethernet / Wi-Fi Industrial / Modbus',
      'Detección de Fugas': 'Algoritmo predictivo en línea',
      'Protección': 'IP67 a prueba de explosión (Class I Div 1)',
      'Registro de Datos': 'Historial de inyección exportable en CSV'
    }
  },
  {
    id: 'spyder-25',
    name: 'SPYDER 2.5 Semi-Automated Grease Controller',
    category: 'engrasadoras',
    catLabel: 'Engrasadoras & SPYDER™',
    image: 'assets/images/productos/meyer/engrasadoras/spyder-25-semi-automated-grease-controller.png',
    desc: 'Controlador semiautomatizado para dosificación precisa y ciclos de lubricación programados.',
    fullDesc: 'Automatiza la secuencia de apertura, inyección de grasa y alivio de presión en cada válvula, evitando la sobrepresurización y prolongando la vida útil de los sellos mecánicos.',
    specs: {
      'Modo de Operación': 'Automático por temporizador o manual',
      'Alimentación': '24V DC / Batería recargable solar',
      'Válvulas Soportadas': 'Hasta 8 circuitos simultáneos',
      'Seguridad': 'Parada de emergencia y corte por sobrepresión'
    }
  },
  {
    id: 'flushing-unit',
    name: 'Flushing Hydrostatic Units',
    category: 'pruebas',
    catLabel: 'Pruebas Hidráulicas & Lavado',
    image: 'assets/images/productos/meyer/pruebas-hidraulicas/flushing-unit.png',
    desc: 'Unidades de lavado y circulación de fluidos a alta presión para desarenado y limpieza profunda de líneas y válvulas.',
    fullDesc: 'Desarrolladas para asegurar la remoción de sólidos abrasivos y arena residual en válvulas y manifolds luego de etapas continuas de bombeo de fractura.',
    specs: {
      'Caudal de Lavado': 'Hasta 45 GPM',
      'Filtración': 'Doble etapa con malla inoxidable lavable',
      'Presión Máxima': '10,000 PSI',
      'Estructura': 'Skid galvanizado en caliente anticorrosivo'
    }
  },
  {
    id: 'hydrostatic-tester',
    name: 'Hydrostatic Pressure Test Unit',
    category: 'pruebas',
    catLabel: 'Pruebas Hidráulicas & Lavado',
    image: 'assets/images/productos/meyer/pruebas-hidraulicas/hydrostatic-tester.png',
    desc: 'Bancos de prueba de presión hidrostática móviles para certificar estanqueidad de tubulares y manifolds en locación.',
    fullDesc: 'Permite realizar pruebas de presión in-situ con registro gráfico digital de hermeticidad antes de iniciar maniobras de bombeo a alta presión.',
    specs: {
      'Rango de Presión': 'Hasta 30,000 PSI',
      'Registro de Carta': 'Digital con exportación a PDF certificado',
      'Válvulas de Seguridad': 'Doble disco de ruptura calibrado',
      'Alimentación': 'Motor diésel insonorizado o electrohidráulico'
    }
  },
  {
    id: 'mobile-test-trailer',
    name: 'Mobile Hydrostatic Test Trailer',
    category: 'pruebas',
    catLabel: 'Pruebas Hidráulicas & Lavado',
    image: 'assets/images/productos/meyer/pruebas-hidraulicas/mobile-test-trailer.png',
    desc: 'Unidad de testeo móvil sobre tráiler con cabina climatizada para operadores y ensayos certificados en yacimiento.',
    fullDesc: 'Solución integral sobre ruedas para certificar preventores (BOP), lubricadores y árboles de fractura directamente en pozo.',
    specs: {
      'Capacidad del Tráiler': 'Doble eje reforzado homologado',
      'Cabina': 'Insonorizada con vidrio blindado de seguridad',
      'Sensores': 'Transductores de presión con calibración NIST',
      'Autonomía': 'Generador diésel integrado de 15 kVA'
    }
  }
];

function initEquipmentCatalog() {
  renderProducts(equipmentProducts);

  // Setup filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      filterProducts(filter);
    });
  });

  // Setup modal close button
  const closeBtn = document.getElementById('modal-close-btn');
  const modal = document.getElementById('product-modal');
  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('open');
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
      }
    });
  }
}

function filterProducts(category) {
  if (category === 'all') {
    renderProducts(equipmentProducts);
  } else {
    const filtered = equipmentProducts.filter(p => p.category === category);
    renderProducts(filtered);
  }
}

function renderProducts(items) {
  const container = document.getElementById('products-catalog-grid');
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = '<p class="text-secondary" style="grid-column: 1/-1; text-align: center; padding: 2rem;">No se encontraron equipos en esta categoría.</p>';
    return;
  }

  container.innerHTML = items.map(p => `
    <div class="product-card">
      <div class="product-img-wrapper">
        <span class="product-cat-tag">${p.catLabel}</span>
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="product-card-body">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-card-footer">
          <button class="btn-details" onclick="openProductModal('${p.id}')">
            <span>Ver Ficha Técnica</span>
            <i class="fa-solid fa-arrow-right"></i>
          </button>
          <button class="btn btn-sm btn-outline" onclick="quoteProduct('${p.name}')">
            <i class="fa-solid fa-file-invoice"></i> Cotizar
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

window.openProductModal = function(productId) {
  const product = equipmentProducts.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('product-modal');
  const modalImg = document.getElementById('modal-img');
  const modalCat = document.getElementById('modal-cat');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalSpecs = document.getElementById('modal-specs');
  const modalWaBtn = document.getElementById('modal-btn-wa');
  const modalQuoteBtn = document.getElementById('modal-btn-quote');

  modalImg.src = product.image;
  modalImg.alt = product.name;
  modalCat.textContent = product.catLabel;
  modalTitle.textContent = product.name;
  modalDesc.textContent = product.fullDesc;

  // Render specs
  modalSpecs.innerHTML = Object.entries(product.specs).map(([key, val]) => `
    <div class="modal-spec-item">
      <span>${key}</span>
      <span>${val}</span>
    </div>
  `).join('');

  // Setup WhatsApp prefilled link
  const waMsg = encodeURIComponent(`Hola adnqn Oil&Gas, me interesa cotizar el equipo: ${product.name}.`);
  modalWaBtn.href = `https://wa.me/5492942661000?text=${waMsg}`;

  // Setup Quotation button
  modalQuoteBtn.onclick = () => {
    modal.classList.remove('open');
    navigateTo('contacto');
    prefillContactForm(`Consulta por equipo: ${product.name}`);
  };

  modal.classList.add('open');
};

window.quoteProduct = function(productName) {
  navigateTo('contacto');
  prefillContactForm(`Cotización de equipo: ${productName}`);
};

function prefillContactForm(message) {
  const reqType = document.getElementById('form-requirement');
  const msgField = document.getElementById('form-message');
  if (reqType) reqType.value = 'equipos';
  if (msgField) {
    msgField.value = message;
    msgField.focus();
  }
}

/* ==========================================================================
   3. NOVATREE AI SIMULATOR
   ========================================================================== */
function initNovaTreeSimulator() {
  const simBtn = document.getElementById('btn-run-simulation');
  if (!simBtn) return;

  simBtn.addEventListener('click', runSimulation);

  // Auto calculate on input changes
  const inputs = ['sim-operation', 'sim-depth', 'sim-rig-days', 'sim-rig-rate', 'sim-risk'];
  inputs.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', runSimulation);
  });

  // Run initial simulation
  runSimulation();
}

function runSimulation() {
  const opType = document.getElementById('sim-operation')?.value || 'fishing';
  const depth = parseFloat(document.getElementById('sim-depth')?.value || 3200);
  const days = parseFloat(document.getElementById('sim-rig-days')?.value || 6);
  const dayRate = parseFloat(document.getElementById('sim-rig-rate')?.value || 25000);
  const risk = document.getElementById('sim-risk')?.value || 'medium';

  // AI Algorithmic calculations
  let baseSuccess = opType === 'fishing' ? 78 : (opType === 'workover' ? 88 : 94);
  
  if (depth > 4000) baseSuccess -= 8;
  else if (depth > 3000) baseSuccess -= 4;

  if (risk === 'high') baseSuccess -= 15;
  if (risk === 'low') baseSuccess += 6;

  baseSuccess = Math.min(Math.max(baseSuccess, 22), 98);

  const directRigCost = days * dayRate;
  const toolingAndServices = directRigCost * 0.45;
  const totalCost = directRigCost + toolingAndServices;

  // Estimated Production Value to recover
  const estimatedWellValue = totalCost * (opType === 'fishing' ? 3.8 : 4.5);
  const expectedNPV = (estimatedWellValue * (baseSuccess / 100)) - totalCost;
  const costBenefitRatio = (expectedNPV / totalCost).toFixed(2);
  const projectedSavings = Math.round(totalCost * 0.32);

  // Update UI with animated numbers
  animateNumber('res-prob', baseSuccess, '%');
  animateCurrency('res-cost', Math.round(totalCost));
  document.getElementById('res-ratio').textContent = `${costBenefitRatio}x`;
  animateCurrency('res-savings', projectedSavings);

  // Recommendation Badge
  const badgeEl = document.getElementById('res-recommendation');
  if (badgeEl) {
    if (baseSuccess >= 70 && costBenefitRatio >= 1.5) {
      badgeEl.className = 'sim-badge-decision';
      badgeEl.style.background = 'rgba(16, 185, 129, 0.12)';
      badgeEl.style.color = '#059669';
      badgeEl.style.border = '1.5px solid #10b981';
      badgeEl.innerHTML = '<i class="fa-solid fa-circle-check"></i> Proceder con Intervención (Óptimo Rendimiento)';
    } else if (baseSuccess >= 45) {
      badgeEl.className = 'sim-badge-decision';
      badgeEl.style.background = 'rgba(245, 158, 11, 0.12)';
      badgeEl.style.color = '#d97706';
      badgeEl.style.border = '1.5px solid #f59e0b';
      badgeEl.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Reevaluar Escenario (Simular Herramientas B)';
    } else {
      badgeEl.className = 'sim-badge-decision';
      badgeEl.style.background = 'rgba(239, 68, 68, 0.12)';
      badgeEl.style.color = '#dc2626';
      badgeEl.style.border = '1.5px solid #ef4444';
      badgeEl.innerHTML = '<i class="fa-solid fa-ban"></i> Alto Riesgo Económico (Recomienda Abandono Precoz)';
    }
  }

  // Render or Update Live Chart.js
  updateSimulationChart(totalCost, projectedSavings, Math.round(expectedNPV));
}

let simChartInstance = null;
function updateSimulationChart(cost, savings, npv) {
  const canvas = document.getElementById('sim-chart');
  if (!canvas || typeof Chart === 'undefined') return;

  const ctx = canvas.getContext('2d');
  const positiveNPV = Math.max(npv, 0);

  if (simChartInstance) {
    simChartInstance.data.datasets[0].data = [cost, savings, positiveNPV];
    simChartInstance.update();
    return;
  }

  simChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Costo Inversión', 'Ahorro Potencial', 'VAN / Beneficio'],
      datasets: [{
        label: 'Métricas Económicas (USD)',
        data: [cost, savings, positiveNPV],
        backgroundColor: [
          'rgba(2, 132, 199, 0.75)',
          'rgba(16, 185, 129, 0.85)',
          'rgba(5, 150, 105, 0.95)'
        ],
        borderColor: [
          '#0284c7',
          '#10b981',
          '#059669'
        ],
        borderWidth: 1.5,
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function(context) {
              return ` USD $${context.raw.toLocaleString()}`;
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(0, 0, 0, 0.05)' },
          ticks: {
            callback: function(value) {
              return '$' + (value / 1000) + 'k';
            },
            font: { size: 10 }
          }
        },
        x: {
          grid: { display: false },
          ticks: { font: { size: 11, weight: '600' } }
        }
      }
    }
  });
}

function animateNumber(elementId, target, suffix = '') {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.textContent = `${target}${suffix}`;
}

function animateCurrency(elementId, amount) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.textContent = `$${amount.toLocaleString('en-US')} USD`;
}

/* ==========================================================================
   4. CONTACT FORM & INTERACTIVE RFQ
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const alertBox = document.getElementById('form-alert');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name')?.value || '';
    const company = document.getElementById('form-company')?.value || '';
    const email = document.getElementById('form-email')?.value || '';
    const phone = document.getElementById('form-phone')?.value || '';
    const requirement = document.getElementById('form-requirement')?.value || '';
    const basin = document.getElementById('form-basin')?.value || '';
    const message = document.getElementById('form-message')?.value || '';

    // Show simulated success message with instant feedback
    if (alertBox) {
      alertBox.className = 'form-alert success';
      alertBox.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        <strong>¡Consulta enviada con éxito!</strong> El equipo técnico de adnqn Oil&Gas te responderá a la brevedad a <u>${email}</u>.
      `;
    }

    // Also offer direct WhatsApp quick link
    const waText = encodeURIComponent(
      `*Consulta desde Web adnqn Oil&Gas*\n` +
      `*Nombre:* ${name}\n` +
      `*Empresa:* ${company}\n` +
      `*Email:* ${email}\n` +
      `*Tel:* ${phone}\n` +
      `*Requerimiento:* ${requirement}\n` +
      `*Yacimiento/Cuenca:* ${basin}\n` +
      `*Mensaje:* ${message}`
    );

    // Reset form after short delay
    setTimeout(() => {
      form.reset();
    }, 4000);
  });
}

/* ==========================================================================
   5. HEADER SCROLL & MOBILE DRAWER
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });
}

function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const closeBtn = document.getElementById('mobile-close-btn');
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('drawer-overlay');

  if (toggleBtn && drawer && overlay) {
    toggleBtn.addEventListener('click', () => {
      drawer.classList.add('open');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    const closeHandler = () => {
      closeMobileDrawer();
    };

    if (closeBtn) closeBtn.addEventListener('click', closeHandler);
    overlay.addEventListener('click', closeHandler);
  }
}

function closeMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('drawer-overlay');
  if (drawer && overlay) {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* ==========================================================================
   6. GEO MAP TABS (VILLA PEHUENIA & NEUQUEN)
   ========================================================================== */
function initGeoMapTabs() {
  const tabPehuenia = document.getElementById('tab-geo-pehuenia');
  const tabNqn = document.getElementById('tab-geo-nqn');
  const mapFrame = document.getElementById('geo-map-frame');
  const mapAddress = document.getElementById('geo-map-address');

  if (!tabPehuenia || !tabNqn || !mapFrame) return;

  const pehueniaUrl = "https://www.openstreetmap.org/export/embed.html?bbox=-71.2100%2C-38.9000%2C-71.1500%2C-38.8600&layer=mapnik&marker=-38.8833%2C-71.1833";
  const nqnUrl = "https://www.openstreetmap.org/export/embed.html?bbox=-68.0850%2C-38.9600%2C-68.0350%2C-38.9300&layer=mapnik&marker=-38.9516%2C-68.0591";

  tabPehuenia.addEventListener('click', () => {
    tabPehuenia.classList.add('active');
    tabNqn.classList.remove('active');
    mapFrame.src = pehueniaUrl;
    if (mapAddress) mapAddress.textContent = "Sede Central: Villa Pehuenia, Provincia del Neuquén, Argentina";
  });

  tabNqn.addEventListener('click', () => {
    tabNqn.classList.add('active');
    tabPehuenia.classList.remove('active');
    mapFrame.src = nqnUrl;
    if (mapAddress) mapAddress.textContent = "Base Operativa & Taller: Parque Industrial Neuquén (Vaca Muerta), en alianza con Patagonia 360";
  });
}

/* ==========================================================================
   7. HERO SLIDER CONTROLLER (PCR ENERGY STYLE)
   ========================================================================== */
function initHeroSlider() {
  const slider = document.getElementById('hero-slider');
  if (!slider) return;

  const slides = slider.querySelectorAll('.hero-slide');
  const dots = slider.querySelectorAll('.hero-dot');
  const prevBtn = document.getElementById('hero-prev-btn');
  const nextBtn = document.getElementById('hero-next-btn');
  let currentSlide = 0;
  let slideInterval = null;
  const totalSlides = slides.length;

  function goToSlide(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;

    slides.forEach((slide, i) => {
      if (i === index) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    dots.forEach((dot, i) => {
      if (i === index) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

    currentSlide = index;
  }

  function startAutoPlay() {
    stopAutoPlay();
    slideInterval = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 6500);
  }

  function stopAutoPlay() {
    if (slideInterval) {
      clearInterval(slideInterval);
      slideInterval = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentSlide - 1);
      startAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentSlide + 1);
      startAutoPlay();
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goToSlide(i);
      startAutoPlay();
    });
  });

  // Pause on hover
  slider.addEventListener('mouseenter', stopAutoPlay);
  slider.addEventListener('mouseleave', startAutoPlay);

  // Start auto-rotator
  startAutoPlay();
}
