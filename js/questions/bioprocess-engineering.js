/**
 * BioBuddy - Bioprocess Engineering Question Bank
 * Exactly 100 Beginner-Friendly, Clear & Practical MCQs
 */

window.BIOBUDDY_QUESTION_BANK = window.BIOBUDDY_QUESTION_BANK || {};

window.BIOBUDDY_QUESTION_BANK["bioprocess-engineering"] = {
  "subjectId": "bioprocess-engineering",
  "subjectName": "Bioprocess Engineering",
  "category": "Applied & Industrial",
  "total": 100,
  "questions": [
  {
    "id": "BPE-001",
    "question": "What symbol represents the volumetric oxygen mass transfer coefficient in a bioreactor?",
    "options": [
      "Km",
      "kLa",
      "Vmax",
      "pH"
    ],
    "correct": 1,
    "explanation": "kLa (in h^-1 or s^-1) quantifies how fast oxygen transfers from gas bubbles into the liquid culture broth.",
    "topic": "Oxygen Transfer",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-002",
    "question": "Which equation relates microbial specific growth rate to limiting substrate concentration?",
    "options": [
      "Henderson-Hasselbalch equation",
      "Michaelis-Menten equation",
      "Monod equation",
      "Beer-Lambert equation"
    ],
    "correct": 2,
    "explanation": "The Monod equation is mu = (mu_max * S) / (Ks + S), analogous in form to Michaelis-Menten enzyme kinetics.",
    "topic": "Growth Kinetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-003",
    "question": "In the Monod equation, what does the substrate saturation constant (Ks) represent?",
    "options": [
      "Substrate concentration at half-maximal growth rate",
      "Substrate concentration at zero growth rate",
      "Maximum biomass yield per gram of substrate",
      "Dilution rate at cell washout"
    ],
    "correct": 0,
    "explanation": "Ks is the limiting substrate concentration at which the specific growth rate equals half of mu_max.",
    "topic": "Growth Kinetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-004",
    "question": "Which batch growth phase has a constant maximum specific growth rate?",
    "options": [
      "Death phase",
      "Lag phase",
      "Stationary phase",
      "Exponential phase"
    ],
    "correct": 3,
    "explanation": "During the exponential (log) phase, cells divide at a constant maximum rate (mu = mu_max) with no nutrient limitation.",
    "topic": "Batch Kinetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-005",
    "question": "Which bioreactor component introduces compressed air bubbles at the base of the vessel?",
    "options": [
      "Sparger",
      "Baffle",
      "Rotameter",
      "Condenser"
    ],
    "correct": 0,
    "explanation": "A sparger disperses sterile air or oxygen as fine bubbles into the liquid medium at the bottom of the bioreactor.",
    "topic": "Bioreactor Hardware",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-006",
    "question": "Which bioreactor circulates liquid using rising gas bubbles without a mechanical impeller?",
    "options": [
      "Rotary shaker",
      "Stirred-tank bioreactor",
      "Packed-bed reactor",
      "Airlift bioreactor"
    ],
    "correct": 3,
    "explanation": "An airlift bioreactor uses density differences between sparged and unsparged zones to circulate broth gently.",
    "topic": "Bioreactor Types",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-007",
    "question": "Which unit operation separates microbial cells from liquid fermentation broth?",
    "options": [
      "Spectrophotometry",
      "Centrifugation or filtration",
      "Electroporation",
      "Lyophilization"
    ],
    "correct": 1,
    "explanation": "Centrifugation and filtration are standard primary harvest steps to separate solid biomass from clarified broth.",
    "topic": "Downstream Separation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-008",
    "question": "Which mechanical device disrupts bacterial cell walls to release intracellular proteins?",
    "options": [
      "pH meter",
      "Incubator shaker",
      "High-pressure homogenizer",
      "Hemocytometer"
    ],
    "correct": 2,
    "explanation": "A high-pressure homogenizer forces cell suspensions through a narrow orifice under high pressure, causing shear and cavitation.",
    "topic": "Cell Disruption",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-009",
    "question": "In a chemostat, what parameter equals flow rate divided by liquid volume (D = F / V)?",
    "options": [
      "Reynolds number",
      "Biomass yield coefficient",
      "Dilution rate (D)",
      "Power number"
    ],
    "correct": 2,
    "explanation": "Dilution rate D = F / V (h^-1) measures how many reactor volumes of fresh medium pass through per hour.",
    "topic": "Chemostat Dynamics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-010",
    "question": "What happens in a chemostat when the dilution rate exceeds maximum growth rate (D > mu_max)?",
    "options": [
      "Washout occurs",
      "Biomass concentration doubles",
      "Dissolved oxygen drops to zero",
      "Cell lysis rate reaches zero"
    ],
    "correct": 0,
    "explanation": "When D > mu_max, cells are pumped out faster than they can divide, leading to complete washout.",
    "topic": "Chemostat Dynamics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-011",
    "question": "What standard temperature and pressure are used for steam sterilization of media?",
    "options": [
      "200°C at 50 psi steam pressure",
      "100°C at 0 psi steam pressure",
      "37°C at atmospheric pressure",
      "121°C at 15 psi steam pressure"
    ],
    "correct": 3,
    "explanation": "Standard moist-heat sterilization uses saturated steam at 121°C and 15 psi above atmospheric pressure to kill endospores.",
    "topic": "Sterilization",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-012",
    "question": "Which dimensionless number distinguishes laminar from turbulent flow in stirred tanks?",
    "options": [
      "Sherwood number (Sh)",
      "Reynolds number (Re)",
      "Nusselt number (Nu)",
      "Schmidt number (Sc)"
    ],
    "correct": 1,
    "explanation": "The impeller Reynolds number (Re = rho * N * D^2 / mu) compares inertial to viscous forces to define flow regime.",
    "topic": "Fluid Mechanics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-013",
    "question": "Which drying method removes water from sensitive proteins by ice sublimation under vacuum?",
    "options": [
      "Boiling",
      "Hot-air oven drying",
      "Spray pyrolysis",
      "Lyophilization"
    ],
    "correct": 3,
    "explanation": "Lyophilization (freeze-drying) sublimates ice directly from frozen samples under vacuum, preserving protein activity.",
    "topic": "Formulation & Drying",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-014",
    "question": "Which filtration mode flows feed parallel to the membrane to reduce cake buildup?",
    "options": [
      "Dead-end filtration",
      "Cross-flow filtration",
      "Gravity filtration",
      "Paper chromatography"
    ],
    "correct": 1,
    "explanation": "Cross-flow (tangential flow) filtration sweeps retained particles away from the membrane surface, limiting fouling.",
    "topic": "Membrane Separation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-015",
    "question": "What parameter is controlled in fed-batch culture to prevent overfeeding and repression?",
    "options": [
      "Vessel aspect ratio",
      "Impeller blade number",
      "Substrate feed rate",
      "Vessel wall thickness"
    ],
    "correct": 2,
    "explanation": "Controlling the limiting substrate feed rate keeps concentration low, avoiding overflow metabolism and catabolite repression.",
    "topic": "Fed-Batch Control",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-016",
    "question": "What is the degree of reductance per carbon atom for glucose (C6H12O6)?",
    "options": [
      "4.0",
      "3.0",
      "5.5",
      "6.0"
    ],
    "correct": 0,
    "explanation": "For glucose (C6H12O6), available electrons = 6(4) + 12(1) - 6(2) = 24; per 6 carbons, gamma = 24 / 6 = 4.0.",
    "topic": "Stoichiometry & Energetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-017",
    "question": "During aerobic growth on glucose, what does a Respiratory Quotient (RQ) > 1.1 indicate?",
    "options": [
      "Shift to pure fatty acid oxidation",
      "Oxygen limitation or overflow fermentation",
      "Complete stop of CO2 production",
      "Excessive nitrogen accumulation"
    ],
    "correct": 1,
    "explanation": "RQ = CER / OUR. When RQ rises above 1.1 on glucose, cells produce extra CO2 via anaerobic or overflow fermentation.",
    "topic": "Metabolic Stoichiometry",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-018",
    "question": "In the Pirt equation, why does observed biomass yield drop as growth rate nears zero?",
    "options": [
      "Biomass yield rises to infinity",
      "Substrate is no longer consumed",
      "More substrate goes to maintenance energy",
      "Yield stays constant at all growth rates"
    ],
    "correct": 2,
    "explanation": "At very low growth rates, a larger fraction of consumed substrate is spent on cell maintenance (m_s) rather than new biomass.",
    "topic": "Growth Kinetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-019",
    "question": "In the Haldane substrate inhibition model, at what substrate concentration is growth fastest?",
    "options": [
      "S_opt = sqrt(Ks * Ki)",
      "S_opt = Ks + Ki",
      "S_opt = Ks / Ki",
      "S_opt = 0.5 * (Ks * Ki)"
    ],
    "correct": 0,
    "explanation": "Differentiating mu = mu_max * S / (Ks + S + S^2 / Ki) with respect to S gives maximum growth at S_opt = sqrt(Ks * Ki).",
    "topic": "Inhibition Kinetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-020",
    "question": "In the Luedeking-Piret model (q_p = alpha * mu + beta), how is a non-growth-associated product described?",
    "options": [
      "alpha > 0 and beta = 0",
      "alpha = 0 and beta = 0",
      "alpha < 0 and beta < 0",
      "alpha = 0 and beta > 0"
    ],
    "correct": 3,
    "explanation": "Non-growth-associated products (like many secondary metabolites) form independently of growth rate, so alpha = 0 and beta > 0.",
    "topic": "Product Kinetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-021",
    "question": "In OTR = kLa * (C* - C_L), what drives oxygen transfer into the fermentation broth?",
    "options": [
      "Difference between saturation (C*) and bulk dissolved oxygen (C_L)",
      "Difference between gas flow and impeller tip speed",
      "Hydrostatic pressure at the bottom of the tank",
      "Ratio of broth viscosity to air density"
    ],
    "correct": 0,
    "explanation": "The concentration gradient (C* - C_L) between equilibrium solubility and bulk dissolved oxygen drives oxygen transfer.",
    "topic": "Oxygen Transfer",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-022",
    "question": "What is the critical dissolved oxygen concentration (C_crit) in aerobic fermentation?",
    "options": [
      "DO level above which oxygen becomes toxic",
      "Oxygen saturation level in pure water at 1 atm",
      "DO level where glucose uptake stops completely",
      "DO level below which specific oxygen uptake rate drops"
    ],
    "correct": 3,
    "explanation": "Above C_crit, respiration proceeds at maximum rate; below C_crit, oxygen availability limits cellular respiration and growth.",
    "topic": "Oxygen Transfer",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-023",
    "question": "In the dynamic gassing-out method for measuring kLa, what step is performed first?",
    "options": [
      "Doubling the impeller speed",
      "Stopping aeration to measure oxygen uptake rate",
      "Injecting hydrogen peroxide to calibrate the probe",
      "Adding sodium sulfite to strip oxygen"
    ],
    "correct": 1,
    "explanation": "Turning off the air supply lets dissolved oxygen drop linearly, allowing measurement of the culture's oxygen uptake rate (OUR).",
    "topic": "Oxygen Transfer Measurement",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-024",
    "question": "Which metal catalyst is commonly used in the sulfite oxidation method for measuring kLa?",
    "options": [
      "Magnesium (Mg2+)",
      "Calcium (Ca2+)",
      "Cobalt (Co2+) or Copper (Cu2+)",
      "Barium (Ba2+)"
    ],
    "correct": 2,
    "explanation": "Trace cobalt or copper ions catalyze the rapid oxidation of sodium sulfite by dissolved oxygen to determine kLa.",
    "topic": "Oxygen Transfer Measurement",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-025",
    "question": "How is Oxygen Uptake Rate (OUR) determined using bioreactor inlet and exhaust gas analyzers?",
    "options": [
      "From broth optical density at 600 nm",
      "From the difference between inlet and outlet O2 molar flow rates",
      "From vessel jacket cooling water temperature",
      "From antifoam pump flow rate"
    ],
    "correct": 1,
    "explanation": "By mass balance on the gas phase, OUR equals the molar O2 entering minus the molar O2 leaving in the exhaust gas per unit volume.",
    "topic": "Off-Gas Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-026",
    "question": "What is the main source of heat generation in a large aerobic bioreactor?",
    "options": [
      "Microbial metabolism and mechanical agitation",
      "Evaporation of water in the exhaust",
      "Heat absorbed by sparged air",
      "Radiation from the stainless steel walls"
    ],
    "correct": 0,
    "explanation": "Exothermic microbial oxidation of substrates and mechanical energy from the impeller generate heat that must be removed by cooling.",
    "topic": "Heat Transfer & Energetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-027",
    "question": "Why is the Log Mean Temperature Difference (LMTD) used to size bioreactor cooling jackets?",
    "options": [
      "To account for impeller cavitation near coils",
      "To correct for non-Newtonian broth viscosity",
      "To avoid measuring inlet water temperature",
      "To account for changing temperature difference along the exchanger"
    ],
    "correct": 3,
    "explanation": "Because coolant temperature rises as it flows through a jacket or coil, LMTD gives the true average thermal driving force.",
    "topic": "Heat Transfer",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-028",
    "question": "Which impeller provides radial flow and high shear for dispersing gas bubbles in bacterial cultures?",
    "options": [
      "Marine propeller",
      "Rushton disc turbine",
      "Pitched-blade turbine",
      "Anchor impeller"
    ],
    "correct": 1,
    "explanation": "The flat-blade Rushton turbine generates strong radial flow and high localized shear, making it ideal for gas dispersion.",
    "topic": "Mixing & Agitation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-029",
    "question": "Why are marine propellers preferred over Rushton turbines for mammalian cell bioreactors?",
    "options": [
      "They have higher power numbers under laminar flow",
      "They eliminate the need for any gas sparging",
      "They run at much higher tip speeds",
      "They create gentle axial flow with lower shear stress"
    ],
    "correct": 3,
    "explanation": "Mammalian cells lack cell walls and are shear-sensitive, so axial-flow marine or hydrofoil impellers minimize cell damage.",
    "topic": "Mixing & Agitation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-030",
    "question": "In a baffled stirred tank under fully turbulent flow (Re > 10^4), how does Power number (Np) behave?",
    "options": [
      "Np is inversely proportional to Re",
      "Np remains constant, independent of Re",
      "Np increases linearly with Re",
      "Np increases with Re^2"
    ],
    "correct": 1,
    "explanation": "In the fully turbulent regime of a baffled vessel, inertial forces dominate and the Power number Np reaches a constant plateau.",
    "topic": "Mixing & Agitation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-031",
    "question": "What happens to impeller power draw (P_g) when air sparging starts in a stirred bioreactor?",
    "options": [
      "P_g stays completely unchanged",
      "P_g increases sharply due to higher density",
      "P_g decreases because gas cavities form behind blades",
      "P_g doubles as bubbles raise viscosity"
    ],
    "correct": 2,
    "explanation": "Gas pockets (cavities) form behind impeller blades during aeration, reducing fluid drag and lowering gassed power draw (P_g < P_0).",
    "topic": "Fluid Dynamics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-032",
    "question": "What is the standard baffle design in a cylindrical stirred bioreactor to prevent vortexing?",
    "options": [
      "4 vertical baffles of width 1/10 to 1/12 of tank diameter",
      "2 baffles with width equal to the tank diameter",
      "12 horizontal baffles on the tank floor",
      "A single spiral baffle on the impeller shaft"
    ],
    "correct": 0,
    "explanation": "Four vertical wall baffles (width T/10 to T/12) convert circular swirling into vertical mixing and prevent central vortex formation.",
    "topic": "Bioreactor Hardware",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-033",
    "question": "When does turbulent fluid shear damage microcarrier-attached animal cells in a bioreactor?",
    "options": [
      "When turbulent eddies are 100 times larger than microcarriers",
      "When the smallest turbulent eddies are smaller than microcarriers",
      "When fluid viscosity drops to zero",
      "When impeller power input is zero"
    ],
    "correct": 1,
    "explanation": "According to Kolmogorov theory, eddies smaller than or comparable to microcarrier size exert damaging shear forces on attached cells.",
    "topic": "Fluid Dynamics & Shear",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-034",
    "question": "How does Pluronic F-68 protect animal cells in sparged bioreactors?",
    "options": [
      "It serves as an energy source replacing glucose",
      "It covalently cross-links the cell membrane",
      "It lowers surface tension and protects cells from bursting bubbles",
      "It stimulates ribosomes to boost protein synthesis"
    ],
    "correct": 2,
    "explanation": "Pluronic F-68 is a non-ionic surfactant that reduces cell-bubble attachment and cushions cells from shear when bubbles burst.",
    "topic": "Mammalian Cell Culture",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-035",
    "question": "How does adding external cell recycle to a chemostat affect the washout dilution rate?",
    "options": [
      "It increases the critical dilution rate above mu_max",
      "It reduces the critical dilution rate to zero",
      "It has no effect on the washout dilution rate",
      "It stops microbial growth completely"
    ],
    "correct": 0,
    "explanation": "Returning concentrated biomass to the reactor retains cells, allowing steady-state operation at dilution rates exceeding mu_max.",
    "topic": "Continuous Fermentation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-036",
    "question": "How does a turbidostat maintain constant biomass concentration during continuous culture?",
    "options": [
      "By keeping a constant pump speed with limiting glucose",
      "By holding dissolved oxygen at 0% saturation",
      "By adding antifoam to precipitate excess cells",
      "By using an optical sensor to adjust dilution rate automatically"
    ],
    "correct": 3,
    "explanation": "A turbidostat measures broth turbidity optically and adjusts the medium feed rate in a feedback loop to hold cell density constant.",
    "topic": "Continuous Fermentation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-037",
    "question": "To maintain a constant specific growth rate (mu_set) in fed-batch culture, how should feed rate F(t) change?",
    "options": [
      "F(t) = F_0 * exp(mu_set * t)",
      "F(t) decreases linearly over time",
      "F(t) stays constant throughout the run",
      "F(t) = F_0 / (1 + mu_set * t)"
    ],
    "correct": 0,
    "explanation": "Because biomass grows exponentially at constant mu_set, nutrient demand also rises exponentially, requiring an exponential feed profile.",
    "topic": "Fed-Batch Control",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-038",
    "question": "In DO-stat fed-batch control, what signal triggers the controller to add a pulse of nutrient feed?",
    "options": [
      "A sudden drop in dissolved oxygen to zero",
      "A rapid decrease in headspace pressure",
      "A sudden drop in broth temperature",
      "A sharp spike in dissolved oxygen upon substrate depletion"
    ],
    "correct": 3,
    "explanation": "When the carbon source runs out, cellular respiration slows sharply, causing dissolved oxygen to spike and triggering a feed pulse.",
    "topic": "Fed-Batch Control",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-039",
    "question": "In a pH-stat fed-batch bacterial culture, why does pH rise when glucose is depleted?",
    "options": [
      "Cells lyse and release sodium hydroxide",
      "Cells consume secreted organic acids or deaminate amino acids",
      "Carbon dioxide solubility drops to zero",
      "Agitation drives off volatile sulfuric acid"
    ],
    "correct": 1,
    "explanation": "Upon glucose depletion, bacteria consume accumulated organic acids (like acetate) or release ammonia from amino acids, raising pH.",
    "topic": "Fed-Batch Control",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-040",
    "question": "Which equation calculates fluid pressure drop across a packed-bed immobilized enzyme reactor?",
    "options": [
      "Michaelis-Menten equation",
      "Arrhenius equation",
      "Ergun equation",
      "Henderson-Hasselbalch equation"
    ],
    "correct": 2,
    "explanation": "The Ergun equation models frictional pressure drop across packed beds as a function of fluid velocity, viscosity, and bed voidage.",
    "topic": "Immobilized Bioreactors",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-041",
    "question": "For stable fluidized-bed operation, how must upward liquid velocity (u_s) compare to u_mf and u_t?",
    "options": [
      "u_s < u_mf (below minimum fluidization)",
      "u_s > speed of sound in water",
      "u_mf < u_s < u_t (between fluidization and terminal velocity)",
      "u_s = 0 (static liquid)"
    ],
    "correct": 2,
    "explanation": "Liquid velocity must exceed minimum fluidization velocity (u_mf) to suspend beads, but stay below terminal velocity (u_t) to prevent washout.",
    "topic": "Immobilized Bioreactors",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-042",
    "question": "In a bubble column bioreactor, how is gas holdup (epsilon_g) defined?",
    "options": [
      "Volume fraction of the gas-liquid dispersion occupied by gas bubbles",
      "Time for a bubble to rise from sparger to liquid surface",
      "Ratio of sparger hole diameter to tank diameter",
      "Mass of oxygen dissolved per liter of broth"
    ],
    "correct": 0,
    "explanation": "Gas holdup epsilon_g = V_gas / (V_gas + V_liquid) is the volume fraction of the aerated dispersion occupied by gas bubbles.",
    "topic": "Bioreactor Types",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-043",
    "question": "In perfusion cell culture, how does an Alternating Tangential Flow (ATF) system reduce filter fouling?",
    "options": [
      "By applying electric arcs across ceramic filters",
      "By boiling the filter membrane every 10 minutes",
      "By adding concentrated acid to the retentate",
      "By reversing flow back and forth across hollow-fiber membranes"
    ],
    "correct": 3,
    "explanation": "An ATF diaphragm pump continuously alternates flow direction through hollow fibers, sweeping cells off the membrane to prevent clogging.",
    "topic": "Perfusion Bioreactors",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-044",
    "question": "How does acoustic cell separation retain mammalian cells in perfusion culture without physical filters?",
    "options": [
      "By inducing cavitation to burst cells",
      "By using ultrasonic standing waves to aggregate and settle cells",
      "By popping gas bubbles with sound waves",
      "By lysing non-producing host cells"
    ],
    "correct": 1,
    "explanation": "Ultrasonic standing waves push cells into pressure nodes where they aggregate and settle back into the bioreactor, leaving clear harvest.",
    "topic": "Perfusion Bioreactors",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-045",
    "question": "What is the main engineering challenge when scaling up Solid-State Fermentation (SSF)?",
    "options": [
      "Excessive foaming from high dissolved oxygen",
      "High impeller shear damaging fungal hyphae",
      "Inability of fungi to grow on solid grains",
      "Poor removal of metabolic heat and moisture loss"
    ],
    "correct": 3,
    "explanation": "Static solid substrate beds have low thermal conductivity, making metabolic heat removal and uniform moisture control difficult at scale.",
    "topic": "Solid-State Fermentation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-046",
    "question": "How is mixing and oxygenation achieved in a single-use wave bioreactor?",
    "options": [
      "A central mechanical impeller at 1000 rpm",
      "A rocking platform inducing waves in a disposable bag",
      "Ultrasonic nebulization of culture media",
      "High-pressure micro-cavitation spargers"
    ],
    "correct": 1,
    "explanation": "The rocking motion creates waves in a partially filled sterile bag, renewing the gas-liquid surface for gentle oxygen transfer.",
    "topic": "Single-Use Bioreactors",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-047",
    "question": "What is a major advantage of single-use disposable bioreactors over stainless steel vessels?",
    "options": [
      "They tolerate steam sterilization at 150°C",
      "They eliminate Cleaning-In-Place (CIP) and Steam-In-Place (SIP)",
      "They can be built up to 200,000 L working volume",
      "They provide infinite heat transfer capacity"
    ],
    "correct": 1,
    "explanation": "Pre-sterilized disposable bags eliminate CIP/SIP validation and turnaround time, reducing cross-contamination risk and water use.",
    "topic": "Single-Use Bioreactors",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-048",
    "question": "Which scale-up criterion is most commonly used to maintain oxygen supply in aerobic bioreactors?",
    "options": [
      "Constant volumetric mass transfer coefficient (kLa)",
      "Constant Reynolds number (Re)",
      "Constant mixing time (theta_m)",
      "Constant vessel wall thickness"
    ],
    "correct": 0,
    "explanation": "Maintaining constant kLa (or constant P/V with proper aeration) ensures adequate oxygen transfer to meet culture demand at large scale.",
    "topic": "Scale-Up Principles",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-049",
    "question": "What is the main goal of scaling up a bioreactor using constant impeller tip speed (v_tip = pi * N * D_i)?",
    "options": [
      "Keeping kLa identical at all scales",
      "Limiting maximum shear stress on fragile cells",
      "Keeping blending time strictly constant",
      "Keeping total power consumption per liter constant"
    ],
    "correct": 1,
    "explanation": "Impeller tip speed correlates with maximum localized shear rate, so holding it constant protects shear-sensitive cells during scale-up.",
    "topic": "Scale-Up Principles",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-050",
    "question": "What is the purpose of a two-compartment scale-down bioreactor (stirred tank + plug-flow loop)?",
    "options": [
      "To achieve higher yields than production scale",
      "To sterilize media without steam",
      "To mimic nutrient and oxygen gradients seen in large vessels",
      "To measure harvest broth viscosity"
    ],
    "correct": 2,
    "explanation": "Scale-down reactors expose cells to fluctuating substrate, pH, and DO zones similar to those experienced in large industrial tanks.",
    "topic": "Scale-Down Modeling",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-051",
    "question": "In thermal sterilization kinetics, what is the Decimal Reduction Time (D-value)?",
    "options": [
      "Time at a given temperature to reduce viable spores by 90%",
      "Time required to kill 10 individual spores",
      "Total cooling time in an autoclave cycle",
      "Temperature rise needed to double the death rate"
    ],
    "correct": 0,
    "explanation": "The D-value is the exposure time at a fixed temperature required to achieve a 1-log (90%) reduction in viable microorganism count.",
    "topic": "Sterilization Kinetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-052",
    "question": "In sterilization design, what does the Del factor (nabla = ln(N_0 / N_t)) represent?",
    "options": [
      "Fractional survival of vitamins in the broth",
      "Ratio of latent to sensible heat of steam",
      "Thermal expansion of the stainless steel tank",
      "Required log reduction in viable spore count"
    ],
    "correct": 3,
    "explanation": "The Del factor measures the extent of sterilization needed, defined as ln(initial spore count / acceptable final spore count).",
    "topic": "Sterilization Kinetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-053",
    "question": "Why does High-Temperature Short-Time (HTST) sterilization preserve more nutrients than batch sterilization?",
    "options": [
      "Spore death has a higher activation energy than nutrient degradation",
      "HTST sterilization does not use heat",
      "Nutrients never degrade above 130°C",
      "Spore killing follows zero-order kinetics"
    ],
    "correct": 0,
    "explanation": "Because spore inactivation has a higher activation energy, raising temperature speeds up spore killing far more than nutrient loss.",
    "topic": "Sterilization",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-054",
    "question": "Which physical equation governs the Bubble Point integrity test for 0.22 micrometer sterilizing filters?",
    "options": [
      "Navier-Stokes equation",
      "Michaelis-Menten equation",
      "Bernoulli equation",
      "Young-Laplace equation"
    ],
    "correct": 3,
    "explanation": "The Young-Laplace equation relates the minimum pressure needed to push gas through a wetted pore to pore diameter and surface tension.",
    "topic": "Sterilization & Filtration",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-055",
    "question": "In a Clean-In-Place (CIP) cycle, what is the primary role of hot sodium hydroxide (NaOH) wash?",
    "options": [
      "Passivating stainless steel with an oxide layer",
      "Dissolving proteins, saponifying fats, and inactivating endotoxins",
      "Dissolving calcium and magnesium mineral scale",
      "Lowering water conductivity to zero"
    ],
    "correct": 1,
    "explanation": "Hot caustic (NaOH) solubilizes protein residues, saponifies lipids, and destroys pyrogens/endotoxins; acid washes remove mineral scale.",
    "topic": "CIP & Sanitation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-056",
    "question": "In broth conditioning, how does coagulation differ from flocculation?",
    "options": [
      "Coagulation uses boiling while flocculation uses freezing",
      "Coagulation works on proteins while flocculation works on salts",
      "Coagulation neutralizes surface charges; flocculation bridges particles",
      "There is no difference; both terms mean the same thing"
    ],
    "correct": 2,
    "explanation": "Coagulants compress the electrical double layer to destabilize colloids, whereas polymer flocculants bridge particles into larger flocs.",
    "topic": "Pre-treatment & Flocculation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-057",
    "question": "In centrifugation scale-up, what does the Sigma factor represent?",
    "options": [
      "Rotational speed of the centrifuge bowl in rpm",
      "Centrifugal G-force at the outer bowl wall",
      "Equivalent area of a gravity settling tank with the same capacity",
      "Total volume of wet cell paste in the bowl"
    ],
    "correct": 2,
    "explanation": "Ambler's Sigma factor equals the cross-sectional area of a gravity settler that achieves the same particle separation rate as the centrifuge.",
    "topic": "Centrifugation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-058",
    "question": "Why do disk-stack centrifuges clarify cell broths faster than simple tubular-bowl centrifuges?",
    "options": [
      "Conical disks divide fluid into thin layers with short settling paths",
      "They use magnetic fields to pull down cells",
      "They use ultrasonic waves instead of gravity",
      "They operate near absolute zero temperature"
    ],
    "correct": 0,
    "explanation": "Closely spaced conical disks shorten the radial distance particles must travel to reach a solid surface, boosting throughput.",
    "topic": "Centrifugation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-059",
    "question": "Which filter aid is commonly used as a pre-coat on Rotary Vacuum Drum Filters for fungal broths?",
    "options": [
      "Polyacrylamide gel",
      "Activated charcoal",
      "Granulated sucrose",
      "Diatomaceous earth"
    ],
    "correct": 3,
    "explanation": "Diatomaceous earth (kieselguhr) forms a porous pre-coat layer that prevents compressible mycelia from blinding the filter cloth.",
    "topic": "Filtration & Clarification",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-060",
    "question": "Which mechanisms cause cell lysis in a high-pressure homogenizer?",
    "options": [
      "Thermal denaturation at 150°C",
      "Cavitation, sudden pressure drop, shear, and impingement",
      "Electrochemical oxidation by sparks",
      "Enzymatic hydrolysis of peptide bonds"
    ],
    "correct": 1,
    "explanation": "Cells experience intense shear, rapid pressure drop, cavitation, and high-velocity impact against the valve ring, rupturing cell walls.",
    "topic": "Cell Disruption",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-061",
    "question": "In an industrial bead mill for yeast disruption, which parameter most strongly affects lysis efficiency?",
    "options": [
      "Cooling jacket water pH",
      "Ambient room pressure",
      "Color of the chamber lining",
      "Agitator tip speed and bead loading"
    ],
    "correct": 3,
    "explanation": "Higher agitator tip speed and optimal bead size/loading increase collision frequency and kinetic energy to crack tough yeast walls.",
    "topic": "Cell Disruption",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-062",
    "question": "Which enzyme preparation gently digests yeast cell walls to form spheroplasts?",
    "options": [
      "Lysozyme and EDTA",
      "Zymolyase (beta-1,3-glucanase)",
      "Proteinase K in 1% SDS",
      "Cellulase and pectinase"
    ],
    "correct": 1,
    "explanation": "Zymolyase hydrolyzes the beta-1,3-glucan network of yeast cell walls, whereas lysozyme targets bacterial peptidoglycan.",
    "topic": "Cell Disruption",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-063",
    "question": "In Aqueous Two-Phase Extraction (ATPE), how is the partition coefficient (K) defined?",
    "options": [
      "Volume of top phase / Volume of bottom phase",
      "Total target mass / Total feed volume",
      "Target concentration in top phase / Target concentration in bottom phase",
      "Ionic strength of bottom phase * Density of top phase"
    ],
    "correct": 2,
    "explanation": "Partition coefficient K = C_top / C_bottom measures how strongly the target biomolecule favors the upper phase over the lower phase.",
    "topic": "Liquid-Liquid Extraction",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-064",
    "question": "Why does high ammonium sulfate concentration precipitate proteins (salting-out)?",
    "options": [
      "Salt ions sequester water molecules, promoting protein-protein association",
      "Ammonium sulfate hydrolyzes peptide bonds",
      "Sulfate ions covalently cross-link lysine residues",
      "The salt freezes the protein solution"
    ],
    "correct": 0,
    "explanation": "Kosmotropic ions compete for hydration water, exposing hydrophobic patches on proteins so they aggregate and precipitate.",
    "topic": "Precipitation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-065",
    "question": "Why do proteins show minimum solubility in water at their isoelectric point (pI)?",
    "options": [
      "Proteins hydrolyze into amino acids at the pI",
      "Net surface charge is zero, reducing electrostatic repulsion",
      "Proteins completely unfold at the pI",
      "All disulfide bonds break spontaneously at the pI"
    ],
    "correct": 1,
    "explanation": "At pH = pI, positive and negative charges balance to zero net charge, minimizing repulsion and allowing molecules to aggregate.",
    "topic": "Precipitation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-066",
    "question": "In chromatography, what resolution value (Rs) generally indicates complete baseline separation?",
    "options": [
      "Rs = 0.5",
      "Rs = 1.0",
      "Rs >= 1.5",
      "Rs = 0.0"
    ],
    "correct": 2,
    "explanation": "A resolution Rs >= 1.5 corresponds to nearly complete baseline separation between two adjacent Gaussian elution peaks.",
    "topic": "Chromatography Principles",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-067",
    "question": "In the Van Deemter equation (HETP = A + B/u + C*u), what does the 'C' term represent?",
    "options": [
      "Resistance to mass transfer between mobile and stationary phases",
      "Eddy diffusion from uneven column packing",
      "Longitudinal molecular diffusion along the column",
      "Total column void volume"
    ],
    "correct": 0,
    "explanation": "The C term accounts for finite mass-transfer kinetics between the mobile and stationary phases, which worsens at high flow velocity u.",
    "topic": "Chromatography Principles",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-068",
    "question": "How are monoclonal antibodies (mAbs) captured and eluted on a Protein A affinity column?",
    "options": [
      "Bind Fab at pH 2.0, elute with 2 M NaCl",
      "Separate by size exclusion without binding",
      "Form disulfide bonds at pH 8.5, elute with DTT",
      "Bind Fc region at neutral pH, elute at acidic pH (3.0-3.8)"
    ],
    "correct": 3,
    "explanation": "Protein A binds the IgG Fc region strongly at neutral pH and releases the antibody cleanly when pH is lowered to ~3.0-3.8.",
    "topic": "Affinity Chromatography",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-069",
    "question": "Why must leached Protein A ligand be removed from therapeutic monoclonal antibody products?",
    "options": [
      "It is a bacterial protein that can cause immunogenic reactions",
      "It chemically degrades human insulin",
      "It acts as an antibiotic against gut flora",
      "It turns the drug solution bright yellow"
    ],
    "correct": 0,
    "explanation": "Protein A originates from Staphylococcus aureus and can trigger immune responses if present as an impurity in injectable mAbs.",
    "topic": "Quality & Regulatory",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-070",
    "question": "Why is Anion Exchange Chromatography (AEX) often run in flow-through mode for mAb polishing?",
    "options": [
      "AEX resins irreversibly denature antibodies",
      "Flow-through mode requires no buffers at all",
      "All host cell proteins are positively charged at pH 7.5",
      "Basic mAbs pass through while acidic DNA and HCPs bind"
    ],
    "correct": 3,
    "explanation": "Most mAbs have high pI (~8-9) and are positively charged at neutral pH, so they flow through while negatively charged DNA, endotoxins, and HCPs bind.",
    "topic": "Ion Exchange Chromatography",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-071",
    "question": "Which chromatography method is best suited for resolving mAb acidic and basic charge variants?",
    "options": [
      "Immobilized Metal Affinity Chromatography (IMAC)",
      "Cation Exchange Chromatography (CEX)",
      "Cellulose membrane dialysis",
      "1% agarose gel electrophoresis"
    ],
    "correct": 1,
    "explanation": "Cation exchange chromatography (CEX) resolves subtle surface charge differences caused by deamidation or C-terminal lysine variants.",
    "topic": "Ion Exchange Chromatography",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-072",
    "question": "How are bound proteins eluted in Hydrophobic Interaction Chromatography (HIC)?",
    "options": [
      "By increasing ammonium sulfate to 3 M",
      "By dropping buffer pH to 1.5",
      "By applying a decreasing salt gradient",
      "By heating the column to 95°C"
    ],
    "correct": 2,
    "explanation": "High salt promotes hydrophobic binding in HIC; lowering the salt concentration weakens hydrophobic interactions to elute proteins.",
    "topic": "Hydrophobic Interaction Chromatography",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-073",
    "question": "In Size Exclusion Chromatography (SEC), where does a molecule completely excluded from all pores elute?",
    "options": [
      "At the total column volume (V_t) with K_d = 1.0",
      "It remains irreversibly bound to the resin",
      "At the void volume (V_0) with K_d = 0.0",
      "At a negative elution volume"
    ],
    "correct": 2,
    "explanation": "Completely excluded macromolecules cannot enter the gel pores (K_d = 0) and travel strictly in the interstitial void volume (V_0).",
    "topic": "Size Exclusion Chromatography",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-074",
    "question": "What key advantage do multimodal (mixed-mode) chromatography resins offer over single-mode resins?",
    "options": [
      "They combine multiple interactions (e.g., ionic and hydrophobic) on one ligand",
      "They separate proteins by radioactive half-life",
      "They bind only inorganic salts and ignore proteins",
      "They operate without being packed in a column"
    ],
    "correct": 0,
    "explanation": "Mixed-mode ligands combine electrostatic, hydrophobic, and hydrogen-bonding interactions, offering unique selectivity and high salt tolerance.",
    "topic": "Multimodal Chromatography",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-075",
    "question": "In Tangential Flow Filtration (TFF), what causes concentration polarization?",
    "options": [
      "Thermal expansion of the membrane cassette",
      "Alignment of water dipoles under pressure",
      "Salt precipitation on the permeate side",
      "Accumulation of retained solutes at the upstream membrane surface"
    ],
    "correct": 3,
    "explanation": "Convective flow toward the membrane builds up a concentrated boundary layer of retained macromolecules, reducing permeate flux.",
    "topic": "Membrane Separation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-076",
    "question": "In constant-volume diafiltration, roughly how many diavolumes remove 99% of a permeable salt?",
    "options": [
      "1 diavolume",
      "4.6 diavolumes",
      "2.3 diavolumes",
      "50 diavolumes"
    ],
    "correct": 1,
    "explanation": "Residual fraction equals exp(-N) for zero rejection; since exp(-4.6) is about 0.01, ~4.6 diavolumes remove 99% of the salt.",
    "topic": "Diafiltration",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-077",
    "question": "By what mechanism do 20 nm nanofilters clear parvoviruses from monoclonal antibody solutions?",
    "options": [
      "Hydrophobic adsorption at 60°C",
      "Chemical alkylation of viral DNA",
      "Enzymatic digestion of viral capsids",
      "Size exclusion, retaining ~20 nm viruses while passing smaller antibodies"
    ],
    "correct": 3,
    "explanation": "Virus nanofiltration works by size exclusion: 18-26 nm parvoviruses are retained while ~10-12 nm monomeric IgG molecules pass through.",
    "topic": "Viral Clearance",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-078",
    "question": "What conditions are standard for low-pH viral inactivation of enveloped retroviruses after Protein A capture?",
    "options": [
      "pH 1.0 for 24 hours at 4°C",
      "pH 3.5 to 3.8 for 30 to 60 minutes at room temperature",
      "pH 7.0 under 50 bar pressure",
      "pH 8.5 with 1 M urea"
    ],
    "correct": 1,
    "explanation": "Holding the Protein A eluate at pH 3.5-3.8 for 30-60 minutes disrupts enveloped retroviruses without damaging most IgG antibodies.",
    "topic": "Viral Clearance",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-079",
    "question": "Why is solvent/detergent (S/D) treatment ineffective against non-enveloped viruses like Parvovirus?",
    "options": [
      "Parvoviruses use detergents as carbon sources",
      "Detergents cross-link viral capsid proteins",
      "Non-enveloped viruses lack a lipid bilayer envelope to disrupt",
      "S/D reagents only work above pH 12"
    ],
    "correct": 2,
    "explanation": "Solvent/detergent mixtures solubilize viral lipid envelopes; non-enveloped viruses have only protein capsids and resist S/D treatment.",
    "topic": "Viral Clearance",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-080",
    "question": "How is the Log Reduction Value (LRV) defined in viral clearance validation?",
    "options": [
      "LRV = log10(Total virus load in) - log10(Total virus load out)",
      "LRV = (Initial titer - Final titer) / 100",
      "LRV = ln(Product mass recovery)",
      "LRV = 10^(Initial load / Final load)"
    ],
    "correct": 0,
    "explanation": "LRV = log10(V_in / V_out) quantifies how many orders of magnitude a purification step reduces total viral load.",
    "topic": "Viral Clearance",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-081",
    "question": "During lyophilization, what is the difference between primary drying and secondary drying?",
    "options": [
      "Primary drying boils water at 1 atm; secondary drying uses liquid N2",
      "Primary drying sublimates free ice; secondary drying desorbs bound water",
      "Primary drying removes salts; secondary drying removes water",
      "Primary drying happens in the vial; secondary drying happens in shipping"
    ],
    "correct": 1,
    "explanation": "Primary drying sublimates frozen bulk ice at low temperature/vacuum, whereas secondary drying warms the cake to remove residual bound water.",
    "topic": "Lyophilization & Formulation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-082",
    "question": "Why are trehalose and sucrose preferred as lyoprotectants for freeze-dried proteins?",
    "options": [
      "They rapidly form sharp needle crystals",
      "They undergo Maillard browning with protein amines",
      "They are non-reducing sugars that form an amorphous protective glass",
      "They lower solution osmolarity to zero"
    ],
    "correct": 2,
    "explanation": "Trehalose and sucrose are non-reducing disaccharides that avoid Maillard reactions and form a stabilizing glassy matrix around proteins.",
    "topic": "Formulation & Stability",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-083",
    "question": "Why are bacterial endotoxins (LPS) difficult to separate from recombinant proteins?",
    "options": [
      "They form large, negatively charged micelles and aggregates",
      "They have the exact same molecular weight as IgG (150 kDa)",
      "They are completely destroyed by standard autoclaving",
      "They bind covalently to all chromatography resins"
    ],
    "correct": 0,
    "explanation": "Amphipathic LPS molecules form stable micelles and vesicles of varying sizes and carry negative charges, mimicking acidic proteins and DNA.",
    "topic": "Endotoxin Clearance",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-084",
    "question": "Which assay uses horseshoe crab blood extract to detect bacterial endotoxins?",
    "options": [
      "Bradford protein assay",
      "ELISA sandwich assay",
      "BCA colorimetric assay",
      "Limulus Amebocyte Lysate (LAL) assay"
    ],
    "correct": 3,
    "explanation": "The LAL assay uses an enzyme cascade from Limulus polyphemus amebocytes that is triggered specifically by picogram levels of endotoxin.",
    "topic": "Analytical & QC",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-085",
    "question": "What physical principle enables in-line Raman spectroscopy to monitor glucose and lactate in bioreactors?",
    "options": [
      "Inelastic scattering of laser light by molecular vibrations",
      "Refractive index shifts measured with white light",
      "Radio-frequency absorption by atomic nuclei in magnets",
      "Detection of radioactive beta particles"
    ],
    "correct": 0,
    "explanation": "Raman spectroscopy detects inelastic light scattering shifted by vibrational modes of chemical bonds, giving real-time metabolite fingerprints.",
    "topic": "PAT & Monitoring",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-086",
    "question": "How do modern optical dissolved oxygen (DO) sensors measure oxygen in bioreactors?",
    "options": [
      "Electrochemical reduction of O2 at a gold cathode",
      "Measuring electrolyte pH change upon O2 absorption",
      "Deflection of a silicon diaphragm by gas bubbles",
      "Fluorescence quenching of a dye complex by molecular oxygen"
    ],
    "correct": 3,
    "explanation": "Optical DO probes measure how molecular oxygen quenches the fluorescence lifetime of an immobilized ruthenium or platinum-porphyrin dye.",
    "topic": "Bioreactor Instrumentation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-087",
    "question": "What does the Carbon Evolution Rate (CER) measure in bioreactor off-gas analysis?",
    "options": [
      "Rate of glucose feed pumping divided by power",
      "Volumetric rate of CO2 production by the culture",
      "Percentage of carbon converted into cell ash",
      "OUR multiplied by the Faraday constant"
    ],
    "correct": 1,
    "explanation": "CER measures the moles of CO2 produced per unit broth volume per hour, and RQ = CER / OUR.",
    "topic": "Off-Gas Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-088",
    "question": "In Quality by Design (QbD), what is the 'Design Space'?",
    "options": [
      "Floor area of the cGMP cleanroom suite",
      "Temperature range of the plant autoclave",
      "Multidimensional parameter range assured to deliver product quality",
      "Mechanical blueprint of the impeller shaft"
    ],
    "correct": 2,
    "explanation": "ICH Q8 defines Design Space as the multidimensional combination of input variables and process parameters proven to ensure quality.",
    "topic": "QbD & Validation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-089",
    "question": "Which glycan feature on a therapeutic mAb strongly boosts Antibody-Dependent Cellular Cytotoxicity (ADCC)?",
    "options": [
      "High NaCl concentration in buffer",
      "Stainless steel tank surface finish",
      "Absence of core fucose (afucosylation) on the Fc glycan",
      "Nitrogen content of the packaging box"
    ],
    "correct": 2,
    "explanation": "Removing core fucose from the conserved Asn297 Fc N-glycan increases binding affinity to Fc-gamma-RIIIa on NK cells, enhancing ADCC.",
    "topic": "Quality & Regulatory",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-090",
    "question": "What is the Crabtree effect in Saccharomyces cerevisiae fermentations?",
    "options": [
      "Aerobic ethanol production when glucose exceeds a threshold",
      "Spontaneous cell lysis under mechanical agitation",
      "Inability to use ammonium in the presence of oxygen",
      "Complete growth arrest in the presence of galactose"
    ],
    "correct": 0,
    "explanation": "Even with abundant oxygen, high glucose triggers overflow metabolism in S. cerevisiae, diverting pyruvate to ethanol instead of respiration.",
    "topic": "Microbial Physiology",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-091",
    "question": "Which byproduct commonly accumulates in high-cell-density E. coli fermentations and inhibits growth?",
    "options": [
      "Ethanol",
      "Lactic acid",
      "Acetate",
      "Citric acid"
    ],
    "correct": 2,
    "explanation": "When glucose uptake exceeds TCA cycle capacity in E. coli, overflow metabolism produces acetic acid via the Pta-AckA pathway, inhibiting growth.",
    "topic": "Microbial Physiology",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-092",
    "question": "What are microcarriers used for in large-scale animal cell bioreactors?",
    "options": [
      "Large stainless steel plates for bacterial biofilms",
      "Small spherical beads providing surface area for anchorage-dependent cells",
      "Silicone oil droplets that dissolve cell membranes",
      "Nanoparticles (<10 nm) taken up by endocytosis"
    ],
    "correct": 1,
    "explanation": "Microcarriers (e.g., dextran or gelatin beads) suspend anchorage-dependent cells in stirred tanks with high surface-area-to-volume ratios.",
    "topic": "Mammalian Cell Culture",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-093",
    "question": "In an immobilized enzyme reactor, what does an effectiveness factor much less than 1 indicate?",
    "options": [
      "Complete absence of enzyme in the beads",
      "Zero-order kinetics independent of diffusion",
      "Reverse thermodynamic equilibrium",
      "Strong internal pore diffusion limitation"
    ],
    "correct": 3,
    "explanation": "When eta << 1, substrate cannot diffuse into the catalyst pores fast enough to match the intrinsic enzyme rate, limiting overall activity.",
    "topic": "Immobilized Bioreactors",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-094",
    "question": "Why do aerobic stirred fermentors typically have a height-to-diameter ratio (H/T) of 2:1 to 3:1?",
    "options": [
      "To fit on narrow railway cars",
      "Greater liquid height increases gas bubble residence time",
      "Tall tanks eliminate the need for stainless steel",
      "To keep liquid away from the top impeller"
    ],
    "correct": 1,
    "explanation": "A taller liquid column increases hydrostatic pressure and bubble contact time, improving oxygen transfer efficiency and accommodating multiple impellers.",
    "topic": "Bioreactor Hardware",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-095",
    "question": "What is the defining feature of a static (motionless) in-line mixer?",
    "options": [
      "It mixes fluids by boiling and condensation",
      "It uses high-speed rotating blades on a 50 kW motor",
      "It uses stationary helical elements inside a pipe to blend flow",
      "It requires manual stirring by operators"
    ],
    "correct": 2,
    "explanation": "Static mixers contain fixed geometric elements inside a pipe that repeatedly divide and recombine fluid streams without moving parts.",
    "topic": "Mixing & Agitation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-096",
    "question": "Which three mechanisms capture airborne microbes in hydrophobic depth-membrane air filters?",
    "options": [
      "Direct interception, inertial impaction, and Brownian diffusion",
      "Electrostatic repulsion, halogenation, and boiling",
      "Osmotic shock, gravity settling, and cavitation",
      "Centrifugal force, vacuum suction, and UV radiation"
    ],
    "correct": 0,
    "explanation": "Depth air filters trap particles by direct interception, inertial impaction (large particles), and Brownian diffusion (tiny particles).",
    "topic": "Air Sterilization",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-097",
    "question": "Why is constant-flux operation often preferred over constant-pressure operation in microfiltration?",
    "options": [
      "It requires no feed pumps or pressure sensors",
      "It maintains controlled hydrodynamic drag and limits early fouling",
      "It prevents any permeate from crossing the membrane",
      "It consumes zero electrical power"
    ],
    "correct": 1,
    "explanation": "Constant-flux mode avoids the initial high-flux surge of constant-pressure mode, reducing rapid pore blocking and cake compaction.",
    "topic": "Membrane Separation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-098",
    "question": "How does reaction bio-calorimetry monitor microbial growth in real time?",
    "options": [
      "By tracking broth color changes with RGB sensors",
      "By counting photons from bioluminescent ATP",
      "By measuring the rate of biological heat production",
      "By weighing the entire bioreactor on load cells"
    ],
    "correct": 2,
    "explanation": "Metabolic heat evolution correlates directly with cellular respiration and growth rate, allowing non-invasive real-time monitoring.",
    "topic": "PAT & Monitoring",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-099",
    "question": "In membrane filtration, what is 'cake filtration' fouling?",
    "options": [
      "Accumulation of a porous particle layer on top of the membrane surface",
      "Dissolution of the polymer membrane in water",
      "Chemical oxidation of the membrane by oxygen",
      "Thermal melting of the filter housing"
    ],
    "correct": 0,
    "explanation": "Cake filtration occurs when retained particles build up a secondary porous layer on the membrane surface, adding hydraulic resistance.",
    "topic": "Membrane Separation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-100",
    "question": "Why are reduced/oxidized glutathione (GSH/GSSG) added when refolding E. coli inclusion bodies?",
    "options": [
      "To permanently block all disulfide bond formation",
      "To serve as a nitrogen source for residual bacteria",
      "To precipitate host cell nucleic acids",
      "To promote reversible disulfide bond formation and shuffling"
    ],
    "correct": 3,
    "explanation": "A GSH/GSSG redox buffer enables mismatched disulfide bonds to break and re-form until the protein reaches its native fold.",
    "topic": "Protein Refolding",
    "difficulty": "Easy"
  }
]
};
