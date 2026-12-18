import { explorationObjects } from "./data/exploration.js";

(() => {
  "use strict";

  const SAVE_KEY = "infinity-lost-signal-v1";
  const screen = document.getElementById("screen");
  const toast = document.getElementById("toast");
  const saveStatus = document.getElementById("save-status");

  const missions = [
    { title: ["El sueño", "The Dream"], place: ["Laboratorio de Carlos", "Carlos's laboratory"],
      intro: ["Desde niño, Carlos Tutivén miraba el cielo y se preguntaba qué había más allá. Ahora, junto a su colega John Reynolds, está a punto de convertir ese sueño en una misión real.", "Since childhood, Carlos Tutivén had looked up and wondered what lay beyond. Now, with his colleague John Reynolds, he is about to turn that dream into a real mission."],
      quote: ["—Un buen explorador no solo pregunta cómo llegar. También se prepara para volver. —John", "“A good explorer doesn't only ask how to get there. They plan how to come back, too.” —John"],
      objective: ["Trazar una ruta segura y preparar una cápsula de emergencia.", "Plot a safe route and prepare an emergency capsule."],
      stages: [
        { prompt: ["Traza una ruta segura desde la Tierra hasta Marte pasando por los puntos de navegación.", "Plot a safe route from Earth to Mars through the navigation waypoints."], science: ["En el espacio, un objeto conserva su movimiento si no actúa una fuerza neta. Los propulsores permiten ajustar una trayectoria; no hay que “empujar el aire”.", "In space, an object keeps moving unless a net force acts on it. Thrusters adjust a trajectory; a spacecraft does not need to “push on air”."],
          options: [["Una curva alrededor del planeta con puntos de corrección", "A curved route around the planet with correction points"], ["Una línea directa atravesando el planeta", "A straight line through the planet"], ["Apagar motores y esperar que la nave gire sola", "Switch off engines and wait for the ship to turn by itself"]], correct: 0,
          success: ["Ruta trazada. Los pequeños ajustes planeados permiten corregir desviaciones.", "Trajectory plotted. Planned small adjustments can correct deviations."], fail: ["Esa ruta no es segura. Revisa la gravedad y la posibilidad de corregir el rumbo.", "That route is not safe. Consider gravity and whether the course can be corrected."] },
        { prompt: ["La cápsula debe poder sobrevivir separada de la nave. ¿Qué equipamiento es esencial?", "The capsule must survive on its own. Which equipment is essential?"], science: ["Una cápsula de emergencia necesita energía, soporte vital, comunicaciones y navegación autónomos. Es una capa de seguridad independiente.", "An emergency capsule needs independent power, life support, communications, and navigation. It is an independent safety layer."],
          options: [["Batería, aire, radio y navegación autónoma", "Battery, breathable air, radio, and autonomous navigation"], ["Solo más combustible para el motor principal", "Only extra fuel for the main engine"], ["Una ventana panorámica y luces decorativas", "A panoramic window and decorative lights"]], correct: 0,
          success: ["Cápsula independiente verificada. El plan de seguridad ya forma parte del diseño.", "Independent capsule verified. Safety is part of the design."], fail: ["La cápsula debe seguir funcionando aunque la nave principal falle.", "The capsule must keep working even if the main spacecraft fails."] }
      ],
      diary: ["John escribió al margen del plano: «La seguridad no es lo contrario de la aventura; es lo que permite continuarla».", "In the blueprint margin, John wrote: “Safety isn't the opposite of adventure; it's what lets us continue.”"] },
    { title: ["INFINITY I GEN", "INFINITY I GEN"], place: ["Centro de ensamblaje", "Assembly facility"],
      intro: ["En el centro de pruebas, los equipos ensamblan INFINITY I GEN, una nave experimental de propulsión química. John revisa cada conexión mientras Carlos prepara el vuelo de prueba.", "At the test facility, the team assembles INFINITY I GEN, an experimental chemical-propulsion spacecraft. John checks every connection while Carlos prepares the test flight."],
      quote: ["—Cada sistema tiene una función. Ninguna comprobación es “solo un detalle”. —Carlos", "“Every system has a job. No check is ‘just a detail.’” —Carlos"],
      objective: ["Conecta los componentes y valida el principio de propulsión química.", "Connect the components and check the chemical propulsion principle."],
      stages: [
        { prompt: ["¿Qué combinación de reactivos representa el concepto de este motor químico?", "Which propellants represent this chemical engine concept?"], science: ["En motores químicos, una reacción libera energía y produce gases calientes. El hidrógeno y el oxígeno líquidos son una combinación de alto rendimiento usada en algunos motores reales.", "Chemical engines release energy through a reaction and produce hot gases. Liquid hydrogen and liquid oxygen are a high-performance pair used in some real engines."],
          options: [["Hidrógeno líquido + oxígeno líquido", "Liquid hydrogen + liquid oxygen"], ["Agua + aire de la cabina", "Water + cabin air"], ["Plasma magnético + roca marciana", "Magnetic plasma + Martian rock"]], correct: 0,
          success: ["Líneas identificadas. El combustible y el oxidante se almacenan separados hasta su uso.", "Lines identified. Fuel and oxidizer are stored separately until use."], fail: ["Distingue los reactivos de los productos y de las tecnologías experimentales.", "Distinguish reactants from products and experimental technologies."] },
        { prompt: ["Ordena el camino del empuje: ¿dónde se expanden y salen los gases?", "Complete the thrust path: where do gases expand and leave?"], science: ["La reacción ocurre en la cámara. La tobera acelera los gases hacia atrás; por conservación del momento y la tercera ley de Newton, la nave recibe empuje hacia delante.", "The reaction takes place in the chamber. The nozzle accelerates gas backward; conservation of momentum and Newton's third law give the spacecraft forward thrust."],
          options: [["Cámara de combustión → tobera", "Combustion chamber → nozzle"], ["Tobera → tanque de combustible", "Nozzle → fuel tank"], ["Oxidante → antena → cabina", "Oxidizer → antenna → cabin"]], correct: 0,
          success: ["Secuencia correcta. Esta es una explicación conceptual, no una simulación de un motor real.", "Correct sequence. This is a conceptual explanation, not a real engine simulation."], fail: ["Busca el flujo: reactivos, cámara de reacción y luego tobera.", "Follow the flow: propellants, reaction chamber, then nozzle."] }
      ],
      diary: ["En la pared del taller, un dibujo de John muestra una tobera y flechas opuestas: «Cada acción tiene una reacción».", "On the workshop wall, John's nozzle sketch shows opposite arrows: “Every action has a reaction.”"] },
    { title: ["El accidente", "The Accident"], place: ["Vuelo de prueba", "Test flight"],
      intro: ["Una vibración sacude INFINITY I GEN. Una alerta de presión se vuelve roja y la telemetría salta. Carlos y John se mueven según el protocolo de emergencia.", "A vibration shakes INFINITY I GEN. A pressure warning turns red and telemetry spikes. Carlos and John follow the emergency protocol."],
      quote: ["—Carlos, activa el protocolo. ¡Ahora! —John, entre la estática", "“Carlos, run the protocol. Now!” —John, through static"],
      objective: ["Protege primero a la tripulación y separa la cápsula autónoma.", "Protect the crew first and separate the autonomous capsule."],
      stages: [
        { prompt: ["Tres alarmas. ¿Qué acción protege primero la vida de la tripulación?", "Three alarms. Which action protects the crew first?"], science: ["Los protocolos priorizan a las personas: estabilizar el soporte vital y aislar peligros antes de guardar datos o proteger equipo no esencial.", "Emergency protocols put people first: stabilize life support and isolate hazards before saving data or protecting nonessential equipment."],
          options: [["Asegurar soporte vital y sellar el módulo dañado", "Secure life support and isolate the damaged module"], ["Recuperar los planos del laboratorio", "Retrieve the laboratory blueprints"], ["Reiniciar la pantalla de navegación", "Restart the navigation display"]], correct: 0,
          success: ["Soporte vital estable. El sistema de emergencia habilitó la separación.", "Life support stable. The emergency system enabled separation."], fail: ["Piensa primero en la tripulación y en limitar el peligro.", "Think first about the crew and containing the hazard."] },
        { prompt: ["La nave sigue inestable. ¿Cuál es la siguiente acción del protocolo?", "The spacecraft is still unstable. What is the next protocol step?"], science: ["Una cápsula separable reduce el riesgo de un fallo en cascada y mantiene navegación, comunicaciones y soporte vital aunque se pierda la nave principal.", "A separable capsule reduces cascading-failure risk and preserves navigation, communications, and life support if the main craft is lost."],
          options: [["Separar la cápsula y activar su baliza autónoma", "Separate the capsule and activate its autonomous beacon"], ["Mantener a todos en la nave para guardar combustible", "Keep everyone aboard to save fuel"], ["Desconectar todas las comunicaciones", "Disconnect all communications"]], correct: 0,
          success: ["Separación confirmada. La baliza emite… luego, silencio. John no responde.", "Separation confirmed. The beacon transmits… then silence. John does not respond."], fail: ["No dependas de una nave que ya está fallando. Sigue el protocolo de evacuación.", "Don't rely on a spacecraft that is already failing. Follow the evacuation protocol."] }
      ],
      diary: ["La última transmisión de John se corta entre estática. Su destino es desconocido; la baliza de la cápsula aún podría reaparecer.", "John's last transmission breaks into static. His fate is unknown; the capsule beacon could still return."] },
    { title: ["Una nueva esperanza", "A New Hope"], place: ["Laboratorio de investigación", "Research laboratory"],
      intro: ["La pérdida de contacto con John pesa en el laboratorio. Carlos estudia las notas que su amigo dejó y construye una herramienta de investigación asistida por IA para comparar ideas.", "The loss of contact with John hangs over the lab. Carlos studies his friend's notes and builds an AI-assisted research tool to compare ideas."],
      quote: ["—Una simulación ayuda a explorar preguntas. No reemplaza las pruebas ni a quienes las interpretan. —Carlos", "“A simulation helps explore questions. It doesn't replace experiments or the people who interpret them.” —Carlos"],
      objective: ["Evalúa modelos con pensamiento crítico y distingue hipótesis de hechos.", "Evaluate models critically and distinguish a hypothesis from an established fact."],
      stages: [
        { prompt: ["La herramienta recomienda una misión sin cápsula para ahorrar masa. ¿Qué debe hacer el equipo?", "The tool recommends a mission without a capsule to save mass. What should the team do?"], science: ["La IA actual no es AGI. Una AGI capaz de razonar de forma general es hipotética. Las recomendaciones de cualquier modelo requieren validación humana y análisis de riesgos.", "Today's AI is not AGI. A generally reasoning AGI is hypothetical. Any model's recommendations require human validation and risk analysis."],
          options: [["Rechazar esa recomendación y revisar la seguridad", "Reject that recommendation and review safety"], ["Aceptar el resultado porque lo calculó una IA", "Accept it because an AI calculated it"], ["Eliminar los datos que contradicen la propuesta", "Delete data that contradicts the proposal"]], correct: 0,
          success: ["Decisión razonada. La simulación es una herramienta, no una autoridad.", "Reasoned decision. A simulation is a tool, not an authority."], fail: ["Los resultados requieren revisión; una recomendación no es evidencia suficiente.", "Results need review; a recommendation alone is not enough evidence."] },
        { prompt: ["¿Qué tecnología experimental exploran las notas para INFINITY II GEN?", "Which experimental technology do the notes explore for INFINITY II GEN?"], science: ["La fusión une núcleos ligeros y libera energía; ocurre en el Sol. El control de un sistema de fusión compacto para propulsión espacial sigue siendo una propuesta experimental, no una nave operativa.", "Fusion joins light nuclei and releases energy; it powers the Sun. Compact fusion propulsion remains an experimental proposal, not an operational spacecraft technology."],
          options: [["Investigar fusión controlada como propuesta experimental", "Investigate controlled fusion as an experimental proposal"], ["Un motor de antimateria ya disponible en el mercado", "An antimatter engine already available commercially"], ["Combustión de aire exterior en el vacío", "Burning outside air in a vacuum"]], correct: 0,
          success: ["Hipótesis seleccionada con cautela. Las notas de John ofrecen un punto de partida.", "Hypothesis selected cautiously. John's notes offer a starting point."], fail: ["Separa la ciencia establecida de la tecnología especulativa.", "Separate established science from speculative technology."] }
      ],
      diary: ["En las notas de John: «El mejor modelo no es el que suena más seguro, sino el que también muestra lo que aún no sabemos».", "John's notes say: “The best model isn't the one that sounds most certain; it's the one that shows what we still don't know.”"] },
    { title: ["¡Eureka!", "Eureka!"], place: ["Centro de ingeniería INFINITY II GEN", "INFINITY II GEN engineering center"],
      intro: ["Tras meses de investigación, el equipo prueba un diseño teórico de fusión para INFINITY II GEN. El reactor es experimental: esta consola representa relaciones entre sistemas, no tecnología validada para vuelo.", "After months of research, the team tests a theoretical fusion design for INFINITY II GEN. The reactor is experimental: this console represents system relationships, not flight-proven technology."],
      quote: ["—No buscamos magia. Buscamos una idea que podamos poner a prueba, con seguridad. —Carlos", "“We're not looking for magic. We're looking for an idea we can test, safely.” —Carlos"],
      objective: ["Estabiliza el modelo: confinamiento, refrigeración, protección y flujo.", "Stabilize the model: confinement, cooling, shielding, and flow."],
      stages: [
        { prompt: ["El plasma del modelo se dispersa. ¿Qué control puede confinar partículas cargadas?", "The model plasma is dispersing. Which control can confine charged particles?"], science: ["El plasma es gas ionizado con partículas cargadas. Los campos magnéticos pueden confinar plasma en algunos diseños experimentales de fusión; no es una solución sencilla ni garantizada.", "Plasma is ionized gas with charged particles. Magnetic fields can confine plasma in some experimental fusion designs; this is neither simple nor guaranteed."],
          options: [["Aumentar el confinamiento magnético de forma controlada", "Increase magnetic confinement in a controlled way"], ["Apagar los imanes y comprimir la cabina", "Switch off magnets and compress the cabin"], ["Abrir las líneas de refrigeración al vacío", "Open cooling lines to vacuum"]], correct: 0,
          success: ["El modelo retiene el plasma. La estabilidad también depende de otros sistemas.", "The model holds the plasma. Stability also depends on other systems."], fail: ["El plasma contiene partículas cargadas; analiza qué puede actuar sobre ellas.", "Plasma contains charged particles; consider what can act on them."] },
        { prompt: ["El sistema marca temperatura y radiación elevadas. ¿Qué configuración sigue?", "The system flags high temperature and radiation. Which configuration follows?"], science: ["Un diseño de reactor requiere gestión térmica y protección radiológica. En una planta real, el blindaje, los materiales y la extracción de calor son retos de ingeniería complejos.", "A reactor design needs thermal management and radiation protection. In a real plant, shielding, materials, and heat removal are complex engineering challenges."],
          options: [["Activar refrigeración y protección radiológica", "Activate cooling and radiation shielding"], ["Apagar la refrigeración para ahorrar energía", "Switch off cooling to save energy"], ["Enviar toda la radiación hacia la cabina", "Direct all radiation toward the cabin"]], correct: 0,
          success: ["Temperatura y protección dentro de límites del modelo.", "Temperature and shielding are within the model's limits."], fail: ["No basta con confinar: también hay que gestionar calor y radiación.", "Confinement alone is not enough; heat and radiation need management too."] },
        { prompt: ["El modelo ya está estable. ¿Cómo se representa la transferencia de energía al propulsante?", "The model is stable. How should energy transfer to the propellant be represented?"], science: ["En propuestas de propulsión térmica, la energía calienta un propulsante que luego se expulsa. El funcionamiento de un motor de fusión espacial sigue siendo hipotético.", "In thermal propulsion proposals, energy heats a propellant that is then expelled. A space fusion engine remains hypothetical."],
          options: [["Conducir calor de forma controlada al propulsante y dirigir su flujo a la tobera", "Transfer heat to propellant in a controlled way and route it to the nozzle"], ["Abrir una línea directa entre plasma y cabina", "Connect the plasma directly to the cabin"], ["Desviar el propulsante fuera del sistema", "Route propellant out of the system"]], correct: 0,
          success: ["Flujo del modelo completo. El concepto es prometedor para estudiar, no un motor probado.", "Model flow complete. The concept is worth studying, not a proven engine."], fail: ["El propulsante recibe energía de forma controlada; no debe mezclarse con la cabina.", "Propellant receives energy in a controlled way; it must not mix with the cabin."] }
      ],
      diary: ["El diagrama de John lleva una nota subrayada: «Prototipo conceptual. Hacen falta investigación, pruebas y revisión independiente».", "John's diagram has an underlined note: “Concept prototype. Research, tests, and independent review still needed.”"] },
    { title: ["La señal inesperada", "The Unexpected Signal"], place: ["Control de misión", "Mission control"],
      intro: ["Una década de observaciones no había encontrado nada. Esta noche, una estación registra un pulso débil: la antigua baliza de emergencia, repetida desde las cercanías de Marte.", "A decade of observations found nothing. Tonight a station catches a faint pulse: the old emergency beacon, repeating from near Mars."],
      quote: ["—No es una prueba de que esté allí. Pero sí una razón para mirar más de cerca. —Carlos", "“It's not proof he's there. But it's a reason to look closer.” —Carlos"],
      objective: ["Compara mediciones, triangula la zona y prepara una búsqueda.", "Compare readings, triangulate the area, and prepare a search."],
      stages: [
        { prompt: ["Tres estaciones detectan el mismo pulso. ¿Qué método ayuda a estimar su origen?", "Three stations detect the same pulse. Which method helps estimate its origin?"], science: ["La triangulación compara direcciones o tiempos de llegada medidos desde ubicaciones distintas. La incertidumbre de las mediciones define una zona, no un punto perfecto.", "Triangulation compares directions or arrival times measured at different locations. Measurement uncertainty gives an area, not a perfect point."],
          options: [["Cruzar las líneas de observación y conservar un margen de error", "Cross observation lines and keep an uncertainty margin"], ["Elegir la señal más intensa como coordenada exacta", "Use the strongest signal as an exact coordinate"], ["Promediar cifras sin tener en cuenta la posición", "Average numbers without considering station positions"]], correct: 0,
          success: ["Las observaciones convergen en una zona. La incertidumbre queda registrada.", "Observations converge on an area. Uncertainty is recorded."], fail: ["Compara observaciones independientes; la intensidad sola no fija una posición.", "Compare independent observations; signal strength alone does not locate it."] },
        { prompt: ["La zona probable está en Marte. ¿Qué prepara una misión de rescate responsable?", "The likely area is on Mars. What does a responsible rescue mission prepare?"], science: ["Una búsqueda planetaria necesita confirmar telemetría, planear comunicaciones y llevar equipos adecuados al entorno. La baliza indica una pista, no garantiza que haya supervivientes.", "A planetary search needs to verify telemetry, plan communications, and bring equipment suited to the environment. A beacon is a clue, not proof of survivors."],
          options: [["Verificar coordenadas y preparar rover, radio y soporte vital", "Verify coordinates and prepare rover, radio, and life support"], ["Aterrizar sin mapas ni comprobar los sistemas", "Land without maps or checking systems"], ["Asumir que la señal confirma todo y omitir el equipo", "Assume the signal confirms everything and skip equipment"]], correct: 0,
          success: ["Misión de búsqueda lista. La cápsula podría haber llegado a Marte. John podría seguir allí.", "Search mission ready. The capsule may have reached Mars. John could still be there."], fail: ["Una pista prometedora no sustituye la preparación ni la verificación.", "A promising clue does not replace preparation and verification."] }
      ],
      diary: ["El pulso contiene el identificador de emergencia de la cápsula. Carlos se queda mirando la pantalla: «John, voy por ti».", "The pulse contains the capsule's emergency identifier. Carlos stares at the screen: “John, I'm coming.”"] },
    { title: ["Más allá de los planetas", "Beyond the Planets"], place: ["Marte — zona de aterrizaje", "Mars — landing zone"],
      intro: ["INFINITY II GEN aterriza sobre el polvo rojo. El viento golpea el casco de Carlos. Su radio capta un pulso débil entre la estática: la búsqueda ha llegado a Marte, pero aún debe encontrar la cápsula.", "INFINITY II GEN lands in red dust. Wind taps Carlos's helmet. His radio catches a faint pulse through the static: the search has reached Mars, but the capsule is still out there."],
      quote: ["—John, si puedes oírme, no estás solo. —Carlos", "“John, if you can hear me, you're not alone.” —Carlos"],
      objective: ["Explora con cuidado, localiza la señal y llega a la cápsula.", "Explore carefully, find the signal, and reach the capsule."],
      stages: [
        { prompt: ["Antes de salir, selecciona el equipo esencial para una caminata marciana.", "Before heading out, select essential equipment for a Martian traverse."], science: ["Marte tiene una atmósfera muy tenue, temperaturas extremas y polvo. El traje presurizado, la radio y el suministro de energía protegen al explorador.", "Mars has a very thin atmosphere, extreme temperatures, and dust. A pressurized suit, radio, and power supply protect an explorer."],
          options: [["Comprobar traje presurizado, radio y energía del rover", "Check the pressurized suit, radio, and rover power"], ["Salir solo con una cámara", "Head out with only a camera"], ["Desactivar la radio para ahorrar batería", "Switch off the radio to save battery"]], correct: 0,
          success: ["Traje, radio y rover comprobados. Carlos inicia el recorrido.", "Suit, radio, and rover checked. Carlos begins the traverse."], fail: ["El entorno marciano exige protección y comunicación confiable.", "The Martian environment demands protection and reliable communication."] },
        { prompt: ["La baliza llega con más fuerza desde el este. ¿Cómo procede Carlos?", "The beacon is stronger from the east. How should Carlos proceed?"], science: ["Seguir un gradiente de señal con mediciones repetidas reduce errores. Un rover permite explorar lentamente y conservar distancia segura.", "Following a signal gradient with repeated readings reduces error. A rover allows slower exploration at a safer distance."],
          options: [["Avanzar con el rover hacia la señal, verificándola en cada parada", "Move the rover toward the signal, checking it at each stop"], ["Correr sin comprobar las lecturas", "Run without checking readings"], ["Seguir alejándose de la señal", "Keep moving away from the signal"]], correct: 0,
          success: ["La señal se fortalece. Tras una cresta, aparece la cápsula de emergencia, cubierta de polvo.", "The signal grows stronger. Beyond a ridge, the emergency capsule appears, dust-covered."], fail: ["Avanza por etapas y vuelve a comprobar de dónde llega la señal.", "Move in stages and keep checking where the signal comes from."] },
        { prompt: ["Desde dentro de la cápsula llega un golpe. ¿Qué hace Carlos al acercarse?", "A knock comes from inside the capsule. What does Carlos do as he approaches?"], science: ["En un rescate, confirmar el estado del entorno y comunicarse antes de abrir protege tanto a quien rescata como a quien necesita ayuda.", "In a rescue, checking the environment and communicating before opening protects both rescuer and survivor."],
          options: [["Responder por radio, verificar la escotilla y abrir con cuidado", "Answer on the radio, check the hatch, and open carefully"], ["Forzar la escotilla sin revisar la presión", "Force the hatch without checking pressure"], ["Marcharse sin comprobar la señal", "Leave without checking the signal"]], correct: 0,
          success: ["La escotilla se abre. John, agotado pero vivo, mira a Carlos. «Sabía que volverías». Los amigos se abrazan bajo el cielo de Marte.", "The hatch opens. John, exhausted but alive, looks at Carlos. “I knew you'd come back.” The friends embrace beneath the Martian sky."], fail: ["Confirma que es seguro antes de abrir y comunica tu presencia.", "Confirm it is safe before opening, and let him know you are there."] }
      ],
      diary: ["John conservó el viejo plano de INFINITY I GEN. En el reverso escribió: «Los sueños nos llevan lejos. La amistad nos trae de vuelta».", "John kept the old INFINITY I GEN blueprint. On the back he wrote: “Dreams take us far. Friendship brings us home.”"] }
  ];

  const ui = {
    es: { new: "Nueva partida", continue: "Continuar", missions: "Misiones", settings: "Ajustes", achievements: "Logros", about: "Proyecto", glossary: "Glosario científico", subtitle: "Una señal perdida. Dos amigos. Un sueño que aún no termina.", tagline: "Una aventura narrativa sobre ciencia, valentía y amistad.", selectMission: "Selecciona una misión", progress: "Tu viaje", locked: "Bloqueada", begin: "Iniciar misión", back: "Volver", next: "Continuar", retry: "Reintentar", pause: "Pausa", resume: "Seguir jugando", objective: "OBJETIVO", challenge: "DESAFÍO DE INGENIERÍA", step: "Paso", of: "de", explore: "Inspeccionar el diario de John", found: "Entrada del diario encontrada", pauseTitle: "Misión en pausa", stars: "Calificación", allDone: "¡Historia completada!", restart: "Jugar de nuevo", muted: "Audio silenciado", audio: "Audio activado", saved: "Progreso guardado", rating: "Mejor", unknown: "Por descubrir", done: "Completada", close: "Cerrar", sound: "Volumen", reduced: "Reducir movimiento", fullscreen: "Pantalla completa", controls: "Controles", controlHelp: "Muévete con ← →; examina con E. Esc pausa la misión.", diary: "Diario", sources: "Referencias científicas", ai: "Declaración de uso de IA", errors: "Errores: ", missionDone: "Misión completada", learned: "IDEA CIENTÍFICA", tryAgain: "Inténtalo de nuevo: puedes revisar la explicación y volver a elegir.", feedback: "Retroalimentación", more: "Explora el diario para descubrir una nota opcional.", allMissions: "Todas las misiones están desbloqueadas según tu progreso.", exploration: "EXPLORACIÓN", cluesInspected: "PISTAS EXAMINADAS", inspected: "Examinado", nearby: "Estás cerca", exploreLabel: "Explorar", exploreInstruction: "Muévete con ← → y examina objetos con E. También puedes tocar un objeto de la lista o ir directo al desafío.", continueChallenge: "Continuar al desafío", optionalFinds: "Los hallazgos son opcionales.", foundClues: "¡Pistas opcionales encontradas!", touchControls: "Controles táctiles", moveLeft: "Mover a la izquierda", moveRight: "Mover a la derecha", inspectControl: "Examinar", inspectPrompt: "E / EXAMINAR:", movePrompt: "Muévete para explorar el lugar.", approach: "Acércate a un objeto para examinarlo.", languageToggle: "Cambiar idioma", footerLeft: "UNA AVENTURA CIENTÍFICA INTERACTIVA", footerRight: "EXPLORA · APRENDE · NO TE RINDAS" },
    en: { new: "New game", continue: "Continue", missions: "Missions", settings: "Settings", achievements: "Achievements", about: "About", glossary: "Science glossary", subtitle: "One lost signal. Two friends. A dream that isn't over.", tagline: "A narrative adventure about science, courage, and friendship.", selectMission: "Choose a mission", progress: "Your journey", locked: "Locked", begin: "Begin mission", back: "Back", next: "Continue", retry: "Retry", pause: "Pause", resume: "Resume mission", objective: "OBJECTIVE", challenge: "ENGINEERING CHALLENGE", step: "Step", of: "of", explore: "Inspect John's journal", found: "Journal entry discovered", pauseTitle: "Mission paused", stars: "Rating", allDone: "Story complete!", restart: "Play again", muted: "Audio muted", audio: "Audio on", saved: "Progress saved", rating: "Best", unknown: "Undiscovered", done: "Complete", close: "Close", sound: "Volume", reduced: "Reduce motion", fullscreen: "Fullscreen", controls: "Controls", controlHelp: "Move with ← →; inspect with E. Esc pauses the mission.", diary: "Journal", sources: "Scientific references", ai: "AI disclosure", errors: "Mistakes: ", missionDone: "Mission complete", learned: "SCIENCE NOTE", tryAgain: "Try again: review the explanation and choose again.", feedback: "Feedback", more: "Inspect the journal to discover an optional note.", allMissions: "Missions unlock as you progress.", exploration: "EXPLORATION", cluesInspected: "CLUES INSPECTED", inspected: "Inspected", nearby: "Nearby", exploreLabel: "Explore", exploreInstruction: "Move with ← → and inspect objects with E. You can also tap an item in the list or go straight to the challenge.", continueChallenge: "Continue to challenge", optionalFinds: "Discoveries are optional.", foundClues: "Optional clues found!", touchControls: "Touch controls", moveLeft: "Move left", moveRight: "Move right", inspectControl: "Inspect", inspectPrompt: "E / INSPECT:", movePrompt: "Move around to explore the area.", approach: "Move closer to an object to inspect it.", languageToggle: "Change language", footerLeft: "AN INTERACTIVE SCIENCE ADVENTURE", footerRight: "EXPLORE · LEARN · KEEP GOING" }
  };

  const glossary = [
    ["Inercia", "Inertia", ["Un objeto mantiene su estado de movimiento si una fuerza neta no lo cambia.", "An object keeps its state of motion unless a net force changes it."]],
    ["Trayectoria", "Trajectory", ["El camino que sigue un objeto en el espacio; puede cambiar con la gravedad y los propulsores.", "The path an object follows through space; gravity and thrusters can change it."]],
    ["Empuje", "Thrust", ["Fuerza que acelera una nave al expulsar masa; no requiere aire exterior.", "A force that accelerates a spacecraft by expelling mass; it does not require outside air."]],
    ["Fusión", "Fusion", ["Unión de núcleos atómicos ligeros. Es una fuente de energía estelar; su uso en propulsión es experimental.", "Joining light atomic nuclei. It powers stars; its use in propulsion is experimental."]],
    ["Plasma", "Plasma", ["Gas ionizado con partículas cargadas, sensible a campos eléctricos y magnéticos.", "Ionized gas with charged particles, influenced by electric and magnetic fields."]],
    ["Triangulación", "Triangulation", ["Estimación de una posición usando observaciones desde varias ubicaciones.", "Estimating a position using observations from multiple locations."]],
    ["AGI", "AGI", ["Inteligencia artificial general capaz de realizar muchas tareas intelectuales; sigue siendo hipotética.", "Artificial general intelligence capable of many intellectual tasks; it remains hypothetical."]],
    ["Propulsión química", "Chemical propulsion", ["Una reacción química produce gases calientes que una tobera acelera para generar empuje.", "A chemical reaction produces hot gases that a nozzle accelerates to generate thrust."]]
  ];

  const achievements = [
    ["first", ["Un pequeño paso", "One small step"], ["Completa tu primera misión.", "Complete your first mission."]],
    ["engineer", ["Ingenio de ingeniería", "Engineering ingenuity"], ["Completa INFINITY I GEN.", "Complete INFINITY I GEN."]],
    ["safety", ["La seguridad primero", "Safety first"], ["Supera el protocolo de emergencia.", "Complete the emergency protocol."]],
    ["curious", ["Ojos abiertos", "Eyes open"], ["Encuentra una nota del diario.", "Find a journal note."]],
    ["explorer", ["Hasta Marte", "To Mars"], ["Completa el viaje a Marte.", "Complete the journey to Mars."]],
    ["perfect", ["Precisión", "Precision"], ["Termina una misión sin errores.", "Finish a mission without mistakes."]],
    ["story", ["Más allá", "Beyond"], ["Completa las siete misiones.", "Complete all seven missions."]]
  ];

  const defaultState = () => ({ language: "es", muted: false, volume: 0.3, reducedMotion: false, completed: [], best: {}, diary: [], achievements: [], investigated: [], checkpoint: null });
  let state = defaultState();
  let currentMission = 0;
  let currentStage = 0;
  let gamePhase = "explore";
  let playerX = 480;
  let playerFacing = 1;
  let playerMoving = false;
  let movementFrame = 0;
  let lastMovementTime = 0;
  let errors = 0;
  let routePoints = [];
  let reactorSettings = { confinement: 0, cooling: false, shielding: false, flow: false };
  let feedback = "";
  let feedbackWrong = false;
  let showPause = false;
  let storyScreen = "home";
  let audioContext = null;
  let audioReady = false;
  let toastTimer;

  const lang = () => state.language === "en" ? 1 : 0;
  const t = (key) => ui[state.language][key] || key;
  const text = (value) => Array.isArray(value) ? value[lang()] : value;
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const missionTitle = (index) => text(missions[index].title);
  const isUnlocked = (index) => index === 0 || state.completed.includes(index - 1);

  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== "object") throw new Error("Invalid save data");
      const base = defaultState();
      state = { ...base, ...saved };
      if (!["es", "en"].includes(state.language)) state.language = "es";
      ["completed", "diary", "achievements", "investigated"].forEach((key) => {
        if (!Array.isArray(state[key])) state[key] = [];
      });
      if (!state.best || typeof state.best !== "object") state.best = {};
      if (state.checkpoint && (!Number.isInteger(state.checkpoint.mission) || state.checkpoint.mission < 0 || state.checkpoint.mission >= missions.length || !Number.isInteger(state.checkpoint.stage) || state.checkpoint.stage < 0 || state.checkpoint.stage >= missions[state.checkpoint.mission].stages.length)) state.checkpoint = null;
      if (!Number.isFinite(state.volume)) state.volume = base.volume;
      state.volume = Math.max(0, Math.min(1, state.volume));
    } catch (error) {
      console.error("Could not load the saved game:", error);
      showToast(state.language === "en" ? "Save data could not be read. A new game is ready." : "No se pudo leer el progreso guardado. Puedes iniciar una nueva partida.");
      state = defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
      saveStatus.textContent = t("saved");
      window.setTimeout(() => { if (saveStatus.textContent === t("saved")) saveStatus.textContent = ""; }, 2200);
    } catch (error) {
      console.error("Could not save the game:", error);
      saveStatus.textContent = state.language === "en" ? "SAVE FAILED" : "ERROR AL GUARDAR";
      showToast(state.language === "en" ? "The browser could not save progress. Check storage settings." : "El navegador no pudo guardar. Revisa los ajustes de almacenamiento.");
    }
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
  }

  function playTone(frequency, duration = .12, type = "sine") {
    if (state.muted || !audioReady) return;
    try {
      audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === "suspended") audioContext.resume();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(state.volume * .08, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + duration);
      oscillator.connect(gain); gain.connect(audioContext.destination);
      oscillator.start(); oscillator.stop(audioContext.currentTime + duration);
    } catch (error) {
      console.warn("Audio is unavailable in this browser:", error);
    }
  }

  function setScreen(name) {
    playerMoving = false;
    movementDirection = 0;
    storyScreen = name;
    showPause = false;
    if (name !== "game") render();
  }

  function startMission(index, stage = 0) {
    currentMission = index;
    currentStage = stage;
    gamePhase = "explore";
    playerX = 480;
    playerMoving = false;
    errors = 0;
    routePoints = [];
    reactorSettings = { confinement: 0, cooling: false, shielding: false, flow: false };
    feedback = "";
    feedbackWrong = false;
    showPause = false;
    storyScreen = "briefing";
    state.checkpoint = { mission: index, stage };
    saveState();
    render();
  }

  function beginChallenge() {
    storyScreen = "game";
    gamePhase = "explore";
    feedback = "";
    render();
    drawScene();
  }

  function beginPuzzle() {
    playerMoving = false;
    movementDirection = 0;
    gamePhase = "puzzle";
    feedback = "";
    render();
    drawScene();
  }

  function investigatedKey(missionIndex, objectIndex) {
    return `${missionIndex}:${objectIndex}`;
  }

  function investigatedCount(missionIndex) {
    return explorationObjects[missionIndex].filter((_, index) => state.investigated.includes(investigatedKey(missionIndex, index))).length;
  }

  function nearestObjectIndex() {
    let nearest = -1;
    let distance = 90;
    explorationObjects[currentMission].forEach((item, index) => {
      const gap = Math.abs(playerX - item.x);
      if (gap < distance) { distance = gap; nearest = index; }
    });
    return nearest;
  }

  function inspectNearbyObject() {
    if (storyScreen !== "game" || gamePhase !== "explore" || showPause) return;
    audioReady = true;
    const index = nearestObjectIndex();
    if (index < 0) {
      showToast(state.language === "es" ? "Acércate a un objeto para examinarlo." : "Move closer to an object to inspect it.");
      return;
    }
    const key = investigatedKey(currentMission, index);
    if (!state.investigated.includes(key)) {
      state.investigated.push(key);
      addAchievement("curious");
      saveState();
      playTone(790, .16);
    } else playTone(420, .08);
    showToast(`${text(explorationObjects[currentMission][index].title)} — ${text(explorationObjects[currentMission][index].detail)}`);
    render();
    drawScene();
  }

  function setMovement(direction) {
    if (storyScreen !== "game" || gamePhase !== "explore" || showPause) return;
    playerMoving = direction !== 0;
    playerFacing = direction || playerFacing;
    movementDirection = direction;
    if (direction && !movementFrame) movementFrame = requestAnimationFrame(movePlayerFrame);
  }

  let movementDirection = 0;
  function movePlayerFrame(timestamp) {
    movementFrame = 0;
    if (!playerMoving || storyScreen !== "game" || gamePhase !== "explore" || showPause) {
      lastMovementTime = 0;
      return;
    }
    const elapsed = lastMovementTime ? Math.min(timestamp - lastMovementTime, 40) : 0;
    lastMovementTime = timestamp;
    playerX = Math.max(75, Math.min(885, playerX + movementDirection * elapsed * .19));
    drawScene();
    const target = nearestObjectIndex();
    const prompt = document.getElementById("explore-prompt");
    if (prompt) prompt.textContent = target >= 0
      ? `${t("inspectPrompt")} ${text(explorationObjects[currentMission][target].title)}`
      : t("movePrompt");
    movementFrame = requestAnimationFrame(movePlayerFrame);
  }

  function addAchievement(id) {
    if (!state.achievements.includes(id)) state.achievements.push(id);
  }

  function completeMission() {
    const stars = errors === 0 ? 3 : errors <= 2 ? 2 : 1;
    if (!state.completed.includes(currentMission)) state.completed.push(currentMission);
    state.best[currentMission] = Math.max(stars, state.best[currentMission] || 0);
    if (currentMission === 0 || state.completed.length >= 1) addAchievement("first");
    if (currentMission === 1) addAchievement("engineer");
    if (currentMission === 2) addAchievement("safety");
    if (currentMission === 6) addAchievement("explorer");
    if (errors === 0) addAchievement("perfect");
    if (state.completed.length === missions.length) addAchievement("story");
    state.checkpoint = currentMission + 1 < missions.length ? { mission: currentMission + 1, stage: 0 } : null;
    saveState();
    storyScreen = "completion";
    playTone(660, .22);
    render();
  }

  function advanceChallenge() {
    const stage = missions[currentMission].stages[currentStage];
    if (!stage || feedback && !feedbackWrong) return;
    feedback = text(stage.success);
    feedbackWrong = false;
    playTone(570 + currentStage * 95, .15);
    render();
    window.setTimeout(() => {
      if (storyScreen !== "game" || showPause) return;
      if (currentStage < missions[currentMission].stages.length - 1) {
        currentStage += 1;
        state.checkpoint = { mission: currentMission, stage: currentStage };
        saveState();
        feedback = "";
        render();
        drawScene();
      } else completeMission();
    }, 900);
  }

  function failChallenge(message) {
    errors += 1;
    feedback = `${message} ${t("tryAgain")}`;
    feedbackWrong = true;
    playTone(160, .2, "triangle");
    render();
  }

  function answer(index) {
    const stage = missions[currentMission].stages[currentStage];
    if (!stage || feedback && !feedbackWrong) return;
    audioReady = true;
    if (index === stage.correct) advanceChallenge();
    else failChallenge(text(stage.fail));
  }

  const routeNodes = [
    { x: 385, y: 282, names: ["Órbita segura", "Safe orbit"] },
    { x: 680, y: 355, names: ["Corrección de rumbo", "Course correction"] },
    { x: 825, y: 155, names: ["Llegada a Marte", "Mars arrival"] }
  ];

  function selectWaypoint(index) {
    if (storyScreen !== "game" || currentMission !== 0 || currentStage !== 0 || feedback && !feedbackWrong) return;
    audioReady = true;
    if (index === routePoints.length) {
      routePoints.push(index);
      playTone(510 + index * 75, .12);
      if (routePoints.length === routeNodes.length) advanceChallenge();
      else { render(); drawScene(); }
    } else {
      failChallenge(text(missions[0].stages[0].fail));
    }
  }

  function checkReactor() {
    if (storyScreen !== "game" || currentMission !== 4 || feedback && !feedbackWrong) return;
    audioReady = true;
    let correct = false;
    if (currentStage === 0) correct = reactorSettings.confinement >= 65 && reactorSettings.confinement <= 85;
    else if (currentStage === 1) correct = reactorSettings.cooling && reactorSettings.shielding;
    else correct = reactorSettings.flow;
    if (correct) advanceChallenge();
    else failChallenge(text(missions[4].stages[currentStage].fail));
  }

  function retryStage() {
    feedback = "";
    feedbackWrong = false;
    if (currentMission === 0 && currentStage === 0) routePoints = [];
    render();
    drawScene();
  }

  function discoverDiary() {
    const entry = String(currentMission);
    if (!state.diary.includes(entry)) {
      state.diary.push(entry);
      addAchievement("curious");
      saveState();
      showToast(t("found"));
      playTone(820, .18);
    } else showToast(text(missions[currentMission].diary));
    render();
  }

  function starsFor(index) {
    const value = state.best[index] || 0;
    return "★".repeat(value) + "☆".repeat(3 - value);
  }

  function homeTemplate() {
    const canContinue = state.completed.length < missions.length &&
      (Boolean(state.checkpoint) || state.investigated.length > 0 || state.completed.length > 0);
    return `<section class="hero">
      <canvas class="hero-art" id="hero-canvas" aria-hidden="true"></canvas>
      <div class="hero-content">
        <div class="eyebrow">A SCIENCE ADVENTURE · ${state.language === "es" ? "EDICIÓN INTERACTIVA" : "INTERACTIVE EDITION"}</div>
        <h1>INFINITY<br><em>THE LOST SIGNAL</em></h1>
        <p class="hero-subtitle">${t("subtitle")} ${t("tagline")}</p>
        <div class="button-row">
          <button class="btn primary" data-action="new">${t("new")} <span aria-hidden="true">↗</span></button>
          ${canContinue ? `<button class="btn" data-action="continue">${t("continue")}</button>` : ""}
        </div>
        <nav class="home-links" aria-label="${t("missions")}">
          <button class="text-button" data-screen="missions">${t("missions")}</button>
          <button class="text-button" data-screen="settings">${t("settings")}</button>
          <button class="text-button" data-screen="achievements">${t("achievements")}</button>
          <button class="text-button" data-screen="about">${t("about")}</button>
          <button class="text-button" data-screen="glossary">${t("glossary")}</button>
        </nav>
      </div>
    </section>`;
  }

  function panelTemplate(eyebrow, title, description, body, back = "home") {
    return `<section class="panel"><header class="panel-header"><div><div class="eyebrow">${eyebrow}</div><h2>${title}</h2>${description ? `<p>${description}</p>` : ""}</div><button class="btn small" data-screen="${back}">← ${t("back")}</button></header><div class="panel-body">${body}</div></section>`;
  }

  function missionsTemplate() {
    const cards = missions.map((mission, index) => {
      const unlocked = isUnlocked(index);
      const done = state.completed.includes(index);
      return `<button class="mission-card" data-mission="${index}" ${unlocked ? "" : "disabled"}>
        <span class="mission-number">${String(index + 1).padStart(2, "0")}</span>
        <span><span class="mission-title">${escapeHTML(missionTitle(index))}</span><span class="mission-location">${escapeHTML(text(mission.place))}${done ? ` · ${t("done")}` : !unlocked ? ` · ${t("locked")}` : ""}</span></span>
        <span class="mission-rating" aria-label="${t("rating")}">${starsFor(index)}</span></button>`;
    }).join("");
    const body = `<p class="copy">${t("allMissions")}</p><div class="mission-grid">${cards}</div><div class="button-row"><button class="btn" data-screen="diary">${t("diary")} · ${state.diary.length}</button></div>`;
    return panelTemplate(t("progress"), t("selectMission"), "", body);
  }

  function briefingTemplate() {
    const mission = missions[currentMission];
    return `<article class="briefing"><div class="eyebrow">MISSION ${String(currentMission + 1).padStart(2, "0")} · ${escapeHTML(text(mission.place))}</div>
      <h2>${escapeHTML(missionTitle(currentMission))}</h2>
      <p class="story">${escapeHTML(text(mission.intro))}</p>
      <blockquote>${escapeHTML(text(mission.quote))}</blockquote>
      <p class="objective"><strong>${t("objective")}:</strong> ${escapeHTML(text(mission.objective))}</p>
      <p class="kbd">${t("controlHelp")}</p>
      <div class="button-row"><button class="btn primary" data-action="begin">${t("begin")} →</button><button class="btn" data-screen="missions">${t("back")}</button></div>
    </article>`;
  }

  function completionTemplate() {
    const isLast = currentMission === 6;
    const next = currentMission + 1;
    const stars = state.best[currentMission] || 1;
    const title = isLast ? t("allDone") : t("missionDone");
    const narrative = isLast
      ? text(["El viaje de Carlos y John demuestra que los sueños crecen con curiosidad, preparación y amistad. Algunas ideas del viaje son ciencia establecida; otras siguen siendo ficción e inspiración para futuras investigaciones.", "Carlos and John's journey shows how dreams grow through curiosity, preparation, and friendship. Some ideas in this journey are established science; others remain fiction and inspiration for future research."])
      : text(["Una etapa más queda atrás. La historia continúa y nuevas preguntas esperan.", "One more chapter is behind you. The story continues, and new questions await."]);
    return `<article class="completion"><div class="eyebrow">${t("missionDone")} · ${escapeHTML(missionTitle(currentMission))}</div>${isLast ? `<canvas id="reunion-canvas" class="reunion-art" width="960" height="360" role="img" aria-label="${state.language === "es" ? "Carlos y John se reúnen en Marte" : "Carlos and John reunite on Mars"}"></canvas>` : ""}<h2>${title}</h2><div class="stars" aria-label="${stars} ${t("stars")}">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</div><p class="story">${escapeHTML(narrative)}</p><p class="objective"><strong>${t("learned")}:</strong> ${escapeHTML(text(missions[currentMission].stages.at(-1).science))}</p>
      <div class="button-row">${isLast ? `<button class="btn gold" data-action="restart">${t("restart")}</button><button class="btn" data-screen="credits">${t("about")}</button>` : `<button class="btn primary" data-mission="${next}">${t("next")} → ${escapeHTML(missionTitle(next))}</button>`}<button class="btn" data-screen="missions">${t("missions")}</button><button class="btn" data-screen="home">${t("back")}</button></div></article>`;
  }

  function exploreTemplate() {
    const mission = missions[currentMission];
    const objects = explorationObjects[currentMission];
    const found = investigatedCount(currentMission);
    const list = objects.map((item, index) => {
      const discovered = state.investigated.includes(investigatedKey(currentMission, index));
      const nearby = nearestObjectIndex() === index;
      return `<button class="explore-item ${discovered ? "discovered" : ""} ${nearby ? "nearby" : ""}" data-approach="${index}">
        <span class="explore-icon">${discovered ? "✓" : escapeHTML(item.icon)}</span>
        <span><strong>${escapeHTML(text(item.title))}</strong><small>${discovered ? t("inspected") : nearby ? t("nearby") : t("exploreLabel")}</small></span>
        <span class="explore-arrow">→</span>
      </button>`;
    }).join("");
    const ready = found >= 2;
    const target = nearestObjectIndex();
    const prompt = target >= 0 ? `${t("inspectPrompt")} ${text(objects[target].title)}` : t("movePrompt");
    return `<div class="screen-layout"><div class="game-topline"><span class="mission-kicker">MISSION ${String(currentMission + 1).padStart(2, "0")} · ${escapeHTML(text(mission.place))}</span><button class="icon-button" data-action="pause" aria-label="${t("pause")}">Ⅱ</button></div>
      <div class="game-frame explore-frame"><div class="scene-wrap explore-scene"><canvas id="scene-canvas" class="scene-canvas" width="960" height="540" aria-label="${escapeHTML(text(mission.place))}"></canvas><div class="scene-hud" id="explore-prompt" aria-live="polite">${escapeHTML(prompt)}</div></div>
      <section class="game-panel"><div class="eyebrow">${t("exploration")}</div><h2>${escapeHTML(missionTitle(currentMission))}</h2><p class="objective"><strong>${t("objective")}:</strong> ${escapeHTML(text(mission.objective))}</p>
        <div class="explore-progress"><span>${t("cluesInspected")}</span><strong>${found} / 2</strong></div>
        <p class="explore-instruction">${t("exploreInstruction")}</p>
        <div class="touch-controls" aria-label="${t("touchControls")}"><button type="button" class="touch-move" data-move="-1" aria-label="${t("moveLeft")}">←</button><button type="button" class="touch-move" data-move="1" aria-label="${t("moveRight")}">→</button><button type="button" class="touch-inspect" data-action="inspect">${t("inspectControl")} · E</button></div>
        <div class="explore-list">${list}</div>
        <div class="explore-actions"><button class="btn primary" data-action="puzzle">${t("continueChallenge")} →</button><button class="btn small" data-action="diary">${t("diary")}</button></div>
        <span class="kbd">${ready ? t("foundClues") : t("optionalFinds")} ${found}/2</span>
      </section></div>
      ${showPause ? `<div class="pause-overlay"><div class="pause-card"><span class="eyebrow">${t("pause")}</span><h2>${t("pauseTitle")}</h2><button class="btn primary" data-action="resume">${t("resume")}</button><button class="btn" data-screen="missions">${t("missions")}</button><button class="btn" data-screen="home">${t("back")}</button></div></div>` : ""}
    </div>`;
  }

  function gameTemplate() {
    if (gamePhase === "explore") return exploreTemplate();
    const mission = missions[currentMission];
    const stage = mission.stages[currentStage];
    const dots = mission.stages.map((_, index) => `<span class="stage-dot ${index <= currentStage ? "done" : ""}"></span>`).join("");
    const choices = stage.options.map((option, index) => `<button class="choice-button" data-answer="${index}" ${feedback && !feedbackWrong ? "disabled" : ""}>${escapeHTML(text(option))}</button>`).join("");
    let challenge = `<div class="choice-list">${choices}</div>`;
    if (currentMission === 0 && currentStage === 0) {
      const waypoints = routeNodes.map((node, index) => `<button class="waypoint-button ${index < routePoints.length ? "visited" : ""}" data-waypoint="${index}" aria-pressed="${index < routePoints.length}" ${feedback && !feedbackWrong ? "disabled" : ""}><span>${String(index + 1).padStart(2, "0")}</span>${escapeHTML(text(node.names))}</button>`).join("");
      challenge = `<p class="interaction-hint">${state.language === "es" ? "Traza la ruta tocando los tres puntos en orden. También puedes pulsarlos en el mapa." : "Plot the course by selecting all three points in order, either here or on the map."}</p><div class="waypoint-list">${waypoints}</div>`;
    } else if (currentMission === 4) {
      const disabled = feedback && !feedbackWrong ? "disabled" : "";
      if (currentStage === 0) {
        challenge = `<div class="reactor-control"><label for="reactor-confinement">${state.language === "es" ? "Confinamiento magnético" : "Magnetic confinement"} <output class="control-value">${reactorSettings.confinement}%</output></label><input id="reactor-confinement" type="range" min="0" max="100" step="1" value="${reactorSettings.confinement}" ${disabled}><div class="range-scale"><span>0%</span><span>${state.language === "es" ? "objetivo: 65–85%" : "target: 65–85%"}</span><span>100%</span></div></div><button class="btn primary small reactor-check" data-action="reactor-check" ${disabled}>${state.language === "es" ? "Probar confinamiento" : "Test confinement"}</button>`;
      } else if (currentStage === 1) {
        challenge = `<label class="system-toggle"><input id="reactor-cooling" type="checkbox" ${reactorSettings.cooling ? "checked" : ""} ${disabled}><span><strong>${state.language === "es" ? "Refrigeración" : "Cooling loop"}</strong><small>${state.language === "es" ? "Gestionar el calor del sistema" : "Manage system heat"}</small></span></label><label class="system-toggle"><input id="reactor-shielding" type="checkbox" ${reactorSettings.shielding ? "checked" : ""} ${disabled}><span><strong>${state.language === "es" ? "Protección radiológica" : "Radiation shielding"}</strong><small>${state.language === "es" ? "Aislar la zona de la tripulación" : "Protect the crew area"}</small></span></label><button class="btn primary small reactor-check" data-action="reactor-check" ${disabled}>${state.language === "es" ? "Verificar sistemas" : "Verify systems"}</button>`;
      } else {
        challenge = `<label class="system-toggle"><input id="reactor-flow" type="checkbox" ${reactorSettings.flow ? "checked" : ""} ${disabled}><span><strong>${state.language === "es" ? "Flujo de propulsante" : "Propellant flow"}</strong><small>${state.language === "es" ? "Dirigir el calor al propulsante y la tobera" : "Route heat to propellant and nozzle"}</small></span></label><button class="btn primary small reactor-check" data-action="reactor-check" ${disabled}>${state.language === "es" ? "Probar el flujo" : "Test flow"}</button>`;
      }
    }
    const feedbackMarkup = feedback ? `<p class="feedback ${feedbackWrong ? "wrong" : ""}" role="status">${escapeHTML(feedback)}${feedbackWrong ? ` <button class="text-button" data-action="retry">${t("retry")}</button>` : ""}</p>` : `<p class="feedback">${escapeHTML(t("more"))}</p>`;
    return `<div class="screen-layout"><div class="game-topline"><span class="mission-kicker">MISSION ${String(currentMission + 1).padStart(2, "0")} · ${escapeHTML(text(mission.place))}</span><button class="icon-button" data-action="pause" aria-label="${t("pause")}">Ⅱ</button></div>
      <div class="game-frame"><div class="scene-wrap"><canvas id="scene-canvas" class="scene-canvas ${currentMission === 0 && currentStage === 0 ? "route-active" : ""}" width="960" height="540" aria-label="${escapeHTML(text(mission.place))}"></canvas><div class="scene-hud">${escapeHTML(missionTitle(currentMission).toUpperCase())} · ${String(currentStage + 1).padStart(2, "0")}/${String(mission.stages.length).padStart(2, "0")}</div></div>
      <section class="game-panel"><div class="eyebrow">${t("challenge")}</div><h2>${escapeHTML(missionTitle(currentMission))}</h2><p class="objective"><strong>${t("objective")}:</strong> ${escapeHTML(text(mission.objective))}</p>
      <div class="stage-progress" aria-label="${t("step")} ${currentStage + 1} ${t("of")} ${mission.stages.length}">${dots}</div>
      <p><strong>${t("step")} ${currentStage + 1} ${t("of")} ${mission.stages.length}:</strong> ${escapeHTML(text(stage.prompt))}</p>
      ${challenge}${feedbackMarkup}
      <div class="game-bottom"><button class="btn small" data-action="diary">${t("explore")} ◇</button><span class="kbd">${t("controls")}: Tab · Enter · Esc</span></div></section></div>
      ${showPause ? `<div class="pause-overlay"><div class="pause-card"><span class="eyebrow">${t("pause")}</span><h2>${t("pauseTitle")}</h2><button class="btn primary" data-action="resume">${t("resume")}</button><button class="btn" data-screen="missions">${t("missions")}</button><button class="btn" data-screen="home">${t("back")}</button></div></div>` : ""}
    </div>`;
  }

  function settingsTemplate() {
    return panelTemplate(t("settings"), t("settings"), "", `<div class="settings-list">
      <label class="setting-row"><span>${t("sound")}</span><input id="volume-range" type="range" min="0" max="1" step="0.05" value="${state.volume}" aria-label="${t("sound")}"></label>
      <label class="setting-row"><span>${state.language === "es" ? "Silenciar" : "Mute"}</span><input id="mute-check" type="checkbox" ${state.muted ? "checked" : ""}></label>
      <label class="setting-row"><span>${t("reduced")}</span><input id="motion-check" type="checkbox" ${state.reducedMotion ? "checked" : ""}></label>
      <div class="setting-row"><span>${t("fullscreen")}</span><button class="btn small" data-action="fullscreen">${t("fullscreen")} ⛶</button></div>
      <div class="setting-row"><span>${state.language === "es" ? "Idioma" : "Language"}</span><button class="btn small" data-action="language">${state.language === "es" ? "Español" : "English"}</button></div>
      <p class="copy">${t("controlHelp")}</p></div>`);
  }

  function achievementsTemplate() {
    const list = achievements.map(([id, title, desc]) => {
      const unlocked = state.achievements.includes(id);
      return `<article class="achievement ${unlocked ? "unlocked" : ""}">${unlocked ? "✦" : "◇"} ${escapeHTML(text(title))}<small>${escapeHTML(text(desc))}</small></article>`;
    }).join("");
    return panelTemplate(t("achievements"), t("achievements"), "", `<div class="achievement-list">${list}</div>`);
  }

  function diaryTemplate() {
    const entries = state.diary.map((id) => {
      const index = Number(id);
      return `<article class="diary-entry"><strong>${escapeHTML(missionTitle(index))}</strong><br>${escapeHTML(text(missions[index].diary))}</article>`;
    }).join("");
    const discoveries = state.investigated.map((key) => {
      const [missionIndex, objectIndex] = key.split(":").map(Number);
      const item = explorationObjects[missionIndex] && explorationObjects[missionIndex][objectIndex];
      return item ? `<article class="diary-entry"><strong>${escapeHTML(text(item.title))}</strong><br>${escapeHTML(text(item.detail))}</article>` : "";
    }).join("");
    const archive = entries + discoveries;
    return panelTemplate(t("diary"), t("diary"), "", archive || `<p class="copy">${t("unknown")}</p>`);
  }

  function glossaryTemplate() {
    const items = glossary.map(([es, en, description]) => `<article><h3>${state.language === "es" ? es : en}</h3><p>${escapeHTML(text(description))}</p></article>`).join("");
    return panelTemplate(t("glossary"), t("glossary"), "", `<div class="glossary">${items}</div><div class="copy"><h3>${t("sources")}</h3><p>${state.language === "es" ? "NASA, Rocket Principles (propulsión y tercera ley de Newton); NASA Glenn Research Center, Beginner's Guide to Propulsion; ITER, What is Fusion?; NASA, Mars Facts. Referencias divulgativas consultadas como marco conceptual (2026). Los retos del juego son esquemáticos y no sustituyen formación o manuales técnicos." : "NASA, Rocket Principles (propulsion and Newton's third law); NASA Glenn Research Center, Beginner's Guide to Propulsion; ITER, What is Fusion?; NASA, Mars Facts. Public science references used as conceptual grounding (2026). Game challenges are schematic and are not technical training or manuals."}</p></div>`);
  }

  function aboutTemplate() {
    const es = `    <h3>Relación con el libro</h3><p>Una aventura interactiva inspirada en los temas y personajes de <em>Más allá de los planetas: Las Maravillosas Aventuras de Carlos y el Amigo Perdido</em>, escrito por Carlos Tutivén. Amplía la experiencia con retos científicos; no reproduce el texto del libro. La historia del juego mantiene como núcleo la búsqueda de John y su reencuentro en Marte.</p>
      <h3>Propósito y público</h3><p>Para lectores jóvenes, familias y docentes: practicar pensamiento científico, seguridad, curiosidad y perseverancia mediante decisiones cortas con retroalimentación y oportunidades de reintento.</p>
      <h3>Contenidos y tecnología</h3><p>Inercia, trayectorias, propulsión química, Newton, IA/AGI, fusión, plasma, protección térmica, comunicaciones y triangulación. Juego estático con HTML, CSS, JavaScript sin frameworks, Canvas 2D y guardado local en el navegador; compatible con GitHub Pages.</p>
      <h3>Créditos y declaración de IA</h3><p>La autoría literaria original corresponde a Carlos Tutivén. Este prototipo de juego, su código, ilustración geométrica original en Canvas, textos interactivos, interfaz y efectos sonoros generativos se crearon con asistencia de IA para este proyecto. Herramienta: Copilot SDK en VS Code; el identificador del modelo no está expuesto en esta interfaz. Instrucciones de creación: el encargo de desarrollo del usuario y sus requisitos de implementación; no se usó un generador de imágenes ni se generaron archivos de arte externos. La ilustración se dibuja mediante código original en Canvas. No se incluyen recursos descargados ni dependencias de ejecución externas. No se recibió arte de personaje del libro; los personajes se representan como siluetas originales estilizadas.</p>
      <h3>Proceso y límites</h3><p>Experiencia de aventura original con escenarios dibujados en tiempo real; los motores de fusión y la propulsión fusionada se identifican como experimentales/hipotéticos. Los desafíos son modelos educativos simplificados, no ingeniería de vuelo.</p>`;
    const en = `    <h3>Relationship to the book</h3><p>An interactive adventure inspired by the themes and characters of <em>Más allá de los planetas: Las Maravillosas Aventuras de Carlos y el Amigo Perdido</em>, written by Carlos Tutivén. It extends the experience with science challenges rather than reproducing the book's text. Carlos's search for John and their reunion on Mars remain central.</p>
      <h3>Purpose and audience</h3><p>For young readers, families, and educators: practice scientific thinking, safety, curiosity, and perseverance through short decisions, feedback, and retry opportunities.</p>
      <h3>Content and technology</h3><p>Inertia, trajectories, chemical propulsion, Newton's laws, AI/AGI, fusion, plasma, thermal protection, communications, and triangulation. Static HTML, CSS, vanilla JavaScript, Canvas 2D, and local browser saves; GitHub Pages compatible.</p>
      <h3>Credits and AI disclosure</h3><p>Original literary authorship belongs to Carlos Tutivén. This game prototype, code, original geometric Canvas illustrations, interactive writing, interface, and synthesized sound effects were created with AI assistance for this project. Tool: Copilot SDK in VS Code; the model identifier is not exposed by this interface. Creation prompt: the user's game-development brief and implementation requirements; no image-generation tool was used and no external art files were generated. Illustrations are drawn with original Canvas code. No downloaded assets or external runtime dependencies are included. No character artwork from the book was supplied; characters appear as original stylized silhouettes.</p>
      <h3>Process and limitations</h3><p>An original adventure experience with real-time drawn scenes. Fusion reactors and fusion propulsion are explicitly experimental/hypothetical. Challenges are simplified learning models, not flight engineering.</p>`;
    return panelTemplate(t("about"), t("about"), "", `<div class="copy">${state.language === "es" ? es : en}</div>`);
  }

  function creditsTemplate() {
    return panelTemplate(state.language === "es" ? "CRÉDITOS" : "CREDITS", state.language === "es" ? "Un sueño compartido" : "A shared dream", "", `<div class="copy">${state.language === "es" ? "<p>Una historia de curiosidad, esperanza y amistad.</p><p>Basado en los personajes y el universo de <em>Más allá de los planetas: Las Maravillosas Aventuras de Carlos y el Amigo Perdido</em>, de Carlos Tutivén. La obra original pertenece a su autor. Esta adaptación interactiva es un proyecto educativo independiente.</p><p>Diseño y desarrollo del juego: prototipo interactivo creado con asistencia de Copilot SDK en VS Code. Ilustración en Canvas, interfaz y audio sintetizado originales; sin recursos de terceros.</p>" : "<p>A story of curiosity, hope, and friendship.</p><p>Based on characters and world from <em>Más allá de los planetas: Las Maravillosas Aventuras de Carlos y el Amigo Perdido</em> by Carlos Tutivén. This interactive adaptation is an independent educational project.</p><p>Game design and development: interactive prototype built with assistance from Copilot SDK in VS Code. Original Canvas illustration, interface, and synthesized audio; no third-party assets.</p>"}</div><div class="button-row"><button class="btn primary" data-action="restart">${t("restart")}</button><button class="btn" data-screen="home">${t("back")}</button></div>`);
  }

  function render() {
    if (storyScreen === "home") screen.innerHTML = homeTemplate();
    else if (storyScreen === "missions") screen.innerHTML = missionsTemplate();
    else if (storyScreen === "briefing") screen.innerHTML = briefingTemplate();
    else if (storyScreen === "game") screen.innerHTML = gameTemplate();
    else if (storyScreen === "completion") screen.innerHTML = completionTemplate();
    else if (storyScreen === "settings") screen.innerHTML = settingsTemplate();
    else if (storyScreen === "achievements") screen.innerHTML = achievementsTemplate();
    else if (storyScreen === "diary") screen.innerHTML = diaryTemplate();
    else if (storyScreen === "glossary") screen.innerHTML = glossaryTemplate();
    else if (storyScreen === "about") screen.innerHTML = aboutTemplate();
    else if (storyScreen === "credits") screen.innerHTML = creditsTemplate();
    document.documentElement.lang = state.language;
    document.body.classList.toggle("reduced-motion", state.reducedMotion);
    document.getElementById("language-button").textContent = state.language === "es" ? "EN" : "ES";
    document.getElementById("language-button").setAttribute("aria-label", t("languageToggle"));
    document.getElementById("footer-left").textContent = t("footerLeft");
    document.getElementById("footer-right").textContent = t("footerRight");
    updateSoundButton();
    if (storyScreen === "home") drawHero();
    if (storyScreen === "game") drawScene();
    if (storyScreen === "completion" && currentMission === 6) drawReunion();
  }

  function updateSoundButton() {
    const soundButton = document.getElementById("sound-button");
    soundButton.textContent = state.muted ? "♫×" : "♫";
    soundButton.setAttribute("aria-label", state.muted ? (state.language === "es" ? "Activar audio" : "Enable sound") : (state.language === "es" ? "Silenciar audio" : "Mute sound"));
  }

  screen.addEventListener("click", (event) => {
    const canvas = event.target.closest("#scene-canvas");
    if (canvas && storyScreen === "game" && gamePhase === "explore") {
      const bounds = canvas.getBoundingClientRect();
      const scale = Math.min(bounds.width / canvas.width, bounds.height / canvas.height);
      const offsetX = (bounds.width - canvas.width * scale) / 2;
      const x = (event.clientX - bounds.left - offsetX) / scale;
      playerX = Math.max(75, Math.min(885, x));
      drawScene();
      render();
      return;
    }
    if (canvas && currentMission === 0 && currentStage === 0) {
      const bounds = canvas.getBoundingClientRect();
      const scale = Math.min(bounds.width / canvas.width, bounds.height / canvas.height);
      const offsetX = (bounds.width - canvas.width * scale) / 2;
      const offsetY = (bounds.height - canvas.height * scale) / 2;
      const x = (event.clientX - bounds.left - offsetX) / scale;
      const y = (event.clientY - bounds.top - offsetY) / scale;
      const start = routePoints.length;
      if (routeNodes[start] && Math.hypot(x - routeNodes[start].x, y - routeNodes[start].y) < 38) selectWaypoint(start);
      return;
    }
    const target = event.target.closest("button");
    if (!target) return;
    audioReady = true;
    const action = target.dataset.action;
    const nextScreen = target.dataset.screen;
    if (target.dataset.approach !== undefined) {
      const objectIndex = Number(target.dataset.approach);
      playerX = explorationObjects[currentMission][objectIndex].x;
      drawScene();
      return inspectNearbyObject();
    }
    if (target.dataset.move !== undefined) {
      if (!playerMoving) {
        playerFacing = Number(target.dataset.move);
        playerX = Math.max(75, Math.min(885, playerX + playerFacing * 48));
        drawScene();
        render();
      }
      return;
    }
    if (target.dataset.answer !== undefined) return answer(Number(target.dataset.answer));
    if (target.dataset.waypoint !== undefined) return selectWaypoint(Number(target.dataset.waypoint));
    if (target.dataset.mission !== undefined) {
      const index = Number(target.dataset.mission);
      if (isUnlocked(index)) startMission(index);
      return;
    }
    if (nextScreen) { setScreen(nextScreen); return; }
    if (action === "new" || action === "restart") {
      if ((state.completed.length || state.investigated.length || state.checkpoint) &&
          !window.confirm(state.language === "es" ? "¿Reiniciar la historia? Se borrará el progreso guardado." : "Restart the story? Saved progress will be erased.")) return;
      const preferences = { language: state.language, muted: state.muted, volume: state.volume, reducedMotion: state.reducedMotion };
      state = { ...defaultState(), ...preferences };
      saveState();
      startMission(0);
    }
    else if (action === "continue") {
      const next = state.checkpoint && !state.completed.includes(state.checkpoint.mission)
        ? state.checkpoint.mission
        : missions.findIndex((_, index) => !state.completed.includes(index));
      if (next >= 0) startMission(next, state.checkpoint && state.checkpoint.mission === next ? state.checkpoint.stage : 0);
    } else if (action === "begin") beginChallenge();
    else if (action === "puzzle") beginPuzzle();
    else if (action === "inspect") inspectNearbyObject();
    else if (action === "pause") { playerMoving = false; movementDirection = 0; showPause = true; render(); }
    else if (action === "resume") { showPause = false; render(); }
    else if (action === "retry") retryStage();
    else if (action === "diary") discoverDiary();
    else if (action === "reactor-check") checkReactor();
    else if (action === "language") toggleLanguage();
    else if (action === "fullscreen") toggleFullscreen();
  });

  document.getElementById("brand-home").addEventListener("click", (event) => { event.preventDefault(); setScreen("home"); });
  document.getElementById("language-button").addEventListener("click", toggleLanguage);
  document.getElementById("sound-button").addEventListener("click", () => { state.muted = !state.muted; saveState(); render(); showToast(t(state.muted ? "muted" : "audio")); });

  screen.addEventListener("input", (event) => {
    if (event.target.id === "volume-range") { state.volume = Number(event.target.value); saveState(); }
    if (event.target.id === "reactor-confinement") {
      reactorSettings.confinement = Number(event.target.value);
      const output = screen.querySelector(".control-value");
      if (output) output.value = `${reactorSettings.confinement}%`;
      if (output) output.textContent = `${reactorSettings.confinement}%`;
    }
  });

  screen.addEventListener("pointerup", (event) => {
    if (event.target.closest(".touch-move")) setMovement(0);
  });
  screen.addEventListener("pointercancel", () => setMovement(0));
  screen.addEventListener("pointerleave", (event) => {
    if (event.target.closest(".touch-move")) setMovement(0);
  });
  screen.addEventListener("pointerdown", (event) => {
    const control = event.target.closest(".touch-move");
    if (!control) return;
    event.preventDefault();
    control.setPointerCapture(event.pointerId);
    setMovement(Number(control.dataset.move));
  });
  screen.addEventListener("change", (event) => {
    if (event.target.id === "mute-check") {
      state.muted = event.target.checked;
      updateSoundButton();
    }
    if (event.target.id === "motion-check") state.reducedMotion = event.target.checked;
    if (event.target.id === "reactor-cooling") reactorSettings.cooling = event.target.checked;
    if (event.target.id === "reactor-shielding") reactorSettings.shielding = event.target.checked;
    if (event.target.id === "reactor-flow") reactorSettings.flow = event.target.checked;
    saveState();
  });

  function toggleLanguage() {
    state.language = state.language === "es" ? "en" : "es";
    saveState();
    render();
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      const request = document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
      if (request && typeof request.catch === "function") request.catch((error) => { console.warn("Fullscreen request was denied:", error); showToast(state.language === "es" ? "El navegador no permitió pantalla completa." : "The browser denied fullscreen mode."); });
    } else if (document.exitFullscreen) document.exitFullscreen().catch((error) => console.warn("Could not exit fullscreen:", error));
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && storyScreen === "game") {
      playerMoving = false;
      movementDirection = 0;
      showPause = !showPause;
      render();
      return;
    }
    if (storyScreen !== "game" || gamePhase !== "explore" || showPause) return;
    if (["ArrowLeft", "ArrowRight", "a", "A", "d", "D"].includes(event.key)) {
      event.preventDefault();
      setMovement(["ArrowLeft", "a", "A"].includes(event.key) ? -1 : 1);
    } else if (event.key === "e" || event.key === "E" || event.key === "Enter") {
      if (event.key === "Enter" && event.target instanceof Element && event.target.closest("button, input, select, textarea, a")) return;
      event.preventDefault();
      inspectNearbyObject();
    }
  });

  document.addEventListener("keyup", (event) => {
    if (["ArrowLeft", "ArrowRight", "a", "A", "d", "D"].includes(event.key)) setMovement(0);
  });

  function drawHero() {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas) return;
    const bounds = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(bounds.width * ratio));
    canvas.height = Math.max(1, Math.floor(bounds.height * ratio));
    const ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    paintSpaceBackdrop(ctx, bounds.width, bounds.height, true);
  }

  function paintSpaceBackdrop(ctx, width, height, hero = false) {
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#111d30"); gradient.addColorStop(.54, "#111a2a"); gradient.addColorStop(1, "#080d17");
    ctx.fillStyle = gradient; ctx.fillRect(0, 0, width, height);
    const scale = hero ? Math.max(width / 960, height / 540) : 1;
    const offsetX = hero ? (width - 960 * scale) / 2 : 0;
    const offsetY = hero ? (height - 540 * scale) / 2 : 0;
    ctx.save(); ctx.translate(offsetX, offsetY); ctx.scale(scale, scale);
    const stars = 75;
    for (let i = 0; i < stars; i += 1) {
      const x = (Math.sin(i * 9283.23) * 43758.5453 % 1 + 1) % 1 * 960;
      const y = (Math.sin(i * 2371.17) * 18273.184 % 1 + 1) % 1 * 540;
      ctx.globalAlpha = .3 + (i % 5) * .12;
      ctx.fillStyle = i % 8 === 0 ? "#8de9ef" : "#f4e3bf";
      ctx.beginPath(); ctx.arc(x, y, i % 9 === 0 ? 1.6 : .8, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    const planetX = hero ? 760 : 710;
    const planetY = hero ? 205 : 145;
    const planetR = hero ? 150 : 103;
    const planet = ctx.createRadialGradient(planetX - 40, planetY - 55, 10, planetX, planetY, planetR);
    planet.addColorStop(0, "#e29c6e"); planet.addColorStop(.58, "#a94e3d"); planet.addColorStop(1, "#4c2832");
    ctx.fillStyle = planet; ctx.beginPath(); ctx.arc(planetX, planetY, planetR, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(planetX, planetY, planetR, 0, Math.PI * 2); ctx.clip();
    ctx.globalAlpha = .27; ctx.fillStyle = "#301d27";
    for (let i = 0; i < 9; i += 1) { ctx.beginPath(); ctx.ellipse(planetX + i * 31 - 120, planetY + Math.sin(i * 4) * 75, 38 + i * 3, 5 + i % 3 * 3, -.25, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore(); ctx.globalAlpha = 1;
    const shipX = hero ? 645 : 455, shipY = hero ? 410 : 362;
    drawShip(ctx, shipX, shipY, hero ? 1.1 : .82);
    if (hero) {
      ctx.strokeStyle = "rgba(110,225,238,.36)"; ctx.lineWidth = 1; ctx.setLineDash([5, 8]);
      ctx.beginPath(); ctx.moveTo(515, 403); ctx.quadraticCurveTo(585, 330, 636, 385); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#e3d0a6"; ctx.beginPath(); ctx.arc(515, 403, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#6bdbe8"; ctx.beginPath(); ctx.arc(636, 385, 3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function drawShip(ctx, x, y, scale = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.fillStyle = "rgba(0,0,0,.4)"; ctx.beginPath(); ctx.ellipse(4, 57, 78, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#8794a2"; ctx.strokeStyle = "#d5dee4"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-66, 27); ctx.lineTo(-45, -1); ctx.lineTo(39, -1); ctx.lineTo(67, 25); ctx.lineTo(55, 48); ctx.lineTo(-58, 48); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#35495a"; ctx.fillRect(-28, 8, 40, 14); ctx.fillStyle = "#66d7e5"; ctx.fillRect(-18, 12, 19, 5);
    ctx.fillStyle = "#d49d64"; ctx.beginPath(); ctx.moveTo(-58, 27); ctx.lineTo(-78, 40); ctx.lineTo(-49, 39); ctx.fill();
    ctx.fillStyle = "#d49d64"; ctx.beginPath(); ctx.moveTo(54, 27); ctx.lineTo(74, 40); ctx.lineTo(47, 39); ctx.fill();
    ctx.fillStyle = "#35404d"; ctx.fillRect(-48, 47, 15, 23); ctx.fillRect(32, 47, 15, 23);
    const flame = ctx.createLinearGradient(0, 45, 0, 91); flame.addColorStop(0, "#f7c977"); flame.addColorStop(1, "rgba(239,128,93,0)");
    ctx.fillStyle = flame; ctx.beginPath(); ctx.moveTo(-46, 48); ctx.lineTo(-36, 90); ctx.lineTo(-29, 48); ctx.fill(); ctx.beginPath(); ctx.moveTo(33, 48); ctx.lineTo(41, 90); ctx.lineTo(47, 48); ctx.fill();
    ctx.restore();
  }

  function drawScene() {
    const canvas = document.getElementById("scene-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, 960, 540);
    ctx.save();
    const mission = currentMission;
    if (gamePhase === "explore") {
      if (mission === 0 || mission === 1 || mission === 3 || mission === 4) drawLab(ctx, mission);
      else if (mission === 2) drawTestFlight(ctx);
      else if (mission === 5) drawMissionControl(ctx);
      else drawMars(ctx);
      drawExploreObjects(ctx);
      drawCharacter(ctx, mission, playerX, playerMoving);
      if (mission === 0 || mission === 1) drawJohn(ctx);
      ctx.restore();
      return;
    }
    if (mission === 0 && currentStage === 0) {
      drawTrajectoryMap(ctx);
      ctx.restore();
      return;
    }
    if (mission === 0 || mission === 1 || mission === 3 || mission === 4) drawLab(ctx, mission);
    else if (mission === 2) drawTestFlight(ctx);
    else if (mission === 5) drawMissionControl(ctx);
    else drawMars(ctx);
    drawCharacter(ctx, mission);
    if (mission === 0 || mission === 1) drawJohn(ctx);
    ctx.restore();
  }

  function drawExploreObjects(ctx) {
    const objects = explorationObjects[currentMission];
    const nearby = nearestObjectIndex();
    objects.forEach((item, index) => {
      const discovered = state.investigated.includes(investigatedKey(currentMission, index));
      const isNearby = nearby === index;
      const x = item.x;
      const y = 316;
      const color = discovered ? "#72e0d1" : isNearby ? "#f2c777" : "#6ac9dc";
      ctx.save();
      ctx.globalAlpha = discovered ? .9 : .98;
      ctx.fillStyle = "rgba(5,13,22,.86)";
      ctx.strokeStyle = color;
      ctx.lineWidth = isNearby ? 3 : 1.5;
      ctx.beginPath();
      ctx.roundRect(x - 53, y - 25, 106, 52, 7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.font = "bold 19px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(discovered ? "✓" : item.icon, x, y + 6);
      ctx.fillStyle = "#edf2f7";
      ctx.font = "10px sans-serif";
      ctx.fillText(text(item.title), x, y + 43, 150);
      if (isNearby) {
        ctx.fillStyle = "#f2c777";
        ctx.font = "10px monospace";
        ctx.fillText(state.language === "es" ? "E · EXAMINAR" : "E · INSPECT", x, y - 34);
      }
      ctx.restore();
    });
  }

  function drawJohn(ctx) {
    ctx.save(); ctx.translate(366, 392);
    ctx.fillStyle = "rgba(5,10,16,.48)"; ctx.beginPath(); ctx.ellipse(0, 82, 34, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#324b5d"; ctx.strokeStyle = "#d1a96b"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, -19, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#182331"; ctx.beginPath(); ctx.arc(0, -22, 16, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#172536"; ctx.beginPath(); ctx.roundRect(-27, 4, 54, 57, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#c1a069"; ctx.fillRect(-18, 18, 36, 4); ctx.fillStyle = "#67d9e8"; ctx.beginPath(); ctx.arc(0, 30, 3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#324b5d"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-20, 16); ctx.lineTo(-34, 42); ctx.moveTo(20, 16); ctx.lineTo(31, 39); ctx.stroke();
    ctx.fillStyle = "#202d39"; ctx.fillRect(-20, 57, 17, 26); ctx.fillRect(4, 57, 17, 26);
    ctx.restore();
  }

  function drawReunion() {
    const canvas = document.getElementById("reunion-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
    sky.addColorStop(0, "#101d31"); sky.addColorStop(.7, "#854a4b"); sky.addColorStop(1, "#c77654");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#dd9e70"; ctx.beginPath(); ctx.arc(785, 88, 34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#653c45"; ctx.beginPath(); ctx.moveTo(0, 225); ctx.lineTo(130, 168); ctx.lineTo(255, 220); ctx.lineTo(385, 145); ctx.lineTo(520, 226); ctx.lineTo(660, 164); ctx.lineTo(800, 217); ctx.lineTo(960, 164); ctx.lineTo(960, 360); ctx.lineTo(0, 360); ctx.fill();
    ctx.fillStyle = "#b35f49"; ctx.beginPath(); ctx.moveTo(0, 271); ctx.quadraticCurveTo(240, 218, 470, 274); ctx.quadraticCurveTo(700, 321, 960, 256); ctx.lineTo(960, 360); ctx.lineTo(0, 360); ctx.fill();
    ctx.fillStyle = "#d07950"; ctx.beginPath(); ctx.moveTo(0, 318); ctx.quadraticCurveTo(240, 281, 468, 314); ctx.quadraticCurveTo(704, 349, 960, 302); ctx.lineTo(960, 360); ctx.lineTo(0, 360); ctx.fill();
    for (let i = 0; i < 5; i += 1) {
      ctx.globalAlpha = .25;
      ctx.fillStyle = "#2a3340";
      ctx.beginPath(); ctx.ellipse(130 + i * 178, 305 + (i % 2) * 28, 22 + i * 3, 5, -.12, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#7b8588"; ctx.fillRect(185, 181, 94, 43); ctx.fillRect(197, 170, 66, 20);
    ctx.fillStyle = "#263541"; ctx.fillRect(202, 180, 13, 8); ctx.fillRect(238, 180, 13, 8);
    ctx.strokeStyle = "#c2b5a2"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(198, 224); ctx.lineTo(187, 241); ctx.moveTo(260, 224); ctx.lineTo(275, 241); ctx.stroke();
    drawReunionAstronaut(ctx, 452, 231, false);
    drawReunionAstronaut(ctx, 527, 231, true);
    ctx.strokeStyle = "#9ce5e8"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(466, 284); ctx.quadraticCurveTo(490, 303, 513, 284); ctx.stroke();
    ctx.fillStyle = "rgba(7,14,24,.75)"; ctx.fillRect(22, 20, 302, 32);
    ctx.strokeStyle = "rgba(150,185,208,.26)"; ctx.strokeRect(22, 20, 302, 32);
    ctx.fillStyle = "#e9c88c"; ctx.font = "11px monospace";
    ctx.fillText(state.language === "es" ? "MARTE / SEÑAL DE EMERGENCIA: RECUPERADA" : "MARS / EMERGENCY BEACON: RECOVERED", 35, 41);
  }

  function drawReunionAstronaut(ctx, x, y, john) {
    ctx.save(); ctx.translate(x, y);
    const suit = john ? "#263e51" : "#c2ccd0";
    const trim = john ? "#e1b967" : "#67d9e8";
    ctx.fillStyle = "rgba(8,12,17,.4)"; ctx.beginPath(); ctx.ellipse(0, 93, 30, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = suit; ctx.strokeStyle = trim; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, -16, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#132331"; ctx.beginPath(); ctx.ellipse(0, -18, 14, 11, 0, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e9dfc9"; ctx.beginPath(); ctx.roundRect(-26, 8, 52, 54, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = suit; ctx.fillRect(-17, 19, 34, 15);
    ctx.fillStyle = trim; ctx.beginPath(); ctx.arc(0, 27, 4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = suit; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-19, 18); ctx.lineTo(-35, 43); ctx.lineTo(john ? -14 : 14, 53); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(19, 18); ctx.lineTo(34, 40); ctx.lineTo(john ? 14 : -14, 53); ctx.stroke();
    ctx.fillStyle = suit; ctx.fillRect(-19, 59, 16, 26); ctx.fillRect(3, 59, 16, 26);
    ctx.restore();
  }

  function drawTrajectoryMap(ctx) {
    const sky = ctx.createLinearGradient(0, 0, 960, 540);
    sky.addColorStop(0, "#081421"); sky.addColorStop(1, "#121e31");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, 960, 540);
    for (let i = 0; i < 80; i += 1) {
      const x = (Math.sin(i * 9283.23) * 43758.5453 % 1 + 1) % 1 * 960;
      const y = (Math.sin(i * 2371.17) * 18273.184 % 1 + 1) % 1 * 540;
      ctx.globalAlpha = .35 + (i % 5) * .1;
      ctx.fillStyle = i % 7 === 0 ? "#8de9ef" : "#f4e3bf";
      ctx.beginPath(); ctx.arc(x, y, i % 9 === 0 ? 1.5 : .8, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    const origin = { x: 138, y: 409 };
    const earth = ctx.createRadialGradient(origin.x - 12, origin.y - 16, 5, origin.x, origin.y, 52);
    earth.addColorStop(0, "#94c9df"); earth.addColorStop(.55, "#397397"); earth.addColorStop(1, "#17354c");
    ctx.fillStyle = earth; ctx.beginPath(); ctx.arc(origin.x, origin.y, 52, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#b95e48"; ctx.beginPath(); ctx.arc(572, 202, 91, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = .2; ctx.fillStyle = "#381f2a"; ctx.beginPath(); ctx.ellipse(572, 202, 99, 32, -.3, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
    const mars = ctx.createRadialGradient(814, 142, 4, 827, 156, 43);
    mars.addColorStop(0, "#e69c6e"); mars.addColorStop(1, "#8f433c");
    ctx.fillStyle = mars; ctx.beginPath(); ctx.arc(827, 156, 43, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#d9e7ee"; ctx.font = "12px monospace"; ctx.fillText("EARTH", 111, 477);
    ctx.fillStyle = "#e7b181"; ctx.fillText("MARS", 803, 220);
    ctx.strokeStyle = "rgba(151,187,209,.35)"; ctx.lineWidth = 2; ctx.setLineDash([6, 9]);
    ctx.beginPath(); ctx.moveTo(origin.x, origin.y); ctx.quadraticCurveTo(270, 247, routeNodes[0].x, routeNodes[0].y);
    ctx.quadraticCurveTo(520, 390, routeNodes[1].x, routeNodes[1].y); ctx.quadraticCurveTo(785, 304, routeNodes[2].x, routeNodes[2].y); ctx.stroke(); ctx.setLineDash([]);
    if (routePoints.length) {
      ctx.strokeStyle = "#67d9e8"; ctx.lineWidth = 3; ctx.shadowColor = "#67d9e8"; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.moveTo(origin.x, origin.y);
      routePoints.forEach((pointIndex) => ctx.lineTo(routeNodes[pointIndex].x, routeNodes[pointIndex].y));
      ctx.stroke(); ctx.shadowBlur = 0;
    }
    routeNodes.forEach((node, index) => {
      const reached = index < routePoints.length;
      ctx.fillStyle = reached ? "#7ce6dd" : "#f2c777";
      ctx.strokeStyle = reached ? "#c0ffed" : "#fff0c7";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(node.x, node.y, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#edf2f7"; ctx.font = "11px monospace";
      ctx.fillText(text(node.names), node.x - 54, node.y + 27);
    });
    ctx.fillStyle = "rgba(7,14,24,.82)"; ctx.fillRect(24, 22, 286, 34);
    ctx.strokeStyle = "rgba(150,185,208,.3)"; ctx.strokeRect(24, 22, 286, 34);
    ctx.fillStyle = "#8ee5e8"; ctx.font = "11px monospace";
    ctx.fillText(state.language === "es" ? "TRAZADO DE NAVEGACIÓN / RUTA SEGURA" : "NAVIGATION PLOT / SAFE TRAJECTORY", 39, 44);
  }

  function drawLab(ctx, mission) {
    const bg = ctx.createLinearGradient(0, 0, 0, 540); bg.addColorStop(0, "#26364a"); bg.addColorStop(1, "#111b27");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 960, 540);
    ctx.fillStyle = "#334355"; ctx.fillRect(0, 355, 960, 185);
    ctx.strokeStyle = "rgba(191,216,237,.18)"; ctx.lineWidth = 2;
    for (let i = 0; i < 6; i += 1) { ctx.strokeRect(54 + i * 145, 57, 122, 200); ctx.fillStyle = "rgba(80,158,181,.07)"; ctx.fillRect(58 + i * 145, 61, 114, 192); }
    ctx.fillStyle = "#a9b5c2"; ctx.fillRect(110, 340, 255, 18); ctx.fillStyle = "#344453"; ctx.fillRect(128, 358, 17, 100); ctx.fillRect(328, 358, 17, 100);
    ctx.fillStyle = "#172738"; ctx.fillRect(440, 150, 252, 180); ctx.strokeStyle = "#8298aa"; ctx.strokeRect(440, 150, 252, 180);
    ctx.fillStyle = "#09141f"; ctx.fillRect(457, 168, 218, 112);
    ctx.strokeStyle = "rgba(103,217,232,.55)"; ctx.lineWidth = 1;
    for (let i = 0; i < 5; i += 1) { ctx.beginPath(); ctx.moveTo(469, 183 + i * 18); ctx.lineTo(661, 183 + i * 18); ctx.stroke(); }
    ctx.strokeStyle = "#f2c777"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(474, 257); ctx.lineTo(508, 239); ctx.lineTo(545, 246); ctx.lineTo(573, 207); ctx.lineTo(611, 222); ctx.lineTo(653, 190); ctx.stroke();
    ctx.fillStyle = "#9aa9b6"; ctx.fillRect(455, 301, 50, 23); ctx.fillRect(515, 301, 50, 23); ctx.fillRect(575, 301, 50, 23);
    ctx.fillStyle = mission === 4 ? "#57d8c6" : mission === 3 ? "#78d4ec" : "#dfb96c";
    [480, 540, 600].forEach((x) => { ctx.beginPath(); ctx.arc(x, 312, 4, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = "#536777"; ctx.fillRect(725, 333, 160, 23); ctx.fillRect(742, 356, 14, 90); ctx.fillRect(851, 356, 14, 90);
    drawShip(ctx, 804, 285, .48);
    ctx.fillStyle = "rgba(242,199,119,.8)"; ctx.font = "12px monospace"; ctx.fillText(mission === 4 ? "FUSION MODEL / EXPERIMENTAL" : mission === 3 ? "RESEARCH SIMULATION" : "INFINITY / ENGINEERING", 462, 143);
    ctx.fillStyle = "rgba(6,12,19,.35)"; ctx.fillRect(0, 0, 960, 540);
  }

  function drawTestFlight(ctx) {
    paintSpaceBackdrop(ctx, 960, 540);
    const alarm = ctx.createRadialGradient(485, 260, 20, 485, 260, 400);
    alarm.addColorStop(0, "rgba(239,128,93,.2)"); alarm.addColorStop(1, "rgba(239,128,93,0)");
    ctx.fillStyle = alarm; ctx.fillRect(0, 0, 960, 540);
    ctx.fillStyle = "#5c6978"; ctx.fillRect(45, 48, 870, 53); ctx.strokeStyle = "#a3b2bd"; ctx.strokeRect(45, 48, 870, 53);
    ctx.fillStyle = "#ff9072"; ctx.font = "bold 16px monospace"; ctx.fillText("⚠  PROPULSION PRESSURE ANOMALY", 75, 81);
    ctx.fillStyle = "rgba(255,92,63,.1)"; ctx.fillRect(60, 120, 840, 390);
    drawShip(ctx, 495, 257, 1.65);
    ctx.fillStyle = "rgba(255,123,83,.52)";
    for (let i = 0; i < 8; i += 1) { ctx.beginPath(); ctx.arc(245 + i * 72, 434 - Math.sin(i * 3) * 42, 2 + i % 3, 0, Math.PI * 2); ctx.fill(); }
  }

  function drawMissionControl(ctx) {
    const bg = ctx.createLinearGradient(0, 0, 960, 540); bg.addColorStop(0, "#111d2b"); bg.addColorStop(1, "#08121e");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 960, 540);
    ctx.fillStyle = "#354659"; ctx.fillRect(0, 350, 960, 190);
    for (let i = 0; i < 5; i += 1) {
      const x = 56 + i * 176;
      ctx.fillStyle = "#050b12"; ctx.fillRect(x, 70, 145, 194); ctx.strokeStyle = "#708398"; ctx.strokeRect(x, 70, 145, 194);
      ctx.fillStyle = i === 3 ? "#c66e4b" : "#0f2430"; ctx.beginPath(); ctx.arc(x + 76, 158, 53, 0, Math.PI * 2); ctx.fill();
      if (i !== 3) { ctx.fillStyle = "rgba(103,217,232,.5)"; ctx.fillRect(x + 25, 234, 98, 3); }
      ctx.fillStyle = "#99aaba"; ctx.font = "10px monospace"; ctx.fillText(["DSN-01", "DSN-02", "ORBITAL", "MARS", "RELAY"][i], x + 12, 57);
    }
    ctx.strokeStyle = "rgba(103,217,232,.65)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(135, 174); ctx.lineTo(390, 128); ctx.lineTo(736, 176); ctx.stroke();
    ctx.fillStyle = "#68dbe9"; [135,390,736].forEach((x, i) => { ctx.beginPath(); ctx.arc(x, [174,128,176][i], 5, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = "#f2c777"; ctx.font = "13px monospace"; ctx.fillText("SIGNAL LOCK / MARS SECTOR", 65, 310);
  }

  function drawMars(ctx) {
    const sky = ctx.createLinearGradient(0, 0, 0, 540); sky.addColorStop(0, "#172237"); sky.addColorStop(.62, "#614046"); sky.addColorStop(1, "#d38155");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, 960, 540);
    ctx.fillStyle = "#e5aa73"; ctx.beginPath(); ctx.arc(745, 110, 45, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#77434a"; ctx.beginPath(); ctx.moveTo(0, 306); ctx.lineTo(115, 224); ctx.lineTo(260, 295); ctx.lineTo(445, 200); ctx.lineTo(588, 305); ctx.lineTo(776, 222); ctx.lineTo(960, 286); ctx.lineTo(960, 540); ctx.lineTo(0, 540); ctx.fill();
    ctx.fillStyle = "#a85845"; ctx.beginPath(); ctx.moveTo(0, 365); ctx.quadraticCurveTo(160, 314, 308, 371); ctx.quadraticCurveTo(493, 434, 673, 351); ctx.quadraticCurveTo(812, 298, 960, 365); ctx.lineTo(960, 540); ctx.lineTo(0, 540); ctx.fill();
    ctx.fillStyle = "#c46d4a"; ctx.beginPath(); ctx.moveTo(0, 432); ctx.quadraticCurveTo(210, 381, 405, 428); ctx.quadraticCurveTo(610, 480, 960, 412); ctx.lineTo(960, 540); ctx.lineTo(0, 540); ctx.fill();
    ctx.strokeStyle = "rgba(255,206,151,.22)"; ctx.lineWidth = 1;
    for (let i = 0; i < 10; i += 1) { ctx.beginPath(); ctx.moveTo(0, 460 + i * 9); ctx.quadraticCurveTo(490, 430 + i * 8, 960, 450 + i * 7); ctx.stroke(); }
    ctx.fillStyle = "#59636a"; ctx.fillRect(730, 327, 126, 62); ctx.fillRect(745, 312, 95, 29); ctx.fillStyle = "#9bb6c3"; ctx.fillRect(763, 322, 20, 11); ctx.fillRect(804, 322, 20, 11);
    ctx.strokeStyle = "#d4c3a5"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(750, 389); ctx.lineTo(734, 417); ctx.moveTo(831, 389); ctx.lineTo(850, 417); ctx.stroke();
    ctx.fillStyle = "#e8c175"; ctx.beginPath(); ctx.arc(852, 300, 6, 0, Math.PI * 2); ctx.fill();
    if (currentMission === 6 && currentStage > 0) {
      ctx.fillStyle = "#76828b"; ctx.fillRect(242, 337, 185, 87); ctx.fillStyle = "#17242e"; ctx.fillRect(257, 350, 159, 58);
      ctx.strokeStyle = "#e1bc80"; ctx.strokeRect(242, 337, 185, 87); ctx.fillStyle = "#8ee5e8"; ctx.font = "10px monospace"; ctx.fillText("EMERGENCY CAPSULE", 263, 444);
    }
  }

  function drawCharacter(ctx, mission, playerPosition, walking = false) {
    const x = Number.isFinite(playerPosition) ? playerPosition : mission === 0 || mission === 1 || mission === 3 || mission === 4 ? 254 : 480;
    const y = mission === 6 ? 390 : 392;
    ctx.save(); ctx.translate(x, y);
    if (Number.isFinite(playerPosition)) ctx.scale(playerFacing, 1);
    ctx.fillStyle = "rgba(5,10,16,.55)"; ctx.beginPath(); ctx.ellipse(0, 82, 42, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#c7d0d5"; ctx.strokeStyle = "#f0d7a8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, -19, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#172536"; ctx.beginPath(); ctx.arc(0, -20, 15, Math.PI, Math.PI * 2); ctx.fill(); ctx.fillRect(-19, -20, 38, 6);
    ctx.fillStyle = mission === 6 ? "#d0d6d1" : "#8a9ba8";
    ctx.beginPath(); ctx.roundRect(-29, 3, 58, 58, 11); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#34495a"; ctx.fillRect(-18, 16, 36, 17);
    ctx.fillStyle = "#68dbe8"; ctx.beginPath(); ctx.arc(0, 24, 4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#c7d0d5"; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-22, 16); ctx.lineTo(-43, 42); ctx.moveTo(22, 16); ctx.lineTo(40, 39); ctx.stroke();
    ctx.fillStyle = "#687988";
    const legSwing = walking ? Math.sin(performance.now() / 70) * 5 : 0;
    ctx.fillRect(-23, 58, 19, 26 + legSwing); ctx.fillRect(5, 58, 19, 26 - legSwing);
    ctx.restore();
  }

  window.addEventListener("resize", () => { if (storyScreen === "home") drawHero(); });
  loadState();
  render();
})();
