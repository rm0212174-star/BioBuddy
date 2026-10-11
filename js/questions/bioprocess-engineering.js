/**
 * BioBuddy - Bioprocess Engineering Question Bank (Starter Curriculum Pack)
 * 15 Beginner-Friendly, Clear & Practical MCQs
 */

window.BIOBUDDY_QUESTION_BANK = window.BIOBUDDY_QUESTION_BANK || {};

window.BIOBUDDY_QUESTION_BANK["bioprocess-engineering"] = {
  "subjectId": "bioprocess-engineering",
  "subjectName": "Bioprocess Engineering",
  "category": "Applied & Industrial",
  "total": 15,
  "questions": [
    {
      "id": "BE-001",
      "question": "What is the volumetric mass transfer coefficient representing oxygen dissolution rate in a bioreactor designated as?",
      "options": [
        "kLa",
        "Km",
        "Vmax",
        "pH"
      ],
      "correct": 0,
      "explanation": "kLa (in units of h^-1 or s^-1) quantifies the rate at which gaseous oxygen dissolves across the gas-liquid boundary layer into culture broth.",
      "topic": "Oxygen Transfer",
      "difficulty": "Easy"
    },
    {
      "id": "BE-002",
      "question": "What mathematical equation describes the relationship between microbial specific growth rate and limiting substrate concentration?",
      "options": [
        "Monod equation",
        "Michaelis-Menten equation",
        "Henderson-Hasselbalch equation",
        "Beer-Lambert equation"
      ],
      "correct": 0,
      "explanation": "The Monod model states that growth rate mu = (mu_max * S) / (Ks + S), analogous to Michaelis-Menten enzyme kinetics.",
      "topic": "Growth Kinetics",
      "difficulty": "Easy"
    },
    {
      "id": "BE-003",
      "question": "In the Monod growth equation, what does the substrate saturation constant (Ks) signify?",
      "options": [
        "Substrate concentration at half-maximal growth rate",
        "Substrate concentration at zero growth rate",
        "Maximum biomass yield per gram of substrate",
        "Bioreactor dilution rate"
      ],
      "correct": 0,
      "explanation": "Ks represents the substrate concentration at which the specific microbial growth rate reaches half of mu_max.",
      "topic": "Growth Kinetics",
      "difficulty": "Easy"
    },
    {
      "id": "BE-004",
      "question": "What phase of microbial batch growth is characterized by maximum and constant specific growth rate with exponential cell doubling?",
      "options": [
        "Exponential (Log) phase",
        "Lag phase",
        "Stationary phase",
        "Death phase"
      ],
      "correct": 0,
      "explanation": "During the log phase, cells adapt fully to medium conditions and replicate at their maximal uninhibited rate.",
      "topic": "Batch Kinetics",
      "difficulty": "Easy"
    },
    {
      "id": "BE-005",
      "question": "What device at the base of an aerated bioreactor introduces pressurized air bubbles into the liquid broth?",
      "options": [
        "Sparger",
        "Baffle",
        "Rotameter",
        "Condenser"
      ],
      "correct": 0,
      "explanation": "A sparger (such as a ring or porous pipe) injects pressurized sterile air or pure oxygen as bubbles directly below the impeller.",
      "topic": "Bioreactor Hardware",
      "difficulty": "Easy"
    },
    {
      "id": "BE-006",
      "question": "What type of bioreactor provides gentle circulation and oxygenation using rising gas bubbles without any moving mechanical impeller?",
      "options": [
        "Airlift bioreactor",
        "Stirred-tank bioreactor",
        "Packed-bed reactor",
        "Rotary shaker"
      ],
      "correct": 0,
      "explanation": "Airlift bioreactors use density differences between a sparged riser and unsparged downcomer to circulate broth under low shear stress.",
      "topic": "Bioreactor Types",
      "difficulty": "Easy"
    },
    {
      "id": "BE-007",
      "question": "What unit operation separates insoluble bacterial cells or mycelial biomass from liquid fermentation broth?",
      "options": [
        "Centrifugation or filtration",
        "Spectrophotometry",
        "Electroporation",
        "Lyophilization"
      ],
      "correct": 0,
      "explanation": "Solid-liquid separation via continuous centrifugation or rotary vacuum filtration is the first step of downstream recovery.",
      "topic": "Downstream Separation",
      "difficulty": "Easy"
    },
    {
      "id": "BE-008",
      "question": "What mechanical high-pressure instrument is commonly used to disrupt tough bacterial cell walls and release intracellular proteins?",
      "options": [
        "High-pressure homogenizer (French press)",
        "Incubator shaker",
        "pH meter",
        "Hemocytometer"
      ],
      "correct": 0,
      "explanation": "High-pressure homogenizers force slurry through narrow orifices at up to 1000 bar, breaking cells via shear and cavitation.",
      "topic": "Cell Disruption",
      "difficulty": "Easy"
    },
    {
      "id": "BE-009",
      "question": "In a continuous chemostat, what parameter equals the volumetric flow rate divided by the working liquid volume (D = F / V)?",
      "options": [
        "Dilution rate (D)",
        "Biomass yield coefficient",
        "Reynolds number",
        "Power number"
      ],
      "correct": 0,
      "explanation": "The dilution rate D represents vessel volume turnovers per hour; at steady state, D equals the specific growth rate mu.",
      "topic": "Chemostat Dynamics",
      "difficulty": "Easy"
    },
    {
      "id": "BE-010",
      "question": "What happens in a chemostat when the dilution rate is increased beyond the organism's maximum growth rate (D > mu_max)?",
      "options": [
        "Washout occurs (biomass washes out completely)",
        "Biomass concentration doubles",
        "Dissolved oxygen drops to zero",
        "Lysis rate reaches zero"
      ],
      "correct": 0,
      "explanation": "When dilution rate exceeds maximal reproduction speed, cells exit faster than they divide, resulting in complete washout.",
      "topic": "Chemostat Dynamics",
      "difficulty": "Easy"
    },
    {
      "id": "BE-011",
      "question": "What temperature and pressure standard is used for steam sterilization (SIP) of bioreactor vessels and growth media?",
      "options": [
        "121°C at 15 psi (1.05 bar) steam pressure",
        "100°C at 0 psi steam pressure",
        "37°C at atmospheric pressure",
        "200°C at 50 psi steam pressure"
      ],
      "correct": 0,
      "explanation": "Standard autoclave/SIP sterilization requires saturated steam at 121°C for 15–30 minutes to kill heat-resistant bacterial endospores.",
      "topic": "Sterilization",
      "difficulty": "Easy"
    },
    {
      "id": "BE-012",
      "question": "What dimensionless number characterizes fluid flow regime (laminar versus turbulent) in stirred vessels?",
      "options": [
        "Reynolds number (Re)",
        "Sherwood number (Sh)",
        "Nusselt number (Nu)",
        "Schmidt number (Sc)"
      ],
      "correct": 0,
      "explanation": "Reynolds number indicates whether flow is dominated by inertial forces (turbulent, Re > 10,000) or viscous forces (laminar).",
      "topic": "Fluid Mechanics",
      "difficulty": "Easy"
    },
    {
      "id": "BE-013",
      "question": "What downstream drying method removes moisture from sensitive protein drugs via ice sublimation under vacuum?",
      "options": [
        "Lyophilization (Freeze-drying)",
        "Hot-air oven baking",
        "Flame drying",
        "Boiling"
      ],
      "correct": 0,
      "explanation": "Freeze-drying sublimates frozen ice directly into water vapor, preserving delicate protein tertiary structures.",
      "topic": "Formulation & Drying",
      "difficulty": "Easy"
    },
    {
      "id": "BE-014",
      "question": "What membrane filtration mode maintains feed slurry flowing parallel across the membrane surface to minimize filter cake buildup?",
      "options": [
        "Cross-flow (Tangential flow) filtration",
        "Dead-end filtration",
        "Gravity filtration",
        "Paper chromatography"
      ],
      "correct": 0,
      "explanation": "Tangential flow filtration (TFF) sweeps foulants across the membrane surface, providing high permeate flux for concentration.",
      "topic": "Membrane Separation",
      "difficulty": "Easy"
    },
    {
      "id": "BE-015",
      "question": "What parameter is controlled in fed-batch fermentation to avoid catabolite repression and overfeeding during protein production?",
      "options": [
        "Substrate feed rate",
        "Impeller blade number",
        "Vessel aspect ratio",
        "Vessel wall thickness"
      ],
      "correct": 0,
      "explanation": "Controlled glucose feeding maintains low residual nutrient levels, preventing overflow metabolism (e.g. acetate or ethanol buildup).",
      "topic": "Fed-Batch Control",
      "difficulty": "Easy"
    }
  ]
};
