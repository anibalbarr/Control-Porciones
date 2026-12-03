const PLAN_DIARIO = [
  {
    id: 'cereales',
    nombre: 'Cereales',
    meta: 3,
    guia: [
      'Pan marraqueta: 1 diente con miga = 1 porción (minuta: 2 dientes sin miga al desayuno).',
      'Pan molde / centeno / semillas / sin gluten: 2 rebanadas = 1 porción; pan masa madre: 1 grande o 2 pequeñas.',
      'Pastas sin relleno cocidas al dente: 100 g = 1 porción; pastas rellenas: 3/4 taza.',
      'Avena / granola / muesli: 1 1/2 taza o 3 cdas soperas; galletas de arroz/integrales sin azúcar: 2 discos u 80 g.'
    ]
  },
  {
    id: 'verduras_generales',
    nombre: 'Verduras generales',
    meta: 3,
    guia: [
      'Crudas: 100 g = 1 porción (tomate, zanahoria, betarraga, cebolla, espárragos, brócoli, coliflor, zapallo camote, berenjena, calabaza amarilla).',
      'Cocidas: 1/2 taza = 1 porción (alcachofa 1 unidad, porotos verdes, zanahoria, betarraga, cebolla, espárragos, brócoli, coliflor, zapallo camote, calabaza).'
    ]
  },
  {
    id: 'verduras_libre',
    nombre: 'Verduras libre consumo',
    meta: 3,
    guia: [
      'Crudas: 100 g = 1 porción (lechuga, acelga, espinaca, apio, achicoria, repollo, rúcula, zapallo italiano, pepino, endivia, pimentón, champiñón, brotes de dragón, nalca).',
      'Cocidas: 1 taza = 1 porción (acelga, espinaca, repollo, zapallo italiano, pimentón, champiñón, brotes de dragón).'
    ]
  },
  {
    id: 'frutas',
    nombre: 'Frutas',
    meta: 3,
    guia: [
      'Arándanos, frutillas, frambuesas, sandía, melón, piña, cerezas: 100 g o 1 taza = 1 porción.',
      'Manzana, naranja, membrillo, pera, pepino dulce, durazno, damasco, pomelo, tuna: 1 unidad de 100 g = 1 porción.',
      'Plátano: 1/2 unidad = 1 porción; ciruela, damasco, níspero, kiwi, papaya, coco, mandarina: 2 unidades pequeñas; chirimoya, mora, uva: 1/2 taza o 50 g.'
    ]
  },
  {
    id: 'proteinas',
    nombre: 'Proteínas bajas en grasa',
    meta: 7,
    guia: [
      'Aves, cerdo, vacuno o pescados: 100 g a 150 g en crudo = 1 porción.',
      'Huevo: 1 unidad de 80–90 g sin cáscara en crudo = 1 porción.',
      'Legumbres secas remojadas y cocidas: 1/2 a 1 taza = 1 porción; soya hidratada cocida: 1/2 taza; tofu/tempeh crudo: 100–150 g.'
    ]
  },
  {
    id: 'lacteos',
    nombre: 'Lácteos bajos en grasa',
    meta: 2,
    guia: [
      'Leche descremada sin azúcar o bebidas vegetales sin azúcar (avena/legumbres): 200 cc = 1 porción.',
      'Yogur o postres de leche sin azúcar y sin cereal: 100–150 g = 1 porción.',
      'Quesos blancos/untables descremados o sin grasa: 3 cdas soperas o 1 lámina = 1 porción.'
    ]
  },
  {
    id: 'aceites',
    nombre: 'Aceites y grasas',
    meta: 1,
    restriccionCero: true,
    guia: [
      '4 cucharaditas de aceite (oliva, maravilla, canola, pescado, coco, pepita de uva, chía, sésamo) o mayonesa casera = 1 porción.',
      'Nota de tu pauta: restricción total de grasas añadidas/aceites en preparaciones y ensaladas.'
    ]
  },
  {
    id: 'lipidos',
    nombre: 'Alimentos ricos en lípidos',
    meta: 1,
    guia: [
      'Máximo 1 porción al día (si consumes uno, no sumes otro ARL ese mismo día).',
      'Palta: 1 1/2 unidad o 3 cdas soperas; aceitunas: 11 unidades medianas; mantequilla de frutos secos: 2–3 cdas soperas.',
      'Frutos secos sin azúcar, sin sal y sin aceite: maní 30 unid., nueces 5 unid., almendras 26 unid., pistachos 40 unid., avellanas 50 unid.'
    ]
  },
  {
    id: 'azucares',
    nombre: 'Azúcares',
    meta: 0,
    restriccionCero: true,
    guia: [
      'Meta diaria: 0 porciones (restricción total de azúcares).',
      'Preferir isotónicas, jugos, jaleas y barras sin azúcar.'
    ]
  }
];

