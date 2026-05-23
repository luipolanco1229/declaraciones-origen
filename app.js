/*
  app.js
  ------
  Main application logic for the interactive Leaflet map.
  This script loads the GeoJSON layer, renders countries, and handles
  user interaction with country selection and option details.
*/

const mapElement = document.getElementById('map');
let map = null;
if (mapElement) {
  map = L.map(mapElement, {
    minZoom: 2,
    maxZoom: 6,
    zoomSnap: 0.5
  }).setView([20, 0], 2);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19
  }).addTo(map);
}

const countryTitle = document.getElementById('country-title');
const countryDescription = document.getElementById('country-description');
const countryOptions = document.getElementById('country-options');
const optionDetails = document.getElementById('option-details');

let selectedCountryLayer = null;

const geojsonUrl = 'countries.geojson';
const PDF_STORAGE_KEY = 'pdfHotspots_v1';
let currentPdfScale = 1.5;
let currentPdfHotspots = {};

function loadPdfHotspotsFromStorage() {
  try {
    const raw = localStorage.getItem(PDF_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    console.warn('No se pudo leer hotspots desde localStorage', err);
    return {};
  }
}

function savePdfHotspotsToStorage(hotspots) {
  try {
    localStorage.setItem(PDF_STORAGE_KEY, JSON.stringify(hotspots));
  } catch (err) {
    console.error('No se pudo guardar hotspots en localStorage', err);
  }
}

function getCountryCode(properties) {
  return properties['ISO3166-1-Alpha-3'] || properties['ISO3166-1-Alpha-2'] || properties.ISO_A3 || properties.iso_a3 || properties.ISO3 || properties.ADM0_A3 || properties.iso3 || properties.iso || properties.ADMIN || null;
}

function findCountryData(properties) {
  const code = getCountryCode(properties);
  return (code && window.countryInfo[code]) ? window.countryInfo[code] : window.defaultCountryInfo;
}

function getOptionUrl(option) {
  if (option.url) return option.url;
  if (typeof option.details === 'string') {
    const match = option.details.match(/<a[^>]+href=["']([^"']+)["'][^>]*>/i);
    return match ? match[1] : null;
  }
  return null;
}

function buildCountryOptions(info) {
  const options = Array.isArray(info.options) ? [...info.options] : [];
  if (info.otherAgreements && !options.some(o => o.id === 'otros-acuerdos')) {
    options.push({
      id: 'otros-acuerdos',
      title: 'Otros acuerdos',
      summary: 'Acuerdos adicionales o información relacionada con este país.',
      details: info.otherAgreements
    });
  }
  return options;
}

function resetSelectedFeature() {
  if (selectedCountryLayer) {
    geojson.resetStyle(selectedCountryLayer);
    selectedCountryLayer = null;
  }
}

function showCountryInfo(properties) {
  const info = findCountryData(properties);

  if (countryTitle) {
    countryTitle.textContent = info.name;
  }
  if (countryDescription) {
    countryDescription.textContent = info.summary;
  }
  if (optionDetails) {
    optionDetails.classList.add('hidden');
    optionDetails.innerHTML = '';
  }

  if (!countryOptions) return;
  countryOptions.innerHTML = '';
  const options = buildCountryOptions(info);
  options.forEach((option) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'option-button';
    button.textContent = option.title;
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => {
      const url = getOptionUrl(option);
      if (url) {
        window.open(url, '_blank', 'noopener');
      } else {
        renderOptionDetail(option);
      }
    });
    countryOptions.appendChild(button);
  });
}

function renderOptionDetail(option) {
  optionDetails.classList.remove('hidden');
  optionDetails.innerHTML = `
    <h3>${option.title}</h3>
    <p><strong>Resumen:</strong> ${option.summary}</p>
    <p>${option.details}</p>
  `;
}

