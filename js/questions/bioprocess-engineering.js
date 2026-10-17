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
    "question": "What is the volumetric mass transfer coefficient representing oxygen dissolution rate in a bioreactor designated as?",
    "options": [
      "Km",
      "kLa",
      "Vmax",
      "pH"
    ],
    "correct": 1,
    "explanation": "kLa (in units of h^-1 or s^-1) quantifies the rate at which gaseous oxygen dissolves across the gas-liquid boundary layer into culture broth.",
    "topic": "Oxygen Transfer",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-002",
    "question": "What mathematical equation describes the relationship between microbial specific growth rate and limiting substrate concentration?",
    "options": [
      "Henderson-Hasselbalch equation",
      "Michaelis-Menten equation",
      "Monod equation",
      "Beer-Lambert equation"
    ],
    "correct": 2,
    "explanation": "The Monod model states that growth rate mu = (mu_max * S) / (Ks + S), analogous to Michaelis-Menten enzyme kinetics.",
    "topic": "Growth Kinetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-003",
    "question": "In the Monod growth equation, what does the substrate saturation constant (Ks) signify?",
    "options": [
      "Substrate concentration at half-maximal growth rate",
      "Substrate concentration at zero growth rate",
      "Maximum biomass yield per gram of substrate",
      "Bioreactor dilution rate associated biological component"
    ],
    "correct": 0,
    "explanation": "Ks represents the substrate concentration at which the specific microbial growth rate reaches half of mu_max.",
    "topic": "Growth Kinetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-004",
    "question": "What phase of microbial batch growth is characterized by maximum and constant specific growth rate with exponential cell doubling?",
    "options": [
      "Death phase",
      "Lag phase",
      "Stationary phase",
      "Exponential phase"
    ],
    "correct": 3,
    "explanation": "During the log phase, cells adapt fully to medium conditions and replicate at their maximal uninhibited rate.",
    "topic": "Batch Kinetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-005",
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
    "id": "BPE-006",
    "question": "What type of bioreactor provides gentle circulation and oxygenation using rising gas bubbles without any moving mechanical impeller?",
    "options": [
      "Rotary shaker",
      "Stirred-tank bioreactor",
      "Packed-bed reactor",
      "Airlift bioreactor"
    ],
    "correct": 3,
    "explanation": "Airlift bioreactors use density differences between a sparged riser and unsparged downcomer to circulate broth under low shear stress.",
    "topic": "Bioreactor Types",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-007",
    "question": "What unit operation separates insoluble bacterial cells or mycelial biomass from liquid fermentation broth?",
    "options": [
      "Spectrophotometry",
      "Centrifugation or filtration",
      "Electroporation associated biological component",
      "Lyophilization associated biological component"
    ],
    "correct": 1,
    "explanation": "Solid-liquid separation via continuous centrifugation or rotary vacuum filtration is the first step of downstream recovery.",
    "topic": "Downstream Separation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-008",
    "question": "What mechanical high-pressure instrument is commonly used to disrupt tough bacterial cell walls and release intracellular proteins?",
    "options": [
      "pH meter associated biological component",
      "Incubator shaker",
      "High-pressure homogenizer",
      "Hemocytometer"
    ],
    "correct": 2,
    "explanation": "High-pressure homogenizers force slurry through narrow orifices at up to 1000 bar, breaking cells via shear and cavitation.",
    "topic": "Cell Disruption",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-009",
    "question": "In a continuous chemostat, what parameter equals the volumetric flow rate divided by the working liquid volume (D = F / V)?",
    "options": [
      "Reynolds number",
      "Biomass yield coefficient",
      "Dilution rate (D)",
      "Power number"
    ],
    "correct": 2,
    "explanation": "The dilution rate D represents vessel volume turnovers per hour; at steady state, D equals the specific growth rate mu.",
    "topic": "Chemostat Dynamics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-010",
    "question": "What happens in a chemostat when the dilution rate is increased beyond the organism's maximum growth rate (D > mu_max)?",
    "options": [
      "Washout occurs",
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
    "id": "BPE-011",
    "question": "What temperature and pressure standard is used for steam sterilization (SIP) of bioreactor vessels and growth media?",
    "options": [
      "200°C at 50 psi steam pressure",
      "100°C at 0 psi steam pressure",
      "37°C at atmospheric pressure functional complex",
      "121°C at 15 psi steam pressure"
    ],
    "correct": 3,
    "explanation": "Standard autoclave/SIP sterilization requires saturated steam at 121°C for 15–30 minutes to kill heat-resistant bacterial endospores.",
    "topic": "Sterilization",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-012",
    "question": "What dimensionless number characterizes fluid flow regime (laminar versus turbulent) in stirred vessels?",
    "options": [
      "Sherwood number (Sh)",
      "Reynolds number (Re)",
      "Nusselt number (Nu)",
      "Schmidt number (Sc) functional complex"
    ],
    "correct": 1,
    "explanation": "Reynolds number indicates whether flow is dominated by inertial forces (turbulent, Re > 10,000) or viscous forces (laminar).",
    "topic": "Fluid Mechanics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-013",
    "question": "What downstream drying method removes moisture from sensitive protein drugs via ice sublimation under vacuum?",
    "options": [
      "Boiling",
      "Hot-air oven baking",
      "Flame drying",
      "Lyophilization"
    ],
    "correct": 3,
    "explanation": "Freeze-drying sublimates frozen ice directly into water vapor, preserving delicate protein tertiary structures.",
    "topic": "Formulation & Drying",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-014",
    "question": "What membrane filtration mode maintains feed slurry flowing parallel across the membrane surface to minimize filter cake buildup?",
    "options": [
      "Dead-end filtration",
      "Cross-flow filtration",
      "Gravity filtration functional complex",
      "Paper chromatography"
    ],
    "correct": 1,
    "explanation": "Tangential flow filtration (TFF) sweeps foulants across the membrane surface, providing high permeate flux for concentration.",
    "topic": "Membrane Separation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-015",
    "question": "What parameter is controlled in fed-batch fermentation to avoid catabolite repression and overfeeding during protein production?",
    "options": [
      "Vessel aspect ratio",
      "Impeller blade number",
      "Substrate feed rate",
      "Vessel wall thickness"
    ],
    "correct": 2,
    "explanation": "Controlled glucose feeding maintains low residual nutrient levels, preventing overflow metabolism (e.g. acetate or ethanol buildup).",
    "topic": "Fed-Batch Control",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-016",
    "question": "What is the degree of reductance (γ) for a mole of glucose (C6H12O6) relative to carbon dioxide, water, and ammonia as reference states?",
    "options": [
      "γ = 4.0",
      "γ = 3.0",
      "γ = 5.5",
      "γ = 6.0"
    ],
    "correct": 0,
    "explanation": "The degree of reductance γ is the number of equivalents of available electrons per gram atom of carbon. For C_c H_h O_o N_n, γ = (4c + h - 2o - 3n) / c. For glucose (C6H12O6): γ = (4*6 + 12 - 2*6) / 6 = (24 + 12 - 12) / 6 = 4.0.",
    "topic": "Stoichiometry & Energetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-017",
    "question": "During aerobic microbial cultivation on glucose, what does an abrupt increase of the Respiratory Quotient (RQ = CER / OUR) to values greater than 1.1 typically indicate?",
    "options": [
      "Shift from carbohydrate metabolism to pure beta-oxidation of fatty acids",
      "Severe oxygen starvation or onset of overflow metabolism",
      "Complete cessation of carbon dioxide evolution due to cell death",
      "Depletion of ammonium nitrogen leading to nitrogen-limited gluconeogenesis"
    ],
    "correct": 1,
    "explanation": "Under balanced aerobic glucose oxidation, RQ is approximately 1.0. When RQ rises significantly above 1.0, cells are decarboxylating pyruvate faster than respiratory electron transport can consume NADH, indicating oxygen limitation or overflow metabolism (Crabtree effect), leading to ethanol or acetate excretion.",
    "topic": "Metabolic Stoichiometry",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-018",
    "question": "According to the Pirt equation (1/Y_X/S = 1/Y_X/S^max + m_s / μ), what happens to the observed biomass yield (Y_X/S) as the specific growth rate (μ) approaches zero?",
    "options": [
      "Observed biomass yield approaches infinity because no substrate is consumed associated biological component",
      "Observed biomass yield approaches Y_X/S^max linearly associated biological component",
      "Observed biomass yield approaches zero because all substrate is diverted to maintenance energy",
      "Observed biomass yield remains constant regardless of growth rate associated biological component"
    ],
    "correct": 2,
    "explanation": "In the Pirt model, total substrate consumption rate is q_s = μ / Y_X/S^max + m_s. As μ -> 0, all consumed substrate is consumed solely to satisfy the maintenance coefficient m_s for osmotic pressure and protein turnover, causing the observed biomass yield Y_X/S = μ / q_s to approach zero.",
    "topic": "Growth Kinetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-019",
    "question": "In the Haldane (Andrews) substrate inhibition model, μ = μ_max * S / (K_s + S + S^2 / K_i), at which substrate concentration (S_opt) is the specific growth rate maximized?",
    "options": [
      "S_opt = sqrt(K_s * K_i)",
      "S_opt = K_s + K_i",
      "S_opt = K_s / K_i",
      "S_opt = 0.5 * (K_s * K_i)"
    ],
    "correct": 0,
    "explanation": "Differentiating μ with respect to S and setting dμ/dS = 0 yields S_opt = sqrt(K_s * K_i). At this optimal substrate concentration, growth reaches its highest possible rate before inhibitory terms (S^2 / K_i) dominate.",
    "topic": "Inhibition Kinetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-020",
    "question": "In the Luedeking-Piret model for product formation rate (q_p = α * μ + β), secondary metabolites like penicillin or monoclonal antibodies synthesized predominantly in idiophase exhibit:",
    "options": [
      "α >> β and β = 0 (purely growth-associated synthesis)",
      "Linear dependence exclusively on dissolved carbon dioxide functional complex",
      "Negative values for both α and β",
      "α = 0 and β > 0 (strictly non-growth-associated synthesis)"
    ],
    "correct": 3,
    "explanation": "Secondary metabolites produced during the stationary or production phase when cell division has slowed or ceased are characterized by non-growth-associated kinetics, where α ~ 0 and product synthesis rate is dominated by the nongrowth term β.",
    "topic": "Product Kinetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-021",
    "question": "In the oxygen transfer rate relationship OTR = kLa * (C* - C_L), what is the driving force for mass transfer across the gas-liquid interface?",
    "options": [
      "The concentration gradient between equilibrium saturation solubility and bulk liquid dissolved oxygen",
      "The difference between gas superficial velocity and impeller blade tip speed associated biological component",
      "The total hydrostatic pressure exerted by broth volume on the vessel base associated biological component",
      "The ratio of liquid dynamic viscosity to sparged gas density associated biological component"
    ],
    "correct": 0,
    "explanation": "According to Lewis-Whitman two-film theory, the driving force for mass transfer is the concentration gradient (C* - C_L), where C* is the saturation dissolved oxygen concentration at thermodynamic equilibrium with the gas bubble and C_L is the bulk liquid dissolved oxygen concentration.",
    "topic": "Oxygen Transfer",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-022",
    "question": "What is the operational significance of the 'critical dissolved oxygen concentration' (C_crit) in aerobic industrial fermentations?",
    "options": [
      "The DO level above which oxygen becomes toxic and triggers free radical damage",
      "The exact oxygen saturation level corresponding to pure atmospheric air at 1 atm",
      "The dissolved oxygen concentration where carbon substrate uptake completely ceases",
      "The DO concentration below which specific oxygen uptake rate becomes dependent on dissolved oxygen level"
    ],
    "correct": 3,
    "explanation": "C_crit is the threshold DO concentration below which cellular respiration (q_O2) switches from zero-order to first-order kinetics, causing microbial respiration and metabolism to become oxygen mass-transfer limited.",
    "topic": "Oxygen Transfer",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-023",
    "question": "In the dynamic gassing-out method for determining kLa in an active fermentation broth, what step is performed first?",
    "options": [
      "Doubling the agitation speed to achieve maximum turbulence",
      "Stopping aeration to measure the microbial oxygen uptake rate",
      "Injecting hydrogen peroxide to calibrate the polarographic probe",
      "Adding sodium sulfite and cobalt catalyst to chemically strip dissolved oxygen"
    ],
    "correct": 1,
    "explanation": "The dynamic method first halts air sparging while maintaining agitation; the slope of DO decline (-dC_L/dt) gives the culture's Oxygen Uptake Rate (OUR). Aeration is then restored, and the DO recovery profile is modeled by dC_L/dt = kLa(C* - C_L) - OUR to calculate kLa.",
    "topic": "Oxygen Transfer Measurement",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-024",
    "question": "In the sodium sulfite oxidation method for evaluating bioreactor kLa, which divalent metal cation is universally used as a homogeneous catalyst?",
    "options": [
      "Magnesium (Mg2+)",
      "Calcium (Ca2+)",
      "Cobalt or Copper",
      "Barium (Ba2+) functional complex"
    ],
    "correct": 2,
    "explanation": "Cobalt ions (Co2+, ~10^-3 M) or copper ions catalyze the reaction 2 Na2SO3 + O2 -> 2 Na2SO4 at a reaction rate that is zero-order with respect to oxygen, holding bulk DO at virtually zero and allowing direct chemical determination of oxygen transfer rate.",
    "topic": "Oxygen Transfer Measurement",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-025",
    "question": "Using exhaust gas analysis (paramagnetic O2 analyzer and infrared CO2 analyzer), how is the volumetric Oxygen Uptake Rate (OUR) calculated across a bioreactor?",
    "options": [
      "OUR = (V_L / F_g) * (y_O2,out - y_O2,in)",
      "OUR = kLa * (C* - C_L) / Henry's constant",
      "OUR = * * [y_O2,in - y_O2,out * / ]",
      "OUR = F_feed * S_in - F_harvest * S_out"
    ],
    "correct": 2,
    "explanation": "Volumetric OUR is determined from mass balance on gas flows, accounting for inert gas (nitrogen) conservation via the inert gas factor [(1 - y_O2,in - y_CO2,in) / (1 - y_O2,out - y_CO2,out)] multiplied by molar gas flow rate per unit broth volume.",
    "topic": "Off-Gas Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-026",
    "question": "According to the empirical bio-energetic correlation of Cooney, Wang, and Wang, how much metabolic heat is evolved in an aerobic fermentation per mole of oxygen consumed?",
    "options": [
      "~460 kJ / mol O2",
      "~120 kJ / mol O2",
      "~1250 kJ / mol O2",
      "~50 kJ / mol O2"
    ],
    "correct": 0,
    "explanation": "Thermodynamic and empirical analyses by Cooney, Wang, and Wang established that metabolic heat evolution in aerobic microbial cultures is closely coupled to electron transfer to oxygen, releasing approximately 460 kJ per mole of O2 consumed (14 kJ/g O2).",
    "topic": "Heat Transfer & Energetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-027",
    "question": "When designing a cooling jacket or internal helical coils for an exothermic industrial bioreactor, why is the Logarithmic Mean Temperature Difference (LMTD) used?",
    "options": [
      "To account for impeller cavitation adjacent to heat transfer coils associated biological component",
      "To compensate for the non-Newtonian viscosity of fungal mycelial broth associated biological component",
      "To eliminate the need for measuring cooling water inlet temperature associated biological component",
      "To account for non-linear variation of temperature difference along the heat exchanger surface"
    ],
    "correct": 3,
    "explanation": "LMTD = (ΔT1 - ΔT2) / ln(ΔT1 / ΔT2) accurately captures the logarithmic temperature profile across the heat exchange boundary as coolant warms along its passage through the cooling jacket or internal coil.",
    "topic": "Heat Transfer",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-028",
    "question": "Which impeller configuration provides primarily radial liquid discharge with high localized shear, making it standard for gas dispersion and bubble breakup in bacterial fermentations?",
    "options": [
      "Marine propeller",
      "Rushton disc turbine",
      "Pitched blade turbine (45° angle)",
      "Anchor impeller"
    ],
    "correct": 1,
    "explanation": "The Rushton 6-blade disc turbine discharges fluid radially outwards toward the vessel walls with high shear stress, effectively shearing gas sparged beneath the disc into micro-bubbles and preventing gas from flooding the impeller hub.",
    "topic": "Mixing & Agitation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-029",
    "question": "Why are marine-type propellers and wide-blade hydrofoil impellers preferred over Rushton turbines in mammalian cell culture bioreactors?",
    "options": [
      "They achieve higher power numbers (Np > 6.0) under laminar flow",
      "They eliminate the need for surface aeration or sparging entirely functional complex",
      "They operate exclusively at tip speeds exceeding 15 m/s",
      "They generate predominantly axial liquid flow with lower turbulent shear stress"
    ],
    "correct": 3,
    "explanation": "Mammalian cells lack a peptidoglycan cell wall and are susceptible to shear-induced lysis. Axial flow hydrofoil and marine impellers provide top-to-bottom liquid circulation and bulk blending at low power dissipation rates and gentle shear.",
    "topic": "Mixing & Agitation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-030",
    "question": "In a baffled, stirred-tank bioreactor operating in the fully turbulent regime (impeller Reynolds number Re > 10^4), what is the relationship between Power number (Np) and Reynolds number?",
    "options": [
      "Np is inversely proportional to Re (Np ~ 1 / Re)",
      "Np becomes constant, independent of Re",
      "Np oscillates periodically with the Strouhal number",
      "Np increases linearly with Re^2"
    ],
    "correct": 1,
    "explanation": "In fully turbulent flow (Re > 10^4) with standard baffles, inertial forces overwhelm viscous resistance, causing the dimensionless Power number Np = P / (ρ * N^3 * D_i^5) to plateau at a constant value (e.g., ~5.0-6.0 for a standard Rushton turbine).",
    "topic": "Mixing & Agitation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-031",
    "question": "What happens to the power drawn by a Rushton impeller (P_g) when aeration is initiated in a stirred bioreactor compared to un-aerated power (P_0)?",
    "options": [
      "P_g remains completely unaffected because gas has negligible density associated biological component",
      "P_g increases sharply due to increased fluid mass in the vessel associated biological component",
      "P_g decreases significantly due to gas cavity formation behind the impeller blades",
      "P_g doubles as bubbles increase effective fluid viscosity associated biological component"
    ],
    "correct": 2,
    "explanation": "Under aeration, sparged gas collects in the low-pressure vortices trailing the impeller blades, forming ventilated cavities. These reduce the effective density of the fluid pumped by the blades, lowering motor power consumption (P_g/P_0 typically 0.4 to 0.7).",
    "topic": "Fluid Dynamics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-032",
    "question": "What is the standard design specification for wall baffles in a cylindrical stirred bioreactor to prevent deep vortexing and swirl?",
    "options": [
      "4 equally spaced vertical baffles with width equal to 1/10th or 1/12th of tank diameter",
      "2 baffles with width equal to tank diameter (W = T)",
      "12 horizontal baffles covering the entire floor of the vessel molecular component functional complex",
      "A single spiral baffle running along the central drive shaft"
    ],
    "correct": 0,
    "explanation": "Four vertical baffles of width T/10 to T/12, offset slightly from the vessel wall to prevent stagnant zones, convert rotational gross fluid swirl into axial and radial turbulent mixing loops and suppress central surface vortex formation.",
    "topic": "Bioreactor Hardware",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-033",
    "question": "In turbulent fluid dynamics inside bioreactors, according to Kolmogorov's microscale theory, when does hydrodynamic shear cause lethal physical damage to microcarrier-attached animal cells?",
    "options": [
      "When the Kolmogorov eddy microscale is 100-fold larger than the microcarrier diameter associated biological component",
      "When the Kolmogorov eddy microscale ^ ) is smaller than the diameter of the microcarrier particles",
      "When fluid viscosity ν reaches zero associated biological component",
      "When the impeller power dissipation per unit mass ε equals zero functional complex associated biological component"
    ],
    "correct": 1,
    "explanation": "Kolmogorov eddies of length scale η represent the smallest turbulent vortices dissipating kinetic energy into heat. When η is smaller than the microcarrier particle size (η < d_p), the eddies dissipate their energy directly against the cell layer, causing shear tearing and cell detachment.",
    "topic": "Fluid Dynamics & Shear",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-034",
    "question": "What protective mechanism does the non-ionic surfactant Pluronic F-68 (Poloxamer 188) provide in sparged animal cell culture?",
    "options": [
      "It acts as a primary energy substrate replacing glucose",
      "It irreversibly cross-links the plasma membrane with covalent amide bonds",
      "It adsorbs at the air-liquid bubble interface",
      "It binds to ribosomes to stimulate hyper-translation of recombinant proteins"
    ],
    "correct": 2,
    "explanation": "Mammalian cells are killed predominantly when gas bubbles burst at the liquid surface. Pluronic F-68 lowers surface tension and rapidly coats bubble surfaces and cell membranes, preventing cell adhesion to rising bubbles and cushioning the hydrodynamic shock wave during bubble collapse.",
    "topic": "Mammalian Cell Culture",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-035",
    "question": "In a continuous chemostat equipped with an external biomass recycle unit (recycle ratio α, cell concentration factor C), how does recycling affect the washout dilution rate (D_crit)?",
    "options": [
      "D_crit increases, allowing steady-state operation at dilution rates greater than μ_max )",
      "D_crit is reduced to zero, causing immediate washout at any flow rate associated biological component",
      "Recycling has no effect on washout because μ cannot change associated biological component",
      "D_crit becomes independent of the maximum specific growth rate associated biological component"
    ],
    "correct": 0,
    "explanation": "Cell recycle returns concentrated biomass to the reactor, decoupling cell residence time from hydraulic retention time. The mass balance gives μ = D * (1 + α - α*C); since (1 + α - α*C) < 1 when C > 1, the reactor can operate at D > μ_max without biomass washout.",
    "topic": "Continuous Fermentation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-036",
    "question": "How does a turbidostat maintain continuous culture at constant biomass density compared to a chemostat?",
    "options": [
      "By maintaining a constant feed pump speed with a chemically limiting nutrient in the feed associated biological component",
      "By holding dissolved oxygen at 0% saturation throughout the run molecular component functional complex associated biological component",
      "By continuously injecting anti-foam agents to precipitate dying cells molecular component molecular component functional complex associated biological component",
      "By utilizing an optical sensor feedback loop that dynamically modulates dilution rate to maintain constant broth turbidity/biomass concentration"
    ],
    "correct": 3,
    "explanation": "In a chemostat, growth rate is constrained by nutrient limitation at a fixed dilution rate. In a turbidostat, nutrients are in excess, and an optical turbidity sensor regulates the fresh medium pump to maintain a set cell density, forcing cells to divide at their maximal uninhibited rate (μ ~ μ_max).",
    "topic": "Continuous Fermentation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-037",
    "question": "In an exponential fed-batch fermentation designed to maintain a constant specific growth rate (μ_set), how must the feed rate F(t) be programmed over time?",
    "options": [
      "F(t) = F_0 * exp(μ_set * t)",
      "F(t) must decrease linearly to prevent substrate accumulation",
      "F(t) = constant (linear volumetric pumping)",
      "F(t) = F_0 / (1 + μ_set * t)"
    ],
    "correct": 0,
    "explanation": "Because cell mass increases exponentially (X(t) = X_0 * exp(μ_set * t)), the substrate demand rate to sustain that constant growth rate must also grow exponentially, requiring feed flow F(t) = [(μ_set / Y_X/S + m) * X_0 * V_0 / S_feed] * exp(μ_set * t).",
    "topic": "Fed-Batch Control",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-038",
    "question": "In DO-stat feedback control of high-cell-density fed-batch fermentation, what physical event signals the automated controller to pump a pulse of nutrient feed?",
    "options": [
      "A sudden drop in dissolved oxygen to zero associated biological component",
      "A rapid decrease in bioreactor head-space pressure associated biological component functional complex",
      "An abrupt drop in culture broth temperature associated biological component",
      "A sharp spike in dissolved oxygen caused by cessation of respiration upon carbon substrate depletion"
    ],
    "correct": 3,
    "explanation": "When aerobic cells exhaust their carbon substrate, oxygen consumption halts almost instantly. Because oxygen transfer continues, dissolved oxygen (DO) exhibits a sharp upward spike. The DO-stat algorithm detects this positive slope (+dDO/dt) and immediately triggers substrate addition.",
    "topic": "Fed-Batch Control",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-039",
    "question": "In a pH-stat fed-batch strategy for aerobic bacterial cultures, why does broth pH rise when the limiting carbon source (glucose) is depleted?",
    "options": [
      "Cells undergo rapid autolysis releasing pure sodium hydroxide",
      "Cells consume secreted organic acids or deaminate nitrogen sources",
      "Carbon dioxide solubility drops to absolute zero",
      "Agitation causes degassing of volatile sulfuric acid functional complex"
    ],
    "correct": 1,
    "explanation": "Upon glucose exhaustion, microbes metabolize residual organic acids excreted during overflow metabolism or deaminate amino acids, driving proton uptake and raising the pH. A pH-stat detects this alkaline shift and feeds fresh acidic glucose medium.",
    "topic": "Fed-Batch Control",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-040",
    "question": "What classical chemical engineering equation is used to calculate the frictional fluid pressure drop across a packed-bed immobilized enzyme or cell reactor?",
    "options": [
      "Michaelis-Menten equation",
      "Arrhenius equation",
      "Ergun equation",
      "Henderson-Hasselbalch equation"
    ],
    "correct": 2,
    "explanation": "The Ergun equation combines laminar viscous losses (Blake-Kozeny) and turbulent kinetic energy losses (Burke-Plummer) to model pressure drop (ΔP/L) across packed beds of solid beads as a function of fluid velocity, bed void fraction (ε), and particle diameter.",
    "topic": "Immobilized Bioreactors",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-041",
    "question": "For stable operation of a fluidized-bed bioreactor with immobilized biocatalyst beads, what condition must the upward superficial liquid velocity (u_s) satisfy?",
    "options": [
      "u_s must be less than the minimum fluidization velocity (u_s < u_mf)",
      "u_s must exceed the speed of sound in the liquid medium",
      "u_mf < u_s < u_t",
      "u_s must equal zero (static liquid condition)"
    ],
    "correct": 2,
    "explanation": "If u_s < u_mf, the bed remains packed (unexpanded). If u_s > u_t (terminal settling velocity of the particles), the biocatalyst beads are carried out of the vessel (elutriation). Stable fluidization requires u_mf < u_s < u_t.",
    "topic": "Immobilized Bioreactors",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-042",
    "question": "In bubble column bioreactors, how is gas holdup (ε_g) defined?",
    "options": [
      "The volume fraction of the gas-liquid dispersion occupied by gas bubbles )",
      "The time required for an air bubble to travel from sparger to liquid surface",
      "The ratio of sparger hole diameter to vessel diameter",
      "The mass of gas dissolved per liter of liquid broth"
    ],
    "correct": 0,
    "explanation": "Gas holdup ε_g = (H_disp - H_0) / H_disp = V_gas / V_total represents the volume fraction occupied by gas bubbles in the two-phase broth, directly determining the interfacial surface area available for mass transfer (a = 6 * ε_g / d_b).",
    "topic": "Bioreactor Types",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-043",
    "question": "In perfusion cell culture for high-density monoclonal antibody production, how does an Alternating Tangential Flow (ATF) system mitigate membrane fouling?",
    "options": [
      "By applying high-frequency electric arcs across ceramic membranes associated biological component",
      "By boiling the filter membrane every 10 minutes associated biological component",
      "By adding concentrated hydrochloric acid directly into the retentate stream associated biological component",
      "By utilizing a diaphragm pump that continuously reverses flow back and forth across hollow-fiber membrane lumens"
    ],
    "correct": 3,
    "explanation": "An ATF system utilizes a pneumatically actuated diaphragm pump to draw cell broth back and forth through hollow fiber filter lumens. The alternating forward and reverse flow creates a dynamic hydrodynamic rinsing effect that continuously clears the membrane cake layer.",
    "topic": "Perfusion Bioreactors",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-044",
    "question": "How does acoustic wave separation (acoustic focusing) achieve cell retention in perfusion mammalian bioprocessing without physical membrane filters?",
    "options": [
      "By vibrating the entire bioreactor vessel at 100 kHz to induce cavitation",
      "By using ultrasonic standing waves that exert acoustic radiation forces",
      "By using sound waves to burst gas bubbles before they reach cells",
      "By acoustic lysis of all non-producing host cells"
    ],
    "correct": 1,
    "explanation": "Acoustic wave separators establish high-frequency standing ultrasonic waves across a flow channel. Cells experience acoustic radiation forces that push them toward nodal planes; the resulting cellular aggregates rapidly sediment back into the bioreactor under gravity, leaving a clarified harvest stream.",
    "topic": "Perfusion Bioreactors",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-045",
    "question": "What is the primary thermodynamic and transport limitation encountered during large-scale Solid-State Fermentation (SSF)?",
    "options": [
      "Excessive foaming due to high dissolved oxygen associated biological component",
      "Rapid hydrodynamic shear damage caused by high-speed turbine impellers associated biological component",
      "Inability of filamentous fungi to colonize porous grain particles associated biological component",
      "Poor dissipation of metabolic heat and moisture loss across the static solid substrate bed"
    ],
    "correct": 3,
    "explanation": "Because solid-state fermentation lacks a continuous bulk liquid phase and operates at low water content, thermal conductivity is low. Large amounts of metabolic heat generated by fungal growth accumulate in the bed, causing lethal temperature spikes and uneven drying unless forced evaporative cooling is applied.",
    "topic": "Solid-State Fermentation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-046",
    "question": "In single-use wave-mixed rocker bioreactors (e.g., Wave Bioreactor), how is fluid oxygenation achieved?",
    "options": [
      "A central mechanical marine impeller rotating at 1000 rpm associated biological component",
      "A rocking platform that induces a wave motion in a partially filled disposable bag",
      "Ultrasonic nebulization of sterile growth media associated biological component",
      "Submerged porous spargers generating micro-cavitation bubbles associated biological component"
    ],
    "correct": 1,
    "explanation": "Wave bioreactors place a pre-sterilized bag (inflated with gas and ~50% filled with liquid) on a rocking platform. The back-and-forth wave motion continuously sweeps fluid across the headspace, facilitating gentle surface gas transfer without submerged sparging bubbles or mechanical impellers.",
    "topic": "Single-Use Bioreactors",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-047",
    "question": "In single-use biomanufacturing, which chemical compound originating from gamma-irradiated polyethylene film antioxidants was identified as a potent inhibitor of CHO cell growth?",
    "options": [
      "Polyethylene glycol 400",
      "Sodium dodecyl sulfate (SDS)",
      "Bis phosphate",
      "Glacial acetic acid"
    ],
    "correct": 2,
    "explanation": "bDtBPP is a breakdown degradation product of the antioxidant Irgafos 168 formed during gamma irradiation of multilayer single-use plastic films. When it leaches into culture media, even trace concentrations (<1 mg/L) severely impair mammalian cell growth and viability.",
    "topic": "Single-Use Bioreactors",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-048",
    "question": "Why is it mathematically impossible to maintain BOTH constant power per unit volume (P/V) AND constant mixing time (θ_m) simultaneously upon scaling up a stirred bioreactor?",
    "options": [
      "Because P/V scales with N^3 * D_i^2",
      "Because the Reynolds number must remain laminar during scale-up",
      "Because gas solubility decreases exponentially with vessel diameter",
      "Because water density changes dramatically at higher scales"
    ],
    "correct": 0,
    "explanation": "In turbulent mixing, P/V ~ N^3 * D_i^2 and θ_m ~ 1/N. To keep mixing time constant upon increasing impeller diameter D_i, N must remain constant, which causes P/V to increase with D_i^2, requiring astronomically high motor power and causing severe heat generation. Therefore, mixing time inevitably increases upon scale-up under constant P/V.",
    "topic": "Scale-Up Principles",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-049",
    "question": "When scaling up an industrial fermentation based on maintaining constant impeller tip speed (v_tip = π * N * D_i), what is the primary engineering objective?",
    "options": [
      "Ensuring identical volumetric mass transfer coefficient (kLa) at all scales associated biological component",
      "Preventing excessive maximum shear stress and shear-induced damage to fragile mycelia or mammalian cells",
      "Holding blending mixing time strictly constant associated biological component",
      "Guaranteeing identical electrical energy consumption per liter associated biological component"
    ],
    "correct": 1,
    "explanation": "The maximum shear stress in a stirred tank occurs near the impeller blade tips and correlates directly with tip speed (v_tip = π * N * D_i). Holding v_tip constant prevents localized shear from exceeding the mechanical tolerance threshold of shear-sensitive organisms.",
    "topic": "Scale-Up Principles",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-050",
    "question": "What is the primary function of a two-compartment scale-down reactor (e.g., stirred-tank connected to a plug-flow pipe loop)?",
    "options": [
      "To achieve higher product yields than the production-scale vessel associated biological component associated biological component",
      "To sterilize media continuously without steam consumption associated biological component functional complex associated biological component in macromolecular assemblies",
      "To mimic the spatial nutrient, pH, and dissolved oxygen concentration gradients experienced by microbes circulating in large industrial bioreactors",
      "To measure exact viscosity changes of the harvest stream associated biological component associated biological component"
    ],
    "correct": 2,
    "explanation": "In 100,000-L industrial fermentors, imperfect mixing creates localized zones of glucose excess near feed ports and severe oxygen depletion far from spargers. Two-compartment scale-down models physically simulate these cyclical micro-environmental fluctuations in the laboratory.",
    "topic": "Scale-Down Modeling",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-051",
    "question": "Thermal death of bacterial endospores during thermal sterilization follows first-order kinetics: dN/dt = -k_d * N. What is the Decimal Reduction Time (D-value)?",
    "options": [
      "The time required at a given temperature to reduce the viable spore population by 90%",
      "The time required to kill exactly 10 individual spores associated biological component",
      "The total duration of the cooling phase in an autoclave associated biological component",
      "The temperature increase required to double the death rate constant associated biological component"
    ],
    "correct": 0,
    "explanation": "The D-value is the exposure time at a constant temperature needed to achieve a 10-fold (90% or 1 log10) decrease in microbial population: log10(N0 / N) = t / D, meaning D = ln(10) / k_d = 2.303 / k_d.",
    "topic": "Sterilization Kinetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-052",
    "question": "In thermal sterilization design, what does the Del factor (Nabla factor, ∇ = ln(N_0 / N_t)) quantify?",
    "options": [
      "The fractional survival of heat-labile vitamins in the broth associated biological component associated biological component",
      "The ratio of latent heat of vaporization to sensible heat of water associated biological component associated biological component",
      "The thermal expansion coefficient of the bioreactor stainless steel wall associated biological component associated biological component",
      "The overall design sterilization criterion representing the natural log ratio of initial spore load to acceptable final contamination risk"
    ],
    "correct": 3,
    "explanation": "The Del factor ∇ = integral(k_d * dt) = ln(N_0 / N_t) measures the total lethal thermal dose delivered. For example, sterilizing 10^4 liters containing 10^6 spores/mL (N0 = 10^13) to an acceptable failure risk of 1 in 1000 batches (Nt = 10^-3) requires ∇ = ln(10^16) = 36.8.",
    "topic": "Sterilization Kinetics",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-053",
    "question": "Why does continuous High-Temperature Short-Time (HTST) sterilization result in superior nutrient retention compared to batch sterilization in the bioreactor vessel?",
    "options": [
      "Bacterial endospore thermal destruction has a much higher activation energy than nutrient thermal degradation reactions",
      "HTST sterilization does not use thermal energy molecular component functional complex associated biological component",
      "Nutrients do not degrade at temperatures above 130°C molecular component molecular component functional complex in macromolecular assemblies",
      "Spore killing is zero-order whereas nutrient destruction is second-order associated biological component"
    ],
    "correct": 0,
    "explanation": "Because spore inactivation has a much steeper temperature dependence (higher Arrhenius activation energy, 280-350 kJ/mol) than chemical degradation of vitamins/sugars (80-120 kJ/mol), operating at elevated temperatures (140°C) for short durations (seconds) maximizes spore death while minimizing nutrient destruction.",
    "topic": "Sterilization",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-054",
    "question": "What fundamental physical equation governs the Bubble Point test for non-destructive integrity testing of sterilizing-grade 0.22 μm membrane filters?",
    "options": [
      "Navier-Stokes equation",
      "Michaelis-Menten equation",
      "Bernoulli equation",
      "Young-Laplace equation"
    ],
    "correct": 3,
    "explanation": "The bubble point test measures the gas pressure required to overcome capillary forces and displace wetting liquid from the largest membrane pore. By the Young-Laplace relation (ΔP = 4*γ*cos(θ)/d), the bubble point pressure is inversely proportional to the maximum pore diameter d.",
    "topic": "Sterilization & Filtration",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-055",
    "question": "In a validated biopharmaceutical Clean-In-Place (CIP) cycle, what is the primary role of the hot sodium hydroxide (0.5 - 1.0 M NaOH, 60-80°C) wash step?",
    "options": [
      "Passivating the stainless steel surface with a protective oxide layer associated biological component",
      "Hydrolyzing proteins, saponifying fats and lipids, and inactivating endotoxins and vegetative microbes",
      "Dissolving calcium and magnesium mineral scale deposits associated biological component",
      "Adjusting conductivity to zero associated biological component"
    ],
    "correct": 1,
    "explanation": "Hot caustic solution (NaOH) is the primary chemical cleaning agent in bioprocessing: it saponifies hydrophobic lipids into soluble soaps, hydrolyzes proteinaceous soil deposits through peptide bond cleavage, and depyrogenates endotoxins.",
    "topic": "CIP & Sanitation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-056",
    "question": "In cell broth conditioning prior to harvest, what is the fundamental mechanistic difference between coagulation and flocculation?",
    "options": [
      "Coagulation requires boiling, whereas flocculation requires freezing",
      "Coagulation applies only to dissolved proteins, whereas flocculation applies only to mineral salts",
      "Coagulation destabilizes colloid surface charges by compressing the electrical double layer",
      "There is no difference; they are identical chemical synonyms"
    ],
    "correct": 2,
    "explanation": "Coagulation involves neutralising negative surface charges (lowering zeta potential toward 0 mV) using multivalent counter-ions (e.g., Al3+, Fe3+, poly-DADMAC) to eliminate electrostatic repulsion. Flocculation utilizes long-chain polymers to physically bridge destabilized particles into large settling flocs.",
    "topic": "Pre-treatment & Flocculation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-057",
    "question": "According to Ambler's Sigma Theory (Σ-concept) for industrial centrifuges, what does the Sigma factor (Σ) physically represent?",
    "options": [
      "The rotational speed of the centrifuge bowl in radians per second associated biological component associated biological component",
      "The centrifugal G-force at the outer bowl rim associated biological component associated biological component",
      "The equivalent clarifying surface area of a simple gravity settling basin possessing the same separation capacity as the centrifuge",
      "The total volume of wet cell paste packed inside the bowl molecular component functional complex associated biological component in macromolecular assemblies"
    ],
    "correct": 2,
    "explanation": "Ambler's Σ parameter has units of area (m^2) and characterizes centrifuge clarifying capability independently of the process fluid. It allows direct scale-up between different centrifuge designs: throughput Q = 2 * v_g * Σ, where v_g is terminal settling velocity under gravity.",
    "topic": "Centrifugation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-058",
    "question": "Why do disk-stack centrifuges provide vastly superior throughput and clarification efficiency for cell cultures compared to simple tubular-bowl centrifuges?",
    "options": [
      "They contain closely spaced conical disks that divide fluid into numerous thin laminar layers",
      "They utilize magnetic fields to separate biomass from broth associated biological component",
      "They eliminate centrifugal acceleration in favor of ultrasonic waves associated biological component",
      "They operate at temperatures near absolute zero associated biological component"
    ],
    "correct": 0,
    "explanation": "The stack of conical disks spaced 0.5 to 2 mm apart splits incoming broth into multiple parallel streams. Particles only have to settle across the millimeter gap between adjacent disks before sliding down into the solids collection space, drastically cutting settling time.",
    "topic": "Centrifugation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-059",
    "question": "When harvesting highly viscous filamentous fungal fermentations (e.g., Aspergillus niger or Streptomyces) on a Rotary Vacuum Drum Filter (RVDF), what pre-coat material is standardly applied?",
    "options": [
      "Polyacrylamide gel",
      "Activated charcoal",
      "Granulated sucrose functional complex",
      "Diatomaceous earth"
    ],
    "correct": 3,
    "explanation": "Diatomaceous earth forms an incompressible, highly porous pre-coat layer (several inches thick) on the drum. An advancing doctor blade continually shaves off a microscopic layer of pre-coat along with the trapped mycelial cake, preventing filter blinding.",
    "topic": "Filtration & Clarification",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-060",
    "question": "Which combination of physical phenomena is primarily responsible for cell lysis in a high-pressure valve homogenizer (e.g., Manton-Gaulin)?",
    "options": [
      "Thermal denaturation and boiling at 150°C associated biological component associated biological component",
      "Cavitation, rapid pressure drop, intense elongational shear, and high-velocity impact against an impingement ring",
      "Electrochemical oxidation by high-voltage sparks associated biological component associated biological component",
      "Enzymatic hydrolysis of peptide bonds associated biological component functional complex associated biological component"
    ],
    "correct": 1,
    "explanation": "Broth pressurized up to 1000-1500 bar is forced through a narrow adjustable valve seat. The abrupt velocity spike causes an intense drop in local pressure below fluid vapor pressure (cavitation), followed by violent bubble collapse, shear stresses, and high-speed impact against the impact ring.",
    "topic": "Cell Disruption",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-061",
    "question": "In industrial agitator bead mills (e.g., Dyno-Mill) used for disrupting tough yeast or microalgal cell walls, what factor exerts the greatest influence on disruption efficiency?",
    "options": [
      "pH of the cooling water jacket",
      "Ambient atmospheric pressure in the room",
      "Color of the grinding chamber lining",
      "Agitator tip speed"
    ],
    "correct": 3,
    "explanation": "Disruption in bead mills occurs via mechanical shear and crushing between rapidly colliding grinding beads (glass or zirconium silicate/yttria). Disruption rate increases steeply with impeller tip speed, high bead volumetric filling (80-85%), and bead diameter matched to cell size.",
    "topic": "Cell Disruption",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-062",
    "question": "Which enzymatic cocktail is specifically required to gently lyse the rigid outer glucan and mannoprotein cell wall layers of Saccharomyces cerevisiae to produce viable sphaeroplasts?",
    "options": [
      "Lysozyme and EDTA",
      "Zymolyase",
      "Proteinase K in 1% SDS",
      "Cellulase and pectinase"
    ],
    "correct": 1,
    "explanation": "Yeast cell walls consist of an outer mannoprotein layer anchored to a dense inner network of β-1,3-glucan and chitin. Zymolyase (from Arthrobacter luteus) contains β-1,3-glucan laminaripentaohydrolase and protease, digesting the glucan framework.",
    "topic": "Cell Disruption",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-063",
    "question": "In Aqueous Two-Phase Extraction (ATPE) using a PEG-Dextran or PEG-Phosphate system, how is the partition coefficient (K) of a target biomolecule defined?",
    "options": [
      "K = Volume of top phase / Volume of bottom phase associated biological component",
      "K = Total target mass / Total feed volume associated biological component",
      "K = Concentration of target in top phase / Concentration of target in bottom phase",
      "K = Ionic strength of bottom phase * Density of top phase molecular component functional complex"
    ],
    "correct": 2,
    "explanation": "The partition coefficient K = C_top / C_bottom quantifies thermodynamic equilibrium partitioning. Hydrophobic proteins generally partition into the PEG-rich upper phase (K > 1), whereas hydrophilic or heavily charged biomolecules partition into the denser salt or dextran lower phase (K < 1).",
    "topic": "Liquid-Liquid Extraction",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-064",
    "question": "According to the Cohn equation for protein salting-out (ln S = β - K_s * I), why does high ammonium sulfate concentration cause selective protein precipitation?",
    "options": [
      "High ionic strength ions sequester bulk water molecules",
      "Ammonium sulfate directly denatures the polypeptide backbone",
      "Sulfate ions covalently bind to lysine residues",
      "The salt lowers solution temperature below the freezing point of proteins"
    ],
    "correct": 0,
    "explanation": "Kosmotropic salts like ammonium sulfate order water structure and exhibit high surface tension increments. At high ionic strength (I), water molecules preferentially hydrate the salt ions, stripping hydration water from protein surfaces and driving hydrophobic patch association to precipitate proteins natively.",
    "topic": "Precipitation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-065",
    "question": "Why do proteins display their minimum aqueous solubility at their isoelectric point (pI)?",
    "options": [
      "Their primary structure hydrolyzes into individual amino acids at the pI",
      "Net electrostatic charge on the protein surface is zero",
      "The pI corresponds to complete denaturation and unfolding of the tertiary structure",
      "All disulfide bonds break spontaneously at the pI"
    ],
    "correct": 1,
    "explanation": "At pH = pI, the positive and negative charges on the protein surface exactly balance (net charge = 0). With no net repulsive charge between adjacent protein molecules, dipole interactions and attractive hydrophobic forces drive aggregation and precipitation.",
    "topic": "Precipitation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-066",
    "question": "In preparative liquid chromatography, what mathematical value of chromatographic resolution (R_s = 2 * (t_R2 - t_R1) / (w_1 + w_2)) denotes complete baseline separation of two adjacent Gaussian peaks?",
    "options": [
      "R_s = 0.5",
      "R_s = 1.0",
      "R_s ≥ 1.5",
      "R_s = 0.0 functional complex"
    ],
    "correct": 2,
    "explanation": "For two Gaussian peaks of equal size, R_s = 1.0 corresponds to approximately 4σ peak separation with ~2% peak overlap. A resolution of R_s ≥ 1.5 corresponds to 6σ baseline separation, ensuring >99.7% purity.",
    "topic": "Chromatography Principles",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-067",
    "question": "In the Van Deemter equation for column chromatographic efficiency (HETP = A + B / u + C * u), what does term 'C' physically represent?",
    "options": [
      "Resistance to mass transfer of solute between the stationary phase and mobile phase",
      "Eddy diffusion caused by column packing non-uniformity associated biological component",
      "Longitudinal molecular diffusion of solute along the mobile phase axis associated biological component",
      "Total column void volume associated biological component"
    ],
    "correct": 0,
    "explanation": "In HETP = A + B/u + C*u, A is eddy diffusion, B/u represents longitudinal axial diffusion (dominant at low linear velocities u), and C*u represents the mass transfer resistance in stationary and mobile phases (dominant at high velocities u).",
    "topic": "Chromatography Principles",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-068",
    "question": "What is the primary capture mechanism and standard elution condition for monoclonal antibodies (mAbs) on a Protein A affinity chromatography column?",
    "options": [
      "Binding to the Fab variable fragment at pH 2.0, followed by elution with 2 M NaCl",
      "Size exclusion separation based on hydrodynamic molecular radius functional complex in macromolecular assemblies",
      "Covalent disulfide bond formation at pH 8.5, followed by DTT reduction",
      "Binding to the Fc domain of IgG at neutral pH , followed by elution via acidic pH step"
    ],
    "correct": 3,
    "explanation": "Staphylococcal Protein A (native or engineered recombinant) binds with high affinity to the CH2-CH3 interdomain region of the IgG Fc fragment via hydrophobic interactions and hydrogen bonds at physiological pH; protonating histidine residues at low pH (3.0-3.8) creates electrostatic repulsion that elutes the antibody.",
    "topic": "Affinity Chromatography",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-069",
    "question": "Why is residual leached Protein A ligand considered a Critical Quality Attribute (CQA) that must be rigorously quantified and cleared from biotherapeutic mAb products?",
    "options": [
      "It is a bacterial protein that can trigger severe immunogenicity",
      "It covalently degrades human insulin",
      "It acts as a potent antibiotic that kills therapeutic gut bacteria",
      "It alters the visual color of the formulated drug product to yellow"
    ],
    "correct": 0,
    "explanation": "Because Protein A originates from Staphylococcus aureus, trace amounts leached from chromatography resin into the drug substance can provoke immunogenic responses, anti-Protein A antibodies, and unwanted B-cell activation in human patients. Regulatory specifications require leached Protein A levels below 1-10 ppm.",
    "topic": "Quality & Regulatory",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-070",
    "question": "In monoclonal antibody downstream purification, why is Anion Exchange Chromatography (AEX) predominantly operated in 'flow-through' mode rather than 'bind-and-elute' mode?",
    "options": [
      "Because AEX resins irreversibly destroy immunoglobulin structure upon binding within cellular metabolic pathways",
      "Because flow-through mode eliminates the need for any chromatography buffer analytical instrumentation technique",
      "Because all host cell proteins are completely positively charged at pH 7.5 catalytic macromolecular complex",
      "Because monoclonal antibodies have basic isoelectric points and carry a net positive charge at operating pH"
    ],
    "correct": 3,
    "explanation": "Most therapeutic IgG1 antibodies have high pIs (8-9.5). When loaded at pH 7.0-7.5, the antibody is positively charged and does not bind to positively charged quaternary ammonium (Q) ligands. Impurities such as host cell DNA, endotoxins, acidic host cell proteins, and adventitious viruses have acidic pIs and bind tightly.",
    "topic": "Ion Exchange Chromatography",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-071",
    "question": "Which chromatographic technique is standardly employed to resolve and quantitate monoclonal antibody charge variants (acidic and basic species resulting from deamidation, C-terminal lysine cleavage, and sialylation)?",
    "options": [
      "Immobilized Metal Affinity Chromatography (IMAC)",
      "Cation Exchange Chromatography (CEX)",
      "Dialysis across cellulose membranes",
      "Gel electrophoresis on 1% agarose"
    ],
    "correct": 1,
    "explanation": "High-resolution Cation Exchange Chromatography (CEX) binds positively charged mAbs at acidic to neutral pH (e.g., pH 5.5-6.5). Elution using a shallow salt or pH gradient separates acidic variants (deamidated forms, sialylated glycans) and basic variants (C-terminal lysine retention, proline amidation).",
    "topic": "Ion Exchange Chromatography",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-072",
    "question": "In Hydrophobic Interaction Chromatography (HIC), how are bound proteins eluted from the moderately hydrophobic matrix (e.g., butyl or phenyl ligands)?",
    "options": [
      "By increasing ammonium sulfate concentration to 3 M",
      "By dropping pH to 1.5",
      "By applying a descending salt gradient",
      "By heating the column to 95°C"
    ],
    "correct": 2,
    "explanation": "Proteins bind to HIC matrices in high concentrations of antichaotropic/kosmotropic salts (e.g., 1-2 M ammonium sulfate) that promote hydrophobic interactions. Lowering salt concentration restores hydration shells, weakening hydrophobic association and eluting proteins in order of increasing surface hydrophobicity.",
    "topic": "Hydrophobic Interaction Chromatography",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-073",
    "question": "In Size Exclusion Chromatography (SEC), how does the distribution coefficient (K_d) behave for a colossal viral particle that is completely excluded from all pores of the gel matrix?",
    "options": [
      "K_d = 1.0 and it elutes at total column volume (V_t)",
      "K_d approaches infinity and remains irreversibly bound",
      "K_d = 0.0 and it elutes strictly at the void volume",
      "K_d is negative"
    ],
    "correct": 2,
    "explanation": "In SEC, K_d = (V_e - V_0) / (V_t - V_0). Solutes too large to enter any stationary phase pores are completely excluded; they travel exclusively through the interstitial liquid space, eluting at the void volume V_0 with K_d = 0.",
    "topic": "Size Exclusion Chromatography",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-074",
    "question": "What distinct advantage do Multimodal (Mixed-Mode) chromatography resins (e.g., Capto adhere, Capto MMC) provide over conventional single-mode resins?",
    "options": [
      "They combine multiple interaction mechanisms on a single ligand",
      "They separate proteins based exclusively on radioactive half-life",
      "They only bind inorganic salts, ignoring all proteins",
      "They function without packing into a physical column"
    ],
    "correct": 0,
    "explanation": "Mixed-mode ligands incorporate both ionic charges and aromatic/hydrophobic moieties. This cooperativity allows target proteins or impurities to bind tightly without requiring feed dilution or desalting, operating effectively at high feed conductivities (e.g., post-Protein A pool without dilution).",
    "topic": "Multimodal Chromatography",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-075",
    "question": "In Tangential Flow Ultrafiltration (TFF), what causes the phenomenon known as 'concentration polarization'?",
    "options": [
      "Thermal expansion of the membrane cassette casing",
      "Electrical alignment of dipolar water molecules under high hydraulic pressure",
      "Precipitation of buffer salts on the permeate side of the membrane",
      "Accumulation of retained macromolecules at the upstream membrane surface"
    ],
    "correct": 3,
    "explanation": "Permeate drag carries retained solutes toward the membrane wall faster than Brownian diffusion can transport them back into bulk fluid. The resulting high solute concentration at the membrane surface creates hydraulic resistance and osmotic back-pressure, causing flux to reach a plateau independent of transmembrane pressure (TMP).",
    "topic": "Membrane Separation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-076",
    "question": "In constant-volume diafiltration for formulation buffer exchange, how many diavolumes (N = V_buffer / V_retentate) are theoretically required to remove ≥99% of a fully permeable microsolute (rejection coefficient σ = 0)?",
    "options": [
      "N = 1 diavolume associated biological component",
      "N ≥ 4.6 diavolumes and exp ≈ 0.01)",
      "N = 2.3 diavolumes associated biological component",
      "N = 50 diavolumes associated biological component"
    ],
    "correct": 1,
    "explanation": "For a permeable microsolute with zero membrane rejection (σ = 0), the concentration remaining in retentate during constant-volume diafiltration follows C_t = C_0 * exp(-N). To achieve 99% removal (C_t / C_0 ≤ 0.01): N = -ln(0.01) = 4.605 diavolumes.",
    "topic": "Diafiltration",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-077",
    "question": "What is the primary mechanism by which 20 nm virus-retentive nanofilters (e.g., Planova 20N, Viresolve Pro) clear parvoviruses from therapeutic protein solutions?",
    "options": [
      "Hydrophobic adsorption at 60°C associated biological component associated biological component",
      "Chemical alkylation of viral nucleic acid molecular component functional complex associated biological component in macromolecular assemblies",
      "Enzymatic digestion of the viral capsid associated biological component associated biological component",
      "Size exclusion, physically retaining 18-26 nm viral particles while allowing 150 kDa monomeric antibodies to pass through"
    ],
    "correct": 3,
    "explanation": "Viral filtration is a robust, size-exclusion-based mechanism that physically sieves out small non-enveloped parvoviruses (e.g., MVM, 18-26 nm) and larger retroviruses based on strict geometric exclusion, independent of physiochemical buffer conditions.",
    "topic": "Viral Clearance",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-078",
    "question": "In biopharmaceutical manufacturing, what standard operating parameter is used for low-pH viral inactivation of enveloped retroviruses following Protein A chromatography?",
    "options": [
      "Incubation at pH 1.0 for 24 hours at 4°C associated biological component",
      "Incubation at pH 3.5 to 3.8 for 30 to 60 minutes at 15-25°C",
      "Incubation at pH 7.0 under 50 bar pressure associated biological component",
      "Incubation at pH 8.5 in the presence of 1 M urea"
    ],
    "correct": 1,
    "explanation": "Low-pH incubation (pH 3.5 - 3.8 for 30-60 min) is a dedicated viral inactivation step for enveloped viruses (e.g., retroviruses). The acidic environment denatures the viral lipid envelope glycoproteins, rendering the virus non-infectious while maintaining mAb stability.",
    "topic": "Viral Clearance",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-079",
    "question": "Why is solvent/detergent (S/D) treatment (e.g., 1% Triton X-100 or Polysorbate-20 with 0.3% Tri-n-butyl phosphate) INEFFECTIVE against viruses like Parvovirus B19 or Hepatitis A?",
    "options": [
      "Because parvoviruses metabolize detergents as carbon sources associated biological component",
      "Because detergents rapidly cross-link viral capsid proteins catalytic macromolecular complex",
      "Because non-enveloped viruses lack a lipid bilayer envelope that can be disrupted by detergents",
      "Because S/D reagents only function at pH 12 associated biological component"
    ],
    "correct": 2,
    "explanation": "Solvent/detergent treatment works exclusively by dissolving the lipid bilayer membrane of enveloped viruses. Non-enveloped viruses possess a rigid proteinaceous capsid without a lipid envelope, rendering them completely refractory to detergent dissolution.",
    "topic": "Viral Clearance",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-080",
    "question": "How is the Log Reduction Value (LRV) defined when assessing viral clearance capacity for downstream purification unit operations?",
    "options": [
      "LRV = log10 - log10",
      "LRV = (Initial virus titer - Final virus titer) / 100",
      "LRV = ln(Total product mass recovery)",
      "LRV = 10^(Initial virus load / Final virus load)"
    ],
    "correct": 0,
    "explanation": "LRV = log10(V_in * C_in) - log10(V_out * C_out). An LRV of 4 means a 10^4-fold (99.99%) reduction in viral load. Dedicated viral clearance unit operations are typically required to demonstrate an LRV ≥ 4.",
    "topic": "Viral Clearance",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-081",
    "question": "During the lyophilization of biopharmaceuticals, what is the critical physical difference between primary drying and secondary drying?",
    "options": [
      "Primary drying is done by boiling at atmospheric pressure, whereas secondary drying uses liquid nitrogen",
      "Primary drying sublimates frozen ice under deep vacuum below the collapse temperature",
      "Primary drying removes salts, whereas secondary drying removes water",
      "Primary drying occurs during product shipping"
    ],
    "correct": 1,
    "explanation": "Primary drying sublimates crystalline ice directly into water vapor at low shelf temperature and reduced chamber vacuum (<0.1 mbar). Secondary drying slowly raises shelf temperature (20-30°C) to desorb residual moisture bound to the vitrified cake, achieving <1-2% residual water.",
    "topic": "Lyophilization & Formulation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-082",
    "question": "Why are non-reducing disaccharides like trehalose and sucrose standardly selected as lyoprotectants for freeze-dried protein therapeutics?",
    "options": [
      "Rapidly crystallize into abrasive needle-shaped lattices inside vials",
      "Readily undergo Maillard browning degradation reactions with primary amines",
      "Form amorphous glass and satisfy hydrogen bonds without Maillard browning",
      "Drastically lower formulation osmolarity and tonicity down to near zero"
    ],
    "correct": 2,
    "explanation": "Sucrose and trehalose are non-reducing sugars (lacking free aldehyde groups, avoiding Maillard degradation with protein lysines). They form an amorphous glassy matrix during freezing, preserving native protein hydrogen bonding via the 'water replacement hypothesis'.",
    "topic": "Formulation & Stability",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-083",
    "question": "Why are bacterial endotoxins (lipopolysaccharides, LPS) particularly challenging to separate from recombinant proteins produced in Escherichia coli?",
    "options": [
      "Endotoxins form high-molecular-weight heterogeneous micelles and aggregates that carry net negative charges similar to many proteins and nucleic acids",
      "Endotoxins are identical in molecular weight to human antibodies (150 kDa) associated biological component associated biological component",
      "Endotoxins are destroyed by standard autoclaving associated biological component functional complex associated biological component in macromolecular assemblies",
      "Endotoxins covalently bind to all chromatography resins analytical instrumentation technique analytical instrumentation technique"
    ],
    "correct": 0,
    "explanation": "LPS molecules possess hydrophobic lipid A tails and phosphorylated polysaccharide cores. In aqueous solutions, they self-assemble into supramolecular micelles/vesicles (20 kDa to >1 MDa). Their net negative charge causes them to co-purify with acidic proteins and bind anion exchange resins.",
    "topic": "Endotoxin Clearance",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-084",
    "question": "In the Limulus Amebocyte Lysate (LAL) chromogenic assay for bacterial endotoxin detection, what enzyme cascade triggers the colorimetric signal?",
    "options": [
      "Direct proteolytic cleavage of bovine serum albumin by lysozyme associated biological component associated biological component",
      "Dephosphorylation of p-nitrophenyl phosphate by alkaline phosphatase associated biological component associated biological component",
      "Oxidation of luminol by peroxidase in the presence of ATP associated biological component functional complex associated biological component in macromolecular assemblies",
      "Endotoxin activates Factor C, which activates Factor B, activating the proclotting enzyme into clotting enzyme to cleave a chromogenic p-nitroaniline substrate"
    ],
    "correct": 3,
    "explanation": "The LAL cascade is an exquisitely sensitive enzymatic amplification pathway from horseshoe crab blood: trace LPS activates zymogen Factor C -> activates Factor B -> activates proclotting enzyme -> cleaves a synthetic peptide-pNA substrate, releasing yellow p-nitroaniline (405 nm).",
    "topic": "Analytical & QC",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-085",
    "question": "In Process Analytical Technology (PAT), what optical principle allows in-line Raman spectroscopy to monitor glucose, lactate, and viable cell density simultaneously in a bioreactor?",
    "options": [
      "Inelastic scattering of monochromatic laser light interacting with molecular bond vibrational energy levels",
      "Measurement of optical refractive index changes using white light prisms associated biological component",
      "Absorption of radio frequency pulses by atomic nuclei in magnetic fields associated biological component",
      "Direct detection of radioactive beta-decay particles associated biological component"
    ],
    "correct": 0,
    "explanation": "Raman spectroscopy directs narrow-band laser light through an optical probe in the vessel wall. Inelastic Raman scattering measures vibrational and rotational transitions of chemical bonds (C-H, C-C, C-O), generating unique, overlapping spectra deconvoluted via chemometric PLS models.",
    "topic": "PAT & Monitoring",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-086",
    "question": "What is the operational operating mechanism of modern optical dissolved oxygen (DO) sensors used in bioprocess vessels?",
    "options": [
      "Measurement of electrochemical current generated by reduction of O2 at a gold cathode (Clark cell) associated biological component",
      "Direct measurement of electrolyte pH change upon O2 absorption associated biological component functional complex in macromolecular assemblies",
      "Piezoresistive deflection of a silicon diaphragm by oxygen gas bubbles associated biological component",
      "Fluorescence lifetime quenching of an excited ruthenium or platinum-porphyrin complex immobilized in a gas-permeable sensing cap by molecular oxygen"
    ],
    "correct": 3,
    "explanation": "Optical DO sensors shine blue light onto a fluorophore (e.g., ruthenium complex). Ground-state triplet O2 collides with the excited fluorophore, quenching fluorescence lifetime and intensity in direct inverse proportion to oxygen partial pressure (Stern-Volmer kinetics).",
    "topic": "Bioreactor Instrumentation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-087",
    "question": "What is the Carbon Evolution Rate (CER) in bioreactor off-gas analysis, and how does it relate to Respiratory Quotient (RQ)?",
    "options": [
      "CER is the rate of carbon feed pumping divided by agitation power",
      "CER is the volumetric rate of CO2 production by the culture",
      "CER is the percentage of total carbon converted into cell ash",
      "CER equals OUR multiplied by the Faraday constant"
    ],
    "correct": 1,
    "explanation": "CER = (F_g / V_L) * [y_CO2,out * (inert factor) - y_CO2,in]. Dividing volumetric Carbon Evolution Rate by volumetric Oxygen Uptake Rate gives the dimensionless Respiratory Quotient: RQ = CER / OUR.",
    "topic": "Off-Gas Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-088",
    "question": "In the Quality by Design (QbD) paradigm (ICH Q8), what is the formal definition of the 'Design Space'?",
    "options": [
      "The physical square footage of the cGMP cleanroom manufacturing floor associated biological component associated biological component",
      "The temperature operating range of the autoclaving autoclave unit associated biological component associated biological component",
      "The multidimensional combination and interaction of input variables and process parameters demonstrated to provide assurance of product quality",
      "The mechanical blueprint of the bioreactor impeller shaft associated biological component associated biological component"
    ],
    "correct": 2,
    "explanation": "Per ICH Q8(R2), Design Space is the multidimensional combination and interaction of input variables (material attributes) and Critical Process Parameters (CPPs) that have been demonstrated to provide assurance of quality. Working within the design space is not considered a change.",
    "topic": "QbD & Validation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-089",
    "question": "Which product attribute of a therapeutic monoclonal antibody is classified as a Critical Quality Attribute (CQA) due to its direct impact on Antibody-Dependent Cellular Cytotoxicity (ADCC)?",
    "options": [
      "Concentration of sodium chloride in formulation buffer",
      "Color of the stainless steel holding tank functional complex",
      "Core afucosylation of the Asn297 N-linked complex glycan",
      "Total nitrogen content of the secondary packaging carton"
    ],
    "correct": 2,
    "explanation": "Afucosylation (removal of core fucose from the Asn-297 Fc N-glycan) increases antibody binding affinity to FcγRIIIa receptors on natural killer (NK) cells by up to 50-fold, dramatically enhancing ADCC effector function. It is a strictly controlled CQA.",
    "topic": "Quality & Regulatory",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-090",
    "question": "What is the Crabtree effect observed in baker's yeast (Saccharomyces cerevisiae) fermentations?",
    "options": [
      "The onset of aerobic alcoholic fermentation and ethanol excretion when glucose concentration exceeds a threshold",
      "Spontaneous lysis of yeast cells when exposed to mechanical shear associated biological component",
      "Inability of yeast to metabolize ammonium ions in the presence of oxygen associated biological component",
      "Complete repression of growth in the presence of galactose associated biological component functional complex in macromolecular assemblies"
    ],
    "correct": 0,
    "explanation": "The Crabtree effect (glucose repression of respiration) occurs when glycolytic flux exceeds the respiratory capacity of mitochondria. Even with saturated dissolved oxygen, excess glucose (>0.1-0.15 g/L) represses respiratory enzymes and channels pyruvate to acetaldehyde and ethanol.",
    "topic": "Microbial Physiology",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-091",
    "question": "In high-cell-density Escherichia coli fermentations, what biochemical pathway is responsible for toxic acetate overflow when glucose uptake exceeds respiratory capacity?",
    "options": [
      "Arginine deiminase pathway cellular biochemical pathway",
      "Malate-aspartate shuttle associated biological component",
      "Entner-Doudoroff pathway cellular biochemical pathway",
      "Phosphotransacetylase - Acetate kinase pathway"
    ],
    "correct": 3,
    "explanation": "When flux through glycolysis generates acetyl-CoA faster than it can enter the TCA cycle or be oxidized by respiration, excess acetyl-CoA is converted to acetyl-phosphate by phosphotransacetylase (Pta) and subsequently to acetate by acetate kinase (AckA), producing ATP but acidifying broth and retarding growth.",
    "topic": "Microbial Physiology",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-092",
    "question": "What type of microcarriers are typically utilized in stirred tank culture to cultivate anchorage-dependent cells (such as Vero or stem cells) at industrial scale?",
    "options": [
      "Square stainless steel sheets measuring 1 meter on each side associated biological component associated biological component",
      "Solid, microporous, or macroporous spherical beads made of cross-linked dextran, glass, or gelatin providing large surface-to-volume ratio",
      "Silicone oil emulsions that dissolve inside cell membranes molecular component functional complex associated biological component in macromolecular assemblies",
      "Nanoparticles (<10 nm) that are endocytosed by cells associated biological component associated biological component"
    ],
    "correct": 1,
    "explanation": "Anchorage-dependent mammalian cells require a solid matrix to adhere, spread, and proliferate. Microcarriers (100-300 μm diameter beads) provide up to 5000-8000 cm^2 of attachment surface area per liter of culture volume, enabling suspended growth in conventional stirred-tank bioreactors.",
    "topic": "Mammalian Cell Culture",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-093",
    "question": "In an immobilized enzyme packed-bed reactor, what does an internal effectiveness factor (η) significantly less than 1 (η << 1) indicate?",
    "options": [
      "Complete absence of any immobilized enzyme in the reactor catalytic macromolecular complex catalytic macromolecular complex",
      "The reaction is entirely zero-order and independent of substrate diffusion associated biological component associated biological component",
      "The reactor is operating in reverse thermodynamic equilibrium molecular component functional complex associated biological component in macromolecular assemblies",
      "Severe internal pore diffusion resistance where substrate cannot diffuse into biocatalyst pores fast enough relative to enzymatic reaction rate"
    ],
    "correct": 3,
    "explanation": "The effectiveness factor η is the ratio of observed reaction rate to the hypothetical rate if the entire pellet interior were exposed to bulk substrate concentration. When pore diffusion is slow relative to reaction speed (large Thiele modulus Φ > 3), substrate is depleted near the pellet surface, resulting in η < 1.",
    "topic": "Immobilized Bioreactors",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-094",
    "question": "Why do standard industrial aerobic stirred fermentors typically have a height-to-diameter aspect ratio (H / T) of 2:1 to 3:1 rather than a squat 1:1 ratio?",
    "options": [
      "To make the vessel fit on narrow railway cars",
      "Taller liquid height increases gas bubble contact time",
      "Because tall vessels eliminate the need for stainless steel walls",
      "To prevent liquid from touching the top impeller"
    ],
    "correct": 1,
    "explanation": "An aspect ratio of 2:1 to 3:1 provides a longer vertical bubble path (increasing bubble gas residence time) and higher hydrostatic head (which elevates gas partial pressure and saturation solubility C*), boosting oxygen transfer without requiring excessive gas flow.",
    "topic": "Bioreactor Hardware",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-095",
    "question": "What is the defining operational feature of a static (motionless) in-line mixer (e.g., Kenics or Sulzer mixer)?",
    "options": [
      "It mixes fluids purely through boiling and vapor condensation",
      "It uses high-speed rotating blades driven by an external 50 kW motor functional complex",
      "It contains stationary geometric helical or corrugated elements that divide",
      "It requires manual stirring by plant operators"
    ],
    "correct": 2,
    "explanation": "Static mixers have no moving mechanical parts. Fluid pumped through the pipe is repeatedly split, rotated, and folded by stationary internal geometric baffles, achieving rapid blending, emulsification, and pH neutralization with minimal maintenance.",
    "topic": "Mixing & Agitation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-096",
    "question": "What three primary physical mechanisms are responsible for capturing airborne microbes in hydrophobic depth-membrane air filters used for sterile bioreactor venting?",
    "options": [
      "Direct interception, inertial impaction, and Brownian diffusion",
      "Electrostatic repulsion, chemical halogenation, and boiling",
      "Osmotic shock, gravity settling, and cavitation",
      "Centrifugal throwing, vacuum suction, and radiation functional complex"
    ],
    "correct": 0,
    "explanation": "Air filtration through fibrous or porous membranes captures particles via: (1) inertial impaction (large particles cannot follow curved gas streamlines), (2) interception (particles pass within one particle radius of a fiber), and (3) Brownian diffusion (sub-micron particles wander into fibers).",
    "topic": "Air Sterilization",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-097",
    "question": "In downstream membrane microfiltration, why is constant-flux operation generally preferred over constant-pressure operation?",
    "options": [
      "Constant-flux operation requires no feed pumps or pressure sensors",
      "Constant-flux operation maintains controlled drag forces on foulants",
      "Constant-flux operation prevents any permeate from passing through the membrane",
      "Constant-flux guarantees zero electrical power consumption"
    ],
    "correct": 1,
    "explanation": "In constant-pressure filtration, the initial high flux drives rapid particle packing and irreversibly compacts the foulant cake. Constant-flux operation uses variable-speed pumps to hold flux below the critical flux, delaying fouling and facilitating easy cake cleaning.",
    "topic": "Membrane Separation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-098",
    "question": "How does reaction bio-calorimetry monitor cellular growth and metabolic state in real time during a fermentation?",
    "options": [
      "By calculating the color changes of the broth via RGB colorimeters",
      "By counting emitted photons from bioluminescent ATP reactions",
      "By measuring the rate of biological heat production",
      "By measuring the mass increase of the vessel on floor load cells"
    ],
    "correct": 2,
    "explanation": "According to Thornton's rule and biochemical thermodynamics, cell catabolism releases heat directly proportional to electron flux and oxygen uptake (~460 kJ/mol O2). Dynamic heat balances on bioreactor cooling jackets provide a continuous, non-invasive readout of real-time metabolic rate.",
    "topic": "PAT & Monitoring",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-099",
    "question": "According to Hermia's pore blocking models for membrane filtration, which mechanism describes the condition where particles smaller than pore diameter deposit along pore walls, gradually narrowing the pore radius?",
    "options": [
      "Standard pore blocking",
      "Complete pore blocking",
      "Intermediate pore blocking",
      "Cake filtration"
    ],
    "correct": 0,
    "explanation": "Hermia classified membrane fouling into four models: Complete blocking (each particle seals a pore entrance), Standard blocking (internal pore constriction as particles coat pore walls), Intermediate blocking (particles can land on either pores or other particles), and Cake filtration (surface cake buildup).",
    "topic": "Membrane Separation",
    "difficulty": "Easy"
  },
  {
    "id": "BPE-100",
    "question": "When refolding recombinant inclusion body proteins expressed in Escherichia coli, why are redox shuffling reagents (such as reduced and oxidized glutathione, GSH / GSSG) added to the refolding buffer?",
    "options": [
      "To permanently prevent any disulfide bonds from forming in the protein",
      "To act as primary nitrogen nutrients for residual bacterial cells",
      "To precipitate host cell nucleic acids out of solution",
      "To promote rapid, reversible disulfide bond breakage and isomerization"
    ],
    "correct": 3,
    "explanation": "Solubilized inclusion bodies contain non-native or scrambled intra- and inter-molecular disulfide bonds. A redox buffer with a defined ratio of reduced (GSH) and oxidized (GSSG) glutathione (typically 5:1 to 10:1) catalyzes iterative thiol-disulfide exchange until the protein reaches its lowest free-energy native conformation.",
    "topic": "Protein Refolding",
    "difficulty": "Easy"
  }
]
};