const MINUTA_COMIDAS = [
  {
    id: 'desayuno',
    titulo: 'Desayuno',
    horario: '07:00 a 08:00',
    opciones: [
      {
        nombre: 'Opción 1: Sándwich pasta de huevo y tomate (sin mayo)',
        items: [
          'Café o té (máx. 2 tazas / 200 cc)',
          'Pan marraqueta: 2 dientes sin miga',
          'Huevos y tomate: 2 unid. + 1/2 unid. (100–70 g)'
        ],
        porcionesTexto: '1 cereal · 1 proteína',
        sumaPorciones: { cereales: 1, proteinas: 1 }
      },
      {
        nombre: 'Opción 2: Pan molde integral con pasta de ave y pimentón',
        items: [
          'Café o té (máx. 2 tazas / 200 cc)',
          'Pan molde integral: 2 rebanadas',
          'Pollo (1 pechuga cocida, 100–150 g) + 1 cda pimentón (10 g), sin grasas ni aceite'
        ],
        porcionesTexto: '1 cereal · 1 proteína',
        sumaPorciones: { cereales: 1, proteinas: 1 }
      },
      {
        nombre: 'Opción 3: Café o té con leche descremada y hallulla con huevo',
        items: [
          'Café o té + leche descremada (máx. 2 tazas / 200 cc)',
          'Hallulla: 1 unidad tamaño normal (100–140 g)',
          'Huevos: 2 unidades (140 g), sin grasas ni aceite'
        ],
        porcionesTexto: '1 cereal · 1 proteína · 1 lácteo',
        sumaPorciones: { cereales: 1, proteinas: 1, lacteos: 1 }
      },
      {
        nombre: 'Opción 4: Bowl de yogurt con chía y fruta + café',
        items: [
          'Café (máx. 2 tazas / 200 cc)',
          'Yogurt protein: 1 unidad (140 g)',
          'Semillas de chía: 1 cucharada sopera (20 g)',
          'Naranja y plátano: 1 unid. (100 g) + 1 unid. (80 g)'
        ],
        porcionesTexto: '1 lácteo · 2 frutas',
        sumaPorciones: { lacteos: 1, frutas: 2 }
      },
      {
        nombre: 'Opción 5: Porridge de avena con manzana y canela',
        items: [
          'Avena: 3 cdas soperas (o 1.5 taza según anexo) cocida en agua o leche descremada sin azúcar',
          'Manzana: 1 unidad de 100 g picada con canela',
          'Café o té sin azúcar (máx. 200 cc)'
        ],
        porcionesTexto: '1 cereal · 1 fruta',
        sumaPorciones: { cereales: 1, frutas: 1 }
      },
      {
        nombre: 'Opción 6: Tostadas con quesillo y tomate',
        items: [
          'Pan pita mediana o 2 rebanadas de pan molde integral',
          'Quesillo o queso blanco descremado: 3 cdas soperas',
          'Tomate en rodajas (100 g) + orégano, sin aceite'
        ],
        porcionesTexto: '1 cereal · 1 lácteo · 1 V. general',
        sumaPorciones: { cereales: 1, lacteos: 1, verduras_generales: 1 }
      }
    ]
  },
  {
    id: 'snacks',
    titulo: 'Snacks entremedio',
    horario: 'Colaciones para completar metas',
    opciones: [
      {
        nombre: 'Snack 1: Fruta + proteína magra',
        items: [
          '1 porción de fruta (ej. manzana 100 g o 1 taza frutos rojos)',
          '1 porción de proteína magra (ej. 1 huevo o jamón de pavo según anexo)'
        ],
        porcionesTexto: '1 fruta · 1 proteína',
        sumaPorciones: { frutas: 1, proteinas: 1 }
      },
      {
        nombre: 'Snack 2: Lácteo descremado + fruta',
        items: [
          '1 porción de lácteo descremado sin azúcar (ej. 200 cc leche o yogur)',
          '1 porción de fruta (ej. 1/2 plátano o 100 g fruta)'
        ],
        porcionesTexto: '1 lácteo · 1 fruta',
        sumaPorciones: { lacteos: 1, frutas: 1 }
      },
      {
        nombre: 'Snack 3: Porción de ARL (1 al día máx.) + verdura',
        items: [
          '1 porción de alimento rico en lípidos (ej. 26 almendras sin sal ni azúcar o 1.5 palta)',
          '1 porción de verdura general o libre consumo (ej. 100 g tomate o pepino)'
        ],
        porcionesTexto: '1 ARL · 1 V. general',
        sumaPorciones: { lipidos: 1, verduras_generales: 1 }
      },
      {
        nombre: 'Snack 4: Refuerzo proteico y verdura cocida',
        items: [
          '1 porción de proteína magra (ej. pollo/pavo/atún/legumbres según anexo)',
          '1 porción de verdura general (ej. 1/2 taza zanahoria/brócoli cocido)'
        ],
        porcionesTexto: '1 proteína · 1 V. general',
        sumaPorciones: { proteinas: 1, verduras_generales: 1 }
      },
      {
        nombre: 'Snack 5: Galletas de arroz sin azúcar + fruta',
        items: [
          '2 discos de galleta de arroz o cereal sin azúcar',
          '1 porción de fruta (ej. 2 mandarinas pequeñas o 100 g piña/sandía)'
        ],
        porcionesTexto: '1 cereal · 1 fruta',
        sumaPorciones: { cereales: 1, frutas: 1 }
      },
      {
        nombre: 'Snack 6: Bastones de pepino/apio + proteína magra',
        items: [
          '1 porción de verdura libre consumo (100 g pepino, apio o pimentón crudo)',
          '1 porción de proteína magra (ej. atún al agua o huevo duro)'
        ],
        porcionesTexto: '1 V. libre consumo · 1 proteína',
        sumaPorciones: { verduras_libre: 1, proteinas: 1 }
      }
    ]
  },
  {
    id: 'almuerzo',
    titulo: 'Almuerzo',
    horario: '13:00 a 14:00 · Sin grasas ni aceites',
    opciones: [
      {
        nombre: 'Opción 1: Pollo al limón al horno, papas y ensalada',
        items: [
          'Trutro completo + aliños / rodajas de limón (150 g)',
          'Papa en bastones: 1 unidad (100 g)',
          'Pepino (1/2 unid., 50 g) + lechuga (1 taza, 100 g) solo con limón y sal',
          'Postre: jalea sin azúcar (1 unid., 100 g)'
        ],
        porcionesTexto: '1 proteína · 1 cereal · 1.5 V. libre consumo',
        sumaPorciones: { proteinas: 1, cereales: 1, verduras_libre: 1.5 }
      },
      {
        nombre: 'Opción 2: Albóndigas de pavo con salsa roja y corbatitas',
        items: [
          'Albóndigas de pavo (150 g) + salsa roja simple (100 g)',
          'Pasta corbatitas: 1 taza (100 g)',
          'Ensalada repollo (1 taza, 100 g) y zanahoria (2 cdas, 20 g) solo con limón',
          'Postre: jalea sin azúcar (1 unid., 100 g)'
        ],
        porcionesTexto: '1 proteína · 1 cereal · 1 V. libre consumo · 0.5 V. general',
        sumaPorciones: { proteinas: 1, cereales: 1, verduras_libre: 1, verduras_generales: 0.5 }
      },
      {
        nombre: 'Opción 3: Pimentón o zapallo italiano relleno con pino y queso',
        items: [
          'Pimentón o zapallo italiano: 1 unidad (100 g)',
          'Pino de carne: 1 taza (100 g)',
          'Queso: 2 láminas (10–15 g)',
          'Ensalada de lechuga (1 taza, 100 g) solo con limón + jalea sin azúcar (100 g)'
        ],
        porcionesTexto: '1 V. general · 1 proteína · 1 lácteo · 1 V. libre consumo',
        sumaPorciones: { verduras_generales: 1, proteinas: 1, lacteos: 1, verduras_libre: 1 }
      },
      {
        nombre: 'Opción 4: Lentejas o porotos guisados con verduras y arroz/cereal',
        items: [
          'Legumbres cocidas (lentejas/porotos/garbanzos): 1/2 a 1 taza',
          'Verduras generales cocidas: 1/2 taza (ej. zanahoria o zapallo camote)',
          'Ensalada fresca libre consumo (1 taza lechuga/pepino) + jalea sin azúcar'
        ],
        porcionesTexto: '1 proteína · 1 V. general · 1 V. libre consumo',
        sumaPorciones: { proteinas: 1, verduras_generales: 1, verduras_libre: 1 }
      },
      {
        nombre: 'Opción 5: Pescado al horno (merluza/reineta/salmón) con camote y brócoli',
        items: [
          'Pescado crudo: 100–150 g al horno con limón y especias',
          'Camote o papa cocida: 1 unidad (100 g)',
          'Brócoli o coliflor: 1/2 taza cocido + lechuga (1 taza)',
          'Postre: jalea sin azúcar (100 g)'
        ],
        porcionesTexto: '1 proteína · 1 cereal · 1 V. general · 1 V. libre consumo',
        sumaPorciones: { proteinas: 1, cereales: 1, verduras_generales: 1, verduras_libre: 1 }
      }
    ]
  },
  {
    id: 'pre_entreno',
    titulo: 'Pre-entreno',
    horario: 'Antes de entrenar',
    opciones: [
      {
        nombre: 'Opción 1: Barrita de proteína + agua o café sin azúcar',
        items: [
          'Barrita de proteína: 1 unidad (40 g)',
          'Agua o café sin azúcar: 1 taza (200 cc)'
        ],
        porcionesTexto: '1 proteína',
        sumaPorciones: { proteinas: 1 }
      },
      {
        nombre: 'Opción 2: Cajita de café con leche sin azúcar + plátano',
        items: [
          'Cajita café sin azúcar (ej. Danone): 1 taza (200 cc)',
          'Plátano: 1 unidad pequeña (80 g)'
        ],
        porcionesTexto: '1 fruta',
        sumaPorciones: { frutas: 1 }
      },
      {
        nombre: 'Opción 3: Café sin azúcar + galletas mizos chocolate',
        items: [
          'Café sin azúcar: 1 taza (200 cc)',
          'Galletas mizos chocolate: 1/2 paquete chico (12.5 g)'
        ],
        porcionesTexto: '0.5 cereal',
        sumaPorciones: { cereales: 0.5 }
      },
      {
        nombre: 'Opción 4: Fruta rápida + agua o café sin azúcar',
        items: [
          '1 porción de fruta de fácil digestión (ej. 1/2 plátano o 100 g sandía/piña)',
          'Agua o café sin azúcar: 200 cc'
        ],
        porcionesTexto: '1 fruta',
        sumaPorciones: { frutas: 1 }
      },
      {
        nombre: 'Opción 5: Tostada con mermelada/sin azúcar o galleta de arroz',
        items: [
          '2 discos de galleta de arroz o 1 rebanada de pan sin azúcar',
          'Agua o té sin azúcar: 200 cc'
        ],
        porcionesTexto: '1 cereal',
        sumaPorciones: { cereales: 1 }
      }
    ]
  },
  {
    id: 'post_entreno',
    titulo: 'Post-entreno',
    horario: 'Reponer electrolitos y sodio',
    opciones: [
      {
        nombre: 'Opción 1: Isotónica sin azúcar + barrita de proteína',
        items: [
          'Suerox o Jugo Go! / Gatorade sin azúcar: 500 cc',
          'Barrita de proteína baja en carbos: 1 unidad'
        ],
        porcionesTexto: '1 proteína',
        sumaPorciones: { proteinas: 1 }
      },
      {
        nombre: 'Opción 2: Isotónica + yogurt protein + fruta',
        items: [
          'Suerox o Jugo Go! / Gatorade sin azúcar: 500 cc',
          'Yogurt protein: 140 cc',
          'Manzana: 1 unidad pequeña (100 g)'
        ],
        porcionesTexto: '1 proteína · 1 fruta',
        sumaPorciones: { proteinas: 1, frutas: 1 }
      },
      {
        nombre: 'Opción 3: Leche descremada sin azúcar + fruta',
        items: [
          'Leche descremada sin azúcar: 200 cc',
          '1 porción de fruta (ej. 1/2 plátano o 100 g fruta)',
          'Isotónica o agua con sodio según entrenamiento'
        ],
        porcionesTexto: '1 lácteo · 1 fruta',
        sumaPorciones: { lacteos: 1, frutas: 1 }
      },
      {
        nombre: 'Opción 4: Proteína magra + electrolitos sin azúcar',
        items: [
          'Isotónica o Jugo Go! sin azúcar: 500 cc',
          '1 porción de proteína magra (ej. 1 huevo o 100–150 g pollo/pavo)'
        ],
        porcionesTexto: '1 proteína',
        sumaPorciones: { proteinas: 1 }
      }
    ]
  },
  {
    id: 'cena',
    titulo: 'Cena',
    horario: '20:30 a 21:00 · Sin grasas ni aceites',
    opciones: [
      {
        nombre: 'Opción 1: Pollo con chapsui de verduras y fideos',
        items: [
          'Pollo: 1 pechuga (130–150 g)',
          'Chapsui verduras: 1 taza (100 g)',
          'Corbatitas: 1/2 taza (50 g)',
          'Postre: jalea sin azúcar (1 unid., 100 g)'
        ],
        porcionesTexto: '1 proteína · 1 V. general · 1 V. libre consumo · 0.5 cereal',
        sumaPorciones: { proteinas: 1, verduras_generales: 1, verduras_libre: 1, cereales: 0.5 }
      },
      {
        nombre: 'Opción 2: Guiso de atún con espinacas, champiñones y papa',
        items: [
          'Atún: 1 lata (150 g)',
          'Espinacas (1 taza, 100 g, pesar en crudo) + champiñones (1 unid., 100 g)',
          'Papa cocida: 1 taza (100 g)',
          'Postre: jalea sin azúcar (1 unid., 100 g)'
        ],
        porcionesTexto: '1 proteína · 2 V. libre consumo · 1 cereal',
        sumaPorciones: { proteinas: 1, verduras_libre: 2, cereales: 1 }
      },
      {
        nombre: 'Opción 3: Salsa boloñesa con cubitos de zapallo italiano',
        items: [
          'Pino de carne + salsa roja: 1 cucharón y 2 cdas (150 g total)',
          'Cubitos de zapallo italiano (simulando pasta): 1 unidad mediana (100 g)',
          'Postre: jalea sin azúcar (1 unid., 100 g)'
        ],
        porcionesTexto: '1 proteína · 1 V. libre consumo',
        sumaPorciones: { proteinas: 1, verduras_libre: 1 }
      },
      {
        nombre: 'Opción 4: Tortilla de huevo con verduras (sin aceite)',
        items: [
          'Huevo: 1 unidad (80–90 g)',
          'Verduras libre consumo (espinaca, champiñón o pimentón): 1 taza',
          'Verdura general (tomate o cebolla): 1/2 taza cocida o 100 g cruda',
          'Postre: jalea sin azúcar (100 g)'
        ],
        porcionesTexto: '1 proteína · 1 V. libre consumo · 1 V. general',
        sumaPorciones: { proteinas: 1, verduras_libre: 1, verduras_generales: 1 }
      },
      {
        nombre: 'Opción 5: Pollo o pavo a la plancha con ensalada mixta',
        items: [
          'Pechuga de pollo o pavo: 100–150 g sin aceite',
          'Lechuga, pepino o rúcula: 1 taza (100 g)',
          'Postre: jalea sin azúcar (100 g)'
        ],
        porcionesTexto: '1 proteína · 1 V. libre consumo',
        sumaPorciones: { proteinas: 1, verduras_libre: 1 }
      }
    ]
  }
];