function highlightFeature(e) {
  const layer = e.target;
  layer.setStyle({
    weight: 3,
    color: '#4f46e5',
    fillOpacity: 0.35,
    fillColor: '#8b5cf6'
  });
  if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
    layer.bringToFront();
  }
}

function resetHighlight(e) {
  if (e.target !== selectedCountryLayer) {
    geojson.resetStyle(e.target);
  }
}

function zoomToFeature(e) {
  if (selectedCountryLayer && selectedCountryLayer !== e.target) {
    geojson.resetStyle(selectedCountryLayer);
  }

  selectedCountryLayer = e.target;
  selectedCountryLayer.setStyle({
    weight: 3,
    color: '#111827',
    fillOpacity: 0.45,
    fillColor: '#2563eb'
  });

  const feature = e.target.feature;
  showCountryInfo(feature.properties);
}

function onEachFeature(feature, layer) {
  layer.on({
    click: zoomToFeature
  });
}

function countryStyle() {
  return {
    color: '#374151',
    weight: 1,
    fillColor: '#e5e7eb',
    fillOpacity: 0.4,
    dashArray: '3'
  };
}

function showError(message) {
  if (countryTitle) {
    countryTitle.textContent = 'Error al cargar el mapa';
  }
  if (countryDescription) {
    countryDescription.textContent = message;
  }
  if (countryOptions) {
    countryOptions.innerHTML = '';
  }
  if (optionDetails) {
    optionDetails.classList.add('hidden');
  }
}

let geojson;

if (map) {
  fetch(geojsonUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`GeoJSON no disponible (${response.status})`);
      }
      return response.json();
    })
    .then((data) => {
      geojson = L.geoJSON(data, {
        style: countryStyle,
        onEachFeature: onEachFeature
      }).addTo(map);
    })
    .catch((error) => {
      console.error(error);
      showError('No se pudo cargar el archivo GeoJSON. Revisa la conexión o reemplaza la URL con un archivo local.');
    });
}

// Inicializa el panel con un mensaje general para que el usuario entienda cómo usar la app.
if (countryTitle) {
  countryTitle.textContent = 'Selecciona un país en el mapa';
}
if (countryDescription) {
  countryDescription.textContent = 'Haz clic sobre cualquier país para ver las opciones y la información relacionada con las declaraciones de origen.';
}

/* -----------------------------
   PDF annotation / tooltip UI
   - Loads sample markers present in the DOM
   - Shows small tooltips on hover
   - Allows editing marker text and persisting to localStorage
   This is intentionally lightweight so you can add or move markers
   directly in the HTML and update tooltip text via the editor.
   ----------------------------- */

