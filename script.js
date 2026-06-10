// ============================================================
// SHIMAO DASHBOARD - GRÁFICOS Y LÓGICA
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ===== FORMATTERS =====
  const f = {
    moneda: v => 'S/ ' + v.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ','),
    numero: v => v.toLocaleString('es-PE')
  };

  // ===== COLOR PALETTE =====
  const COLORS = {
    primary: '#e74c3c',
    primaryLight: '#f1948a',
    secondary: '#2c3e50',
    accent: '#f39c12',
    green: '#27ae60',
    blue: '#3498db',
    purple: '#9b59b6',
    orange: '#e67e22',
    gray: '#95a5a6'
  };

  const FAMILIA_COLORS = ['#e74c3c','#3498db','#2ecc71','#f39c12','#9b59b6','#1abc9c','#e67e22','#34495e'];

  // ===== 1. KPI CARDS =====
  function renderKPI() {
    const grid = document.getElementById('kpi-grid');
    if (!grid) return;
    const items = [
      { label: 'Ventas Hoy', key: 'ventas_hoy' },
      { label: 'Ventas Semana', key: 'ventas_semana' },
      { label: 'Ventas Mes', key: 'ventas_mes' },
      { label: 'Ingresos Hoy', key: 'ingresos_hoy' },
      { label: 'Mermas (Mes)', key: 'mermas_mes' },
      { label: 'Desperdicios (Mes)', key: 'desperdicios_mes' },
      { label: 'Platos Vendidos Hoy', key: 'platos_vendidos_hoy' },
      { label: 'Ticket Promedio', key: 'ticket_promedio' }
    ];

    grid.innerHTML = items.map(item => {
      const d = SHIMAO_DATA.kpi[item.key];
      const fmt = d.formato === 'moneda' ? f.moneda(d.valor) : f.numero(d.valor);
      return `
        <div class="kpi-card">
          <div class="kpi-label">${item.label}</div>
          <div class="kpi-valor">${fmt}</div>
          <span class="kpi-tendencia ${d.color}">${d.tendencia}</span>
        </div>
      `;
    }).join('');
  }

  // ===== 2. PLATOS MÁS VENDIDOS (BAR CHART) =====
  function renderPlatosTop() {
    const ctx = document.getElementById('chart-platos');
    if (!ctx) return;
    const data = SHIMAO_DATA.platos_top.slice(0, 8).reverse();

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: data.map(d => d.nombre),
        datasets: [{
          label: 'Cantidad vendida',
          data: data.map(d => d.cantidad),
          backgroundColor: data.map((_, i) => {
            const alpha = 0.5 + (i / data.length) * 0.5;
            return `rgba(231, 76, 60, ${alpha})`;
          }),
          borderColor: COLORS.primary,
          borderWidth: 1,
          borderRadius: 6
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              afterLabel: ctx => {
                const item = data[ctx.dataIndex];
                return 'Ingresos: ' + f.moneda(item.ingresos);
              }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { size: 12 } }
          },
          y: {
            grid: { display: false },
            ticks: { font: { size: 12 } }
          }
        }
      }
    });
  }

  // ===== 3. MATERIA PRIMA MÁS CONSUMIDA =====
  function renderMateriaPrima() {
    const ctx = document.getElementById('chart-materia-prima');
    if (!ctx) return;
    const data = SHIMAO_DATA.materia_prima_top.slice(0, 8).reverse();

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: data.map(d => d.nombre),
        datasets: [{
          label: 'Consumo',
          data: data.map(d => d.consumo),
          backgroundColor: data.map((_, i) => {
            const alpha = 0.5 + (i / data.length) * 0.5;
            return `rgba(52, 152, 219, ${alpha})`;
          }),
          borderColor: COLORS.blue,
          borderWidth: 1,
          borderRadius: 6
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => {
                const item = data[ctx.dataIndex];
                return `${item.consumo} ${item.unidad} - Costo: ${f.moneda(item.costo)}`;
              }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { size: 12 } }
          },
          y: {
            grid: { display: false },
            ticks: { font: { size: 12 } }
          }
        }
      }
    });
  }

  // ===== 4. VENTAS / INGRESOS / MERMAS (LINE CHART) =====
  function renderVentasPeriodo() {
    const ctx = document.getElementById('chart-ventas');
    if (!ctx) return;
    const d = SHIMAO_DATA.ventas_periodo;

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: d.etiquetas,
        datasets: [
          {
            label: 'Ventas',
            data: d.ventas,
            borderColor: COLORS.primary,
            backgroundColor: 'rgba(231,76,60,0.1)',
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: COLORS.primary
          },
          {
            label: 'Ingresos',
            data: d.ingresos,
            borderColor: COLORS.green,
            backgroundColor: 'rgba(39,174,96,0.1)',
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: COLORS.green
          },
          {
            label: 'Mermas',
            data: d.mermas,
            borderColor: COLORS.accent,
            backgroundColor: 'rgba(243,156,18,0.1)',
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: COLORS.accent,
            yAxisID: 'y1'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          intersect: false,
          mode: 'index'
        },
        plugins: {
          legend: {
            position: 'top',
            labels: { usePointStyle: true, padding: 15 }
          },
          tooltip: {
            callbacks: {
              label: ctx => {
                const val = ctx.parsed.y;
                if (ctx.dataset.label === 'Mermas') return `Mermas: ${f.moneda(val)}`;
                return `${ctx.dataset.label}: ${f.moneda(val)}`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(0,0,0,0.05)' },
            ticks: {
              callback: v => 'S/ ' + (v/1000).toFixed(0) + 'k'
            }
          },
          y1: {
            position: 'right',
            beginAtZero: true,
            grid: { display: false },
            ticks: {
              callback: v => 'S/ ' + (v/1000).toFixed(0) + 'k'
            }
          },
          x: {
            grid: { display: false }
          }
        }
      }
    });
  }

  // ===== 5. INVENTARIO POR FAMILIA (PIE CHART) =====
  function renderInventarioFamilia() {
    const ctx = document.getElementById('chart-inventario');
    if (!ctx) return;
    const d = SHIMAO_DATA.inventario_familia;

    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: d.map(i => i.familia),
        datasets: [{
          data: d.map(i => i.cantidad),
          backgroundColor: FAMILIA_COLORS.slice(0, d.length),
          borderWidth: 2,
          borderColor: '#fff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'right',
            labels: {
              padding: 12,
              usePointStyle: true,
              font: { size: 13 }
            }
          },
          tooltip: {
            callbacks: {
              label: ctx => {
                const total = ctx.dataset.data.reduce((a,b) => a + b, 0);
                const pct = ((ctx.parsed / total) * 100).toFixed(1);
                return `${ctx.label}: ${ctx.parsed} items (${pct}%)`;
              }
            }
          }
        }
      }
    });
  }

  // ===== 6. DESPERDICIOS POR FAMILIA =====
  function renderDesperdicios() {
    const ctx = document.getElementById('chart-desperdicios');
    if (!ctx) return;
    const d = SHIMAO_DATA.desperdicios_familia;

    new Chart(ctx, {
      type: 'pie',
      data: {
        labels: d.map(i => i.familia),
        datasets: [{
          data: d.map(i => i.porcentaje),
          backgroundColor: ['#e74c3c','#e67e22','#f39c12','#2ecc71','#3498db'],
          borderWidth: 2,
          borderColor: '#fff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'right',
            labels: {
              padding: 12,
              usePointStyle: true,
              font: { size: 13 }
            }
          },
          tooltip: {
            callbacks: {
              label: ctx => `${ctx.label}: ${ctx.parsed}%`
            }
          }
        }
      }
    });
  }

  // ===== 7. TABLA PLATOS TOP =====
  function renderTablaPlatos() {
    const tbody = document.getElementById('tabla-platos-body');
    if (!tbody) return;
    const max = Math.max(...SHIMAO_DATA.platos_top.map(p => p.cantidad));

    tbody.innerHTML = SHIMAO_DATA.platos_top.map(p => {
      const pct = (p.cantidad / max) * 100;
      const barColor = pct > 75 ? 'success' : pct > 50 ? 'primary' : 'danger';
      return `
        <tr>
          <td>${p.nombre}</td>
          <td><strong>${p.cantidad}</strong></td>
          <td>
            <div style="display:flex;align-items:center;gap:8px;">
              <div style="flex:1;height:8px;background:#ecf0f1;border-radius:4px;overflow:hidden;">
                <div style="width:${pct}%;height:100%;background:var(--${barColor === 'primary' ? 'primary' : barColor === 'success' ? 'success' : 'danger'});border-radius:4px;"></div>
              </div>
              <span class="badge badge-${barColor}">${Math.round(pct)}%</span>
            </div>
          </td>
          <td>${f.moneda(p.ingresos)}</td>
        </tr>
      `;
    }).join('');
  }

  // ===== 8. UBICACIONES BARS =====
  function renderUbicaciones() {
    const container = document.getElementById('ubicaciones-container');
    if (!container) return;
    const max = Math.max(...SHIMAO_DATA.ubicaciones.map(u => u.items));

    container.innerHTML = SHIMAO_DATA.ubicaciones.map(u => {
      const pct = (u.items / max) * 100;
      return `
        <div class="ubicacion-bar">
          <span class="ubicacion-label">${u.nombre}</span>
          <div class="ubicacion-track">
            <div class="ubicacion-fill" style="width:${pct}%">${u.items}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ===== TABS =====
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.tab);
      if (target) target.classList.add('active');
    });
  });

  // ===== INIT =====
  function init() {
    renderKPI();
    renderPlatosTop();
    renderMateriaPrima();
    renderVentasPeriodo();
    renderInventarioFamilia();
    renderDesperdicios();
    renderTablaPlatos();
    renderUbicaciones();
  }

  // Load Chart.js then init
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js';
  script.onload = init;
  document.head.appendChild(script);
});