const META_VASOS_AGUA = 10; // 10 vasos de 250 ml = 2.5 L diarios
const ML_POR_VASO = 250;

const STORAGE_KEY = 'control_porciones_anibal_v1';
const PREFS_KEY = 'control_porciones_prefs_v1';

function hoyClave() {
  return new Date().toISOString().slice(0, 10);
}

function cargarEstado() {
  const hoy = hoyClave();
  const baseConteos = Object.fromEntries(PLAN_DIARIO.map((g) => [g.id, 0]));
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { fecha: hoy, conteos: baseConteos, vasosAgua: 0 };
    const parsed = JSON.parse(raw);
    if (parsed.fecha !== hoy) {
      return { fecha: hoy, conteos: baseConteos, vasosAgua: 0 };
    }
    return {
      fecha: hoy,
      conteos: { ...baseConteos, ...parsed.conteos },
      vasosAgua: Math.max(0, Number(parsed.vasosAgua) || 0)
    };
  } catch {
    return { fecha: hoy, conteos: baseConteos, vasosAgua: 0 };
  }
}

function guardarEstado(estado) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
}

function cargarPrefs() {
  try {
    return (
      JSON.parse(localStorage.getItem(PREFS_KEY)) || {
        telefono: '',
        nota: '',
        recordatorioAgua: false,
        intervaloAguaMin: 60
      }
    );
  } catch {
    return { telefono: '', nota: '', recordatorioAgua: false, intervaloAguaMin: 60 };
  }
}