function initPdfAnnotations() {
  const container = document.getElementById('pdf-container');
  const editor = document.getElementById('tooltip-editor');
  const editorText = document.getElementById('editor-text');
  const editorField = document.getElementById('editor-field');
  const editorInfo = document.getElementById('editor-info');
  const saveBtn = document.getElementById('editor-save');
  const cancelBtn = document.getElementById('editor-cancel');
  const addTooltipBtn = document.getElementById('add-tooltip-btn');
  const exportBtn = document.getElementById('export-tooltips-btn');
  const importBtn = document.getElementById('import-tooltips-btn');
  const importInput = document.getElementById('import-tooltip-file');
  const modeLabel = document.getElementById('annotation-mode-label');

  // require only the minimal elements; toolbar buttons are optional (can be commented out)
  if (!container || !editor || !editorField || !saveBtn || !cancelBtn || !importInput) return;

  let hotspots = currentPdfHotspots && typeof currentPdfHotspots === 'object'
    ? currentPdfHotspots
    : loadPdfHotspotsFromStorage();

  const overlays = Array.from(document.querySelectorAll('.pdf-overlay'));
  let isAddingTooltip = false;

  function saveHotspots() {
    try {
      localStorage.setItem(PDF_STORAGE_KEY, JSON.stringify(hotspots));
    } catch (err) {
      console.error('No se pudo guardar hotspots', err);
    }
  }

  function hideAllTooltips() {
    const tts = document.querySelectorAll('.pdf-tooltip');
    tts.forEach(t => t.remove());
  }

  function updateAddModeUi(active) {
    isAddingTooltip = active;
    if (addTooltipBtn) addTooltipBtn.classList.toggle('active', active);
    if (modeLabel) modeLabel.textContent = active
      ? 'Haz clic en una página para colocar el tooltip. Presiona Esc para cancelar.'
      : 'Haz clic en un marcador para editarlo.';
    document.querySelectorAll('.pdf-overlay').forEach((overlay) => {
      overlay.classList.toggle('add-tooltip-mode', active);
    });
  }

  function attachMarker(btn, overlay) {
    const pageId = overlay.dataset.page || 'page-1';
    const id = btn.dataset.id || `manual-${Date.now()}`;
    btn.dataset.id = id;
    btn.dataset.page = pageId;

    const compositeId = `${pageId}::${id}`;
    const leftPx = btn.dataset.leftPx !== undefined ? Number(btn.dataset.leftPx) : null;
    const topPx = btn.dataset.topPx !== undefined ? Number(btn.dataset.topPx) : null;
    const leftPct = btn.dataset.left !== undefined ? Number(btn.dataset.left) : null;
    const topPct = btn.dataset.top !== undefined ? Number(btn.dataset.top) : null;

    let hotspot = hotspots[compositeId];
    if (hotspot) {
      if (hotspot.leftPx !== null && hotspot.leftPx !== undefined) {
        btn.style.left = hotspot.leftPx + 'px';
        btn.style.top = hotspot.topPx + 'px';
      } else if (hotspot.leftPct !== null && hotspot.leftPct !== undefined) {
        btn.style.left = hotspot.leftPct + '%';
        btn.style.top = hotspot.topPct + '%';
      }
      if (hotspot.field) btn.dataset.field = hotspot.field;
      btn.title = hotspot.text || btn.title;
    }

    if (!hotspot && leftPx !== null && topPx !== null) {
      btn.style.left = leftPx + 'px';
      btn.style.top = topPx + 'px';
    } else if (!hotspot && leftPct !== null && topPct !== null) {
      btn.style.left = leftPct + '%';
      btn.style.top = topPct + '%';
    }

    let tooltipEl = null;

    const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints && navigator.maxTouchPoints > 0);
    let _lastTap = 0;

    function showTooltip() {
      if (tooltipEl) return;
      tooltipEl = document.createElement('div');
      tooltipEl.className = 'pdf-tooltip';
      tooltipEl.textContent = (hotspot && hotspot.text) || btn.title || 'Haz clic para editar este tooltip.';
      tooltipEl.setAttribute('data-position', 'top');
      overlay.appendChild(tooltipEl);

      const overlayRect = overlay.getBoundingClientRect();
      const markerRect = btn.getBoundingClientRect();
      const ttRect = tooltipEl.getBoundingClientRect();
      const markerCenterX = markerRect.left - overlayRect.left + markerRect.width / 2;
      let left = markerCenterX + 12;
      let top = markerRect.top - overlayRect.top - ttRect.height - 8;

      if (top < 4) {
        top = markerRect.top - overlayRect.top + markerRect.height + 8;
        tooltipEl.setAttribute('data-position', 'bottom');
      }

      const maxLeft = overlayRect.width - ttRect.width - 8;
      if (left > maxLeft) left = Math.max(8, maxLeft);
      if (left < 8) left = 8;

      tooltipEl.style.left = left + 'px';
      tooltipEl.style.top = top + 'px';
      tooltipEl.style.pointerEvents = 'auto';
    }

    function hideTooltip() {
      if (!tooltipEl) return;
      tooltipEl.remove();
      tooltipEl = null;
    }
    function openEditor(e) {
      if (e && e.stopPropagation) e.stopPropagation();
      updateAddModeUi(false);
      hideAllTooltips();
      editor.classList.remove('hidden');

      if (!hotspot) {
        hotspot = {
          id: compositeId,
          page: pageId,
          leftPx: leftPx,
          topPx: topPx,
          leftPct: leftPct,
          topPct: topPct,
          text: btn.title || btn.getAttribute('aria-label') || 'Añade ayuda sobre este campo.',
          field: btn.dataset.field || ''
        };
        hotspots[compositeId] = hotspot;
      }

      editorText.value = hotspot.text || '';
      editorField.value = hotspot.field || btn.dataset.field || '';
      const fieldId = editorField.value;
      editorInfo.textContent = `Editando: ${compositeId}` + (fieldId ? ` — campo: ${fieldId}` : '');

      const preview = document.getElementById('form-preview');
      if (preview && fieldId) {
        try {
          const focused = preview.contentWindow && preview.contentWindow.focusField && preview.contentWindow.focusField(fieldId);
          if (!focused) console.debug('Campo no encontrado en iframe:', fieldId);
        } catch (err) {
          console.warn('No se pudo acceder al iframe para enfocar el campo:', err);
        }
      }

      saveBtn.onclick = () => {
        hotspot.text = editorText.value;
        hotspot.field = editorField.value.trim();
        btn.title = hotspot.text;
        btn.dataset.field = hotspot.field;
        saveHotspots();
        editor.classList.add('hidden');
      };

      cancelBtn.onclick = () => {
        editor.classList.add('hidden');
      };
    }

    // Pointer/mouse hover for non-touch devices (show tooltip)
    btn.addEventListener('mouseenter', () => { if (!isTouch) showTooltip(); });
    btn.addEventListener('mouseleave', () => { if (!isTouch) hideTooltip(); });

    // For desktop: single click toggles tooltip, double-click opens editor
    btn.addEventListener('click', (e) => {
      if (isTouch) return; // ignore touch-synthesized clicks
      e.stopPropagation();
      if (tooltipEl) hideTooltip(); else showTooltip();
    });

    btn.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      openEditor(e);
    });

    // Pointer handling for broad device support (touch + pen).
    // Single tap shows/hides tooltip; quick second tap opens editor.
    btn.addEventListener('pointerup', (e) => {
      // Only handle touch/pen here; mouse clicks are handled by 'click' above
      if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return;
      e.preventDefault();
      e.stopPropagation();
      const now = Date.now();
      const delta = now - _lastTap;
      _lastTap = now;
      if (delta < 400) {
        // double-tap
        hideTooltip();
        openEditor(e);
      } else {
        // single tap: toggle tooltip
        if (tooltipEl) hideTooltip(); else showTooltip();
      }
    }, { passive: false });
  }

  overlays.forEach((overlay) => {
    const domMarkers = Array.from(overlay.querySelectorAll('.pdf-marker'));
    const pageId = overlay.dataset.page || 'page-1';

    domMarkers.forEach((btn) => attachMarker(btn, overlay));

    overlay.addEventListener('click', (event) => {
      if (!isAddingTooltip) return;
      if (event.target.closest('.pdf-marker')) return;
      const rect = overlay.getBoundingClientRect();
      const leftPx = Math.round(event.clientX - rect.left);
      const topPx = Math.round(event.clientY - rect.top);
      const btn = document.createElement('button');
      btn.className = 'pdf-marker';
      btn.dataset.id = `manual-${Date.now()}`;
      btn.dataset.page = pageId;
      btn.dataset.leftPx = leftPx;
      btn.dataset.topPx = topPx;
      btn.title = 'Tooltip nuevo';
      btn.textContent = '+';
      btn.style.position = 'absolute';
      btn.style.left = leftPx + 'px';
      btn.style.top = topPx + 'px';
      btn.style.pointerEvents = 'auto';
      overlay.appendChild(btn);
      attachMarker(btn, overlay);
      saveHotspots();
      btn.click();
    });
  });

  // Close tooltips when clicking anywhere outside markers/editor/buttons
  document.addEventListener('click', (e) => {
    if (e.target.closest('.pdf-marker')) return;
    if (editor && editor.contains(e.target)) return;
    // allow toolbar buttons to not interfere with editor hide behavior
    if (e.target.closest('#add-tooltip-btn') || e.target.closest('#export-tooltips-btn') || e.target.closest('#import-tooltips-btn')) return;
    // hide any visible tooltips
    hideAllTooltips();
  });

  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      try {
        const exportData = JSON.stringify(hotspots, null, 2);
        const blob = new Blob([exportData], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'pdf-hotspots.json';
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
      } catch (err) {
        console.error('Error exportando tooltips', err);
        alert('No se pudo exportar los tooltips. Revisa la consola.');
      }
    });
  }

  if (importBtn) {
    importBtn.addEventListener('click', () => {
      importInput.click();
    });
  }

  importInput.addEventListener('change', (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (imported && typeof imported === 'object') {
          hotspots = imported;
          saveHotspots();
          renderPdf(currentPdfScale);
          alert('Tooltips importados correctamente.');
        } else {
          throw new Error('El archivo no contiene un objeto JSON válido.');
        }
      } catch (err) {
        console.error('Error importando tooltips', err);
        alert('No se pudo importar tooltips: ' + (err.message || err));
      } finally {
        importInput.value = '';
      }
    };
    reader.onerror = () => {
      alert('No se pudo leer el archivo seleccionado.');
      importInput.value = '';
    };
    reader.readAsText(file);
  });

  if (addTooltipBtn) {
    addTooltipBtn.addEventListener('click', () => {
      updateAddModeUi(!isAddingTooltip);
    });
  }

  document.addEventListener('click', (e) => {
    if (!editor.contains(e.target) && !e.target.closest('.pdf-marker') && !e.target.closest('#add-tooltip-btn') && !e.target.closest('#export-tooltips-btn') && !e.target.closest('#import-tooltips-btn')) {
      editor.classList.add('hidden');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      editor.classList.add('hidden');
      updateAddModeUi(false);
    }
  });
}

