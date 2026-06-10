// ============================================================
// SHIMAO DASHBOARD - FUENTE DE DATOS
// ============================================================
// Reemplaza los valores de muestra con tus datos reales.
// Los datos se cargan desde aquí para facilitar la actualización.

const SHIMAO_DATA = {
  // ============================================================
  // 1. KPI - INDICADORES PRINCIPALES
  // ============================================================
  kpi: {
    ventas_hoy: {
      valor: 2850.00,
      formato: 'moneda',
      tendencia: '+12%',
      color: 'green'
    },
    ventas_semana: {
      valor: 18750.00,
      formato: 'moneda',
      tendencia: '+8%',
      color: 'green'
    },
    ventas_mes: {
      valor: 82340.00,
      formato: 'moneda',
      tendencia: '+15%',
      color: 'green'
    },
    ingresos_hoy: {
      valor: 3200.00,
      formato: 'moneda',
      tendencia: '+10%',
      color: 'green'
    },
    mermas_mes: {
      valor: 1230.50,
      formato: 'moneda',
      tendencia: '-3%',
      color: 'red'
    },
    desperdicios_mes: {
      valor: 890.00,
      formato: 'moneda',
      tendencia: '-5%',
      color: 'red'
    },
    platos_vendidos_hoy: {
      valor: 142,
      formato: 'numero',
      tendencia: '+18%',
      color: 'green'
    },
    ticket_promedio: {
      valor: 22.50,
      formato: 'moneda',
      tendencia: '+5%',
      color: 'green'
    }
  },

  // ============================================================
  // 2. PLATOS MÁS VENDIDOS
  // ============================================================
  platos_top: [
    { nombre: 'Pad Thai', cantidad: 45, ingresos: 1350.00 },
    { nombre: 'Dumplings Cerdo', cantidad: 38, ingresos: 950.00 },
    { nombre: 'Arroz Frito', cantidad: 32, ingresos: 640.00 },
    { nombre: 'Rollos Primavera', cantidad: 28, ingresos: 560.00 },
    { nombre: 'Tallarines Saltados', cantidad: 25, ingresos: 625.00 },
    { nombre: 'Lomo Saltado Asiático', cantidad: 22, ingresos: 770.00 },
    { nombre: 'Sopa Wantán', cantidad: 20, ingresos: 400.00 },
    { nombre: 'Pollo Chi Jau Kay', cantidad: 18, ingresos: 540.00 }
  ],

  // ============================================================
  // 3. MATERIA PRIMA MÁS CONSUMIDA
  // ============================================================
  materia_prima_top: [
    { nombre: 'Arroz', unidad: 'Kg', consumo: 120, costo: 240.00 },
    { nombre: 'Pollo', unidad: 'Kg', consumo: 85, costo: 680.00 },
    { nombre: 'Aceite', unidad: 'Lt', consumo: 60, costo: 180.00 },
    { nombre: 'Cerdo', unidad: 'Kg', consumo: 45, costo: 405.00 },
    { nombre: 'Fideos Arroz', unidad: 'Kg', consumo: 40, costo: 120.00 },
    { nombre: 'Cebolla China', unidad: 'Kg', consumo: 35, costo: 70.00 },
    { nombre: 'Sillao', unidad: 'Lt', consumo: 30, costo: 90.00 },
    { nombre: 'Huevos', unidad: 'Und', consumo: 200, costo: 100.00 },
    { nombre: 'Limón', unidad: 'Kg', consumo: 25, costo: 50.00 },
    { nombre: 'Camarón', unidad: 'Kg', consumo: 20, costo: 300.00 }
  ],

  // ============================================================
  // 4. VENTAS POR PERÍODO
  // ============================================================
  ventas_periodo: {
    etiquetas: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
    ventas: [45000, 52000, 48000, 58000, 62000, 72000],
    ingresos: [51000, 58000, 54000, 65000, 70000, 82340],
    mermas: [1200, 1100, 1300, 1150, 1250, 1230]
  },

  // ============================================================
  // 5. INVENTARIO POR FAMILIA
  // ============================================================
  inventario_familia: [
    { familia: 'Carnes', cantidad: 15 },
    { familia: 'Verduras', cantidad: 20 },
    { familia: 'Frutas', cantidad: 8 },
    { familia: 'Insumos', cantidad: 25 },
    { familia: 'Otros', cantidad: 12 },
    { familia: 'Suministros', cantidad: 30 }
  ],

  // ============================================================
  // 6. DESPERDICIOS POR FAMILIA
  // ============================================================
  desperdicios_familia: [
    { familia: 'Verduras', porcentaje: 35 },
    { familia: 'Frutas', porcentaje: 20 },
    { familia: 'Carnes', porcentaje: 15 },
    { familia: 'Insumos', porcentaje: 18 },
    { familia: 'Otros', porcentaje: 12 }
  ],

  // ============================================================
  // 7. UBICACIÓN DE ALMACÉN
  // ============================================================
  ubicaciones: [
    { nombre: 'Alacena', items: 85 },
    { nombre: 'Refrigerador', items: 45 },
    { nombre: 'Congeladora', items: 30 },
    { nombre: 'Almacén', items: 25 },
    { nombre: 'Bar', items: 15 }
  ]
};