function guardarPrefs(prefs) {
  localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
}

function evaluarGrupo(grupo, actual) {
  if (grupo.restriccionCero || grupo.meta === 0) {
    if (actual === 0) {
      return { estado: 'cumplido', icono: '✅', texto: 'Cumplido (0)' };
    }
    return { estado: 'excedido', icono: '❌', texto: 'No cumplido (restricción 0)' };
  }

  if (actual > grupo.meta) {
    return { estado: 'excedido', icono: '❌', texto: `Excedido (+${Number((actual - grupo.meta).toFixed(1))})` };
  }
  if (actual === grupo.meta) {
    return { estado: 'cumplido', icono: '✅', texto: 'Cumplido' };
  }
  return { estado: 'pendiente', icono: '⚠️', texto: `Faltan ${Number((grupo.meta - actual).toFixed(1))}` };
}

let estado = cargarEstado();
let prefs = cargarPrefs();
let momentoActivo = MINUTA_COMIDAS[0].id;
let timerAguaId = null;

const listaEl = document.getElementById('lista-porciones');
const fechaHoyEl = document.getElementById('fecha-hoy');
const numeroWaEl = document.getElementById('numero-wa');
const notaDiaEl = document.getElementById('nota-dia');
const modalEl = document.getElementById('modal-guia');
const modalTituloEl = document.getElementById('modal-titulo');
const modalCuerpoEl = document.getElementById('modal-cuerpo');
const minutaTabsEl = document.getElementById('minuta-tabs');
const minutaOpcionesEl = document.getElementById('minuta-opciones');
const minutaHorarioEl = document.getElementById('minuta-horario');
const aguaEstadoEl = document.getElementById('agua-estado');
const barraAguaFillEl = document.getElementById('barra-agua-fill');
const checkRecordatorioEl = document.getElementById('check-recordatorio-agua');
const selectIntervaloEl = document.getElementById('select-intervalo-agua');
const avisoAguaEl = document.getElementById('aviso-agua');