// We'll render the PDF with PDF.js, detect label-like text areas, create markers,
// then initialize the annotation behavior.
document.addEventListener('DOMContentLoaded', () => {
  initPdfJs();
});

/* PDF.js rendering + auto-detection (experimental)
   - Renders the first page of the configured PDF into a canvas
   - Uses PDF.js text content to search for label keywords and places markers
   - After markers are created, calls initPdfAnnotations() to wire editor/tooltip
*/
function initPdfJs() {
  const defaultScale = Number(document.getElementById('pdf-scale-range')?.value) || 1.5;
  renderPdf(defaultScale);

  // wire scale control
  const range = document.getElementById('pdf-scale-range');
  const label = document.getElementById('pdf-scale-value');
  if (range) {
    range.addEventListener('input', () => {
      const v = Number(range.value);
      if (label) label.textContent = v.toFixed(1) + 'x';
      renderPdf(v);
    });
  }
}

async function renderPdf(scale) {
  const pdfUrl = 'declaracion_juramentada_practica.pdf';
  const pagesContainer = document.getElementById('pdf-pages');
  const container = document.getElementById('pdf-container');
  if (!pagesContainer || !container) return;

  currentPdfScale = scale;
  container.style.setProperty('--pdf-scale', String(scale));
  pagesContainer.innerHTML = '';
  const prevErr = container.querySelector('.pdf-load-error'); if (prevErr) prevErr.remove();

  let savedHotspots = loadPdfHotspotsFromStorage();
  currentPdfHotspots = savedHotspots;

  if (!Object.keys(savedHotspots).length) {
    try {
      const response = await fetch('pdf-hotspots.json');
      if (response.ok) {
        const fileHotspots = await response.json();
        if (fileHotspots && typeof fileHotspots === 'object') {
          savedHotspots = fileHotspots;
          currentPdfHotspots = fileHotspots;
          savePdfHotspotsToStorage(fileHotspots);
          console.info('Cargando hotspots desde pdf-hotspots.json y sincronizando con localStorage');
        }
      }
    } catch (err) {
      console.warn('No se pudo cargar pdf-hotspots.json; usando datos de localStorage', err);
    }
  }

  if (!window.pdfjsLib) {
    console.error('PDF.js no está cargado');
    return;
  }

  const keywords = [];

  pdfjsLib.getDocument(pdfUrl).promise.then((pdf) => {
    const pageCount = pdf.numPages;
    const renderPromises = [];

    for (let pageNum = 1; pageNum <= pageCount; pageNum++) {
      const promise = pdf.getPage(pageNum).then((page) => {
        const viewport = page.getViewport({ scale });

        const pageDiv = document.createElement('div');
        pageDiv.className = 'pdf-page';
        pageDiv.dataset.page = `page-${pageNum}`;

        const canvas = document.createElement('canvas');
        const overlay = document.createElement('div');
        overlay.className = 'pdf-overlay';
        overlay.dataset.page = `page-${pageNum}`;

        pageDiv.appendChild(canvas);
        pageDiv.appendChild(overlay);
        pagesContainer.appendChild(pageDiv);

        const ctx = canvas.getContext('2d');
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = canvas.width + 'px';
        canvas.style.height = canvas.height + 'px';

        overlay.style.width = canvas.style.width;
        overlay.style.height = canvas.style.height;
        overlay.style.left = (canvas.offsetLeft || 0) + 'px';
        overlay.style.top = (canvas.offsetTop || 0) + 'px';

        const renderContext = { canvasContext: ctx, viewport };
        return page.render(renderContext).promise.then(() => {
          return page.getTextContent().then((textContent) => {
            textContent.items.forEach((item, index) => {
              try {
                const str = (item.str || '').toLowerCase();
                const matched = keywords.find(k => str.includes(k));
                if (matched) {
                  const transform = pdfjsLib.Util.transform(viewport.transform, item.transform);
                  const x = transform[4];
                  const y = transform[5];
                  const leftPx = Math.round(x);
                  const topPx = Math.round(y);

                  const id = `auto-${pageNum}-${index}`;
                  const btn = document.createElement('button');
                  btn.className = 'pdf-marker';
                  btn.dataset.id = id;
                  btn.dataset.page = `page-${pageNum}`;
                  btn.dataset.leftPx = leftPx;
                  btn.dataset.topPx = topPx;
                  btn.title = `Posible campo (${matched}): "${item.str.trim()}"`;
                  btn.textContent = '+';
                  btn.style.position = 'absolute';
                  btn.style.left = leftPx + 'px';
                  btn.style.top = topPx + 'px';
                  btn.style.pointerEvents = 'auto';
                  overlay.appendChild(btn);
                }
              } catch (err) {
                console.warn('Error procesando item de texto', err);
              }
            });

              Object.values(savedHotspots).forEach((hotspot) => {
              if (hotspot.page === `page-${pageNum}`) {
                const rawId = String(hotspot.id).includes('::') ? hotspot.id.split('::').pop() : hotspot.id;
                const existingBtn = overlay.querySelector(`[data-id="${rawId}"]`);

                if (existingBtn) {
                  if (hotspot.field) existingBtn.dataset.field = hotspot.field;
                  if (hotspot.leftPx !== undefined && hotspot.leftPx !== null) {
                    existingBtn.dataset.leftPx = hotspot.leftPx;
                    existingBtn.style.left = hotspot.leftPx + 'px';
                  }
                  if (hotspot.topPx !== undefined && hotspot.topPx !== null) {
                    existingBtn.dataset.topPx = hotspot.topPx;
                    existingBtn.style.top = hotspot.topPx + 'px';
                  }
                  if (hotspot.leftPct !== undefined && hotspot.leftPct !== null) {
                    existingBtn.dataset.left = hotspot.leftPct;
                    existingBtn.style.left = hotspot.leftPct + '%';
                  }
                  if (hotspot.topPct !== undefined && hotspot.topPct !== null) {
                    existingBtn.dataset.top = hotspot.topPct;
                    existingBtn.style.top = hotspot.topPct + '%';
                  }
                  existingBtn.title = hotspot.text || existingBtn.title || 'Tooltip guardado';
                  return;
                }

                const btn = document.createElement('button');
                btn.className = 'pdf-marker';
                btn.dataset.id = rawId;
                btn.dataset.page = hotspot.page;
                if (hotspot.field) btn.dataset.field = hotspot.field;
                if (hotspot.leftPx !== undefined && hotspot.leftPx !== null) {
                  btn.dataset.leftPx = hotspot.leftPx;
                  btn.style.left = hotspot.leftPx + 'px';
                }
                if (hotspot.topPx !== undefined && hotspot.topPx !== null) {
                  btn.dataset.topPx = hotspot.topPx;
                  btn.style.top = hotspot.topPx + 'px';
                }
                if (hotspot.leftPct !== undefined && hotspot.leftPct !== null) {
                  btn.dataset.left = hotspot.leftPct;
                  btn.style.left = hotspot.leftPct + '%';
                }
                if (hotspot.topPct !== undefined && hotspot.topPct !== null) {
                  btn.dataset.top = hotspot.topPct;
                  btn.style.top = hotspot.topPct + '%';
                }
                btn.title = hotspot.text || 'Tooltip guardado';
                btn.textContent = '+';
                btn.style.position = 'absolute';
                btn.style.pointerEvents = 'auto';
                overlay.appendChild(btn);
              }
            });
          });
        });
      });
      renderPromises.push(promise);
    }

    return Promise.all(renderPromises).then(() => {
      initPdfAnnotations();
    });
  }).catch((err) => {
    console.error('Error cargando PDF con PDF.js', err);
    const msg = document.createElement('div');
    msg.className = 'details-card pdf-load-error';
    msg.innerHTML = `<h3>Error al renderizar PDF</h3><p>${err.message || err}</p>`;
    container.appendChild(msg);
  });
}

