/**
 * BioBuddy - Systems Biology Question Bank
 * Exactly 100 MSc Biotechnology Level Questions
 */

window.BIOBUDDY_QUESTION_BANK = window.BIOBUDDY_QUESTION_BANK || {};

window.BIOBUDDY_QUESTION_BANK["systems-biology"] = {
  "subjectId": "systems-biology",
  "subjectName": "Systems Biology",
  "category": "Microbial & Systems",
  "total": 100,
  "questions": [
  {
    "id": "SYS-001",
    "question": "In biological network topologies, scale-free networks exhibit which characteristic degree distribution?",
    "options": [
      "Power-law distribution P(k) ~ k^(-gamma) where few hub nodes possess high connectivity",
      "Poisson distribution with uniform node connectivity across all degrees",
      "Gaussian normal distribution centered around the mean node degree",
      "Exponential distribution with rapid decay preventing hub formation"
    ],
    "correct": 0,
    "explanation": "Scale-free biological networks (protein-protein interactions, metabolic pathways) follow a power-law degree distribution, making them resilient to random node failure but acutely vulnerable to targeted attacks on high-degree hubs.",
    "topic": "Network Topologies",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-002",
    "question": "In Flux Balance Analysis (FBA) of genome-scale metabolic networks, which fundamental mathematical assumption enables linear programming optimization?",
    "options": [
      "Pseudo-steady state where internal metabolite concentrations remain constant (S · v = 0)",
      "Non-linear stochastic fluctuations in substrate diffusion across lipid membranes",
      "Equilibrium binding kinetics obeying unconstrained non-steady Michaelis-Menten dynamics",
      "Constant thermodynamic Gibbs free energy consumption across all coupled enzymatic steps"
    ],
    "correct": 0,
    "explanation": "FBA assumes a pseudo-steady state (S · v = 0, where S is the stoichiometric matrix and v is the flux vector), allowing constraint-based linear programming to optimize an objective function like maximal biomass synthesis.",
    "topic": "Flux Balance Analysis",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-003",
    "question": "Which network motif functions as a sign-sensitive delay element that filters out transient input fluctuations while responding promptly to persistent signals?",
    "options": [
      "Coherent Type-1 Feed-Forward Loop (C1-FFL) with AND-gate logic",
      "Incoherent Type-1 Feed-Forward Loop (I1-FFL) with OR-gate logic",
      "Single-gene negative autoregulatory feedback loop",
      "Positive feedback loop leading to irreversible bistability"
    ],
    "correct": 0,
    "explanation": "A Coherent Type-1 Feed-Forward Loop with AND logic requires both the direct pathway (X->Z) and indirect pathway (X->Y->Z) to activate Z, effectively filtering out transient noise pulses while introducing a sign-sensitive delay for persistent signals.",
    "topic": "Network Motifs",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-004",
    "question": "In Metabolic Control Analysis (MCA), what does the Summation Theorem state regarding Flux Control Coefficients (C_Ei^J) across all enzymes in a pathway?",
    "options": [
      "The sum of all flux control coefficients for a given flux equals 1",
      "The sum of all concentration control coefficients equals 1",
      "The product of all elasticity coefficients equals zero",
      "The rate-limiting enzyme always possesses a flux control coefficient equal to infinity"
    ],
    "correct": 0,
    "explanation": "The Kacser-Burns Summation Theorem states that the sum of the flux control coefficients of all enzymes in a metabolic pathway with respect to a given pathway flux is strictly equal to 1 (Σ C_Ei^J = 1).",
    "topic": "Metabolic Control Analysis",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-005",
    "question": "What is the primary community standard XML-based computer-readable format for representing biological and biochemical reaction network models?",
    "options": [
      "SBML (Systems Biology Markup Language)",
      "FASTA format",
      "BioJSON format",
      "GFF3 (Generic Feature Format)"
    ],
    "correct": 0,
    "explanation": "Systems Biology Markup Language (SBML) is an established XML-based interchange format supported by simulation suites (COPASI, CellDesigner, MATLAB SimBiology) for mathematical modeling of biochemical networks.",
    "topic": "Model Standards",
    "difficulty": "Easy"
  },
  {
    "id": "SYS-006",
    "question": "In the synthetic genetic toggle switch constructed by Gardner, Cantor, and Collins (2000), bistability was achieved using which regulatory architecture?",
    "options": [
      "Two mutually repressing transcriptional repressors that inhibit each other's synthesis",
      "Three mutually inhibitory transcription factors arranged in a cyclic ring",
      "A single positive autoregulatory factor operating under linear degradation",
      "A constitutively active riboswitch coupled to antisense RNA degradation"
    ],
    "correct": 0,
    "explanation": "The Gardner-Cantor-Collins toggle switch relies on mutual transcriptional repression: Repressor 1 inhibits promoter 2, and Repressor 2 inhibits promoter 1, producing two stable steady states switchable by thermal or chemical inducer pulses.",
    "topic": "Synthetic Gene Circuits",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-007",
    "question": "The synthetic 'Repressilator' circuit engineered by Elowitz and Leibler (2000) generates autonomous oscillations through which mechanism?",
    "options": [
      "A cyclic negative feedback loop of three transcriptional repressors (TetR, LacI, and cI)",
      "A positive feedback loop coupled to rapid enzymatic phosphorylation cascade",
      "Two interacting sigma factors competing for core RNA polymerase binding",
      "Circadian clock protein cryptochrome degradation mediated by ubiquitin ligases"
    ],
    "correct": 0,
    "explanation": "The Repressilator consists of a closed negative feedback loop of three repressor genes (LacI represses tetR, TetR represses cI, and cI represses lacI), generating periodic limit-cycle oscillations in bacterial reporter fluorescence.",
    "topic": "Synthetic Oscillators",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-008",
    "question": "In Metabolic Control Analysis, how is the Elasticity Coefficient (ε_S^v) of an isolated enzyme defined?",
    "options": [
      "The fractional change in isolated enzyme reaction rate divided by the fractional change in substrate/effector concentration",
      "The overall change in systemic pathway flux when total enzyme amount is doubled",
      "The ratio of the Km of the enzyme to its catalytic turnover kcat",
      "The thermodynamic Gibbs free energy difference between transition state and substrate"
    ],
    "correct": 0,
    "explanation": "Elasticity (ε_S^v = (∂v/v) / (∂S/S)) is an intrinsic, local kinetic property describing how sensitive an isolated enzyme's rate v is to small perturbations in the concentration of metabolite S, holding all other variables constant.",
    "topic": "Metabolic Control Analysis",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-009",
    "question": "In quantitative metabolic flux determination, why is 13C-Metabolic Flux Analysis (13C-MFA) superior to stoichiometric FBA alone?",
    "options": [
      "It measures isotopic labeling patterns in downstream metabolites to resolve parallel pathways, reversible fluxes, and metabolic cycles",
      "It eliminates the need for mass spectrometry or NMR analytical platforms",
      "It guarantees that all enzymatic reactions proceed irreversibly under standard state conditions",
      "It only operates under non-steady-state batch growth conditions"
    ],
    "correct": 0,
    "explanation": "13C-MFA feeds carbon-13 labeled substrates and measures positional isotopomer/mass isotopomer distributions via GC-MS or NMR, resolving bidirectional fluxes, futile cycles, and split ratios that stoichiometric FBA cannot uniquely determine.",
    "topic": "Isotopic Flux Analysis",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-010",
    "question": "In Incoherent Type-1 Feed-Forward Loops (I1-FFL), what unique operational behavior is characteristically observed?",
    "options": [
      "Pulse generation and non-monotonic response with accelerated transcriptional response time",
      "Irreversible hysteretic switching between binary ON and OFF states",
      "Continuous sustained sinusoids without decay or dampening",
      "Permanent transcriptional gene silencing via promoter hypermethylation"
    ],
    "correct": 0,
    "explanation": "In an I1-FFL, activator X activates target Z directly, but also activates repressor Y which later represses Z. This produces a rapid initial pulse of Z followed by repression, generating a transient peak and dramatically shortening response time.",
    "topic": "Network Motifs",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-011",
    "question": "In Boolean network modeling of genetic regulatory circuits, what mathematical entity represents the long-term stable recurring state or cycle corresponding to a cellular phenotype?",
    "options": [
      "Attractor (point attractor or cyclic attractor)",
      "Nullcline",
      "Eigenvector",
      "Bifurcation manifold"
    ],
    "correct": 0,
    "explanation": "In discrete Boolean networks where nodes are 0 or 1, trajectories deterministically transition through state spaces until converging into 'attractors' (fixed point attractors or cyclic limit cycles), representing stable cellular phenotypes or cell fates.",
    "topic": "Boolean Networks",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-012",
    "question": "What mathematical property characterizes the stoichiometric matrix S of dimensions m × n (m metabolites, n reactions) in genome-scale models?",
    "options": [
      "S is typically sparse, with rows representing metabolites and columns representing reaction fluxes",
      "S is always a dense square matrix whose determinant is strictly positive",
      "S has rows corresponding to reaction velocities and columns corresponding to enzymes",
      "S contains only positive integers denoting forward reaction rate constants"
    ],
    "correct": 0,
    "explanation": "The stoichiometric matrix S has m rows (metabolites) and n columns (reactions). Because most reactions involve only 2-4 metabolites, S is overwhelmingly sparse (>98% zeros), with negative entries for consumed substrates and positive for synthesized products.",
    "topic": "Stoichiometric Modeling",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-013",
    "question": "In synthetic biology, what mathematical concept describes the abrupt qualitative transition of a dynamical system's steady states when a kinetic parameter crosses a critical threshold?",
    "options": [
      "Bifurcation (e.g., saddle-node or Hopf bifurcation)",
      "Michaelis-Menten saturation",
      "Thermodynamic reversibility",
      "Quorum quenching"
    ],
    "correct": 0,
    "explanation": "Bifurcations (such as saddle-node bifurcations generating bistability, or supercritical Hopf bifurcations giving birth to limit-cycle oscillations) represent qualitative topological shifts in system dynamics as parameters vary.",
    "topic": "Dynamical Systems",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-014",
    "question": "What is the primary role of Quorum Sensing circuits (such as the LuxI/LuxR system of Aliivibrio fischeri) in synthetic multicellular engineering?",
    "options": [
      "Coordinating population-density-dependent gene expression via diffusible autoinducer signals (AHLs)",
      "Inducing non-specific bacterial cell lysis under nutrient-rich conditions",
      "Inactivating ribosome translation through riboswitch dimerization",
      "Directly transporting genomic DNA through type IV secretion pili"
    ],
    "correct": 0,
    "explanation": "Quorum sensing systems synthesize acyl-homoserine lactones (AHLs) via synthases (LuxI) that diffuse across cell membranes; at high cell density, intracellular AHL binds receptors (LuxR) to synchronize gene expression across bacterial populations.",
    "topic": "Cell-Cell Communication",
    "difficulty": "Easy"
  },
  {
    "id": "SYS-015",
    "question": "When assessing the modularity of complex biological networks, the modularity score Q quantifies:",
    "options": [
      "The density of edges within communities compared to the expected density of edges placed at random",
      "The absolute number of isolated non-interacting vertices in the network",
      "The shortest path length between the two most distant proteins in a pathway",
      "The ratio of transcription factors to structural metabolic enzymes"
    ],
    "correct": 0,
    "explanation": "Modularity Q (Girvan-Newman algorithm) compares the fraction of network edges falling within delimited modules against the expected fraction if connections were randomly distributed, identifying cohesive functional biochemical modules.",
    "topic": "Network Modularity",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-016",
    "question": "What is the primary computational objective of Flux Variability Analysis (FVA) in genome-scale metabolic modeling?",
    "options": [
      "To calculate the exact time-dependent trajectory of extracellular metabolites",
      "To determine the minimum and maximum possible flux through every individual reaction while maintaining a user-defined fraction of optimal biomass growth",
      "To identify all non-palindromic transcription factor binding motifs",
      "To simulate stochastic Brownian motion of cytosolic enzymes"
    ],
    "correct": 1,
    "explanation": "FVA solves two linear programming problems (minimization and maximization) for each reaction in the network subject to stoichiometric mass balance and the constraint that the objective function (e.g. biomass production) remains at or above a set percentage (e.g. 95% or 100%) of its optimal value.",
    "topic": "Constraint-Based Modeling",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-017",
    "question": "In genome-scale metabolic reconstructions, how are Gene-Protein-Reaction (GPR) associations logically formulated when an active enzyme is composed of a heteromeric multi-subunit complex?",
    "options": [
      "Using boolean OR logic between the subunit genes",
      "Using boolean NOT logic to silence subunit expression",
      "Using boolean AND logic between the subunit genes",
      "Using boolean XOR logic exclusively"
    ],
    "correct": 2,
    "explanation": "Heteromeric complexes requiring all subunits simultaneously for catalytic activity are modeled with boolean AND relationships (e.g., GeneA AND GeneB). Isozymes catalyzing the same reaction independently are modeled with OR relationships (e.g., GeneA OR GeneB).",
    "topic": "Genome-Scale Models",
    "difficulty": "Easy"
  },
  {
    "id": "SYS-018",
    "question": "How does the OptKnock computational bi-level optimization framework design microbial production strains?",
    "options": [
      "By randomly mutating random codons across the genome until productivity rises",
      "By continuously deleting essential ribosomal RNA operons",
      "By simulating fluid flow velocity across the outer bacterial membrane",
      "By identifying gene knockouts that mathematically couple the synthesis of the target chemical directly to maximum biomass formation"
    ],
    "correct": 3,
    "explanation": "OptKnock uses a bi-level mixed-integer linear programming (MILP) formulation where the outer problem optimizes chemical overproduction via gene deletions, while the inner problem simulates the organism optimizing its own growth, thereby ensuring that target synthesis becomes an obligate byproduct of growth.",
    "topic": "Metabolic Engineering & Optimization",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-019",
    "question": "Why does Minimization of Metabolic Adjustment (MOMA) use quadratic programming (QP) rather than linear programming (LP) to predict flux distributions in gene knockout mutants?",
    "options": [
      "To find a mutant flux state that minimizes the Euclidean distance from the unperturbed wild-type flux vector, reflecting suboptimal transient adaptation",
      "Because quadratic equations can be solved without a computer",
      "To ensure all reaction velocities equal zero",
      "Because gene deletions only alter enzyme thermodynamics, not reaction rates"
    ],
    "correct": 0,
    "explanation": "Unlike FBA, which assumes mutants immediately re-optimize for maximal growth, MOMA posits that newly engineered knockout strains initially attempt to maintain fluxes as close as possible to the wild-type state. It minimizes the squared Euclidean distance ||v_wt - v_mut||^2 via quadratic programming.",
    "topic": "Constraint-Based Modeling",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-020",
    "question": "What is the key conceptual difference between Regulatory On/Off Minimization (ROOM) and MOMA when predicting post-knockout metabolic fluxes?",
    "options": [
      "ROOM assumes that all enzymes are constitutively turned OFF",
      "ROOM minimizes the number of significant metabolic flux changes (zeroth-norm metric) using MILP, rather than minimizing overall Euclidean distance",
      "ROOM models non-linear enzyme kinetics using Michaelis-Menten equations",
      "ROOM is strictly restricted to eukaryotic organelles"
    ],
    "correct": 1,
    "explanation": "MOMA often predicts widespread small adjustments across many reactions. ROOM uses mixed-integer linear programming to minimize the total count of flux changes beyond acceptable bounds, providing predictions that better match steady-state adapted knockout phenotypes.",
    "topic": "Constraint-Based Modeling",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-021",
    "question": "In Thermodynamic Flux Analysis (TFA), how do thermodynamic constraints enhance stoichiometric Flux Balance Analysis models?",
    "options": [
      "By holding reactor temperature constant at 25°C",
      "By assuming all biological reactions operate at infinite velocity",
      "By enforcing that reactions only carry flux in directions having a negative Gibbs free energy of reaction (Δ_r G' < 0), eliminating thermodynamically infeasible futile loops",
      "By preventing any consumption of ATP"
    ],
    "correct": 2,
    "explanation": "Standard FBA can generate mathematically valid but biologically impossible internal cyclic fluxes (futile loops). TFA incorporates metabolite concentration bounds and standard transformed Gibbs energies (Δ_r G' = Δ_r G'° + RT ln Q < 0) to enforce strict thermodynamic directionality.",
    "topic": "Thermodynamics in Systems Biology",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-022",
    "question": "What mathematical strategy defines Dynamic Flux Balance Analysis (dFBA)?",
    "options": [
      "Integrating full molecular dynamics simulations of every enzyme with quantum mechanics",
      "Replacing all stoichiometric coefficients with random variables",
      "Running continuous FBA strictly under zero dilution rate",
      "Coupling pseudo-steady-state intracellular flux optimization via FBA at discrete time steps with ordinary differential equations (ODEs) describing extracellular metabolite and biomass dynamics"
    ],
    "correct": 3,
    "explanation": "dFBA divides time into small intervals. At each step, instantaneous extracellular substrate and biomass concentrations set exchange flux bounds for an LP problem; the resulting uptake and secretion rates are then integrated via ODEs to advance extracellular variables to the next time step.",
    "topic": "Dynamic Modeling",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-023",
    "question": "In proteome-constrained genome-scale models (e.g., GECKO or ME-models), how is metabolic overflow (e.g., the Warburg effect or Crabtree effect) mechanistically explained?",
    "options": [
      "As an optimal trade-off where high-efficiency respiration requires a large proteome mass investment per ATP, whereas low-efficiency fermentation requires far less enzyme mass per unit flux under crowded proteomic constraints",
      "As a defect caused by random mutations in mitochondrial DNA",
      "As an artifact of unrealistic linear programming objective functions",
      "As a direct consequence of low external glucose concentration"
    ],
    "correct": 0,
    "explanation": "Cells have a finite total membrane and cytosolic proteome capacity. Respiration has high biomass/ATP yield but requires bulky multi-protein complexes with low turnover numbers (kcat). Glycolytic fermentation has low yield but high catalytic efficiency per gram of protein, making it advantageous under rapid growth when proteomic space is limiting.",
    "topic": "Proteome-Constrained Models",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-024",
    "question": "What is an Elementary Flux Mode (EFM) in metabolic pathway analysis?",
    "options": [
      "The fastest possible reaction in a linear metabolic pathway",
      "A minimal non-decomposable set of reactions that can support steady-state operation with all reversible/irreversible reactions obeying correct thermodynamic directions",
      "Any single isolated enzymatic reaction involving ATP hydrolysis",
      "The complete set of all metabolites present in a single organelle"
    ],
    "correct": 1,
    "explanation": "An EFM is a minimal functional metabolic pathway: it satisfies steady-state mass balance (S * v = 0), obeys thermodynamic irreversibility, and is non-decomposable (no subset of reactions can independently maintain steady state). Any feasible metabolic flux is a convex linear combination of EFMs.",
    "topic": "Pathway Analysis",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-025",
    "question": "How do Extreme Pathways (ExPas) relate mathematically to Elementary Flux Modes (EFMs)?",
    "options": [
      "Extreme Pathways only include anabolic reactions, whereas EFMs only include catabolic reactions",
      "Extreme Pathways require full dynamic kinetic rate laws",
      "Extreme Pathways are the mathematically independent generating vectors (edges) of the convex polyhedral flux cone when all reversible reactions are split into separate irreversible steps",
      "There are always more Extreme Pathways than Elementary Flux Modes for any given network"
    ],
    "correct": 2,
    "explanation": "ExPas represent the extreme rays (edges) of the convex polyhedral flux cone. When reversible reactions are decoupled into two distinct irreversible steps, ExPas form a minimal, linearly independent subset of the complete set of EFMs.",
    "topic": "Pathway Analysis",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-026",
    "question": "In Metabolic Control Analysis (MCA), what is stated by the Flux Connectivity Theorem for an intermediate pool metabolite S_j?",
    "options": [
      "The sum of all elasticities in a pathway must strictly equal 1",
      "Flux control coefficients are inversely proportional to intermediate concentrations",
      "An enzyme can only have non-zero elasticity if its flux control coefficient is zero",
      "The sum of the products of enzyme flux control coefficients (C_Ei^J) and their local elasticities (ε_Sj^vi) with respect to S_j equals zero: Σ (C_Ei^J * ε_Sj^vi) = 0"
    ],
    "correct": 3,
    "explanation": "The Connectivity Theorem connects systemic system properties (control coefficients) to local kinetic properties (elasticities). For flux J through a network intermediate S_j, Σ [C_Ei^J * ε_Sj^vi] = 0 across all enzymes i interacting with metabolite S_j.",
    "topic": "Metabolic Control Analysis",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-027",
    "question": "According to the Concentration Control Summation Theorem in MCA, what is the sum of all concentration control coefficients (C_Ei^S) with respect to any metabolite S?",
    "options": [
      "Σ C_Ei^S = 0",
      "Σ C_Ei^S = 1",
      "Σ C_Ei^S = -1",
      "Σ C_Ei^S = infinity"
    ],
    "correct": 0,
    "explanation": "Unlike flux control coefficients which sum to 1 (Flux Summation Theorem), concentration control coefficients for any intermediate metabolite S must sum exactly to 0: Σ C_Ei^S = 0. This implies that increasing some enzyme concentrations must lower the pool size if others raise it.",
    "topic": "Metabolic Control Analysis",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-028",
    "question": "In MCA, what does the Partitioned Response Theorem state regarding the systemic response coefficient R_P^J to an external effector P acting through enzyme E_i?",
    "options": [
      "R_P^J = C_Ei^J + ε_P^vi",
      "R_P^J = C_Ei^J * ε_P^vi (The system response equals the enzyme's flux control coefficient multiplied by its elasticity toward external parameter P)",
      "R_P^J = C_Ei^J / ε_P^vi",
      "R_P^J = (C_Ei^J)^2"
    ],
    "correct": 1,
    "explanation": "The Response Theorem formalizes how a change in external parameter P (e.g., drug, inhibitor, temperature) propagates through the system: R_P^J = (d ln J / d ln P) = (d ln J / d ln v_i) * (d ln v_i / d ln P) = C_Ei^J * ε_P^vi.",
    "topic": "Metabolic Control Analysis",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-029",
    "question": "In Biochemical Systems Theory (BST), how does an S-System differential equation model the rate of change of an internal metabolite X_i?",
    "options": [
      "dX_i / dt = V_max * X_i / (K_m + X_i)",
      "dX_i / dt = k * [X_i]^2 - k_cat",
      "dX_i / dt = α_i * Π (X_j^g_ij) - β_i * Π (X_j^h_ij), representing aggregate power-law terms for net synthesis and degradation",
      "dX_i / dt = Σ S_ij * v_j without any power-law exponents"
    ],
    "correct": 2,
    "explanation": "The S-system formulation aggregates all production fluxes into a single power-law term α_i * Π (X_j^g_ij) and all consumption fluxes into another power-law term β_i * Π (X_j^h_ij), enabling logarithmic linearisation and analytical steady-state solving.",
    "topic": "Biochemical Systems Theory",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-030",
    "question": "Which topological characteristics define a 'Small-World' biological network according to the Watts-Strogatz model?",
    "options": [
      "Low clustering coefficient and extremely long path lengths",
      "Strictly linear topology where every node has degree exactly 2",
      "Complete absence of feedback loops or interconnected triangles",
      "High clustering coefficient (nodes form dense local cliques) and short average shortest path length between any pair of nodes"
    ],
    "correct": 3,
    "explanation": "Watts-Strogatz small-world networks interpolate between regular lattices (which have high clustering but long path lengths) and random networks (which have low clustering and short path lengths). By rewiring a few edges, small-world networks achieve both high local clustering and very short global paths.",
    "topic": "Network Topologies",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-031",
    "question": "What is the degree distribution P(k) of an Erdős-Rényi classical random network with N nodes and connection probability p?",
    "options": [
      "Poisson distribution (or Binomial distribution) with a sharp peak around the average degree <k> = p * (N - 1)",
      "Power-law distribution with heavy tail",
      "Uniform distribution spanning all integer degrees from 1 to N",
      "Bimodal distribution with two distinct peaks at degrees 0 and N"
    ],
    "correct": 0,
    "explanation": "In an Erdős-Rényi random network, each of the N*(N-1)/2 possible edges is placed with independent probability p. The vertex degree follows a binomial distribution, which converges to a Poisson distribution P(k) = e^(-<k>) * <k>^k / k! for large N, lacking heavy-tailed hubs.",
    "topic": "Network Topologies",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-032",
    "question": "In protein-protein interaction (PPI) networks, how is the Betweenness Centrality of a protein node mathematically defined?",
    "options": [
      "The total number of direct physical interaction partners connected to that node",
      "The fraction of all shortest paths between all pairs of nodes in the network that pass through that specific node",
      "The average molecular weight of all interacting protein partners",
      "The enzymatic turnover rate of the protein"
    ],
    "correct": 1,
    "explanation": "Betweenness centrality C_B(v) = Σ (σ_st(v) / σ_st) for all s ≠ v ≠ t, where σ_st is the total number of shortest paths from node s to node t and σ_st(v) is the number of those paths passing through v. High-betweenness nodes act as critical informational bottlenecks between network modules.",
    "topic": "Network Centrality",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-033",
    "question": "What does a high Closeness Centrality score indicate for a regulatory transcription factor in a cellular gene network?",
    "options": [
      "The node only binds promoters within 10 base pairs of the origin of replication",
      "The node is physically bound to the nuclear envelope",
      "The node has a short average geodesic distance to all other reachable nodes in the network, allowing rapid dissemination of regulatory signals",
      "The node is completely isolated from all downstream targets"
    ],
    "correct": 2,
    "explanation": "Closeness centrality is the reciprocal of the sum of shortest path distances from a node to all other nodes: C_C(v) = 1 / Σ d(v, u). A node with high closeness can rapidly influence or be influenced by other nodes via short signal transduction routes.",
    "topic": "Network Centrality",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-034",
    "question": "What is the 'Lethality-Centrality Rule' established by Jeong et al. (2001) for eukaryotic protein-protein interaction networks?",
    "options": [
      "Knocking out peripheral nodes is universally lethal whereas deleting hubs is harmless",
      "Proteins in the center of the cell nucleus are inherently toxic",
      "Centrality scores decrease monotonically with evolutionary age",
      "High-degree hub proteins possess a significantly higher probability of being biologically essential for cell survival upon gene deletion than low-degree peripheral proteins"
    ],
    "correct": 3,
    "explanation": "Jeong et al. showed in Saccharomyces cerevisiae that deleting highly connected hub proteins (high degree k) is far more likely to cause cell inviability/lethality than deleting low-connectivity nodes, demonstrating that network architecture confers mutational vulnerability concentrated at hubs.",
    "topic": "Network Biology",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-035",
    "question": "Biological networks (transcriptional, metabolic, protein-protein) typically exhibit which type of degree correlation (assortativity)?",
    "options": [
      "Negative assortativity (disassortative mixing), where high-degree hub nodes tend to connect preferentially to low-degree nodes rather than to each other",
      "Strong positive assortativity, where hubs exclusively wire directly to other hubs",
      "Zero correlation identical to purely random shuffle models",
      "Periodic assortativity that oscillates with the cell division cycle"
    ],
    "correct": 0,
    "explanation": "Unlike technological or social networks which are often assortative (hubs connect to hubs), biological networks are disassortative (r < 0). Hubs connect predominantly to peripheral nodes, which isolates modules and prevents global cascade failure when individual hubs are perturbed.",
    "topic": "Network Topologies",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-036",
    "question": "What functional temporal capability is provided by the Single-Input Module (SIM) network motif in bacterial metabolic regulons (e.g., arginine biosynthesis)?",
    "options": [
      "Irreversible permanent gene silencing via epigenetic methylation",
      "First-In, First-Out (FIFO) temporal ordering of gene expression based on varying activation thresholds of downstream promoters by a single master transcription factor",
      "High-amplitude limit cycle oscillations in protein concentration",
      "Simultaneous instantaneous expression of all operons with identical kinetics"
    ],
    "correct": 1,
    "explanation": "In a SIM, one master regulator controls multiple target promoters with distinct binding affinities (activation thresholds). As the regulator's concentration rises gradually, promoters fire in strict temporal sequence (FIFO); when it decays, they turn off in reverse sequence (LIFO).",
    "topic": "Network Motifs",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-037",
    "question": "What structural architecture characterizes a Dense Overlapping Regulon (DOR) network motif?",
    "options": [
      "A single isolated transcription factor that represses its own translation",
      "A closed loop of three mutually inhibitory repressors",
      "A layer of multiple input transcription factors regulating an overlapping set of target genes in a combinatorial multi-input/multi-output matrix",
      "A linear unbranched signaling cascade of four sequential protein kinases"
    ],
    "correct": 2,
    "explanation": "A DOR (or multi-input module) consists of multiple input regulators that densely and combinatorially bind to overlapping sets of target operons. This allows cells to compute complex combinatorial decisions (e.g. integrating carbon, nitrogen, and stress cues simultaneously).",
    "topic": "Network Motifs",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-038",
    "question": "In transcription networks, what is the topological structure of the 'Bi-Fan' motif?",
    "options": [
      "A single gene driven by two opposing promoters",
      "A bidirectional feedback loop between two identical sigma factors",
      "A ring of five genes each inhibiting the next",
      "Two upstream transcription factors both regulating two distinct downstream target operons (4 nodes, 4 directed regulatory edges)"
    ],
    "correct": 3,
    "explanation": "The bi-fan motif consists of four nodes: two regulatory transcription factors (X and Y) that both regulate two target genes (Z and W). It serves as an elementary combinatorial processing unit capable of executing coincidence detection or signal integration.",
    "topic": "Network Motifs",
    "difficulty": "Easy"
  },
  {
    "id": "SYS-039",
    "question": "In biochemical Hill kinetics (θ = [L]^n / (K_d + [L]^n)), what does a Hill coefficient n > 1 mathematically signify?",
    "options": [
      "Positive cooperativity, producing a sigmoidal binding curve that confers heightened ultrasensitivity to small changes in ligand concentration",
      "Negative cooperativity with an elongated hyperbolic curve",
      "Non-cooperative Michaelis-Menten binding with n strictly equal to 1",
      "Zero-order irreversible substrate inactivation"
    ],
    "correct": 0,
    "explanation": "When n > 1, binding of the first ligand molecule increases the affinity of subsequent binding sites (positive cooperativity). The binding curve transitions from a rectangular hyperbola (n = 1) to a steep sigmoidal curve, enabling switch-like biological responses.",
    "topic": "Enzyme Kinetics & Ultrasensitivity",
    "difficulty": "Easy"
  },
  {
    "id": "SYS-040",
    "question": "Under what condition does a covalent modification cycle (e.g., kinase-phosphatase cycle) exhibit Goldbeter-Koshland 'zero-order ultrasensitivity'?",
    "options": [
      "When both enzymes operate far below saturation in the first-order linear regime (K_m >> [Substrate])",
      "When both the modifying kinase and demodifying phosphatase operate near substrate saturation (K_m1 << [Substrate] and K_m2 << [Substrate])",
      "When the reaction is carried out at absolute zero temperature",
      "When the substrate is an allosteric inhibitor of both enzymes"
    ],
    "correct": 1,
    "explanation": "Goldbeter and Koshland demonstrated that when both modifying enzymes are saturated with protein substrate (zero-order regime with respect to substrate), minute changes in the ratio of kinase to phosphatase activity produce an abrupt, step-like all-or-none switch in the fraction of phosphorylated protein.",
    "topic": "Ultrasensitivity",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-041",
    "question": "In the canonical three-tier MAPK signaling cascade (Raf -> MEK -> ERK), what biochemical feature dramatically amplifies ultrasensitivity across the cascade?",
    "options": [
      "Direct nuclear export of unmodified Raf protein",
      "Constitutive dephosphorylation by unspecific ribonucleases",
      "Dual phosphorylation on both threonine and tyrosine residues required for activation at the MEK and ERK tiers, multiplying non-linear sensitivity at each stage",
      "Irreversible proteasomal degradation of active kinases within milliseconds"
    ],
    "correct": 2,
    "explanation": "Both MEK and ERK require two separate phosphorylation events (on specific Thr and Tyr motifs) by upstream kinases to become catalytically active. Huang and Ferrell demonstrated that cascading two-step distributive phosphorylation mechanisms produces steep, switch-like Hill coefficients (n_eff > 4-5).",
    "topic": "Signaling Cascades",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-042",
    "question": "For a dynamical system modeled by non-linear ODEs (dx/dt = f(x)), how is the Jacobian matrix J evaluated at a fixed point x* defined?",
    "options": [
      "As the diagonal matrix of stoichiometric coefficients",
      "As the inverse of the Michaelis-Menten saturation constants",
      "As the integral of all species concentrations over time",
      "As the matrix of partial derivatives J_ij = ∂f_i / ∂x_j evaluated at x = x*"
    ],
    "correct": 3,
    "explanation": "The Jacobian matrix J represents the linear approximation of the non-linear vector field in the infinitesimal neighborhood of a steady state: J_ij = (∂f_i / ∂x_j)|_x*. The eigenvalues of J determine the local stability and bifurcation characteristics of the fixed point.",
    "topic": "Dynamical Systems",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-043",
    "question": "What is the necessary and sufficient condition for a steady state of an ODE biological model to be classified as locally asymptotically stable?",
    "options": [
      "All eigenvalues of the Jacobian matrix evaluated at the steady state must have strictly negative real parts (Re(λ_i) < 0 for all i)",
      "At least one eigenvalue must have a positive real part",
      "The determinant of the Jacobian must equal zero",
      "The trace of the Jacobian must equal positive infinity"
    ],
    "correct": 0,
    "explanation": "According to Lyapunov's indirect linearization theorem, if all eigenvalues of the Jacobian have negative real parts (Re(λ) < 0), any small perturbation around the fixed point decays exponentially to zero over time, ensuring asymptotic stability.",
    "topic": "Dynamical Systems",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-044",
    "question": "What qualitative dynamical change occurs at a supercritical Hopf bifurcation in a biochemical feedback system?",
    "options": [
      "Two stable fixed points collide and annihilate each other",
      "A stable steady state loses stability as a pair of complex conjugate eigenvalues crosses the imaginary axis into the right half-plane, giving birth to a stable limit cycle (periodic oscillation)",
      "The system instantly drops to absolute zero flux",
      "Reaction rate constants become infinite"
    ],
    "correct": 1,
    "explanation": "At a supercritical Hopf bifurcation, the real part of a pair of complex conjugate eigenvalues passes through zero from negative to positive. The stable equilibrium point transitions into an unstable focus surrounded by a small, stable periodic limit-cycle orbit.",
    "topic": "Dynamical Systems",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-045",
    "question": "Which type of bifurcation is responsible for generating bistability and hysteresis in typical biological toggle switches (e.g., cell cycle commitment at the restriction point)?",
    "options": [
      "Period-doubling bifurcation",
      "Supercritical pitchfork bifurcation in symmetric Hamiltonian systems",
      "Saddle-node (fold) bifurcation",
      "Neimark-Sacker bifurcation"
    ],
    "correct": 2,
    "explanation": "A saddle-node bifurcation occurs when a stable node and an unstable saddle point coalesce and annihilate. In bistable switches, two saddle-node bifurcations mark the boundaries of a hysteresis loop where two distinct stable steady states coexist.",
    "topic": "Dynamical Systems",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-046",
    "question": "According to the Goodwin oscillator model, what are the minimal mathematical requirements for a negative feedback loop to generate sustained limit-cycle oscillations?",
    "options": [
      "Exactly one variable with zero degradation",
      "Two variables with strictly linear non-cooperative kinetics (n = 1)",
      "A positive feedback loop with no delays",
      "At least three dynamical intermediate variables (e.g., mRNA, protein, end-product) and a sufficiently high Hill cooperativity coefficient (n > 8 for identical linear degradation rates)"
    ],
    "correct": 3,
    "explanation": "Goodwin proved that in a linear negative feedback loop with three variables, sustained oscillations cannot occur with low cooperativity; a Hill coefficient n > 8 (or time delays / additional intermediate tiers) is required to destabilize the steady state via a Hopf bifurcation.",
    "topic": "Biological Oscillators",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-047",
    "question": "What does the Chemical Master Equation (CME) describe in stochastic biological modeling?",
    "options": [
      "The exact time evolution of the joint probability distribution P(x, t) across discrete molecular counts for all reacting chemical species",
      "The average velocity of molecules diffusing across a semipermeable membrane",
      "The macroscopic deterministic concentration of reactants over time",
      "The enthalpy change of an enzyme-catalyzed reaction"
    ],
    "correct": 0,
    "explanation": "The CME is a continuous-time, discrete-state Markov process equation: dP(x,t)/dt = Σ [a_j(x - v_j) * P(x - v_j, t) - a_j(x) * P(x, t)]. It gives the exact probability of finding the system in discrete state x at time t, accounting for intrinsic molecular randomness.",
    "topic": "Stochastic Modeling",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-048",
    "question": "In the Gillespie Stochastic Simulation Algorithm (SSA / Direct Method), how are the time increment τ and reaction index μ chosen at each iteration?",
    "options": [
      "τ is set to a constant fixed time step (Δt = 0.001 s) and all reactions fire simultaneously",
      "τ is drawn from an exponential distribution with rate a_0 (τ = (1/a_0) * ln(1/r1)), and reaction μ is chosen with probability proportional to its propensity (a_μ / a_0)",
      "τ is calculated by differentiating the Michaelis-Menten equation",
      "Reaction μ is selected strictly in alphabetical order"
    ],
    "correct": 1,
    "explanation": "The Gillespie SSA is an exact Monte Carlo method: the probability that the next reaction occurs in time interval (t, t+τ) follows an exponential distribution with parameter a_0 = Σ a_j. A random number determines τ, and a second random number selects reaction μ with probability a_μ / a_0.",
    "topic": "Stochastic Simulation",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-049",
    "question": "What is the primary computational benefit of the Tau-Leaping approximation in stochastic chemical kinetics compared to the exact Gillespie SSA?",
    "options": [
      "It replaces all stochastic variables with deterministic constant integers",
      "It eliminates the need to calculate reaction propensities entirely",
      "It leaps over many individual reaction events in preselected time intervals τ, sampling reaction firings from Poisson distributions when propensity changes remain negligible",
      "It solves the Chemical Master Equation analytically in closed form"
    ],
    "correct": 2,
    "explanation": "The exact Gillespie algorithm simulates every single molecular reaction event, becoming prohibitively slow when molecules are abundant. Tau-leaping advances the simulation by a larger interval τ during which propensities remain approximately constant, generating Poisson random numbers of reaction firings.",
    "topic": "Stochastic Simulation",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-050",
    "question": "In single-cell systems biology, what is the mechanistic distinction between 'intrinsic noise' and 'extrinsic noise' in gene expression?",
    "options": [
      "Intrinsic noise comes from external gamma radiation, whereas extrinsic noise comes from thermal heating",
      "Intrinsic noise affects only proteins, whereas extrinsic noise affects only lipids",
      "Intrinsic noise is deterministic whereas extrinsic noise is imaginary",
      "Intrinsic noise stems from the inherent probabilistic nature of discrete biochemical reactions at a single locus, whereas extrinsic noise reflects cell-to-cell differences in global factors (ribosome abundance, cell size, cell cycle stage)"
    ],
    "correct": 3,
    "explanation": "Intrinsic noise originates from the stochastic timing of transcription and translation at identical promoter copies within a single cell. Extrinsic noise arises from global physiological fluctuations among cells in a population, such as variable numbers of RNA polymerases, ribosomes, or regulatory transcription factors.",
    "topic": "Cellular Noise",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-051",
    "question": "In the landmark dual-reporter experiment by Elowitz et al. (2002), how were intrinsic and extrinsic noise experimentally resolved in single Escherichia coli cells?",
    "options": [
      "By integrating two identical promoters driving different fluorescent proteins (CFP and YFP) at symmetrically placed genomic loci and measuring correlated vs uncorrelated expression",
      "By measuring absorbance at 600 nm and comparing it to cell pellet dry weight",
      "By sequencing genomic DNA before and after cell division",
      "By growing cells in radioactive sulfur vs radioactive phosphorus"
    ],
    "correct": 0,
    "explanation": "Elowitz et al. placed two identical promoters driving CFP (cyan) and YFP (yellow) equidistant from the replication origin. In individual cells, extrinsic noise causes both colors to fluctuate together (correlated variance), while intrinsic noise causes discrepancies between CFP and YFP (uncorrelated variance).",
    "topic": "Cellular Noise",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-052",
    "question": "For a gene expression process, what does a Fano factor (variance divided by mean, σ^2 / μ) significantly greater than 1 indicate?",
    "options": [
      "A strictly Poisson birth-death process with constitutive single-copy synthesis",
      "Transcriptional bursting, where genes switch between active and inactive states, producing discrete bursts of multiple mRNA molecules",
      "Sub-Poissonian noise suppression mediated by strong positive feedback",
      "The complete absence of translation"
    ],
    "correct": 1,
    "explanation": "For a standard Poisson birth-death process (constitutive transcription), variance equals the mean, giving a Fano factor = 1. A Fano factor >> 1 is the hallmark of transcriptional bursting (two-state promoter kinetics), generating super-Poissonian noise and cell-to-cell heterogeneity.",
    "topic": "Cellular Noise",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-053",
    "question": "What is the biological role of phenotypic switching and bacterial persistence in isogenic microbial populations?",
    "options": [
      "A mechanism to accelerate homologous recombination during viral infection",
      "A metabolic failure caused by irreversible loss of all ribosomes",
      "A bet-hedging strategy where a small subpopulation stochastically transitions into a dormant, non-dividing persister state that tolerates lethal antibiotic treatments without genetic mutation",
      "An obligate prerequisite for spore germination"
    ],
    "correct": 2,
    "explanation": "Bacterial persistence is a non-genetic bet-hedging mechanism driven by stochastic fluctuations in toxin-antitoxin modules (e.g., HipA/HipB). Persister cells suspend translation and division; although non-growing, they survive bactericidal antibiotics that target active cell-wall or protein synthesis.",
    "topic": "Phenotypic Heterogeneity",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-054",
    "question": "In the Barkai-Leibler model of bacterial chemotaxis, what regulatory architecture guarantees 'Robust Perfect Adaptation' of receptor activity to chemoattractant stimuli?",
    "options": [
      "Linear proportional feedback with high gain",
      "Irreversible proteolysis of all flagellar motor proteins",
      "Constitutive high-speed transcription of CheY",
      "Integral feedback control implemented via methylation/demethylation of receptor proteins by CheR and CheB, where CheB demethylates only active receptors"
    ],
    "correct": 3,
    "explanation": "Barkai and Leibler demonstrated that exact adaptation in chemotaxis is robust to parameter variations because CheR methylates receptors at a constant rate, while CheB demethylates only receptors in the active kinase state. This mathematical structure executes integral control, driving steady-state receptor activity precisely back to pre-stimulus baseline.",
    "topic": "Sensory Adaptation",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-055",
    "question": "How does a synthetic transcriptional band-pass filter circuit operate?",
    "options": [
      "It activates reporter gene expression only within a specific intermediate concentration window of chemical inducer, keeping expression OFF at both low and high inducer levels",
      "It amplifies high-frequency electrical signals in the culture broth",
      "It filters out DNA fragments smaller than 500 base pairs",
      "It enables constitutive maximal transcription across all possible conditions"
    ],
    "correct": 0,
    "explanation": "A synthetic band-pass filter combines a low-pass and high-pass subcircuit (e.g. an incoherent feedforward loop). At low inducer concentrations, activation threshold is not met; at high concentrations, a repressor with higher threshold silences the reporter, leaving an intermediate permissive expression window.",
    "topic": "Synthetic Gene Circuits",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-056",
    "question": "What are the two structurally and functionally distinct domains that comprise a bacterial regulatory riboswitch?",
    "options": [
      "A catalytic zinc finger domain and a leucine zipper domain",
      "An aptamer domain that selectively binds a specific metabolite ligand, and an expression platform that undergoes conformational switching to modulate transcription termination or translation",
      "A hydrophobic transmembrane domain and an extracellular signal peptide",
      "A 5' methyl-guanosine cap and a 3' poly-A tail"
    ],
    "correct": 1,
    "explanation": "Riboswitches are structured cis-regulatory mRNA elements. The aptamer domain acts as the sensory receptor, binding specific metabolites (amino acids, nucleobases, TPP, SAM). Ligand binding stabilizes a structure that refolds the downstream expression platform into an intrinsic terminator hairpin or sequesters the Shine-Dalgarno sequence.",
    "topic": "RNA Regulatory Systems",
    "difficulty": "Easy"
  },
  {
    "id": "SYS-057",
    "question": "In synthetic biology, how does CRISPR interference (CRISPRi) achieve targeted transcriptional gene repression in bacteria without cutting genomic DNA?",
    "options": [
      "By cleaving target mRNA molecules via endonuclease activity",
      "By methylating cytosine residues across the entire promoter",
      "Using a catalytically inactive Cas9 (dCas9, carrying D10A and H840A mutations) directed by a guide RNA to sterically block RNA polymerase binding or transcriptional elongation",
      "By irreversibly degrading the bacterial chromosome"
    ],
    "correct": 2,
    "explanation": "dCas9 lacks endonuclease catalytic cleavage activity due to mutations in its RuvC and HNH nuclease domains. When complexed with a single guide RNA (sgRNA), dCas9 binds tightly to target promoter or coding sequences, physically obstructing RNA polymerase progression and achieving reversible, titratable gene silencing.",
    "topic": "Synthetic Biology Tools",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-058",
    "question": "How do serine integrases (e.g., Bxb1 or ϕC31) enable permanent, non-volatile state memory in synthetic biological state machines?",
    "options": [
      "By continuously phosphorylating histones inside bacterial plasmids",
      "By maintaining high steady-state transcription factor levels through positive feedback loops",
      "By hyper-mutating random thymine residues in the operator",
      "By mediating site-specific, irreversible inversion or excision of a DNA segment between attP and attB sites to produce attL and attR sites in the absence of a recombination directionality factor"
    ],
    "correct": 3,
    "explanation": "Serine integrases recombine specific attP and attB attachment sites. In the absence of an excisionase (recombination directionality factor, RDF), the resulting attL and attR hybrid sites cannot be recleaved by the integrase alone, permanently inverting DNA promoters or coding frames and locking genetic state without continuous metabolic energy consumption.",
    "topic": "Synthetic Memory & Circuits",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-059",
    "question": "In the standard BioBrick assembly standard (RFC 10), what happens when an upstream part's SpeI cohesive end is ligated to a downstream part's XbaI cohesive end?",
    "options": [
      "They form a mixed 6-base pair scarred junction (ACTAGA) that cannot be cleaved by either SpeI or XbaI, preserving flanking prefix and suffix sites for subsequent assembly cycles",
      "They regenerate an intact EcoRI site",
      "They cause immediate frameshift mutations across all open reading frames",
      "The ligation reaction fails completely because overhangs are non-complementary"
    ],
    "correct": 0,
    "explanation": "SpeI (A'CTAG,T) and XbaI (T'CTAG,A) generate identical 5'-CTAG sticky overhangs. Their ligation forms an ACTAGA scar that is recognized by neither enzyme, ensuring that outer prefix (EcoRI, XbaI) and suffix (SpeI, PstI) restriction sites remain unique for iterative modular cloning.",
    "topic": "DNA Assembly Standards",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-060",
    "question": "What is the key mechanistic advantage of Golden Gate Assembly over standard restriction-ligation cloning?",
    "options": [
      "It eliminates the need for DNA ligase by relying on cellular homologous recombination",
      "It uses Type IIS restriction endonucleases (e.g., BsaI, BsmBI) that cleave DNA outside their non-palindromic recognition sequences, enabling seamless, scarless, one-pot multi-part assembly with user-defined 4-bp overhangs",
      "It operates at 95°C to prevent unwanted enzyme activity",
      "It only works on circular single-stranded viral RNA"
    ],
    "correct": 1,
    "explanation": "Type IIS restriction enzymes bind to an asymmetric recognition site and cleave downstream outside of it (e.g., BsaI recognizes GGTCTC and cleaves 1/5 bp away). Because recognition sequences are placed facing outward on destination vectors, they are eliminated upon ligation, preventing re-cleavage and allowing simultaneous one-pot multi-fragment assembly.",
    "topic": "DNA Assembly Standards",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-061",
    "question": "In synthetic gene circuit engineering, what does the term 'Retroactivity' refer to?",
    "options": [
      "The ability of an engineered circuit to reverse evolutionary mutations",
      "Spontaneous radioactive decay of phosphorus atoms in synthetic plasmids",
      "The downstream load or back-action exerted on an upstream modular component when its output binds to downstream targets (e.g., transcription factor sequestration by high-copy promoter sites)",
      "The time delay required to transcribe synthetic mRNA"
    ],
    "correct": 2,
    "explanation": "In analogy to electrical circuits where connecting a load alters output voltage, retroactivity in biology occurs when an upstream regulator's free concentration is depleted or buffered because it binds to numerous downstream operator sites, perturbing upstream response dynamics.",
    "topic": "Synthetic Circuit Dynamics",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-062",
    "question": "In Weighted Gene Co-expression Network Analysis (WGCNA), what is the purpose of raising pairwise Pearson correlation coefficients to a soft-thresholding power β (a_ij = |cor(x_i, x_j)|^β)?",
    "options": [
      "To convert continuous gene expression values into discrete Boolean 0/1 states",
      "To force all gene expression values to sum to zero",
      "To identify ribosomal RNA contamination",
      "To enforce an approximate scale-free network topology while penalizing weak correlations continuously without applying an arbitrary hard cutoff"
    ],
    "correct": 3,
    "explanation": "WGCNA constructs adjacency matrices using soft thresholding. Raising absolute correlation to power β suppresses background noise and weak connections while emphasizing strong co-expression links, ensuring the resulting network matches scale-free power-law topology (R^2 > 0.8) without losing continuous quantitative edge weights.",
    "topic": "Co-expression Networks",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-063",
    "question": "In WGCNA, what does the Topological Overlap Matrix (TOM) quantify between two genes i and j?",
    "options": [
      "A robust measure of similarity based not only on direct correlation between genes i and j, but also on the relative number of shared mutual network neighbors they both connect to",
      "The physical distance between their chromosomal loci in megabases",
      "The exact sequence homology between their promoters",
      "The difference in their mRNA half-lives"
    ],
    "correct": 0,
    "explanation": "TOM incorporates higher-order network structure: TOM_ij = (l_ij + a_ij) / (min(k_i, k_j) + 1 - a_ij), where l_ij = Σ a_iu * a_uj represents shared mutual neighbors. This minimizes sensitivity to spurious isolated correlations and produces cohesive functional modules.",
    "topic": "Co-expression Networks",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-064",
    "question": "In Gene Ontology (GO) enrichment analysis, what statistical distribution is standardly used to calculate the probability of observing k genes belonging to a functional category in a query list of n genes from a genome of N total genes (containing K annotated genes)?",
    "options": [
      "Normal (Gaussian) distribution",
      "Hypergeometric distribution (Fisher's exact test)",
      "Exponential distribution",
      "Uniform continuous distribution"
    ],
    "correct": 1,
    "explanation": "The sampling of genes without replacement from a finite genomic background follows a hypergeometric distribution: P(X = k) = [C(K, k) * C(N - K, n - k)] / C(N, n). Fisher's exact test calculates the cumulative upper-tail p-value for over-representation.",
    "topic": "Enrichment Analysis",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-065",
    "question": "What is the primary conceptual advantage of Gene Set Enrichment Analysis (GSEA) over standard over-representation analysis (ORA)?",
    "options": [
      "It only analyzes genes with known crystallographic 3D structures",
      "It calculates exact mass balances for metabolic networks",
      "It evaluates all ranked genes across the entire transcriptome without requiring arbitrary, user-defined differential expression fold-change or p-value cutoffs",
      "It guarantees that false discovery rates equal zero"
    ],
    "correct": 2,
    "explanation": "ORA discards valuable information by imposing an arbitrary cutoff (e.g. p < 0.05, fold-change > 2) and ignoring genes below the threshold. GSEA uses all genes ranked by differential expression, calculating a running-sum Kolmogorov-Smirnov-like Enrichment Score (ES) to detect coordinated subtle shifts across an entire pathway.",
    "topic": "Enrichment Analysis",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-066",
    "question": "How does the ARACNE algorithm for reverse-engineering gene regulatory networks prune indirect transcriptional interactions in triangular topologies (X -> Y -> Z)?",
    "options": [
      "By deleting the gene with the lowest GC content",
      "By assuming that all transcription factors are identical",
      "By setting all edge weights to 1.0",
      "By applying the Data Processing Inequality (DPI), which dictates that for any indirect interaction chain, the mutual information MI(X, Z) must be less than or equal to min(MI(X, Y), MI(Y, Z))"
    ],
    "correct": 3,
    "explanation": "ARACNE calculates Mutual Information (MI) between all gene pairs. For every triplet of interacting genes (triangles), it invokes the Data Processing Inequality (DPI): if X influences Z solely via Y, then MI(X, Z) ≤ min[MI(X, Y), MI(Y, Z)]. ARACNE removes the edge with the lowest MI, eliminating indirect associations.",
    "topic": "Network Reverse Engineering",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-067",
    "question": "In the GENIE3 algorithm for gene regulatory network inference, what machine learning method is trained to predict each target gene's expression from candidate regulators?",
    "options": [
      "Tree-based ensemble regression models (Random Forests or Extra-Trees)",
      "Single-layer linear perceptrons",
      "K-means clustering",
      "Hidden Markov models of promoter sequences"
    ],
    "correct": 0,
    "explanation": "GENIE3 decomposes network inference into p individual regression tasks (one for each of the p genes). For each gene, a Random Forest or Extra-Trees regression ensemble is trained to predict its expression profile using the expression of potential transcription factors, deriving edge weights from feature importance metrics.",
    "topic": "Network Reverse Engineering",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-068",
    "question": "In single-cell RNA-sequencing (scRNA-seq) trajectory inference, what does 'pseudotime' measure?",
    "options": [
      "The physical age of the laboratory incubator in hours",
      "A quantitative metric ordering individual cells along an inferred continuous developmental, differentiation, or activation path based on progressive transcriptional changes",
      "The clock time at which the sequencing flow cell was loaded",
      "The half-life of mitochondrial ribosomal RNA"
    ],
    "correct": 1,
    "explanation": "Pseudotime represents an abstract coordinate that measures how far an individual cell has progressed along a continuous biological differentiation or dynamic trajectory (e.g. hematopoiesis). It is reconstructed by computing shortest paths along low-dimensional manifolds or minimum spanning trees across transcriptomic profiles.",
    "topic": "Single-Cell Systems Biology",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-069",
    "question": "What is the biological definition and system benefit of 'metabolic channeling' within supramolecular multi-enzyme complexes (metabolons)?",
    "options": [
      "Pumping metabolites across the outer membrane via ABC transporters",
      "Converting all glycolytic intermediates into carbon dioxide instantaneously",
      "Direct transfer of an intermediate product from the active site of one enzyme to the active site of the next without releasing it into bulk solvent, preventing loss to competing pathways and avoiding toxic intermediate accumulation",
      "Diffusing metabolites randomly throughout the extracellular matrix"
    ],
    "correct": 2,
    "explanation": "Metabolons assemble sequential metabolic enzymes into physical complexes (e.g., tryptophan synthase, TCA cycle complexes). Substrate channeling tunnels labile or toxic intermediates directly between adjacent active sites, accelerating pathway throughput, sequestering intermediates, and reducing solvent dilution.",
    "topic": "Metabolic Channels & Metabolons",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-070",
    "question": "In network motif theory, what distinguishes Coherent from Incoherent Feed-Forward Loops (FFLs)?",
    "options": [
      "Coherent FFLs only contain RNA molecules, whereas incoherent FFLs only contain proteins",
      "Coherent FFLs operate exclusively under zero-order kinetics",
      "Incoherent FFLs cannot function in bacteria",
      "In coherent FFLs, the net sign of the direct regulatory path equals the net sign of the indirect regulatory path, whereas in incoherent FFLs, the direct and indirect paths have opposite signs"
    ],
    "correct": 3,
    "explanation": "An FFL consists of three nodes (X regulates Y and Z, Y regulates Z). The sign of a path is the product of its signs (+1 for activation, -1 for repression). If the direct path (X->Z) and indirect path (X->Y->Z) have the same sign, the loop is coherent; if they have opposite signs, it is incoherent.",
    "topic": "Network Motifs",
    "difficulty": "Easy"
  },
  {
    "id": "SYS-071",
    "question": "What is the primary signal processing function of a Coherent Type-1 Feed-Forward Loop (C1-FFL) operating with OR-gate logic?",
    "options": [
      "It acts as a sign-sensitive delay for OFF-steps: it turns ON immediately upon stimulus, but delays turning OFF when the stimulus disappears, buffering against transient losses of input",
      "It acts as a pulse generator that immediately silences output",
      "It generates sustained limit-cycle oscillations with fixed frequency",
      "It permanently represses both upstream regulators"
    ],
    "correct": 0,
    "explanation": "With OR logic at target Z, either X or Y can keep Z active. When input X activates, Z fires immediately via the direct link. When input X turns off, indirect pathway Y remains temporarily elevated, delaying the shutdown of Z and filtering out temporary drops in signal.",
    "topic": "Network Motifs",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-072",
    "question": "In mammalian hematopoiesis, how does mutual cross-antagonism between the transcription factors GATA-1 and PU.1 govern stem cell fate decisions?",
    "options": [
      "They form an active heterodimer that constitutively activates pluripotency genes",
      "They mutually repress each other's transcriptional expression, creating a bistable dynamical switch that forces progenitor cells to commit exclusively to either erythroid/megakaryocytic (high GATA-1) or myeloid (high PU.1) lineages",
      "They cleave each other's polypeptide chains via intrinsic protease activity",
      "They permanently inactivate RNA polymerase II"
    ],
    "correct": 1,
    "explanation": "GATA-1 and PU.1 form a canonical mutual-inhibition toggle circuit: GATA-1 inhibits PU.1 and activates erythroid genes, while PU.1 inhibits GATA-1 and activates myeloid/lymphoid genes. This generates a bistable phase portrait with two mutually exclusive stable cell fates.",
    "topic": "Cell Fate Decisions",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-073",
    "question": "What algorithmic paradigm is implemented by OptGene to identify optimal metabolic gene knockout targets for strain design?",
    "options": [
      "Brute-force testing of all 2^N possible knockout combinations sequentially",
      "Simulated annealing on continuous 2D fluid vectors",
      "Genetic algorithms / Evolutionary computation exploring non-linear metabolic objective spaces where mixed-integer linear programming is computationally intractable",
      "Gradient descent on convex quadratic loss surfaces"
    ],
    "correct": 2,
    "explanation": "OptGene uses evolutionary algorithms (mutation, crossover, selection of binary gene deletion chromosomes) to solve the strain design problem. This allows formulation of non-linear and non-convex objective functions (e.g. maximizing biomass-product yield, BPCY) that cannot be handled by OptKnock's MILP formulation.",
    "topic": "Metabolic Engineering & Optimization",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-074",
    "question": "In graph community detection, how does the Markov Cluster Algorithm (MCL) partition biological networks into functional modules?",
    "options": [
      "By calculating the exact eigenvalues of the stoichiometric matrix",
      "By deleting edges randomly until only isolated nodes remain",
      "By fitting a Gaussian distribution to node degree",
      "By iteratively alternating between 'Expansion' (matrix squaring to simulate random walks) and 'Inflation' (element-wise power scaling to boost dense intra-cluster walks and eliminate inter-cluster flow)"
    ],
    "correct": 3,
    "explanation": "MCL is based on the principle that random walks in a network rarely leave a dense cluster. It alternates two operators on the transition matrix: Expansion (multiplying the matrix by itself, spreading flow) and Inflation (raising entries to power p followed by column normalization, concentrating flow within clusters).",
    "topic": "Community Detection",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-075",
    "question": "What principle underlies Eigenvector Centrality and Google's PageRank algorithm when applied to biological regulatory networks?",
    "options": [
      "A node's centrality score is proportional to the sum of the centrality scores of its neighbors; connecting to a few highly influential hubs confers more centrality than connecting to many peripheral nodes",
      "Centrality is determined strictly by the alphabetical order of the gene symbol",
      "Centrality is inversely proportional to the number of protein phosphorylation sites",
      "Centrality is determined entirely by GC nucleotide percentage"
    ],
    "correct": 0,
    "explanation": "Eigenvector centrality defines node importance recursively: x_v = (1/λ) * Σ A_vu * x_u. A node achieves high centrality if it is linked to other high-scoring nodes. PageRank adapts this with a damping factor (accounting for random jumps) to model directed information flow.",
    "topic": "Network Centrality",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-076",
    "question": "In Global Sensitivity Analysis of systems biology models, what does a first-order Sobol index (S_i) quantify?",
    "options": [
      "The slope of the tangent line at a single fixed nominal parameter value",
      "The proportion of total model output variance attributable solely to variations in parameter X_i, without including interactions with other parameters",
      "The probability of model divergence to infinity",
      "The number of differential equations in the model"
    ],
    "correct": 1,
    "explanation": "Sobol sensitivity analysis is a variance-decomposition method: total variance V(Y) = Σ V_i + Σ V_ij + ... The first-order sensitivity index S_i = V_i / V(Y) = Var[E(Y|X_i)] / V(Y) measures the main individual effect of parameter X_i alone across its entire uncertainty distribution.",
    "topic": "Sensitivity Analysis",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-077",
    "question": "According to the Poincaré-Bendixson Theorem, what dynamical behavior is mathematically IMPOSSIBLE in a two-dimensional autonomous continuous ODE system (dx/dt = f(x, y), dy/dt = g(x, y))?",
    "options": [
      "Stable limit cycle oscillations",
      "Stable focus steady states",
      "Deterministic chaos (strange attractors)",
      "Saddle points with real eigenvalues"
    ],
    "correct": 2,
    "explanation": "The Poincaré-Bendixson theorem states that any bounded trajectory in a 2D planar continuous phase space that does not contain equilibria must approach a periodic orbit (limit cycle). Trajectories cannot cross themselves in 2D; therefore, deterministic chaos requires at least three autonomous variables.",
    "topic": "Dynamical Systems",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-078",
    "question": "What is the defining signature of 'hysteresis' in an engineered synthetic biological toggle switch?",
    "options": [
      "The system output oscillates at a fixed frequency independent of inputs",
      "The switch operates identically in forward and reverse directions without lag",
      "The switch irreversibly degrades all plasmids upon activation",
      "The system's current state depends on its past history, such that the forward threshold of inducer concentration required to flip the switch ON is significantly higher than the reverse threshold required to flip it back OFF"
    ],
    "correct": 3,
    "explanation": "Hysteresis arises from bistability. When an inducer drives a system across a saddle-node bifurcation into the ON state, decreasing inducer concentration does not immediately flip it back; it remains trapped in the ON basin of attraction until the lower saddle-node threshold is reached.",
    "topic": "Dynamical Systems",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-079",
    "question": "Why does high transcriptomic co-expression between two genes NOT necessarily imply direct physical interaction between their encoded proteins?",
    "options": [
      "Because co-expression can arise from shared upstream transcriptional regulators, genomic operon co-localization, or indirect cell-cycle synchronization without physical contact",
      "Because mRNA molecules never get translated in co-expressed operons",
      "Because protein-protein interactions only occur between non-homologous genes",
      "Because transcriptomics cannot measure mRNA"
    ],
    "correct": 0,
    "explanation": "Co-expression implies coordinated transcriptional regulation (e.g. genes co-regulated by the same sigma factor or transcription factor). Many co-expressed proteins function in the same pathway without ever physically touching. Conversely, transient regulatory interactions (e.g. kinase-substrate) often show zero co-expression.",
    "topic": "Network Biology",
    "difficulty": "Easy"
  },
  {
    "id": "SYS-080",
    "question": "In the bacterial stringent response network, what small-molecule alarmone is synthesized by RelA upon ribosomal sensing of uncharged tRNAs?",
    "options": [
      "Cyclic AMP (cAMP)",
      "Guanosine tetraphosphate and pentaphosphate ((p)ppGpp)",
      "Nicotinamide adenine dinucleotide (NADH)",
      "Inositol trisphosphate (IP3)"
    ],
    "correct": 1,
    "explanation": "During amino acid starvation, uncharged tRNAs bind to the ribosomal A-site, triggering the ribosome-associated enzyme RelA to synthesize (p)ppGpp from ATP and GTP/GDP. (p)ppGpp binds RNA polymerase directly, repressing rRNA/tRNA synthesis and reprogramming transcription toward amino acid biosynthetic genes.",
    "topic": "Microbial Regulatory Networks",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-081",
    "question": "How do de novo designed RNA 'Toehold Switches' execute programmable logic in synthetic ribocomputing?",
    "options": [
      "They permanently cleave target mRNA via ribozyme catalytic cores",
      "They recruit DNA methyltransferases to eukaryotic histones",
      "A hairpin RNA sequesters the Shine-Dalgarno sequence and start codon; binding of an arbitrary trigger RNA to an un-paired single-stranded 'toehold' loop initiates strand displacement, unfolding the hairpin and initiating translation",
      "They covalently bind amino acids like an aminoacyl-tRNA synthetase"
    ],
    "correct": 2,
    "explanation": "Engineered by Green et al., toehold switches contain an unconstrained single-stranded toehold at the 5' end of a hairpin that sequesters the ribosome binding site (RBS). An arbitrary trigger RNA binds the toehold, driving a branch migration that unwinds the stem and exposes the RBS for translation initiation.",
    "topic": "Synthetic RNA Circuits",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-082",
    "question": "In synthetic metabolic engineering, what is the 'metabolic burden' (or retroactivity of resource competition) imposed by high-level plasmid gene expression?",
    "options": [
      "Direct chemical oxidation of the bacterial outer membrane",
      "Thermal denaturation of host chaperones at 37°C",
      "Overproduction of chromosomal genomic DNA",
      "Sequestration of host cellular resources (free ribosomes, RNA polymerases, aminoacyl-tRNAs, and ATP), leading to reduced host cell growth rate and strong evolutionary selection for mutant non-producers"
    ],
    "correct": 3,
    "explanation": "Overexpressing synthetic circuits diverts critical cellular machinery (ribosomes, RNA polymerase, nucleotides, amino acids) away from endogenous maintenance and growth. This drain ('metabolic burden') slows host growth and exerts selective pressure that enriches for broken, silenced circuit mutants.",
    "topic": "Synthetic Biology Burden",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-083",
    "question": "What is the primary dynamic advantage of Negative Autoregulation (NAR) in transcriptional gene circuits compared to an unregulated promoter with equal steady-state expression?",
    "options": [
      "It significantly accelerates the rise-time to steady state (shortens response time) and reduces cell-to-cell noise in protein abundance",
      "It introduces a severe time delay and generates sustained oscillations",
      "It amplifies gene expression by 1000-fold",
      "It permanently arrests the bacterial cell cycle"
    ],
    "correct": 0,
    "explanation": "In an unregulated promoter, response time to reach half steady-state is t_1/2 = ln(2) / degradation_rate. In NAR, the promoter starts with high basal transcription, then represses itself as repressor protein accumulates, reaching steady state much faster (shortened rise-time) and buffering against noise.",
    "topic": "Network Motifs",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-084",
    "question": "In contrast to negative autoregulation, what is the characteristic operational behavior of Positive Autoregulation (PAR)?",
    "options": [
      "It accelerates response time to near zero",
      "It decelerates response time (prolongs rise-time), broadens population heterogeneity, and can produce bistability when coupled to non-linear degradation",
      "It eliminates all noise, making every cell identical",
      "It permanently stops all protein translation"
    ],
    "correct": 1,
    "explanation": "In PAR, transcription increases as the protein accumulates. This creates a slow initial ramp-up that prolongs response time. Furthermore, positive feedback amplifies stochastic fluctuations, leading to bimodal protein distributions and memory-bearing bistable states.",
    "topic": "Network Motifs",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-085",
    "question": "In Boolean network modeling of gene regulatory circuits, what is the key difference between synchronous and asynchronous updating schemes?",
    "options": [
      "Synchronous updating uses continuous differential equations whereas asynchronous uses discrete logic",
      "Synchronous updating is only applicable to proteins, while asynchronous applies to RNA",
      "Synchronous updating updates all nodes simultaneously at each discrete clock step, which can create artificial limit cycles, whereas asynchronous updating updates one randomly chosen node at a time, providing more realistic biological trajectories",
      "Asynchronous updating requires all reactions to be irreversible"
    ],
    "correct": 2,
    "explanation": "In synchronous models (Kauffman networks), every gene state flips at identical clock ticks, which can trap models in deterministic cyclic attractors that are artifacts of artificial synchronization. Asynchronous updating selects nodes stochastically or based on time delays, better reflecting true cellular kinetics.",
    "topic": "Boolean Networks",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-086",
    "question": "How does the Context Likelihood of Relatedness (CLR) algorithm enhance gene regulatory network inference over simple mutual information metrics?",
    "options": [
      "By restricting all interactions strictly to linear Pearson correlations",
      "By enforcing that all genes have degree equal to 2",
      "By measuring promoter melting temperatures",
      "By calculating the statistical significance of mutual information scores relative to the background distribution of all MI scores for both interacting genes (z-score normalization), removing spurious high-background connections"
    ],
    "correct": 3,
    "explanation": "CLR computes a likelihood score based on the joint z-scores of mutual information: z_i = (MI_ij - μ_i) / σ_i and z_j = (MI_ij - μ_j) / σ_j. This corrects for promiscuous 'sticky' genes that exhibit high background mutual information with many random targets.",
    "topic": "Network Reverse Engineering",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-087",
    "question": "In kinetic modeling parameter estimation, what does 'Structural Non-Identifiability' imply?",
    "options": [
      "Certain model parameters cannot be uniquely determined regardless of the quantity and quality of noise-free ideal experimental data, due to mathematical redundancies in model equations",
      "The laboratory spectrophotometer is uncalibrated",
      "The model contains too few parameters to fit the data",
      "The biological organism has mutated during the experiment"
    ],
    "correct": 0,
    "explanation": "Structural identifiability is an intrinsic property of the model architecture and observational functions: if two different parameter sets yield mathematically identical output trajectories for all possible inputs, the parameters are structurally non-identifiable and cannot be resolved without model reparameterization.",
    "topic": "Parameter Estimation",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-088",
    "question": "In global sensitivity analysis, what does the Morris screening method (Method of Elementary Effects) measure across a model's parameter space?",
    "options": [
      "The exact Hessian matrix of second derivatives at the origin",
      "The mean and standard deviation of elementary effects computed along random trajectories through randomized parameter grids, efficiently screening out non-influential parameters at low computational cost",
      "The thermodynamic efficiency of ATP synthase",
      "The mutation rate per base pair per generation"
    ],
    "correct": 1,
    "explanation": "The Morris method is an efficient global screening technique. By sampling parameter space along randomized trajectories where one parameter is changed by a step Δ at a time, it calculates the distribution of elementary effects (EE). High mean indicates strong overall influence; high standard deviation indicates non-linear or interaction effects.",
    "topic": "Sensitivity Analysis",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-089",
    "question": "From a systems biology resource allocation perspective, why do rapidly proliferating cancer cells and yeast display aerobic glycolysis (the Warburg effect)?",
    "options": [
      "Because cancer cells completely lack functional mitochondria",
      "Because glycolysis produces 36 ATP per glucose, whereas respiration produces only 2",
      "Because the proteome investment required to generate ATP through glycolysis is much lower than the heavy proteome investment needed for mitochondrial respiratory complexes, maximizing growth rate under proteomic crowding constraints",
      "Because cancer cells are impermeable to oxygen gas"
    ],
    "correct": 2,
    "explanation": "Recent proteome allocation models show that respiratory enzymes (TCA cycle, electron transport chain, ATP synthase) require a large fraction of cellular protein mass and mitochondrial membrane area. Although glycolysis has low molar ATP yield (2 ATP/glucose), its enzymes have very high catalytic rates, producing more ATP per gram of proteome investment.",
    "topic": "Metabolic Systems Biology",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-090",
    "question": "In the dual-feedback synthetic genetic oscillator engineered by Stricker et al. (2008), what dynamic advantage is achieved by coupling a positive feedback loop to a negative feedback loop?",
    "options": [
      "It completely prevents transcription of the reporter gene",
      "It forces the period of oscillation to equal exactly 24 hours regardless of temperature",
      "It eliminates all metabolic burden on the host bacterium",
      "It generates robust, tunable limit-cycle oscillations across a much wider range of operating conditions and inducer concentrations than negative feedback alone"
    ],
    "correct": 3,
    "explanation": "While pure negative feedback oscillators (like the Repressilator) require delicate tuning of parameters to avoid damped oscillations, coupling positive autoregulation (which accelerates transcription and delays promoter clearance) with delayed negative feedback creates robust, high-amplitude, and frequency-tunable oscillations.",
    "topic": "Synthetic Oscillators",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-091",
    "question": "What is the outcome of applying van Kampen's System Size Expansion (Ω-expansion) to the Chemical Master Equation?",
    "options": [
      "In the leading order (Ω^0), it derives the deterministic macroscopic rate equations, while the next order (Ω^(-1/2)) yields the Linear Noise Approximation (Fokker-Planck equation for Gaussian fluctuations)",
      "It proves that stochastic noise is completely non-existent in biological cells",
      "It solves the entire human genome sequence",
      "It converts continuous variables into discrete binary bits"
    ],
    "correct": 0,
    "explanation": "Van Kampen's system size expansion expands molecular concentrations in powers of Ω^(-1/2) (where Ω is system volume). The macroscopic deterministic law emerges at order Ω^0, and fluctuations around the deterministic path are described by a linear Fokker-Planck equation (Linear Noise Approximation, LNA).",
    "topic": "Stochastic Modeling",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-092",
    "question": "In biological network analysis, how does the Louvain algorithm perform community detection via modularity optimization?",
    "options": [
      "By dividing the network in half along the longest geodesic path",
      "A heuristic two-step method that greedily moves individual nodes into neighboring communities to maximize modularity gains (ΔQ), followed by contracting identified communities into super-nodes and repeating iteratively",
      "By performing singular value decomposition on the adjacency matrix",
      "By sorting nodes strictly by their molecular weight"
    ],
    "correct": 1,
    "explanation": "The Louvain method is a fast, multi-scale modularity optimization algorithm: Phase 1 evaluates local modularity gain ΔQ for moving each node into neighboring communities until a local maximum is reached. Phase 2 aggregates the communities into super-nodes, and the process repeats hierarchically.",
    "topic": "Community Detection",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-093",
    "question": "What distinct insight does Uniform Random Sampling of FBA solution spaces provide that standard Flux Balance Analysis cannot?",
    "options": [
      "It predicts the exact tertiary crystal structure of all enzymes",
      "It measures real-time fluorescence in live cells",
      "It calculates the probability distributions and correlations of all feasible metabolic fluxes across the entire allowable solution space, without assuming an arbitrary cellular objective function (such as maximal biomass)",
      "It proves that all metabolic reactions proceed at the same velocity"
    ],
    "correct": 2,
    "explanation": "Standard FBA optimizes a specific objective (e.g., max biomass), identifying one corner/edge of the feasible flux polytope. Markov Chain Monte Carlo (MCMC) sampling (e.g. ACHR or coordinate hit-and-run) samples thousands of feasible steady-state points, characterizing the entire geometry, flux correlations, and flexibility of the metabolic space.",
    "topic": "Constraint-Based Modeling",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-094",
    "question": "What computational capability distinguishes OptStrain from OptKnock in metabolic strain engineering?",
    "options": [
      "OptStrain operates exclusively on mammalian neuronal networks",
      "OptStrain models stochastic single-molecule fluctuations",
      "OptStrain does not require a stoichiometric matrix",
      "OptStrain can identify both gene deletions (knockouts) AND the optimal insertion of non-native heterologous reactions (knock-ins) from a universal database to establish novel target synthesis pathways"
    ],
    "correct": 3,
    "explanation": "OptKnock is limited to deleting native reactions in a host network. OptStrain incorporates a curated universal database of biochemical reactions from diverse species, using mixed-integer linear programming to determine the optimal combination of heterologous pathway insertions (knock-ins) and native gene knockouts.",
    "topic": "Metabolic Engineering & Optimization",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-095",
    "question": "In computational systems biology, how is a Position Weight Matrix (PWM) utilized to identify transcription factor binding motifs?",
    "options": [
      "By calculating log-likelihood scores comparing observed nucleotide frequencies at each motif position against background genomic nucleotide probabilities (Score = Σ log(P_i,b / P_bg,b))",
      "By counting total cytosine-guanine (CG) dinucleotides across the whole genome",
      "By measuring the mass of the transcription factor on mass spectrometry",
      "By predicting RNA secondary structure folding energies"
    ],
    "correct": 0,
    "explanation": "A PWM (or position-specific scoring matrix, PSSM) captures motif sequence variability. For a given DNA sequence window, the binding affinity score is calculated by summing the log-odds ratios of observing each base b at position i relative to background frequency: Score = Σ log2(p_i,b / q_b).",
    "topic": "Motif Analysis",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-096",
    "question": "In dynamical bifurcation diagrams, what does a 'bistable region bounded by two saddle-node bifurcations' physically represent in a cellular decision circuit?",
    "options": [
      "A zone of continuous un-damped chaos",
      "A hysteresis zone where two distinct stable steady states (e.g., cell states A and B) coexist separated by an unstable manifold, producing a memory-bearing biological switch",
      "A region where all cells die instantly",
      "A condition where steady state concentrations are strictly zero"
    ],
    "correct": 1,
    "explanation": "In a bifurcation diagram plotting steady states against a control parameter (e.g., inducer concentration), an S-shaped curve features two fold/saddle-node bifurcations. Between these points, two stable states (upper and lower branches) coexist, separated by an unstable middle branch, creating an irreversible or hysteretic switch.",
    "topic": "Dynamical Systems",
    "difficulty": "Medium"
  },
  {
    "id": "SYS-097",
    "question": "In synthetic developmental biology, what mechanism enables Turing pattern formation (reaction-diffusion systems)?",
    "options": [
      "Two molecules that diffuse at identical rates without reacting",
      "A single non-diffusible repressor that degrades all mRNA",
      "An activator that stimulates its own production and that of an inhibitor, where the inhibitor diffuses significantly faster than the activator (local activation and long-range inhibition)",
      "Uniform mixing in a stirred bioreactor"
    ],
    "correct": 2,
    "explanation": "Alan Turing proved that spatial heterogeneity (spots, stripes) spontaneously emerges from a uniform state if an autocatalytic activator is coupled to an inhibitor, provided the inhibitor has a much larger diffusion coefficient (D_inhibitor >> D_activator), establishing 'local autoactivation and lateral/long-range inhibition'.",
    "topic": "Spatial Pattern Formation",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-098",
    "question": "How do synthetic CRISPR-based lineage recording systems (e.g., GESTALT or scGESTALT) reconstruct developmental cell family trees?",
    "options": [
      "By sequencing the entire host genome every 10 minutes",
      "By recording video microscopically inside live embryos",
      "By injecting fluorescent microspheres into the blastocyst",
      "By expressing Cas9 to introduce cumulative, irreversible insertions and deletions (indels) into a synthetic genomic barcode array over successive cell divisions, creating combinatorial phylogenetic lineage scars"
    ],
    "correct": 3,
    "explanation": "Lineage tracing arrays (e.g., GESTALT) place a synthetic DNA barcode targeted by Cas9/sgRNAs. As the embryo divides, stochastic non-homologous end joining (NHEJ) generates diverse irreversible insertion/deletion scars in the barcode. Sequencing barcodes from adult tissues enables hierarchical reconstruction of cell lineage trees.",
    "topic": "Synthetic Biology & Lineage Tracing",
    "difficulty": "Hard"
  },
  {
    "id": "SYS-099",
    "question": "What is the primary community role of the Synthetic Biology Open Language (SBOL) data standard?",
    "options": [
      "An open standard and visual notation (SBOL Visual) for electronically representing, sharing, and standardizing synthetic genetic designs (parts, devices, circuits, and implementation workflows)",
      "A commercial programming language for high-pressure liquid chromatography",
      "A standard file format for storing raw mass spectrometry data",
      "A clinical database for recording patient electronic health records"
    ],
    "correct": 0,
    "explanation": "SBOL is an open-source data exchange format and graphical glyph library developed by the synthetic biology community. It provides formal ontologies to capture both structural information (DNA sequences, parts, modules) and functional interactions (activation, repression, protein complexes) of engineered biological systems.",
    "topic": "Standards in Systems Biology",
    "difficulty": "Easy"
  },
  {
    "id": "SYS-100",
    "question": "In computational systems biology repositories, what is the BioModels Database?",
    "options": [
      "A directory of synthetic biology companies and startups",
      "A collection of 3D molecular structures of ribosomal proteins",
      "A database of synthetic oligonucleotides for PCR primers",
      "A globally curated open repository of published, peer-reviewed mathematical models of biological and biochemical processes described in SBML and other standard formats"
    ],
    "correct": 3,
    "explanation": "BioModels (hosted by EMBL-EBI) is the premier reference repository for systems biology models. It stores curated models encoded in standard formats (SBML, CellML) whose simulations have been independently verified to reproduce the figures and results of the original peer-reviewed publication.",
    "topic": "Standards in Systems Biology",
    "difficulty": "Easy"
  }
]
};