fechaHoyEl.textContent = new Date().toLocaleDateString('es-CL', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric'
});

numeroWaEl.value = prefs.telefono || '';
notaDiaEl.value = prefs.nota || '';
checkRecordatorioEl.checked = Boolean(prefs.recordatorioAgua);
selectIntervaloEl.value = String(prefs.intervaloAguaMin || 60);

function sonarAvisoAgua() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 660;
    gain.gain.value = 0.08;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    setTimeout(() => {
      osc.stop();
      ctx.close();
    }, 220);
  } catch {
    // Ignorar si el navegador bloquea audio sin interacción previa
  }
}

function configurarTemporizadorAgua() {
  if (timerAguaId) {
    clearInterval(timerAguaId);
    timerAguaId = null;
  }
  if (!prefs.recordatorioAgua) {
    avisoAguaEl.classList.add('oculto');
    return;
  }
  const minutos = Number(prefs.intervaloAguaMin) || 60;
  timerAguaId = setInterval(() => {
    avisoAguaEl.classList.remove('oculto');
    sonarAvisoAgua();
  }, minutos * 60 * 1000);
}

function renderAgua() {
  const vasos = estado.vasosAgua || 0;
  const litros = ((vasos * ML_POR_VASO) / 1000).toFixed(2);
  const metaLitros = ((META_VASOS_AGUA * ML_POR_VASO) / 1000).toFixed(1);
  const pct = Math.min(100, Math.round((vasos / META_VASOS_AGUA) * 100));

  aguaEstadoEl.textContent = `${vasos} / ${META_VASOS_AGUA} vasos (${litros} L / ${metaLitros} L)`;
  barraAguaFillEl.style.width = `${pct}%`;
}

