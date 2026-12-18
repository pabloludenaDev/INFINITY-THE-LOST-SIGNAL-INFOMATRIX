export default {
  ui: {
    prologueTitle: "Prologue · The Promise",
    epilogueTitle: "Epilogue · The Journey Continues",
    moveGuide: "Move with WASD or the arrow keys. Approach an object and press E to investigate.",
    touchGuide: "Use the touch arrows to move. Get close to an object before interacting.",
    interactPrompt: "Press E or tap Interact to investigate",
    noNearby: "Explore the area and approach a highlighted point.",
    begin: "Enter mission",
    next: "Continue",
    hint: "Hint",
    journal: "Archive",
    close: "Close",
    back: "Menu",
    confirm: "Check configuration",
    reset: "Reset steps",
    step: "Step",
    of: "of",
    correct: "Good. The evidence supports this decision.",
    incorrect: "That step does not fit the evidence. Review the clues and try again.",
    componentSelected: "Component selected. Now place it in the matching step.",
    selectComponent: "Choose a component from the parts bank first.",
    notReady: "There are still objectives to complete. Explore and interact with marked points.",
    missionComplete: "Mission complete",
    objectivesComplete: "objectives complete",
    evidenceAdded: "Evidence added to the archive.",
    evidenceTitle: "Evidence collected",
    noEvidence: "You have not collected any evidence yet.",
    legacyEvidence: "Legacy evidence · read only",
    achievements: "Achievements",
    noAchievements: "Achievements will appear here as you reach milestones.",
    hintCount: "Hints used",
    pause: "Pause",
    resume: "Resume",
    settings: "Settings",
    mainMenu: "Main menu",
    chooseMission: "Choose a mission",
    locked: "Complete the previous mission to unlock this one.",
    saved: "Progress saved automatically.",
    scientificNote: "Science note"
  },
  prologue: {
    pages: [
      {
        title: "The Promise",
        body: "Since childhood, Carlos Tutiven had looked at the sky and dreamed of reaching Mars. Years later, that dream led him to a laboratory filled with maps, calculations, and questions."
      },
      {
        title: "Two explorers",
        body: "Together with his friend and colleague John Reynolds, Carlos began designing an experimental spacecraft. John always reminded him that a great adventure also needs a plan for getting home."
      },
      {
        title: "A signal to find",
        body: "A first prototype, an unexpected loss, and a distant signal would change the course of the mission. It all begins in the lab: where a question becomes work."
      }
    ]
  },
  missions: {
    "the-dream": {
      title: "The Dream",
      location: "Carlos's laboratory",
      intro: "Carlos and John prepare their first expedition. Before building a spacecraft, they must plan a correctable route and design a capsule that can survive on its own.",
      objective: "Investigate the lab, plot a trajectory with correction points, and check the capsule's independent systems.",
      hints: [
        "A moving spacecraft does not need to push on air. Thrusters change its velocity when needed.",
        "A safe route passes through navigation points; use a correction to approach Mars.",
        "An independent capsule needs power, life support, communications, and navigation."
      ],
      outro: "The plan is ready. John smiles beside the prototype: “Safety isn't the opposite of adventure; it's what lets us continue.”"
    },
    "infinity-i-gen": {
      title: "INFINITY I GEN",
      location: "Assembly facility",
      intro: "INFINITY I GEN will be an experimental chemical-propulsion spacecraft. The team prepares a conceptual model: every part must connect in the right order.",
      objective: "Inspect the components and arrange the chemical engine flow without mistaking the diagram for a real flight test.",
      hints: [
        "Fuel and oxidizer are stored separately until they reach the chamber.",
        "The reaction takes place in the combustion chamber.",
        "The nozzle accelerates gas backward; the momentum change produces forward thrust."
      ],
      outro: "The engine sequence is complete. It is a schematic explanation of chemical propulsion, not a simulation of a real engine."
    },
    "the-accident": {
      title: "The Accident",
      location: "Test flight",
      intro: "A vibration shakes the spacecraft. Pressure rises and alarms flash. John's voice cuts through the static: “Carlos, run the protocol. Now!”",
      objective: "Follow the emergency protocol to protect the crew and separate the autonomous capsule.",
      hints: [
        "In an emergency, people and life support come first.",
        "Isolate the damaged module before starting separation.",
        "After separation, the capsule needs an autonomous beacon. John does not answer; his fate is unconfirmed."
      ],
      outro: "The capsule separates and its beacon transmits a pulse. John does not answer. Carlos does not know what happened, but keeps hope."
    },
    "a-new-hope": {
      title: "A New Hope",
      location: "Research laboratory",
      intro: "The silence from John weighs on Carlos. Among his friend's notes, Carlos finds ideas for a new spacecraft and a tool that compares hypotheses.",
      objective: "Evaluate recommendations critically and distinguish a promising hypothesis from proven technology.",
      hints: [
        "A software recommendation cannot replace crew safety.",
        "Compare the results with the notes, and make clear what data is missing.",
        "AGI remains hypothetical. Fusion powers stars, but using it for space propulsion remains experimental."
      ],
      outro: "Carlos chooses to study fusion cautiously. The tool helps explore ideas; it is not real AGI or a scientific authority."
    },
    eureka: {
      title: "Eureka!",
      location: "INFINITY II GEN engineering center",
      intro: "The team studies an experimental concept for INFINITY II GEN. The console represents relationships between systems; it does not prove a flight-ready fusion engine exists.",
      objective: "Tune the model to balance confinement, cooling, shielding, and energy transfer.",
      hints: [
        "Plasma contains charged particles; magnetic fields can confine them in some experimental designs.",
        "A stable model must also manage heat and radiation.",
        "Transfer energy to the propellant in a controlled way and keep the plasma isolated."
      ],
      outro: "Eureka! The model reaches a balance. Space fusion propulsion remains an experimental idea, not operational technology."
    },
    "unexpected-signal": {
      title: "The Unexpected Signal",
      location: "Mission control",
      intro: "After years without news, a station detects a repeating pulse near Mars. Its identifier matches the emergency beacon from the capsule.",
      objective: "Triangulate a probable area while accounting for uncertainty, then prepare a responsible search.",
      hints: [
        "Compare observations from several stations; the strongest signal alone cannot determine a position.",
        "The bearings cross in a region. The measurement does not give a perfect point.",
        "Before departure, verify coordinates, communications, and life support."
      ],
      outro: "The signal is a clue, not proof of survival. Carlos prepares INFINITY II GEN to search for the capsule on Mars."
    },
    "beyond-the-planets": {
      title: "Beyond the Planets",
      location: "Mars · landing zone",
      intro: "INFINITY II GEN lands in red dust. Wind taps Carlos's helmet, and the beacon sounds again. The capsule may be beyond the ridge.",
      objective: "Check the equipment, follow physical clues and radio readings, and approach the capsule carefully.",
      hints: [
        "Check the pressurized suit, radio, and rover power before heading out.",
        "The tracks lead toward the ridge; compare beacon strength at each stop.",
        "Call first, check the hatch and pressure, then open it carefully."
      ],
      outro: "The hatch opens. John, exhausted but alive, looks at Carlos: “I knew you'd come back.” The friends embrace beneath the Martian sky."
    }
  },
  hotspots: {
    "the-dream": {
      notebook: { title: "Carlos's notebook", detail: "In the margin, Carlos wrote: “A huge goal starts with a good question.”" },
      trajectory: { title: "Navigation table", detail: "Orbits move across the table. Each correction changes the arrival point." },
      capsule: { title: "Emergency capsule", detail: "John insists the capsule must keep working if the main spacecraft fails." }
    },
    "infinity-i-gen": {
      fuel: { title: "Hydrogen tank", detail: "Fuel is stored separately from the oxidizer and fed toward the chamber." },
      oxidizer: { title: "Oxygen line", detail: "Liquid oxygen is the oxidizer in this model; it is not mixed with cabin air." },
      assembly: { title: "Assembly bench", detail: "Arrange the path from stored reactants to the escaping gases." },
      nozzle: { title: "Test nozzle", detail: "Gas exits backward; conservation of momentum gives the spacecraft forward thrust." }
    },
    "the-accident": {
      telemetry: { title: "Unstable telemetry", detail: "Pressure is rising and vibration is getting worse. The protocol prioritizes the crew." },
      protocol: { title: "Emergency panel", detail: "The capsule keeps independent power, life support, radio, and navigation." },
      radio: { title: "John's radio", detail: "Only static answers. John's last transmission ends before his location is confirmed." }
    },
    "a-new-hope": {
      notes: { title: "John's notes", detail: "“A useful model must also show what data is missing,” John wrote." },
      research: { title: "Research interface", detail: "Compare the model's recommendations with the evidence and crew-safety requirements." },
      simulation: { title: "Concept simulation", detail: "Simulation can explore possibilities, but it needs human review and experiments." }
    },
    eureka: {
      coils: { title: "Magnetic coils", detail: "The diagram represents charged-particle confinement in an experimental model." },
      reactor: { title: "Reactor console", detail: "Adjust each system and see how they balance in this simplified model." },
      cooling: { title: "Cooling loop", detail: "Heat removal and radiation shielding are complex engineering challenges." }
    },
    "unexpected-signal": {
      antenna: { title: "Orbital antenna", detail: "The station records weak pulses that match the emergency identifier." },
      observatory: { title: "Observation map", detail: "Cross readings from the stations. Measurement uncertainty defines a search area." },
      "flight-plan": { title: "Search plan", detail: "A clue does not guarantee survivors. Prepare the mission and verify its systems." }
    },
    "beyond-the-planets": {
      "suit-check": { title: "Equipment check", detail: "Mars has a very thin atmosphere. Carlos checks the suit, radio, and rover power." },
      tracks: { title: "Tracks in the dust", detail: "Marks cross the dust and continue toward the ridge." },
      beacon: { title: "Capsule beacon", detail: "The pulse grows stronger as Carlos follows the tracks." },
      "capsule-hatch": { title: "Capsule hatch", detail: "The hatch looks intact. Carlos must communicate and check safety before opening it." }
    }
  },
  puzzles: {
    trajectory: {
      title: "Plot a trajectory",
      description: "Connect navigation points in order. In space, thrusters correct the course; a spacecraft does not need air to push against.",
      success: "Trajectory set. Planned corrections allow the course to be adjusted.",
      items: {
        earth: "Depart Earth",
        orbit: "Parking orbit",
        transfer: "Course correction",
        mars: "Mars approach"
      }
    },
    capsule: {
      title: "Independent systems",
      description: "Sequence the systems that must keep working if the main spacecraft stops responding.",
      success: "Independent systems verified. The capsule can operate apart from the main spacecraft.",
      items: {
        power: "Independent power",
        "life-support": "Life support",
        radio: "Emergency radio",
        navigation: "Autonomous navigation"
      }
    },
    assembly: {
      title: "Chemical engine flow",
      description: "Arrange the conceptual path from stored reactants to exhaust. This is not a real engineering simulation.",
      success: "Correct sequence. The nozzle accelerates exhaust and produces thrust in the opposite direction.",
      bank: "Parts bank · choose a part, then place it in the flow",
      slots: ["Fuel feed", "Oxidizer feed", "Combustion chamber", "Exhaust nozzle"],
      items: {
        fuel: "Fuel: liquid hydrogen",
        oxidizer: "Oxidizer: liquid oxygen",
        chamber: "Combustion chamber",
        nozzle: "Nozzle and exhaust"
      }
    },
    protocol: {
      title: "Emergency protocol",
      description: "Respond to the alarms: protect people first and preserve an autonomous capsule.",
      success: "Separation confirmed. The beacon transmits; John does not answer and his fate remains unknown.",
      items: {
        "life-support": "Stabilize life support",
        isolate: "Isolate damaged module",
        separate: "Separate the capsule",
        beacon: "Activate the autonomous beacon"
      }
    },
    research: {
      title: "Scientific review",
      description: "Evaluate the tool's recommendation and John's notes. AGI is hypothetical; space fusion remains experimental.",
      success: "The hypothesis is selected cautiously. Simulation is a tool, not an authority.",
      items: {
        "reject-unsafe": "Reject the design that removes the safety capsule",
        "review-evidence": "Compare the hypothesis with the notes and available data",
        "select-fusion": "Investigate fusion as an experimental concept"
      }
    },
    reactor: {
      title: "Balance the model",
      description: "Tune the controls. The target model uses medium confinement, active cooling and shielding, and moderate propellant transfer.",
      success: "The model reaches a conceptual balance. It does not represent an operational fusion engine.",
      parameters: {
        confinement: "Confinement",
        cooling: "Cooling",
        shielding: "Shielding",
        propellant: "Propellant transfer"
      },
      values: ["Minimum", "Low", "Medium", "High", "Maximum"],
      verify: "Evaluate model"
    },
    triangulation: {
      title: "Triangulation with uncertainty",
      description: "Three stations measure different bearings. Select a cell in the region where the readings converge; there is no perfect coordinate.",
      success: "The readings converge on a probable area. Measurement uncertainty is recorded.",
      cells: ["A", "B", "C", "D", "E"]
    },
    "flight-plan": {
      title: "Prepare the search",
      description: "Verify mission essentials before setting course for Mars.",
      success: "Search prepared: coordinates, communications, and life support verified.",
      items: {
        "verify-coordinates": "Confirm probable coordinates",
        "check-communications": "Check long-range communications",
        "check-life-support": "Review life support and rescue equipment"
      }
    },
    "suit-check": {
      title: "Suit up for the traverse",
      description: "Prepare Carlos for very low pressure, dust, and extreme temperatures.",
      success: "Suit, radio, and rover checked. Carlos can begin the traverse.",
      items: {
        "pressure-suit": "Pressurized suit",
        radio: "Radio and beacon",
        "rover-power": "Rover power"
      }
    },
    hatch: {
      title: "Rescue protocol",
      description: "The capsule is in front of Carlos. Communicate, check the environment, and open only when it is safe.",
      success: "The hatch opens. John, exhausted but alive, recognizes Carlos. The friends reunite on Mars.",
      items: {
        "call-john": "Call John over the radio",
        "check-pressure": "Check the seal and pressure",
        "open-hatch": "Open the hatch carefully"
      }
    }
  },
  achievements: {
    first: { title: "One small step", description: "Complete your first mission." },
    engineer: { title: "Engineering ingenuity", description: "Complete INFINITY I GEN." },
    safety: { title: "Safety first", description: "Complete the emergency protocol." },
    curious: { title: "Eyes open", description: "Find a research note." },
    explorer: { title: "To Mars", description: "Complete the search on Mars." },
    perfect: { title: "Precision", description: "Complete a mission without mistakes or hints." },
    story: { title: "Beyond", description: "Complete all seven missions." }
  },
  epilogue: {
    pages: [
      {
        title: "The Journey Continues",
        body: "With John safe, Carlos looks across the red horizon of Mars. The mission did not erase the past; it made hope, care, and friendship part of what comes next."
      },
      {
        title: "Beyond the Planets",
        body: "The friends look at the stars again. There is much left to discover, and now they know that the greatest adventure is the one they can continue together."
      }
    ]
  }
};
