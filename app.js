// Catálogo base de ejemplo (puedes ampliarlo con tus referencias reales)
const catalogoProductos = [
  { codigo: "1001", nombre: "Fruco Salsa de Tomate 200g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "1002", nombre: "Maizena Fécula de Maíz 380g", categoria: "Alimentos", embalaje: 20 },
  { codigo: "2001", nombre: "Savital Shampoo Multivitaminas 530ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "2002", nombre: "Rexona Aerosol Men Invisible 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "3001", nombre: "Fab Detergente Polvo Floral 1kg", categoria: "Aseo", embalaje: 12 },
  { codigo: "3002", nombre: "Aromatel Suavizante Brisa 850ml", categoria: "Aseo", embalaje: 12 }
];

// Estado en memoria: { [codigo]: { pacas: number, unidades: number } }
const STORAGE_KEY = "inventario_bodega_v1";
let conteo = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};

const cuerpoTabla = document.getElementById("cuerpoTabla");
const buscador = document.getElementById("buscador");
const filtroCategoria = document.getElementById("filtroCategoria");
const btnLimpiar = document.getElementById("btnLimpiar");

function guardarEstado() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(conteo));
}

function obtenerCantidad(codigo) {
  return conteo[codigo] || { pacas: 0, unidades: 0 };
}

function renderizarTabla() {
  const texto = buscador.value.trim().toLowerCase();
  const catSeleccionada = filtroCategoria.value;

  const filtrados = catalogoProductos.filter((prod) => {
    const coincideTexto =
      prod.codigo.toLowerCase().includes(texto) ||
      prod.nombre.toLowerCase().includes(texto);
    const coincideCategoria =
      catSeleccionada === "TODAS" || prod.categoria === catSeleccionada;
    return coincideTexto && coincideCategoria;
  });

  cuerpoTabla.innerHTML = "";

  filtrados.forEach((prod) => {
    const { pacas, unidades } = obtenerCantidad(prod.codigo);
    const totalUnidadesFila = pacas * prod.embalaje + unidades;

    const tr = document.createElement("tr");
    if (totalUnidadesFila > 0) tr.classList.add("con-stock");

    tr.innerHTML = `
      <td><strong>${prod.codigo}</strong></td>
      <td>${prod.nombre}</td>
      <td>${prod.categoria}</td>
      <td>x${prod.embalaje}</td>
      <td>
        <input
          type="number"
          min="0"
          inputmode="numeric"
          class="qty-input"
          data-codigo="${prod.codigo}"
          data-tipo="pacas"
          value="${pacas || ""}"
          placeholder="0"
        />
      </td>
      <td>
        <input
          type="number"
          min="0"
          inputmode="numeric"
          class="qty-input"
          data-codigo="${prod.codigo}"
          data-tipo="unidades"
          value="${unidades || ""}"
          placeholder="0"
        />
      </td>
      <td class="total-fila" id="total-${prod.codigo}">${totalUnidadesFila}</td>
    `;

    cuerpoTabla.appendChild(tr);
  });

  actualizarTotales(filtrados);
}

function actualizarTotales(listaVisible) {
  let sumaPacasVisibles = 0;
  let sumaUnidadesVisibles = 0;
  let sumaTotalUnidadesVisibles = 0;

  listaVisible.forEach((prod) => {
    const { pacas, unidades } = obtenerCantidad(prod.codigo);
    sumaPacasVisibles += pacas;
    sumaUnidadesVisibles += unidades;
    sumaTotalUnidadesVisibles += pacas * prod.embalaje + unidades;
  });

  document.getElementById("footPacas").textContent = sumaPacasVisibles;
  document.getElementById("footUnidades").textContent = sumaUnidadesVisibles;
  document.getElementById("footTotalUnidades").textContent = sumaTotalUnidadesVisibles;

  // Totales globales de todo el inventario guardado
  let globalReferencias = 0;
  let globalPacas = 0;
  let globalUnidades = 0;

  catalogoProductos.forEach((prod) => {
    const { pacas, unidades } = obtenerCantidad(prod.codigo);
    if (pacas > 0 || unidades > 0) {
      globalReferencias++;
      globalPacas += pacas;
      globalUnidades += unidades;
    }
  });

  document.getElementById("totalReferencias").textContent = globalReferencias;
  document.getElementById("totalPacas").textContent = globalPacas;
  document.getElementById("totalUnidades").textContent = globalUnidades;
}

// Delegación de eventos para inputs numéricos
cuerpoTabla.addEventListener("input", (e) => {
  if (!e.target.classList.contains("qty-input")) return;

  const codigo = e.target.dataset.codigo;
  const tipo = e.target.dataset.tipo;
  const valor = Math.max(0, parseInt(e.target.value, 10) || 0);

  if (!conteo[codigo]) {
    conteo[codigo] = { pacas: 0, unidades: 0 };
  }
  conteo[codigo][tipo] = valor;

  if (conteo[codigo].pacas === 0 && conteo[codigo].unidades === 0) {
    delete conteo[codigo];
  }

  guardarEstado();

  // Actualizar solo la celda total de esa fila sin perder el foco del teclado
  const prod = catalogoProductos.find((p) => p.codigo === codigo);
  const { pacas, unidades } = obtenerCantidad(codigo);
  const totalFila = pacas * prod.embalaje + unidades;

  const celdaTotal = document.getElementById(`total-${codigo}`);
  if (celdaTotal) celdaTotal.textContent = totalFila;

  const fila = e.target.closest("tr");
  fila.classList.toggle("con-stock", totalFila > 0);

  // Recalcular totales con el filtro actual
  const texto = buscador.value.trim().toLowerCase();
  const catSeleccionada = filtroCategoria.value;
  const visibles = catalogoProductos.filter(
    (p) =>
      (p.codigo.toLowerCase().includes(texto) ||
        p.nombre.toLowerCase().includes(texto)) &&
      (catSeleccionada === "TODAS" || p.categoria === catSeleccionada)
  );
  actualizarTotales(visibles);
});

buscador.addEventListener("input", renderizarTabla);
filtroCategoria.addEventListener("change", renderizarTabla);

btnLimpiar.addEventListener("click", () => {
  if (!confirm("¿Seguro que deseas borrar todo el conteo guardado?")) return;
  conteo = {};
  guardarEstado();
  renderizarTabla();
});

// Inicializar
renderizarTabla();