function setVasosAgua(nuevoValor) {
  estado.fecha = hoyClave();
  estado.vasosAgua = Math.max(0, nuevoValor);
  guardarEstado(estado);
  renderAgua();
}

function setConteo(id, nuevoValor) {
  estado.fecha = hoyClave();
  estado.conteos[id] = Math.max(0, Number(nuevoValor.toFixed(1)));
  guardarEstado(estado);
  renderPorciones();
}

function aplicarOpcionMinuta(sumaPorciones) {
  estado.fecha = hoyClave();
  Object.entries(sumaPorciones).forEach(([id, delta]) => {
    const actual = estado.conteos[id] || 0;
    estado.conteos[id] = Math.max(0, Number((actual + delta).toFixed(1)));
  });
  guardarEstado(estado);
  renderPorciones();
}

function abrirGuia(grupo) {
  modalTituloEl.textContent = `${grupo.nombre} (Meta: ${grupo.meta})`;
  const ul = document.createElement('ul');
  grupo.guia.forEach((linea) => {
    const li = document.createElement('li');
    li.textContent = linea;
    ul.appendChild(li);
  });
  modalCuerpoEl.replaceChildren(ul);
  modalEl.classList.remove('oculto');
}

function renderPorciones() {
  listaEl.replaceChildren();

  PLAN_DIARIO.forEach((grupo) => {
    const actual = estado.conteos[grupo.id] || 0;
    const evalGrupo = evaluarGrupo(grupo, actual);
    const circulosVisuales = Math.ceil(Math.max(grupo.meta, actual));

    const card = document.createElement('article');
    card.className = 'grupo-card';

    const top = document.createElement('div');
    top.className = 'grupo-top';

    const nombreWrap = document.createElement('div');
    nombreWrap.className = 'grupo-nombre-wrap';

    const nombre = document.createElement('span');
    nombre.className = 'grupo-nombre';
    nombre.textContent = grupo.nombre;

    const btnGuia = document.createElement('button');
    btnGuia.type = 'button';
    btnGuia.className = 'btn-guia';
    btnGuia.textContent = '?';
    btnGuia.setAttribute('aria-label', `Ver equivalencias de ${grupo.nombre}`);
    btnGuia.addEventListener('click', () => abrirGuia(grupo));

    nombreWrap.append(nombre, btnGuia);

    const contador = document.createElement('span');
    contador.className = 'contador';
    contador.textContent = `${actual} / ${grupo.meta}`;
    if (evalGrupo.estado === 'excedido') {
      contador.classList.add('excedido');
    } else if (evalGrupo.estado === 'cumplido') {
      contador.classList.add('completo');
    }

    top.append(nombreWrap, contador);
    card.appendChild(top);

    const circulosWrap = document.createElement('div');
    circulosWrap.className = 'circulos';

    if (circulosVisuales === 0) {
      const msg = document.createElement('span');
      msg.className = 'sin-porciones';
      msg.textContent = grupo.restriccionCero
        ? 'Restricción: 0 porciones hoy'
        : 'Sin porciones asignadas hoy';
      circulosWrap.appendChild(msg);
    } else {
      for (let i = 1; i <= circulosVisuales; i++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'circulo-btn';
        const marcado = i <= Math.ceil(actual) && actual > 0;
        if (marcado) {
          btn.classList.add('marcado');
          if (grupo.restriccionCero || i > grupo.meta) {
            btn.classList.add('extra');
          }
        }
        btn.setAttribute('aria-label', `${grupo.nombre} porción ${i}`);
        btn.addEventListener('click', () => {
          const siguiente = actual === i ? i - 1 : i;
          setConteo(grupo.id, siguiente);
        });
        circulosWrap.appendChild(btn);
      }
    }

    card.appendChild(circulosWrap);
    listaEl.appendChild(card);
  });
}