// Quick diagnostic: verify the embedded PDF is reachable and show
// a helpful error message if not.
(function verifyEmbeddedPdf() {
  const pdfUrl = 'declaracion_juramentada_practica.pdf';
  const container = document.getElementById('pdf-container');
  if (!container) return;

  async function showPdfError(detail) {
    const existing = container.querySelector('.pdf-load-error');
    if (existing) existing.remove();
    const card = document.createElement('div');
    card.className = 'details-card pdf-load-error';
    card.innerHTML = `
      <h3>Error al cargar el PDF</h3>
      <p>Se ha producido un error al intentar acceder al archivo <strong>${pdfUrl}</strong>.</p>
      <p>Detalles: ${detail}</p>
      <p>Pruebe las siguientes opciones: abrir el PDF directamente en el navegador, o servir la carpeta con un servidor local (por ejemplo <code>python -m http.server</code>) y recargar la página.</p>
    `;
    container.appendChild(card);
  }

  // Try fetching the file to detect 404/CORS issues when served over HTTP.
  fetch(pdfUrl, { method: 'GET' })
    .then((res) => {
      if (!res.ok) {
        showPdfError(`HTTP ${res.status} ${res.statusText}`);
      }
    })
    .catch((err) => {
      // Common when opening index.html via file:// or blocked by CORS
      showPdfError(err.message || String(err));
      console.warn('Error fetching PDF for diagnostics:', err);
    });
})();
