export default {
  ui: {
    prologueTitle: "El prólogo · La promesa",
    epilogueTitle: "Epílogo · El viaje continúa",
    moveGuide: "Muévete con WASD o las flechas. Acércate a un objeto y pulsa E para examinarlo.",
    touchGuide: "Usa las flechas táctiles para moverte. Acércate a un objeto antes de interactuar.",
    interactPrompt: "Pulsa E o toca Interactuar para examinar",
    noNearby: "Explora el lugar y acércate a un punto iluminado.",
    begin: "Entrar en la misión",
    next: "Continuar",
    hint: "Pista",
    journal: "Archivo",
    close: "Cerrar",
    back: "Menú",
    confirm: "Comprobar configuración",
    reset: "Reiniciar pasos",
    step: "Paso",
    of: "de",
    correct: "Bien. La evidencia apoya esta decisión.",
    incorrect: "Ese paso no encaja con la evidencia. Revisa las pistas e inténtalo otra vez.",
    componentSelected: "Pieza seleccionada. Ahora colócala en el paso que corresponde.",
    selectComponent: "Selecciona primero una pieza del banco.",
    notReady: "Aún faltan objetivos. Explora e interactúa con los puntos marcados.",
    missionComplete: "Misión completada",
    objectivesComplete: "objetivos completados",
    evidenceAdded: "Evidencia añadida al archivo.",
    evidenceTitle: "Evidencia reunida",
    noEvidence: "Todavía no has reunido evidencia.",
    legacyEvidence: "Evidencia heredada · solo lectura",
    achievements: "Logros",
    noAchievements: "Los logros aparecerán aquí al completar hitos.",
    hintCount: "Pistas usadas",
    pause: "Pausa",
    resume: "Reanudar",
    settings: "Ajustes",
    mainMenu: "Menú principal",
    chooseMission: "Elige una misión",
    locked: "Completa la misión anterior para desbloquearla.",
    saved: "Progreso guardado automáticamente.",
    scientificNote: "Nota científica"
  },
  prologue: {
    pages: [
      {
        title: "La promesa",
        body: "Desde niño, Carlos Tutiven miraba el cielo y soñaba con llegar a Marte. Años después, ese sueño lo llevó a un laboratorio lleno de mapas, cálculos y preguntas."
      },
      {
        title: "Dos exploradores",
        body: "Junto a John Reynolds, su amigo y colega, Carlos empezó a diseñar una nave experimental. John siempre recordaba que una gran aventura también necesita un plan para volver."
      },
      {
        title: "Una señal por encontrar",
        body: "Un primer prototipo, una pérdida inesperada y una señal lejana cambiarían el rumbo de la misión. Todo empieza en el laboratorio: el lugar donde una pregunta se convierte en trabajo."
      }
    ]
  },
  missions: {
    "the-dream": {
      title: "El sueño",
      location: "Laboratorio de Carlos",
      intro: "Carlos y John preparan su primera expedición. Antes de construir una nave, deben planear una ruta corregible y diseñar una cápsula que pueda sobrevivir por sí sola.",
      objective: "Investiga el laboratorio, traza una trayectoria con puntos de corrección y comprueba los sistemas autónomos de la cápsula.",
      hints: [
        "Una nave en movimiento no necesita empujar el aire. Los propulsores cambian su velocidad cuando hace falta.",
        "La ruta segura pasa por puntos de navegación; usa una corrección para acercarte a Marte.",
        "Una cápsula independiente necesita energía, soporte vital, comunicación y navegación."
      ],
      outro: "El plan queda trazado. John sonríe junto al prototipo: «La seguridad no es lo contrario de la aventura; es lo que permite continuarla»."
    },
    "infinity-i-gen": {
      title: "INFINITY I GEN",
      location: "Centro de ensamblaje",
      intro: "INFINITY I GEN será una nave experimental de propulsión química. El equipo prepara un modelo conceptual: cada pieza debe estar conectada en el orden correcto.",
      objective: "Examina los componentes y organiza el flujo del motor químico sin confundir el esquema con una prueba de vuelo real.",
      hints: [
        "El combustible y el oxidante se guardan por separado hasta llegar a la cámara.",
        "La reacción ocurre en la cámara de combustión.",
        "La tobera acelera los gases hacia atrás; el cambio de momento produce empuje hacia delante."
      ],
      outro: "La secuencia del motor está completa. Es una explicación esquemática de la propulsión química, no una simulación de un motor real."
    },
    "the-accident": {
      title: "El accidente",
      location: "Vuelo de prueba",
      intro: "Una vibración sacude la nave. La presión sube y las alarmas se encienden. La voz de John llega entre la estática: «Carlos, activa el protocolo. ¡Ahora!»",
      objective: "Sigue el protocolo de emergencia para proteger a la tripulación y separar la cápsula autónoma.",
      hints: [
        "En una emergencia, las personas y el soporte vital van primero.",
        "Aísla el módulo dañado antes de activar la separación.",
        "Tras separarse, la cápsula necesita una baliza autónoma. La comunicación con John se pierde; su destino no está confirmado."
      ],
      outro: "La cápsula se separa y su baliza emite un pulso. John no responde. Carlos no sabe qué ocurrió y conserva la esperanza."
    },
    "a-new-hope": {
      title: "Una nueva esperanza",
      location: "Laboratorio de investigación",
      intro: "La pérdida de contacto con John pesa sobre Carlos. Entre las notas de su amigo encuentra ideas para una nueva nave y una herramienta que compara hipótesis.",
      objective: "Evalúa las recomendaciones con criterio científico y separa una hipótesis prometedora de una tecnología demostrada.",
      hints: [
        "Una recomendación de software no puede reemplazar la seguridad de la tripulación.",
        "Compara resultados con las notas y deja claro qué datos faltan.",
        "La AGI sigue siendo hipotética. La fusión ocurre en las estrellas, pero su uso en propulsión espacial continúa siendo experimental."
      ],
      outro: "Carlos elige investigar la fusión con cautela. La herramienta ayuda a explorar ideas; no es una AGI real ni una autoridad científica."
    },
    eureka: {
      title: "¡Eureka!",
      location: "Centro de ingeniería INFINITY II GEN",
      intro: "El equipo estudia un concepto experimental para INFINITY II GEN. La consola representa relaciones entre sistemas; no demuestra que exista un motor de fusión listo para volar.",
      objective: "Ajusta el modelo para equilibrar confinamiento, refrigeración, protección y transferencia de energía.",
      hints: [
        "El plasma contiene partículas cargadas; los campos magnéticos pueden confinarlas en algunos diseños experimentales.",
        "Un modelo estable también debe gestionar el calor y la radiación.",
        "Transfiere energía al propulsante de forma controlada y deja el plasma aislado."
      ],
      outro: "¡Eureka! El modelo alcanza un equilibrio. La propulsión de fusión espacial sigue siendo una idea experimental, no una tecnología operativa."
    },
    "unexpected-signal": {
      title: "La señal inesperada",
      location: "Control de misión",
      intro: "Después de años sin noticias, una estación detecta un pulso repetido cerca de Marte. El identificador coincide con la baliza de emergencia de la cápsula.",
      objective: "Triangula una zona probable teniendo en cuenta la incertidumbre y prepara una búsqueda responsable.",
      hints: [
        "Compara las observaciones desde varias estaciones; la señal más fuerte no basta para fijar una posición.",
        "Las líneas se cruzan en una región. La medición no da un punto perfecto.",
        "Antes de partir, verifica coordenadas, comunicaciones y soporte vital."
      ],
      outro: "La señal es una pista, no una prueba de supervivencia. Carlos prepara INFINITY II GEN para buscar la cápsula en Marte."
    },
    "beyond-the-planets": {
      title: "Más allá de los planetas",
      location: "Marte · zona de aterrizaje",
      intro: "INFINITY II GEN aterriza sobre el polvo rojo. El viento golpea el casco de Carlos y la baliza vuelve a sonar. La cápsula podría estar al otro lado de la cresta.",
      objective: "Prepara el equipo, sigue las pistas físicas y las lecturas de radio, y acércate a la cápsula con cuidado.",
      hints: [
        "Comprueba el traje presurizado, la radio y la energía del rover antes de salir.",
        "Las huellas avanzan hacia la cresta; compara la intensidad de la baliza en cada parada.",
        "Llama primero, comprueba la escotilla y la presión, y luego ábrela con cuidado."
      ],
      outro: "La escotilla se abre. John, agotado pero vivo, mira a Carlos: «Sabía que volverías». Los amigos se abrazan bajo el cielo de Marte."
    }
  },
  hotspots: {
    "the-dream": {
      notebook: { title: "Cuaderno de Carlos", detail: "En el margen, Carlos anotó: «Una meta enorme empieza con una buena pregunta»." },
      trajectory: { title: "Mesa de navegación", detail: "Las órbitas se proyectan sobre la mesa. Cada corrección modifica el punto de llegada." },
      capsule: { title: "Cápsula de emergencia", detail: "John insiste en que la cápsula pueda funcionar aunque falle la nave principal." }
    },
    "infinity-i-gen": {
      fuel: { title: "Tanque de hidrógeno", detail: "El combustible se almacena por separado del oxidante y se alimenta hacia la cámara." },
      oxidizer: { title: "Línea de oxígeno", detail: "El oxígeno líquido es el oxidante del esquema; no se mezcla con el aire de la cabina." },
      assembly: { title: "Banco de ensamblaje", detail: "Organiza el recorrido desde los reactivos hasta la salida de los gases." },
      nozzle: { title: "Tobera de pruebas", detail: "Los gases salen hacia atrás; por conservación del momento, la nave recibe empuje hacia delante." }
    },
    "the-accident": {
      telemetry: { title: "Telemetría inestable", detail: "La presión aumenta y la vibración empeora. El protocolo prioriza a la tripulación." },
      protocol: { title: "Panel de emergencia", detail: "La cápsula conserva energía, soporte vital, radio y navegación de forma independiente." },
      radio: { title: "Radio de John", detail: "Solo se oye estática. La última transmisión termina antes de confirmar dónde está John." }
    },
    "a-new-hope": {
      notes: { title: "Notas de John", detail: "«Un modelo útil también debe mostrar qué datos faltan», escribió John." },
      research: { title: "Interfaz de investigación", detail: "Compara las recomendaciones del modelo con la evidencia y con las necesidades de seguridad." },
      simulation: { title: "Simulación conceptual", detail: "La simulación ayuda a explorar posibilidades, pero necesita revisión humana y experimentos." }
    },
    eureka: {
      coils: { title: "Bobinas magnéticas", detail: "El esquema representa el confinamiento de partículas cargadas en un modelo experimental." },
      reactor: { title: "Consola del reactor", detail: "Ajusta cada sistema y observa cómo se equilibran en este modelo simplificado." },
      cooling: { title: "Circuito de refrigeración", detail: "La extracción de calor y la protección radiológica son retos complejos de ingeniería." }
    },
    "unexpected-signal": {
      antenna: { title: "Antena orbital", detail: "La estación registra pulsos débiles que coinciden con el identificador de emergencia." },
      observatory: { title: "Mapa de observaciones", detail: "Cruza las lecturas de las estaciones. La incertidumbre define una zona de búsqueda." },
      "flight-plan": { title: "Plan de búsqueda", detail: "Una pista no garantiza que haya supervivientes. Prepara la misión y verifica sus sistemas." }
    },
    "beyond-the-planets": {
      "suit-check": { title: "Comprobación del equipo", detail: "La atmósfera marciana es muy tenue. Carlos revisa el traje, la radio y la energía del rover." },
      tracks: { title: "Huellas en el polvo", detail: "Las marcas atraviesan el polvo y continúan hacia la cresta." },
      beacon: { title: "Baliza de la cápsula", detail: "El pulso se fortalece al avanzar hacia la zona indicada por las huellas." },
      "capsule-hatch": { title: "Escotilla de la cápsula", detail: "La escotilla parece intacta. Carlos debe comunicarse y comprobar la seguridad antes de abrirla." }
    }
  },
  puzzles: {
    trajectory: {
      title: "Trazado de trayectoria",
      description: "Conecta los puntos en el orden de navegación. En el espacio, los propulsores corrigen el rumbo; no se necesita aire para empujar la nave.",
      success: "Trayectoria establecida. Las correcciones planeadas permiten ajustar el rumbo.",
      items: {
        earth: "Salida de la Tierra",
        orbit: "Órbita de estacionamiento",
        transfer: "Punto de corrección",
        mars: "Aproximación a Marte"
      }
    },
    capsule: {
      title: "Lista de autonomía",
      description: "Ordena los sistemas que deben seguir funcionando si la nave principal deja de responder.",
      success: "Sistemas autónomos verificados. La cápsula puede operar separada de la nave principal.",
      items: {
        power: "Energía independiente",
        "life-support": "Soporte vital",
        radio: "Radio de emergencia",
        navigation: "Navegación autónoma"
      }
    },
    assembly: {
      title: "Flujo del motor químico",
      description: "Organiza el esquema conceptual desde los reactivos almacenados hasta el escape. No es una simulación de ingeniería real.",
      success: "Secuencia correcta. La tobera acelera los gases de escape y produce empuje en sentido opuesto.",
      bank: "Piezas del banco · elige una y colócala en el flujo",
      slots: ["Alimentación de combustible", "Alimentación de oxidante", "Cámara de combustión", "Tobera de escape"],
      items: {
        fuel: "Combustible: hidrógeno líquido",
        oxidizer: "Oxidante: oxígeno líquido",
        chamber: "Cámara de combustión",
        nozzle: "Tobera y gases de escape"
      }
    },
    protocol: {
      title: "Protocolo de emergencia",
      description: "Responde a la secuencia de alarmas: protege primero a las personas y conserva una cápsula autónoma.",
      success: "Separación confirmada. La baliza emite; John no responde y su destino sigue sin confirmarse.",
      items: {
        "life-support": "Estabilizar el soporte vital",
        isolate: "Aislar el módulo dañado",
        separate: "Separar la cápsula",
        beacon: "Activar la baliza autónoma"
      }
    },
    research: {
      title: "Revisión científica",
      description: "Evalúa la recomendación de la herramienta y las notas de John. AGI es hipotética; la fusión espacial sigue siendo experimental.",
      success: "Hipótesis seleccionada con cautela. La simulación es una herramienta, no una autoridad.",
      items: {
        "reject-unsafe": "Rechazar el diseño que elimina la cápsula de seguridad",
        "review-evidence": "Contrastar la hipótesis con las notas y datos disponibles",
        "select-fusion": "Investigar la fusión como concepto experimental"
      }
    },
    reactor: {
      title: "Equilibrio del modelo",
      description: "Ajusta los controles. El modelo objetivo usa confinamiento medio, refrigeración y blindaje activos, y transferencia moderada al propulsante.",
      success: "El modelo alcanza un equilibrio conceptual. No representa un motor de fusión operativo.",
      parameters: {
        confinement: "Confinamiento",
        cooling: "Refrigeración",
        shielding: "Protección",
        propellant: "Transferencia al propulsante"
      },
      values: ["Mínimo", "Bajo", "Medio", "Alto", "Máximo"],
      verify: "Evaluar modelo"
    },
    triangulation: {
      title: "Triangulación con incertidumbre",
      description: "Tres estaciones miden rumbos diferentes. Selecciona una celda dentro de la región donde convergen las lecturas; no hay una coordenada perfecta.",
      success: "Las lecturas convergen en una zona probable. La incertidumbre queda registrada.",
      cells: ["A", "B", "C", "D", "E"]
    },
    "flight-plan": {
      title: "Preparar la búsqueda",
      description: "Verifica los elementos de la misión antes de dirigirte a Marte.",
      success: "Búsqueda preparada: coordenadas, comunicaciones y soporte vital comprobados.",
      items: {
        "verify-coordinates": "Confirmar coordenadas probables",
        "check-communications": "Comprobar comunicaciones de largo alcance",
        "check-life-support": "Revisar soporte vital y equipo de rescate"
      }
    },
    "suit-check": {
      title: "Equipo para la caminata",
      description: "Prepara a Carlos para un entorno de presión muy baja, polvo y temperaturas extremas.",
      success: "Traje, radio y rover comprobados. Carlos puede iniciar el recorrido.",
      items: {
        "pressure-suit": "Traje presurizado",
        radio: "Radio y baliza",
        "rover-power": "Energía del rover"
      }
    },
    hatch: {
      title: "Protocolo de rescate",
      description: "La cápsula está delante de Carlos. Comunícate, comprueba el entorno y abre solo cuando sea seguro.",
      success: "La escotilla se abre. John, agotado pero vivo, reconoce a Carlos. Los amigos se reúnen en Marte.",
      items: {
        "call-john": "Llamar a John por radio",
        "check-pressure": "Comprobar el sello y la presión",
        "open-hatch": "Abrir la escotilla con cuidado"
      }
    }
  },
  achievements: {
    first: { title: "Un pequeño paso", description: "Completa tu primera misión." },
    engineer: { title: "Ingenio de ingeniería", description: "Completa INFINITY I GEN." },
    safety: { title: "La seguridad primero", description: "Completa el protocolo de emergencia." },
    curious: { title: "Ojos abiertos", description: "Encuentra una nota de investigación." },
    explorer: { title: "Hasta Marte", description: "Completa la búsqueda en Marte." },
    perfect: { title: "Precisión", description: "Completa una misión sin errores ni pistas." },
    story: { title: "Más allá", description: "Completa las siete misiones." }
  },
  epilogue: {
    pages: [
      {
        title: "El viaje continúa",
        body: "Con John a salvo, Carlos mira el horizonte rojo de Marte. La misión no borró el pasado: convirtió la esperanza, el cuidado y la amistad en parte de lo que viene."
      },
      {
        title: "Más allá de los planetas",
        body: "Los dos amigos vuelven a mirar las estrellas. Hay mucho por descubrir, y ahora saben que la mayor aventura es la que pueden continuar juntos."
      }
    ]
  }
};