function renderMinuta() {
  minutaTabsEl.replaceChildren();
  minutaOpcionesEl.replaceChildren();

  const momentoActual = MINUTA_COMIDAS.find((m) => m.id === momentoActivo) || MINUTA_COMIDAS[0];
  minutaHorarioEl.textContent = momentoActual.horario;

  MINUTA_COMIDAS.forEach((momento) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tab-btn';
    if (momento.id === momentoActual.id) btn.classList.add('activa');
    btn.textContent = momento.titulo;
    btn.addEventListener('click', () => {
      momentoActivo = momento.id;
      renderMinuta();
    });
    minutaTabsEl.appendChild(btn);
  });

  momentoActual.opciones.forEach((op) => {
    const card = document.createElement('article');
    card.className = 'opcion-card';

    const titulo = document.createElement('h3');
    titulo.className = 'opcion-titulo';
    titulo.textContent = op.nombre;

    const ul = document.createElement('ul');
    ul.className = 'opcion-lista';
    op.items.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });

    const pie = document.createElement('div');
    pie.className = 'opcion-pie';

    const porc = document.createElement('span');
    porc.className = 'opcion-porciones';
    porc.textContent = op.porcionesTexto;

    const btnSumar = document.createElement('button');
    btnSumar.type = 'button';
    btnSumar.className = 'btn-aplicar';
    btnSumar.textContent = '+ Sumar al checklist';
    btnSumar.addEventListener('click', () => aplicarOpcionMinuta(op.sumaPorciones));

    pie.append(porc, btnSumar);
    card.append(titulo, ul, pie);
    minutaOpcionesEl.appendChild(card);
  });
}

function render() {
  renderAgua();
  renderPorciones();
  renderMinuta();
}

function reiniciarDia() {
  estado.conteos = Object.fromEntries(PLAN_DIARIO.map((g) => [g.id, 0]));
  estado.vasosAgua = 0;
  estado.fecha = hoyClave();
  guardarEstado(estado);
  render();
}

document.getElementById('btn-agua-mas').addEventListener('click', () => {
  setVasosAgua((estado.vasosAgua || 0) + 1);
});

document.getElementById('btn-agua-menos').addEventListener('click', () => {
  setVasosAgua((estado.vasosAgua || 0) - 1);
});

document.getElementById('btn-ok-agua').addEventListener('click', () => {
  setVasosAgua((estado.vasosAgua || 0) + 1);
  avisoAguaEl.classList.add('oculto');
});

checkRecordatorioEl.addEventListener('change', () => {
  prefs.recordatorioAgua = checkRecordatorioEl.checked;
  guardarPrefs(prefs);
  configurarTemporizadorAgua();
});

selectIntervaloEl.addEventListener('change', () => {
  prefs.intervaloAguaMin = Number(selectIntervaloEl.value) || 60;
  guardarPrefs(prefs);
  configurarTemporizadorAgua();
});

document.getElementById('btn-reset').addEventListener('click', () => {
  reiniciarDia();
});

document.getElementById('btn-cerrar-modal').addEventListener('click', () => {
  modalEl.classList.add('oculto');
});

modalEl.addEventListener('click', (e) => {
  if (e.target === modalEl) modalEl.classList.add('oculto');
});

numeroWaEl.addEventListener('input', () => {
  prefs.telefono = numeroWaEl.value.replace(/\D/g, '');
  guardarPrefs(prefs);
});

notaDiaEl.addEventListener('input', () => {
  prefs.nota = notaDiaEl.value;
  guardarPrefs(prefs);
});

document.getElementById('btn-whatsapp').addEventListener('click', () => {
  let cumplidos = 0;
  let noCumplidos = 0;

  const lineas = PLAN_DIARIO.map((g) => {
    const actual = estado.conteos[g.id] || 0;
    const ev = evaluarGrupo(g, actual);
    if (ev.estado === 'cumplido') {
      cumplidos++;
    } else {
      noCumplidos++;
    }
    return `· ${g.nombre}: ${actual}/${g.meta} ${ev.icono} (${ev.texto})`;
  });

  const vasos = estado.vasosAgua || 0;
  const litros = ((vasos * ML_POR_VASO) / 1000).toFixed(2);
  const lineaAgua = `· Agua: ${vasos}/${META_VASOS_AGUA} vasos (${litros} L)`;

  const objetivoGeneral =
    noCumplidos === 0
      ? `Objetivo del día: *CUMPLIDO* (${cumplidos}/${PLAN_DIARIO.length} grupos)`
      : `Objetivo del día: *NO CUMPLIDO* (${cumplidos}/${PLAN_DIARIO.length} grupos cumplidos · ${noCumplidos} pendientes o excedidos)`;

  const nota = notaDiaEl.value.trim();
  const mensaje = [
    `*Reporte de Porciones - ${fechaHoyEl.textContent}*`,
    ...lineas,
    lineaAgua,
    '',
    objetivoGeneral,
    nota ? `*Nota:* ${nota}` : ''
  ]
    .filter(Boolean)
    .join('\n');

  const tel = numeroWaEl.value.replace(/\D/g, '');
  const url = `https://wa.me/${tel}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, '_blank', 'noopener,noreferrer');

  reiniciarDia();
});

configurarTemporizadorAgua();
render();