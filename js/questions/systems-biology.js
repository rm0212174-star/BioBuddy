/**
 * BioBuddy - Systems Biology Question Bank
 * Exactly 100 Beginner-Friendly, Clear & Practical MCQs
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
        "Poisson distribution with uniform node connectivity across all degrees",
        "Power-law distribution P(k) ~ k^(-gamma) where few hub nodes possess high connectivity",
        "Gaussian normal distribution centered around the mean node degree",
        "Exponential distribution with rapid decay preventing hub formation"
      ],
      "correct": 1,
      "explanation": "Scale-free biological networks (protein-protein interactions, metabolic pathways) follow a power-law degree distribution, making them resilient to random node failure but acutely vulnerable to targeted attacks on high-degree hubs.",
      "topic": "Network Topologies",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-002",
      "question": "What fundamental assumption allows Flux Balance Analysis (FBA) to use linear programming?",
      "options": [
        "Unconstrained non-steady Michaelis-Menten kinetics",
        "Stochastic substrate diffusion across membranes",
        "Pseudo-steady state where internal metabolite concentrations are constant (S·v = 0)",
        "Constant Gibbs free energy consumption across all steps"
      ],
      "correct": 2,
      "explanation": "FBA assumes a pseudo-steady state (S · v = 0, where S is the stoichiometric matrix and v is the flux vector), allowing constraint-based linear programming to optimize an objective function like maximal biomass synthesis.",
      "topic": "Flux Balance Analysis",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-003",
      "question": "Which network motif filters out transient input pulses while responding to persistent signals?",
      "options": [
        "Coherent Type-1 Feed-Forward Loop (C1-FFL) with AND-gate logic",
        "Incoherent Type-1 Feed-Forward Loop (I1-FFL) with OR-gate logic",
        "Single-gene negative autoregulation loop",
        "Positive feedback loop with irreversible bistability"
      ],
      "correct": 0,
      "explanation": "A Coherent Type-1 Feed-Forward Loop with AND logic requires both the direct pathway (X->Z) and indirect pathway (X->Y->Z) to activate Z, effectively filtering out transient noise pulses while introducing a sign-sensitive delay for persistent signals.",
      "topic": "Network Motifs",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-004",
      "question": "In Metabolic Control Analysis, what does the Summation Theorem state for Flux Control Coefficients?",
      "options": [
        "The rate-limiting enzyme has a flux control coefficient of infinity",
        "The sum of all concentration control coefficients equals 1",
        "The product of all elasticity coefficients equals zero",
        "The sum of all flux control coefficients for a pathway flux equals 1"
      ],
      "correct": 3,
      "explanation": "The Kacser-Burns Summation Theorem states that the sum of the flux control coefficients of all enzymes in a metabolic pathway with respect to a given pathway flux is strictly equal to 1 (Σ C_Ei^J = 1).",
      "topic": "Metabolic Control Analysis",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-005",
      "question": "What is the standard XML-based format for exchanging biochemical reaction network models?",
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
      "question": "How did Gardner, Cantor, and Collins (2000) build a bistable synthetic genetic toggle switch?",
      "options": [
        "A constitutive riboswitch coupled to antisense RNA decay",
        "Three mutually inhibiting repressors in a cyclic ring",
        "A single positive autoregulatory factor",
        "Two mutually repressing transcription factors inhibiting each other"
      ],
      "correct": 3,
      "explanation": "The Gardner-Cantor-Collins toggle switch relies on mutual transcriptional repression: Repressor 1 inhibits promoter 2, and Repressor 2 inhibits promoter 1, producing two stable steady states switchable by thermal or chemical inducer pulses.",
      "topic": "Synthetic Gene Circuits",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-007",
      "question": "How does the synthetic 'Repressilator' circuit generate autonomous gene oscillations?",
      "options": [
        "A positive feedback loop with rapid phosphorylation",
        "A cyclic negative feedback loop of three repressors (TetR, LacI, cI)",
        "Two sigma factors competing for RNA polymerase",
        "Ubiquitin-mediated degradation of cryptochrome"
      ],
      "correct": 1,
      "explanation": "The Repressilator consists of a closed negative feedback loop of three repressor genes (LacI represses tetR, TetR represses cI, and cI represses lacI), generating periodic limit-cycle oscillations in bacterial reporter fluorescence.",
      "topic": "Synthetic Oscillators",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-008",
      "question": "In Metabolic Control Analysis, how is the Elasticity Coefficient (ε_S^v) of an isolated enzyme defined?",
      "options": [
        "Ratio of Km to catalytic turnover kcat",
        "Change in systemic pathway flux when enzyme amount doubles",
        "Fractional change in enzyme rate per fractional change in substrate/effector",
        "Gibbs free energy difference between transition state and substrate"
      ],
      "correct": 2,
      "explanation": "Elasticity (ε_S^v = (∂v/v) / (∂S/S)) is an intrinsic, local kinetic property describing how sensitive an isolated enzyme's rate v is to small perturbations in the concentration of metabolite S, holding all other variables constant.",
      "topic": "Metabolic Control Analysis",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-009",
      "question": "In quantitative metabolic flux determination, why is 13C-Metabolic Flux Analysis (13C-MFA) superior to stoichiometric FBA alone?",
      "options": [
        "It forces all reactions to be irreversible",
        "It eliminates the need for mass spectrometry or NMR",
        "It tracks isotope labeling in metabolites to resolve parallel/cyclic pathways",
        "It operates only under non-steady-state batch growth"
      ],
      "correct": 2,
      "explanation": "13C-MFA feeds carbon-13 labeled substrates and measures positional isotopomer/mass isotopomer distributions via GC-MS or NMR, resolving bidirectional fluxes, futile cycles, and split ratios that stoichiometric FBA cannot uniquely determine.",
      "topic": "Isotopic Flux Analysis",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-010",
      "question": "In Incoherent Type-1 Feed-Forward Loops (I1-FFL), what unique operational behavior is characteristically observed?",
      "options": [
        "Pulse generation and accelerated transcriptional response time",
        "Irreversible hysteretic switching between ON and OFF states",
        "Continuous undamped sinusoidal oscillations",
        "Permanent gene silencing via promoter methylation"
      ],
      "correct": 0,
      "explanation": "In an I1-FFL, activator X activates target Z directly, but also activates repressor Y which later represses Z. This produces a rapid initial pulse of Z followed by repression, generating a transient peak and dramatically shortening response time.",
      "topic": "Network Motifs",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-011",
      "question": "In Boolean gene network models, what represents a stable recurring cellular phenotype?",
      "options": [
        "Bifurcation manifold",
        "Nullcline",
        "Eigenvector",
        "Attractor"
      ],
      "correct": 3,
      "explanation": "In discrete Boolean networks where nodes are 0 or 1, trajectories deterministically transition through state spaces until converging into 'attractors' (fixed point attractors or cyclic limit cycles), representing stable cellular phenotypes or cell fates.",
      "topic": "Boolean Networks",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-012",
      "question": "What characterizes the m × n stoichiometric matrix S in genome-scale metabolic models?",
      "options": [
        "A dense square matrix with strictly positive determinant",
        "A sparse matrix with metabolites as rows and reactions as columns",
        "A matrix with reaction velocities as rows and enzymes as columns",
        "A matrix of positive forward rate constants"
      ],
      "correct": 1,
      "explanation": "The stoichiometric matrix S has m rows (metabolites) and n columns (reactions). Because most reactions involve only 2-4 metabolites, S is overwhelmingly sparse (>98% zeros), with negative entries for consumed substrates and positive for synthesized products.",
      "topic": "Stoichiometric Modeling",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-013",
      "question": "What term describes an abrupt qualitative change in steady states when a parameter crosses a threshold?",
      "options": [
        "Quorum quenching",
        "Michaelis-Menten saturation",
        "Thermodynamic reversibility",
        "Bifurcation"
      ],
      "correct": 3,
      "explanation": "Bifurcations (such as saddle-node bifurcations generating bistability, or supercritical Hopf bifurcations giving birth to limit-cycle oscillations) represent qualitative topological shifts in system dynamics as parameters vary.",
      "topic": "Dynamical Systems",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-014",
      "question": "What is the role of Quorum Sensing circuits (e.g., LuxI/LuxR) in synthetic biology?",
      "options": [
        "Inducing non-specific cell lysis in rich media",
        "Coordinating population-density-dependent gene expression via autoinducers",
        "Inactivating translation via riboswitch dimerization",
        "Transporting genomic DNA through Type IV pili"
      ],
      "correct": 1,
      "explanation": "Quorum sensing systems synthesize acyl-homoserine lactones (AHLs) via synthases (LuxI) that diffuse across cell membranes; at high cell density, intracellular AHL binds receptors (LuxR) to synchronize gene expression across bacterial populations.",
      "topic": "Cell-Cell Communication",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-015",
      "question": "When assessing the modularity of complex biological networks, the modularity score Q quantifies:",
      "options": [
        "Shortest path length between the two most distant proteins",
        "Number of isolated non-interacting nodes in the network",
        "Density of edges within communities vs expected random edge density",
        "Ratio of transcription factors to metabolic enzymes"
      ],
      "correct": 2,
      "explanation": "Modularity Q (Girvan-Newman algorithm) compares the fraction of network edges falling within delimited modules against the expected fraction if connections were randomly distributed, identifying cohesive functional biochemical modules.",
      "topic": "Network Modularity",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-016",
      "question": "What is the primary computational objective of Flux Variability Analysis (FVA) in genome-scale metabolic modeling?",
      "options": [
        "Determine min and max possible flux through each reaction in FBA",
        "Calculate exact metabolite concentrations inside the cytoplasm",
        "Simulate stochastic gene expression bursts at single-cell levels",
        "Map physical protein-protein interaction networks in yeast"
      ],
      "correct": 0,
      "explanation": "FVA solves two linear programming problems (minimization and maximization) for each reaction in the network subject to stoichiometric mass balance and the constraint that the objective function (e.g. biomass production) remains at or above a set percentage (e.g. 95% or 100%) of its optimal value.",
      "topic": "Constraint-Based Modeling",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-017",
      "question": "In metabolic reconstructions, what Boolean logic links genes of a heteromeric enzyme complex?",
      "options": [
        "Boolean OR logic",
        "Boolean AND logic",
        "Boolean NOT logic",
        "Boolean XOR logic"
      ],
      "correct": 1,
      "explanation": "Heteromeric complexes requiring all subunits simultaneously for catalytic activity are modeled with boolean AND relationships (e.g., GeneA AND GeneB). Isozymes catalyzing the same reaction independently are modeled with OR relationships (e.g., GeneA OR GeneB).",
      "topic": "Genome-Scale Models",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-018",
      "question": "How does the OptKnock computational bi-level optimization framework design microbial production strains?",
      "options": [
        "Mutating random codons until productivity rises",
        "Deleting essential ribosomal RNA operons",
        "Finding gene knockouts that couple target chemical synthesis to biomass growth",
        "Simulating fluid flow across the outer bacterial membrane"
      ],
      "correct": 2,
      "explanation": "OptKnock uses a bi-level mixed-integer linear programming (MILP) formulation where the outer problem optimizes chemical overproduction via gene deletions, while the inner problem simulates the organism optimizing its own growth, thereby ensuring that target synthesis becomes an obligate byproduct of growth.",
      "topic": "Metabolic Engineering & Optimization",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-019",
      "question": "Why does MOMA use quadratic programming (QP) to predict fluxes in gene knockout mutants?",
      "options": [
        "To find the mutant flux state closest (Euclidean distance) to wild-type flux",
        "Because quadratic equations can be solved without a computer",
        "To force all reaction velocities to equal zero",
        "Because deletions alter enzyme thermodynamics, not rates"
      ],
      "correct": 0,
      "explanation": "Unlike FBA, which assumes mutants immediately re-optimize for maximal growth, MOMA posits that newly engineered knockout strains initially attempt to maintain fluxes as close as possible to the wild-type state. It minimizes the squared Euclidean distance ||v_wt - v_mut||^2 via quadratic programming.",
      "topic": "Constraint-Based Modeling",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-020",
      "question": "How does ROOM differ from MOMA when predicting metabolic fluxes after a gene knockout?",
      "options": [
        "ROOM assumes all enzymes are constitutively OFF",
        "ROOM is restricted to eukaryotic organelles",
        "ROOM models non-linear Michaelis-Menten kinetics",
        "ROOM minimizes the count of significant flux changes using MILP"
      ],
      "correct": 3,
      "explanation": "MOMA often predicts widespread small adjustments across many reactions. ROOM uses mixed-integer linear programming to minimize the total count of flux changes beyond acceptable bounds, providing predictions that better match steady-state adapted knockout phenotypes.",
      "topic": "Constraint-Based Modeling",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-021",
      "question": "In Thermodynamic Flux Analysis (TFA), how do thermodynamic constraints enhance stoichiometric Flux Balance Analysis models?",
      "options": [
        "Enforcing flux only in directions with negative Gibbs free energy (ΔG < 0)",
        "Assuming all reactions operate at infinite velocity",
        "Holding reactor temperature constant at 25 °C",
        "Preventing any consumption of ATP"
      ],
      "correct": 0,
      "explanation": "Standard FBA can generate mathematically valid but biologically impossible internal cyclic fluxes (futile loops). TFA incorporates metabolite concentration bounds and standard transformed Gibbs energies (Δ_r G' = Δ_r G'° + RT ln Q < 0) to enforce strict thermodynamic directionality.",
      "topic": "Thermodynamics in Systems Biology",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-022",
      "question": "What mathematical strategy defines Dynamic Flux Balance Analysis (dFBA)?",
      "options": [
        "Performs whole-genome sequencing alignment of mutant strains",
        "Simulates single-molecule stochastic trajectories using Gillespie models",
        "Calculates structural network centrality metrics for metabolic graphs",
        "Couples pseudo-steady-state FBA with ODEs for extracellular metabolites"
      ],
      "correct": 3,
      "explanation": "dFBA divides time into small intervals. At each step, instantaneous extracellular substrate and biomass concentrations set exchange flux bounds for an LP problem; the resulting uptake and secretion rates are then integrated via ODEs to advance extracellular variables to the next time step.",
      "topic": "Dynamic Modeling",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-023",
      "question": "How do proteome-constrained models (e.g., GECKO) explain metabolic overflow like the Warburg effect?",
      "options": [
        "As a defect from random mitochondrial DNA mutations",
        "As an optimal trade-off because respiration requires more proteome mass per ATP",
        "As an artifact of linear programming objective functions",
        "As a consequence of low external glucose concentration"
      ],
      "correct": 1,
      "explanation": "Cells have a finite total membrane and cytosolic proteome capacity. Respiration has high biomass/ATP yield but requires bulky multi-protein complexes with low turnover numbers (kcat). Glycolytic fermentation has low yield but high catalytic efficiency per gram of protein, making it advantageous under rapid growth when proteomic space is limiting.",
      "topic": "Proteome-Constrained Models",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-024",
      "question": "What is an Elementary Flux Mode (EFM) in metabolic pathway analysis?",
      "options": [
        "Metabolite pool with the highest turnover number in the cell",
        "Single rate-limiting enzymatic reaction governing pathway flux",
        "Minimal non-decomposable set of reactions supporting steady state",
        "Complete set of all thermodynamically reversible reactions under physiological conditions"
      ],
      "correct": 2,
      "explanation": "An EFM is a minimal functional metabolic pathway: it satisfies steady-state mass balance (S * v = 0), obeys thermodynamic irreversibility, and is non-decomposable (no subset of reactions can independently maintain steady state). Any feasible metabolic flux is a convex linear combination of EFMs.",
      "topic": "Pathway Analysis",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-025",
      "question": "How do Extreme Pathways (ExPas) relate mathematically to Elementary Flux Modes (EFMs)?",
      "options": [
        "Sensitivity coefficients of all enzyme concentrations on pathway flux",
        "Eigenvalues of the stoichiometric matrix at thermodynamic equilibrium",
        "Generating vectors of the polyhedral flux cone with irreversible steps",
        "Clustering coefficients of hub nodes in directed transcriptional graphs"
      ],
      "correct": 2,
      "explanation": "ExPas represent the extreme rays (edges) of the convex polyhedral flux cone. When reversible reactions are decoupled into two distinct irreversible steps, ExPas form a minimal, linearly independent subset of the complete set of EFMs.",
      "topic": "Pathway Analysis",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-026",
      "question": "In Metabolic Control Analysis (MCA), what is stated by the Flux Connectivity Theorem for an intermediate pool metabolite S_j?",
      "options": [
        "Sum of (flux control coefficients × local elasticities for S_j) equals zero",
        "Flux control coefficients are inversely proportional to S_j concentration",
        "Non-zero elasticity requires zero flux control coefficient",
        "Sum of all elasticities in a pathway equals 1"
      ],
      "correct": 0,
      "explanation": "The Connectivity Theorem connects systemic system properties (control coefficients) to local kinetic properties (elasticities). For flux J through a network intermediate S_j, Σ [C_Ei^J * ε_Sj^vi] = 0 across all enzymes i interacting with metabolite S_j.",
      "topic": "Metabolic Control Analysis",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-027",
      "question": "In MCA, what is the sum of all concentration control coefficients (C_Ei^S) for any metabolite S?",
      "options": [
        "Σ C_Ei^S = infinity",
        "Σ C_Ei^S = 1",
        "Σ C_Ei^S = -1",
        "Σ C_Ei^S = 0"
      ],
      "correct": 3,
      "explanation": "Unlike flux control coefficients which sum to 1 (Flux Summation Theorem), concentration control coefficients for any intermediate metabolite S must sum exactly to 0: Σ C_Ei^S = 0. This implies that increasing some enzyme concentrations must lower the pool size if others raise it.",
      "topic": "Metabolic Control Analysis",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-028",
      "question": "In MCA, what does the Partitioned Response Theorem state for an external effector P?",
      "options": [
        "R_P^J = C_Ei^J + ε_P^vi",
        "R_P^J = C_Ei^J * ε_P^vi",
        "R_P^J = C_Ei^J / ε_P^vi",
        "R_P^J = (C_Ei^J)^2"
      ],
      "correct": 1,
      "explanation": "The Response Theorem formalizes how a change in external parameter P (e.g., drug, inhibitor, temperature) propagates through the system: R_P^J = (d ln J / d ln P) = (d ln J / d ln v_i) * (d ln v_i / d ln P) = C_Ei^J * ε_P^vi.",
      "topic": "Metabolic Control Analysis",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-029",
      "question": "In Biochemical Systems Theory (BST), how does an S-System differential equation model the rate of change of an internal metabolite X_i?",
      "options": [
        "dX_i / dt = V_max * X_i / (K_m + X_i)",
        "dX_i / dt = k * [X_i]^2 - k_cat",
        "dX_i / dt = Σ S_ij * v_j without power-law exponents",
        "dX_i / dt = alpha_i * prod(X_j^g_ij) - beta_i * prod(X_j^h_ij)"
      ],
      "correct": 3,
      "explanation": "The S-system formulation aggregates all production fluxes into a single power-law term α_i * Π (X_j^g_ij) and all consumption fluxes into another power-law term β_i * Π (X_j^h_ij), enabling logarithmic linearisation and analytical steady-state solving.",
      "topic": "Biochemical Systems Theory",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-030",
      "question": "Which topological characteristics define a 'Small-World' biological network according to the Watts-Strogatz model?",
      "options": [
        "Low clustering coefficient and very long path lengths",
        "High clustering coefficient and short average path length between nodes",
        "Complete absence of feedback loops or triangles",
        "Linear topology where every node has degree 2"
      ],
      "correct": 1,
      "explanation": "Watts-Strogatz small-world networks interpolate between regular lattices (which have high clustering but long path lengths) and random networks (which have low clustering and short path lengths). By rewiring a few edges, small-world networks achieve both high local clustering and very short global paths.",
      "topic": "Network Topologies",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-031",
      "question": "What is the degree distribution P(k) of an Erdős-Rényi classical random network with N nodes and connection probability p?",
      "options": [
        "Uniform distribution across degrees 1 to N",
        "Power-law distribution with a heavy tail",
        "Poisson distribution peaked around average degree <k> = p * (N - 1)",
        "Bimodal distribution with peaks at degrees 0 and N"
      ],
      "correct": 2,
      "explanation": "In an Erdős-Rényi random network, each of the N*(N-1)/2 possible edges is placed with independent probability p. The vertex degree follows a binomial distribution, which converges to a Poisson distribution P(k) = e^(-<k>) * <k>^k / k! for large N, lacking heavy-tailed hubs.",
      "topic": "Network Topologies",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-032",
      "question": "In protein-protein interaction (PPI) networks, how is the Betweenness Centrality of a protein node mathematically defined?",
      "options": [
        "Fraction of all shortest paths in the network passing through that node",
        "Total number of direct physical partners of that node",
        "Average molecular weight of all interacting partners",
        "Enzymatic turnover rate of the protein"
      ],
      "correct": 0,
      "explanation": "Betweenness centrality C_B(v) = Σ (σ_st(v) / σ_st) for all s ≠ v ≠ t, where σ_st is the total number of shortest paths from node s to node t and σ_st(v) is the number of those paths passing through v. High-betweenness nodes act as critical informational bottlenecks between network modules.",
      "topic": "Network Centrality",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-033",
      "question": "What does a high Closeness Centrality score indicate for a regulatory transcription factor in a cellular gene network?",
      "options": [
        "It binds promoters within 10 bp of the origin",
        "It has a short average geodesic distance to all other reachable nodes",
        "It is physically bound to the nuclear envelope",
        "It is completely isolated from downstream targets"
      ],
      "correct": 1,
      "explanation": "Closeness centrality is the reciprocal of the sum of shortest path distances from a node to all other nodes: C_C(v) = 1 / Σ d(v, u). A node with high closeness can rapidly influence or be influenced by other nodes via short signal transduction routes.",
      "topic": "Network Centrality",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-034",
      "question": "What is the 'Lethality-Centrality Rule' established by Jeong et al. (2001) for eukaryotic protein-protein interaction networks?",
      "options": [
        "Node degree correlates negatively with biological gene essentiality",
        "Peripheral nodes are more essential for viability than hub nodes",
        "Hub proteins are more essential for viability than peripheral nodes",
        "Essentiality is distributed uniformly regardless of node degree"
      ],
      "correct": 2,
      "explanation": "Jeong et al. showed in Saccharomyces cerevisiae that deleting highly connected hub proteins (high degree k) is far more likely to cause cell inviability/lethality than deleting low-connectivity nodes, demonstrating that network architecture confers mutational vulnerability concentrated at hubs.",
      "topic": "Network Biology",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-035",
      "question": "Biological networks (transcriptional, metabolic, protein-protein) typically exhibit which type of degree correlation (assortativity)?",
      "options": [
        "Negative assortativity, where high-degree hubs connect mainly to low-degree nodes",
        "Strong positive assortativity, where hubs wire only to other hubs",
        "Zero correlation identical to random shuffle models",
        "Periodic assortativity oscillating with the cell cycle"
      ],
      "correct": 0,
      "explanation": "Unlike technological or social networks which are often assortative (hubs connect to hubs), biological networks are disassortative (r < 0). Hubs connect predominantly to peripheral nodes, which isolates modules and prevents global cascade failure when individual hubs are perturbed.",
      "topic": "Network Topologies",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-036",
      "question": "What temporal order does a Single-Input Module (SIM) motif provide in bacterial regulons?",
      "options": [
        "Stochastic amplification of transcriptional noise",
        "Last-In, First-Out reversal of metabolic flux",
        "Bistable hysteretic switching between states",
        "First-In, First-Out temporal ordering based on activation thresholds"
      ],
      "correct": 3,
      "explanation": "In a SIM, one master regulator controls multiple target promoters with distinct binding affinities (activation thresholds). As the regulator's concentration rises gradually, promoters fire in strict temporal sequence (FIFO); when it decays, they turn off in reverse sequence (LIFO).",
      "topic": "Network Motifs",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-037",
      "question": "What structural architecture characterizes a Dense Overlapping Regulon (DOR) network motif?",
      "options": [
        "Layer of multiple regulators controlling an overlapping gene set",
        "Single master regulator controlling multiple genes independently",
        "Three-gene feedback loop generating self-sustaining oscillations",
        "Linear cascade of phosphorylation reactions in the cytoplasm"
      ],
      "correct": 0,
      "explanation": "A DOR (or multi-input module) consists of multiple input regulators that densely and combinatorially bind to overlapping sets of target operons. This allows cells to compute complex combinatorial decisions (e.g. integrating carbon, nitrogen, and stress cues simultaneously).",
      "topic": "Network Motifs",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-038",
      "question": "In transcription networks, what is the topological structure of the 'Bi-Fan' motif?",
      "options": [
        "One gene driven by two opposing promoters",
        "Bidirectional feedback between two sigma factors",
        "A ring of five genes each inhibiting the next",
        "Two upstream regulators both controlling two downstream target operons"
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
        "Negative cooperativity flattening the ligand binding saturation curve",
        "Positive cooperativity producing ultrasensitivity to ligand levels",
        "Competitive inhibition shifting the half-saturation point rightward",
        "Irreversible covalent modification of catalytic active sites"
      ],
      "correct": 1,
      "explanation": "When n > 1, binding of the first ligand molecule increases the affinity of subsequent binding sites (positive cooperativity). The binding curve transitions from a rectangular hyperbola (n = 1) to a steep sigmoidal curve, enabling switch-like biological responses.",
      "topic": "Enzyme Kinetics & Ultrasensitivity",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-040",
      "question": "When does a kinase-phosphatase cycle exhibit Goldbeter-Koshland 'zero-order ultrasensitivity'?",
      "options": [
        "When both enzymes operate far below saturation (Km >> [Substrate])",
        "When the reaction runs at absolute zero temperature",
        "When both kinase and phosphatase operate near substrate saturation (Km << [Substrate])",
        "When the substrate allosterically inhibits both enzymes"
      ],
      "correct": 2,
      "explanation": "Goldbeter and Koshland demonstrated that when both modifying enzymes are saturated with protein substrate (zero-order regime with respect to substrate), minute changes in the ratio of kinase to phosphatase activity produce an abrupt, step-like all-or-none switch in the fraction of phosphorylated protein.",
      "topic": "Ultrasensitivity",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-041",
      "question": "In the three-tier MAPK cascade (Raf -> MEK -> ERK), what feature amplifies ultrasensitivity?",
      "options": [
        "Direct nuclear export of unmodified Raf",
        "Constitutive dephosphorylation by ribonucleases",
        "Dual phosphorylation required for activation at the MEK and ERK tiers",
        "Irreversible proteasomal degradation within milliseconds"
      ],
      "correct": 2,
      "explanation": "Both MEK and ERK require two separate phosphorylation events (on specific Thr and Tyr motifs) by upstream kinases to become catalytically active. Huang and Ferrell demonstrated that cascading two-step distributive phosphorylation mechanisms produces steep, switch-like Hill coefficients (n_eff > 4-5).",
      "topic": "Signaling Cascades",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-042",
      "question": "For a dynamical system modeled by non-linear ODEs (dx/dt = f(x)), how is the Jacobian matrix J evaluated at a fixed point x* defined?",
      "options": [
        "Matrix of partial derivatives J_ij = ∂f_i / ∂x_j evaluated at x*",
        "Inverse of the Michaelis-Menten saturation constants",
        "Integral of all species concentrations over time",
        "Diagonal matrix of stoichiometric coefficients"
      ],
      "correct": 0,
      "explanation": "The Jacobian matrix J represents the linear approximation of the non-linear vector field in the infinitesimal neighborhood of a steady state: J_ij = (∂f_i / ∂x_j)|_x*. The eigenvalues of J determine the local stability and bifurcation characteristics of the fixed point.",
      "topic": "Dynamical Systems",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-043",
      "question": "What is the necessary and sufficient condition for local asymptotic stability of an ODE steady state?",
      "options": [
        "Trace of the Hessian matrix is strictly non-negative",
        "All eigenvalues of the Jacobian have positive real parts",
        "Determinant of the stoichiometric matrix equals zero",
        "All eigenvalues of the Jacobian have negative real parts"
      ],
      "correct": 3,
      "explanation": "According to Lyapunov's indirect linearization theorem, if all eigenvalues of the Jacobian have negative real parts (Re(λ) < 0), any small perturbation around the fixed point decays exponentially to zero over time, ensuring asymptotic stability.",
      "topic": "Dynamical Systems",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-044",
      "question": "What qualitative dynamical change occurs at a supercritical Hopf bifurcation in a biochemical feedback system?",
      "options": [
        "A stable node collapses into a completely unstable saddle point",
        "A stable steady state transitions into a stable limit-cycle oscillation",
        "Two alternative stable steady states merge into an unstable node",
        "Metabolic flux reverses direction across all irreversible reactions"
      ],
      "correct": 1,
      "explanation": "At a supercritical Hopf bifurcation, the real part of a pair of complex conjugate eigenvalues passes through zero from negative to positive. The stable equilibrium point transitions into an unstable focus surrounded by a small, stable periodic limit-cycle orbit.",
      "topic": "Dynamical Systems",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-045",
      "question": "Which bifurcation generates bistability and hysteresis in biological toggle switches?",
      "options": [
        "Period-doubling bifurcation",
        "Supercritical pitchfork bifurcation",
        "Neimark-Sacker bifurcation",
        "Saddle-node (fold) bifurcation"
      ],
      "correct": 3,
      "explanation": "A saddle-node bifurcation occurs when a stable node and an unstable saddle point coalesce and annihilate. In bistable switches, two saddle-node bifurcations mark the boundaries of a hysteresis loop where two distinct stable steady states coexist.",
      "topic": "Dynamical Systems",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-046",
      "question": "In the Goodwin oscillator, what is required for a negative feedback loop to sustain oscillations?",
      "options": [
        "One variable with zero degradation",
        "At least three variables and sufficiently high Hill cooperativity",
        "A positive feedback loop with no delays",
        "Two variables with linear non-cooperative kinetics (n = 1)"
      ],
      "correct": 1,
      "explanation": "Goodwin proved that in a linear negative feedback loop with three variables, sustained oscillations cannot occur with low cooperativity; a Hill coefficient n > 8 (or time delays / additional intermediate tiers) is required to destabilize the steady state via a Hopf bifurcation.",
      "topic": "Biological Oscillators",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-047",
      "question": "What does the Chemical Master Equation (CME) describe in stochastic biological modeling?",
      "options": [
        "Macroscopic deterministic concentration of reactants over time",
        "Average velocity of molecules diffusing across a membrane",
        "Time evolution of the probability distribution P(n, t) over discrete molecule counts",
        "Enthalpy change of an enzyme-catalyzed reaction"
      ],
      "correct": 2,
      "explanation": "The CME is a continuous-time, discrete-state Markov process equation: dP(x,t)/dt = Σ [a_j(x - v_j) * P(x - v_j, t) - a_j(x) * P(x, t)]. It gives the exact probability of finding the system in discrete state x at time t, accounting for intrinsic molecular randomness.",
      "topic": "Stochastic Modeling",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-048",
      "question": "In Gillespie's SSA (Direct Method), how is the time step tau to the next reaction chosen?",
      "options": [
        "tau is drawn from an exponential distribution with rate a_0 (total propensity)",
        "tau is a fixed constant step (0.001 s) and all reactions fire together",
        "tau is calculated by differentiating the Michaelis-Menten equation",
        "Reactions are selected strictly in alphabetical order"
      ],
      "correct": 0,
      "explanation": "The Gillespie SSA is an exact Monte Carlo method: the probability that the next reaction occurs in time interval (t, t+τ) follows an exponential distribution with parameter a_0 = Σ a_j. A random number determines τ, and a second random number selects reaction μ with probability a_μ / a_0.",
      "topic": "Stochastic Simulation",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-049",
      "question": "What is the main computational advantage of Tau-Leaping over the exact Gillespie SSA?",
      "options": [
        "It replaces stochastic variables with constant integers",
        "It leaps over many reaction events per interval tau, accelerating simulation",
        "It eliminates the need to calculate reaction propensities",
        "It solves the Chemical Master Equation analytically"
      ],
      "correct": 1,
      "explanation": "The exact Gillespie algorithm simulates every single molecular reaction event, becoming prohibitively slow when molecules are abundant. Tau-leaping advances the simulation by a larger interval τ during which propensities remain approximately constant, generating Poisson random numbers of reaction firings.",
      "topic": "Stochastic Simulation",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-050",
      "question": "In single-cell systems biology, what is the mechanistic distinction between 'intrinsic noise' and 'extrinsic noise' in gene expression?",
      "options": [
        "Intrinsic noise is from gamma radiation; extrinsic noise is from heat",
        "Intrinsic noise affects proteins; extrinsic noise affects lipids",
        "Intrinsic noise comes from probabilistic single-locus reactions; extrinsic from global cell variations",
        "Intrinsic noise is deterministic; extrinsic noise is imaginary"
      ],
      "correct": 2,
      "explanation": "Intrinsic noise originates from the stochastic timing of transcription and translation at identical promoter copies within a single cell. Extrinsic noise arises from global physiological fluctuations among cells in a population, such as variable numbers of RNA polymerases, ribosomes, or regulatory transcription factors.",
      "topic": "Cellular Noise",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-051",
      "question": "How did Elowitz et al. (2002) separate intrinsic and extrinsic noise in single E. coli cells?",
      "options": [
        "Two identical promoters driving different fluorescent reporters (CFP and YFP) in one cell",
        "One fluorescent protein measured at varying laser powers",
        "Pulse-chase radiolabeling of total polypeptide chains",
        "Quantitative Western blotting across cell populations"
      ],
      "correct": 0,
      "explanation": "Elowitz et al. placed two identical promoters driving CFP (cyan) and YFP (yellow) equidistant from the replication origin. In individual cells, extrinsic noise causes both colors to fluctuate together (correlated variance), while intrinsic noise causes discrepancies between CFP and YFP (uncorrelated variance).",
      "topic": "Cellular Noise",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-052",
      "question": "For a gene expression process, what does a Fano factor (variance divided by mean, σ^2 / μ) significantly greater than 1 indicate?",
      "options": [
        "Complete absence of post-transcriptional messenger RNA decay",
        "Constitutive Poissonian transcription with constant initiation rate",
        "Deterministic zero-noise transcription across all cell divisions",
        "Transcriptional bursting between active and inactive gene states"
      ],
      "correct": 3,
      "explanation": "For a standard Poisson birth-death process (constitutive transcription), variance equals the mean, giving a Fano factor = 1. A Fano factor >> 1 is the hallmark of transcriptional bursting (two-state promoter kinetics), generating super-Poissonian noise and cell-to-cell heterogeneity.",
      "topic": "Cellular Noise",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-053",
      "question": "What is the biological role of phenotypic switching and bacterial persistence in isogenic microbial populations?",
      "options": [
        "A bet-hedging strategy where a subpopulation enters a dormant, stress-tolerant state",
        "A metabolic failure from losing all ribosomes",
        "A mechanism to accelerate homologous recombination",
        "An obligate prerequisite for spore germination"
      ],
      "correct": 0,
      "explanation": "Bacterial persistence is a non-genetic bet-hedging mechanism driven by stochastic fluctuations in toxin-antitoxin modules (e.g., HipA/HipB). Persister cells suspend translation and division; although non-growing, they survive bactericidal antibiotics that target active cell-wall or protein synthesis.",
      "topic": "Phenotypic Heterogeneity",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-054",
      "question": "In bacterial chemotaxis, what mechanism ensures 'Robust Perfect Adaptation' to attractants?",
      "options": [
        "Linear proportional feedback with high gain",
        "Irreversible proteolysis of flagellar motor proteins",
        "Constitutive high-speed transcription of CheY",
        "Integral feedback control via receptor methylation/demethylation (CheR/CheB)"
      ],
      "correct": 3,
      "explanation": "Barkai and Leibler demonstrated that exact adaptation in chemotaxis is robust to parameter variations because CheR methylates receptors at a constant rate, while CheB demethylates only receptors in the active kinase state. This mathematical structure executes integral control, driving steady-state receptor activity precisely back to pre-stimulus baseline.",
      "topic": "Sensory Adaptation",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-055",
      "question": "How does a synthetic transcriptional band-pass filter circuit operate?",
      "options": [
        "Amplifies high-frequency electrical signals in culture broth",
        "Activates reporter expression only within an intermediate inducer concentration window",
        "Filters out DNA fragments smaller than 500 bp",
        "Enables maximal transcription across all conditions"
      ],
      "correct": 1,
      "explanation": "A synthetic band-pass filter combines a low-pass and high-pass subcircuit (e.g. an incoherent feedforward loop). At low inducer concentrations, activation threshold is not met; at high concentrations, a repressor with higher threshold silences the reporter, leaving an intermediate permissive expression window.",
      "topic": "Synthetic Gene Circuits",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-056",
      "question": "What are the two structurally and functionally distinct domains that comprise a bacterial regulatory riboswitch?",
      "options": [
        "A catalytic zinc finger domain and a leucine zipper domain",
        "A hydrophobic transmembrane domain and an extracellular signal peptide",
        "An aptamer domain that selectively binds a specific metabolite ligand",
        "A 5' methyl-guanosine cap and a 3' poly-A tail"
      ],
      "correct": 2,
      "explanation": "Riboswitches are structured cis-regulatory mRNA elements. The aptamer domain acts as the sensory receptor, binding specific metabolites (amino acids, nucleobases, TPP, SAM). Ligand binding stabilizes a structure that refolds the downstream expression platform into an intrinsic terminator hairpin or sequesters the Shine-Dalgarno sequence.",
      "topic": "RNA Regulatory Systems",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-057",
      "question": "How does CRISPR interference (CRISPRi) repress target genes in bacteria without cutting DNA?",
      "options": [
        "Cas13 cleaves cytoplasmic mRNAs",
        "Active Cas9 cuts dsDNA to cause nonsense decay",
        "Catalytically dead Cas9 (dCas9) sterically blocks RNA polymerase",
        "Zinc-finger recombinases excise genomic promoters"
      ],
      "correct": 2,
      "explanation": "dCas9 lacks endonuclease catalytic cleavage activity due to mutations in its RuvC and HNH nuclease domains. When complexed with a single guide RNA (sgRNA), dCas9 binds tightly to target promoter or coding sequences, physically obstructing RNA polymerase progression and achieving reversible, titratable gene silencing.",
      "topic": "Synthetic Biology Tools",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-058",
      "question": "How do serine integrases (e.g., Bxb1 or ϕC31) enable permanent, non-volatile state memory in synthetic biological state machines?",
      "options": [
        "Site-specific irreversible inversion or excision between attP and attB",
        "Random homologous recombination across long genomic repeat tracts",
        "Non-homologous end joining of double-strand chromosomal breaks",
        "Transposition mediated by target-site duplication and transposases"
      ],
      "correct": 0,
      "explanation": "Serine integrases recombine specific attP and attB attachment sites. In the absence of an excisionase (recombination directionality factor, RDF), the resulting attL and attR hybrid sites cannot be recleaved by the integrase alone, permanently inverting DNA promoters or coding frames and locking genetic state without continuous metabolic energy consumption.",
      "topic": "Synthetic Memory & Circuits",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-059",
      "question": "In BioBrick assembly (RFC 10), what happens when an SpeI end is ligated to an XbaI end?",
      "options": [
        "Ligation fails because overhangs are non-complementary",
        "They regenerate an intact EcoRI site",
        "They cause frameshift mutations in all ORFs",
        "They form a mixed 6-bp scar that neither SpeI nor XbaI can cut"
      ],
      "correct": 3,
      "explanation": "SpeI (A'CTAG,T) and XbaI (T'CTAG,A) generate identical 5'-CTAG sticky overhangs. Their ligation forms an ACTAGA scar that is recognized by neither enzyme, ensuring that outer prefix (EcoRI, XbaI) and suffix (SpeI, PstI) restriction sites remain unique for iterative modular cloning.",
      "topic": "DNA Assembly Standards",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-060",
      "question": "What is the key mechanistic advantage of Golden Gate Assembly over standard restriction-ligation cloning?",
      "options": [
        "It eliminates DNA ligase by using homologous recombination",
        "It uses Type IIS restriction enzymes that cut outside their recognition site",
        "It operates at 95 °C to prevent unwanted enzyme activity",
        "It works only on circular single-stranded viral RNA"
      ],
      "correct": 1,
      "explanation": "Type IIS restriction enzymes bind to an asymmetric recognition site and cleave downstream outside of it (e.g., BsaI recognizes GGTCTC and cleaves 1/5 bp away). Because recognition sequences are placed facing outward on destination vectors, they are eliminated upon ligation, preventing re-cleavage and allowing simultaneous one-pot multi-fragment assembly.",
      "topic": "DNA Assembly Standards",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-061",
      "question": "In synthetic gene circuit engineering, what does the term 'Retroactivity' refer to?",
      "options": [
        "Ability of an engineered circuit to reverse mutations",
        "Radioactive decay of phosphorus in synthetic plasmids",
        "Time delay required to transcribe synthetic mRNA",
        "Downstream load exerted on an upstream module when its output binds targets"
      ],
      "correct": 3,
      "explanation": "In analogy to electrical circuits where connecting a load alters output voltage, retroactivity in biology occurs when an upstream regulator's free concentration is depleted or buffered because it binds to numerous downstream operator sites, perturbing upstream response dynamics.",
      "topic": "Synthetic Circuit Dynamics",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-062",
      "question": "In WGCNA, why are pairwise gene correlations raised to a soft-thresholding power beta?",
      "options": [
        "Hard cutoffs eliminate all negative associations",
        "Soft thresholding emphasizes strong correlations to approximate scale-free topology",
        "PCA projects data onto orthogonal axes",
        "Hierarchical clustering uses Euclidean distances"
      ],
      "correct": 1,
      "explanation": "WGCNA constructs adjacency matrices using soft thresholding. Raising absolute correlation to power β suppresses background noise and weak connections while emphasizing strong co-expression links, ensuring the resulting network matches scale-free power-law topology (R^2 > 0.8) without losing continuous quantitative edge weights.",
      "topic": "Co-expression Networks",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-063",
      "question": "In WGCNA, what does the Topological Overlap Matrix (TOM) quantify between two genes i and j?",
      "options": [
        "Exact sequence homology between promoters",
        "Physical distance between chromosomal loci in megabases",
        "Similarity based on both direct correlation and shared network neighbors",
        "Difference in mRNA half-lives"
      ],
      "correct": 2,
      "explanation": "TOM incorporates higher-order network structure: TOM_ij = (l_ij + a_ij) / (min(k_i, k_j) + 1 - a_ij), where l_ij = Σ a_iu * a_uj represents shared mutual neighbors. This minimizes sensitivity to spurious isolated correlations and produces cohesive functional modules.",
      "topic": "Co-expression Networks",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-064",
      "question": "Which statistical distribution is standardly used in Gene Ontology (GO) over-representation tests?",
      "options": [
        "Hypergeometric distribution",
        "Normal (Gaussian) distribution",
        "Exponential distribution",
        "Uniform continuous distribution"
      ],
      "correct": 0,
      "explanation": "The sampling of genes without replacement from a finite genomic background follows a hypergeometric distribution: P(X = k) = [C(K, k) * C(N - K, n - k)] / C(N, n). Fisher's exact test calculates the cumulative upper-tail p-value for over-representation.",
      "topic": "Enrichment Analysis",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-065",
      "question": "What is the primary conceptual advantage of Gene Set Enrichment Analysis (GSEA) over standard over-representation analysis (ORA)?",
      "options": [
        "It analyzes only genes with known 3D structures",
        "It evaluates all ranked genes without requiring arbitrary significance cutoffs",
        "It calculates exact mass balances for metabolic networks",
        "It guarantees false discovery rates equal zero"
      ],
      "correct": 1,
      "explanation": "ORA discards valuable information by imposing an arbitrary cutoff (e.g. p < 0.05, fold-change > 2) and ignoring genes below the threshold. GSEA uses all genes ranked by differential expression, calculating a running-sum Kolmogorov-Smirnov-like Enrichment Score (ES) to detect coordinated subtle shifts across an entire pathway.",
      "topic": "Enrichment Analysis",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-066",
      "question": "How does the ARACNE algorithm prune indirect interactions in gene regulatory triangles (X->Y->Z)?",
      "options": [
        "Deleting the gene with the lowest GC content",
        "Assuming all transcription factors are identical",
        "Applying the Data Processing Inequality (DPI) to remove the weakest edge",
        "Setting all edge weights to 1.0"
      ],
      "correct": 2,
      "explanation": "ARACNE calculates Mutual Information (MI) between all gene pairs. For every triplet of interacting genes (triangles), it invokes the Data Processing Inequality (DPI): if X influences Z solely via Y, then MI(X, Z) ≤ min[MI(X, Y), MI(Y, Z)]. ARACNE removes the edge with the lowest MI, eliminating indirect associations.",
      "topic": "Network Reverse Engineering",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-067",
      "question": "Which machine learning method does GENIE3 use to infer gene regulatory networks?",
      "options": [
        "Tree-based ensemble regression (Random Forests)",
        "Single-layer linear perceptrons",
        "K-means clustering",
        "Hidden Markov models of promoters"
      ],
      "correct": 0,
      "explanation": "GENIE3 decomposes network inference into p individual regression tasks (one for each of the p genes). For each gene, a Random Forest or Extra-Trees regression ensemble is trained to predict its expression profile using the expression of potential transcription factors, deriving edge weights from feature importance metrics.",
      "topic": "Network Reverse Engineering",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-068",
      "question": "In single-cell RNA-sequencing (scRNA-seq) trajectory inference, what does 'pseudotime' measure?",
      "options": [
        "Physical age of the incubator in hours",
        "Half-life of mitochondrial rRNA",
        "Clock time when the sequencing flow cell was loaded",
        "Metric ordering single cells along an inferred developmental trajectory"
      ],
      "correct": 3,
      "explanation": "Pseudotime represents an abstract coordinate that measures how far an individual cell has progressed along a continuous biological differentiation or dynamic trajectory (e.g. hematopoiesis). It is reconstructed by computing shortest paths along low-dimensional manifolds or minimum spanning trees across transcriptomic profiles.",
      "topic": "Single-Cell Systems Biology",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-069",
      "question": "What is 'metabolic channeling' within multi-enzyme complexes (metabolons)?",
      "options": [
        "Direct transfer of intermediates between active sites without bulk diffusion",
        "Converting all glycolytic intermediates to CO2 instantaneously",
        "Pumping metabolites across the outer membrane via ABC transporters",
        "Random diffusion of metabolites in the extracellular matrix"
      ],
      "correct": 0,
      "explanation": "Metabolons assemble sequential metabolic enzymes into physical complexes (e.g., tryptophan synthase, TCA cycle complexes). Substrate channeling tunnels labile or toxic intermediates directly between adjacent active sites, accelerating pathway throughput, sequestering intermediates, and reducing solvent dilution.",
      "topic": "Metabolic Channels & Metabolons",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-070",
      "question": "In network motif theory, what distinguishes Coherent from Incoherent Feed-Forward Loops (FFLs)?",
      "options": [
        "Incoherent FFLs lack any intermediate transcriptional regulators",
        "In incoherent FFLs, direct and indirect paths share the same net sign",
        "Coherent FFLs operate strictly via post-translational modifications",
        "In coherent FFLs, direct and indirect paths share the same net sign"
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
        "It acts as a pulse generator that immediately silences output",
        "It acts as a sign-sensitive delay for OFF-steps",
        "It generates sustained limit-cycle oscillations with fixed frequency",
        "It permanently represses both upstream regulators"
      ],
      "correct": 1,
      "explanation": "With OR logic at target Z, either X or Y can keep Z active. When input X activates, Z fires immediately via the direct link. When input X turns off, indirect pathway Y remains temporarily elevated, delaying the shutdown of Z and filtering out temporary drops in signal.",
      "topic": "Network Motifs",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-072",
      "question": "In mammalian hematopoiesis, how do GATA-1 and PU.1 govern stem cell lineage choice?",
      "options": [
        "They form a heterodimer activating pluripotency genes",
        "They cleave each other via intrinsic protease activity",
        "They mutually repress each other's expression (toggle switch)",
        "They permanently inactivate RNA polymerase II"
      ],
      "correct": 2,
      "explanation": "GATA-1 and PU.1 form a canonical mutual-inhibition toggle circuit: GATA-1 inhibits PU.1 and activates erythroid genes, while PU.1 inhibits GATA-1 and activates myeloid/lymphoid genes. This generates a bistable phase portrait with two mutually exclusive stable cell fates.",
      "topic": "Cell Fate Decisions",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-073",
      "question": "What algorithmic paradigm is implemented by OptGene to identify optimal metabolic gene knockout targets for strain design?",
      "options": [
        "Dynamic programming computing optimal sequence alignment scores",
        "Linear programming guaranteeing global optimal growth solutions",
        "Genetic algorithms exploring non-linear metabolic knockout spaces",
        "Monte Carlo sampling of Brownian motion trajectories in fluids"
      ],
      "correct": 2,
      "explanation": "OptGene uses evolutionary algorithms (mutation, crossover, selection of binary gene deletion chromosomes) to solve the strain design problem. This allows formulation of non-linear and non-convex objective functions (e.g. maximizing biomass-product yield, BPCY) that cannot be handled by OptKnock's MILP formulation.",
      "topic": "Metabolic Engineering & Optimization",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-074",
      "question": "In graph community detection, how does the Markov Cluster Algorithm (MCL) partition biological networks into functional modules?",
      "options": [
        "By iteratively alternating between 'Expansion' and 'Inflation'",
        "By deleting edges randomly until only isolated nodes remain",
        "By fitting a Gaussian distribution to node degree",
        "By calculating the exact eigenvalues of the stoichiometric matrix"
      ],
      "correct": 0,
      "explanation": "MCL is based on the principle that random walks in a network rarely leave a dense cluster. It alternates two operators on the transition matrix: Expansion (multiplying the matrix by itself, spreading flow) and Inflation (raising entries to power p followed by column normalization, concentrating flow within clusters).",
      "topic": "Community Detection",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-075",
      "question": "What principle underlies Eigenvector Centrality and Google's PageRank algorithm when applied to biological regulatory networks?",
      "options": [
        "Determined entirely by GC nucleotide percentage",
        "Determined strictly by alphabetical gene symbol order",
        "Inversely proportional to protein phosphorylation sites",
        "A node's centrality is proportional to the sum of its neighbors' centralities"
      ],
      "correct": 3,
      "explanation": "Eigenvector centrality defines node importance recursively: x_v = (1/λ) * Σ A_vu * x_u. A node achieves high centrality if it is linked to other high-scoring nodes. PageRank adapts this with a damping factor (accounting for random jumps) to model directed information flow.",
      "topic": "Network Centrality",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-076",
      "question": "In Global Sensitivity Analysis of systems biology models, what does a first-order Sobol index (S_i) quantify?",
      "options": [
        "Slope of the tangent line at one nominal parameter value",
        "Fraction of total output variance caused solely by parameter X_i",
        "Probability of model divergence to infinity",
        "Number of differential equations in the model"
      ],
      "correct": 1,
      "explanation": "Sobol sensitivity analysis is a variance-decomposition method: total variance V(Y) = Σ V_i + Σ V_ij + ... The first-order sensitivity index S_i = V_i / V(Y) = Var[E(Y|X_i)] / V(Y) measures the main individual effect of parameter X_i alone across its entire uncertainty distribution.",
      "topic": "Sensitivity Analysis",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-077",
      "question": "By the Poincaré-Bendixson Theorem, what behavior is IMPOSSIBLE in a 2D autonomous ODE system?",
      "options": [
        "Stable limit-cycle oscillations",
        "Stable focus steady states",
        "Saddle points with real eigenvalues",
        "Deterministic chaos (strange attractors)"
      ],
      "correct": 3,
      "explanation": "The Poincaré-Bendixson theorem states that any bounded trajectory in a 2D planar continuous phase space that does not contain equilibria must approach a periodic orbit (limit cycle). Trajectories cannot cross themselves in 2D; therefore, deterministic chaos requires at least three autonomous variables.",
      "topic": "Dynamical Systems",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-078",
      "question": "What is the defining signature of 'hysteresis' in an engineered synthetic biological toggle switch?",
      "options": [
        "The system output oscillates at a fixed frequency independent of inputs",
        "The system's current state depends on its past history",
        "The switch irreversibly degrades all plasmids upon activation",
        "The switch operates identically in forward and reverse directions without lag"
      ],
      "correct": 1,
      "explanation": "Hysteresis arises from bistability. When an inducer drives a system across a saddle-node bifurcation into the ON state, decreasing inducer concentration does not immediately flip it back; it remains trapped in the ON basin of attraction until the lower saddle-node threshold is reached.",
      "topic": "Dynamical Systems",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-079",
      "question": "Why does high mRNA co-expression between two genes NOT prove their proteins physically interact?",
      "options": [
        "Protein interactions occur only between non-homologous genes",
        "mRNA molecules never translate in co-expressed operons",
        "Co-expression can simply reflect shared upstream transcriptional regulators",
        "Transcriptomics cannot measure mRNA"
      ],
      "correct": 2,
      "explanation": "Co-expression implies coordinated transcriptional regulation (e.g. genes co-regulated by the same sigma factor or transcription factor). Many co-expressed proteins function in the same pathway without ever physically touching. Conversely, transient regulatory interactions (e.g. kinase-substrate) often show zero co-expression.",
      "topic": "Network Biology",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-080",
      "question": "In the bacterial stringent response, what alarmone does RelA synthesize when uncharged tRNAs stall ribosomes?",
      "options": [
        "Guanosine tetraphosphate and pentaphosphate ((p)ppGpp)",
        "Cyclic AMP (cAMP)",
        "Nicotinamide adenine dinucleotide (NADH)",
        "Inositol trisphosphate (IP3)"
      ],
      "correct": 0,
      "explanation": "During amino acid starvation, uncharged tRNAs bind to the ribosomal A-site, triggering the ribosome-associated enzyme RelA to synthesize (p)ppGpp from ATP and GTP/GDP. (p)ppGpp binds RNA polymerase directly, repressing rRNA/tRNA synthesis and reprogramming transcription toward amino acid biosynthetic genes.",
      "topic": "Microbial Regulatory Networks",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-081",
      "question": "How do de novo designed RNA 'Toehold Switches' execute programmable logic in synthetic ribocomputing?",
      "options": [
        "They cleave target mRNA via ribozyme cores",
        "A hairpin sequesters the RBS/start codon until unfolded by a trigger RNA",
        "They recruit DNA methyltransferases to histones",
        "They covalently bind amino acids like tRNA synthetases"
      ],
      "correct": 1,
      "explanation": "Engineered by Green et al., toehold switches contain an unconstrained single-stranded toehold at the 5' end of a hairpin that sequesters the ribosome binding site (RBS). An arbitrary trigger RNA binds the toehold, driving a branch migration that unwinds the stem and exposes the RBS for translation initiation.",
      "topic": "Synthetic RNA Circuits",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-082",
      "question": "What is 'metabolic burden' caused by high-level plasmid gene expression in engineered bacteria?",
      "options": [
        "Chemical oxidation of the outer membrane",
        "Thermal denaturation of host chaperones at 37 °C",
        "Sequestration of shared host resources (ribosomes, RNA Pol, ATP, precursors)",
        "Overproduction of chromosomal genomic DNA"
      ],
      "correct": 2,
      "explanation": "Overexpressing synthetic circuits diverts critical cellular machinery (ribosomes, RNA polymerase, nucleotides, amino acids) away from endogenous maintenance and growth. This drain ('metabolic burden') slows host growth and exerts selective pressure that enriches for broken, silenced circuit mutants.",
      "topic": "Synthetic Biology Burden",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-083",
      "question": "What dynamic advantage does Negative Autoregulation (NAR) give a gene circuit vs an unregulated promoter?",
      "options": [
        "Faster rise-time to steady state and reduced cell-to-cell protein noise",
        "Severe time delay and sustained oscillations",
        "1000-fold amplification of gene expression",
        "Permanent arrest of the bacterial cell cycle"
      ],
      "correct": 0,
      "explanation": "In an unregulated promoter, response time to reach half steady-state is t_1/2 = ln(2) / degradation_rate. In NAR, the promoter starts with high basal transcription, then represses itself as repressor protein accumulates, reaching steady state much faster (shortened rise-time) and buffering against noise.",
      "topic": "Network Motifs",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-084",
      "question": "In contrast to negative autoregulation, what is the characteristic operational behavior of Positive Autoregulation (PAR)?",
      "options": [
        "It accelerates response time to near zero",
        "It permanently stops all protein translation",
        "It eliminates all noise, making every cell identical",
        "It decelerates response time"
      ],
      "correct": 3,
      "explanation": "In PAR, transcription increases as the protein accumulates. This creates a slow initial ramp-up that prolongs response time. Furthermore, positive feedback amplifies stochastic fluctuations, leading to bimodal protein distributions and memory-bearing bistable states.",
      "topic": "Network Motifs",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-085",
      "question": "In Boolean networks, what distinguishes synchronous from asynchronous updating?",
      "options": [
        "Synchronous updates all nodes simultaneously; asynchronous updates one/subset at a time",
        "Synchronous applies to proteins; asynchronous applies to RNA",
        "Synchronous uses ODEs; asynchronous uses discrete logic",
        "Asynchronous requires all reactions to be irreversible"
      ],
      "correct": 0,
      "explanation": "In synchronous models (Kauffman networks), every gene state flips at identical clock ticks, which can trap models in deterministic cyclic attractors that are artifacts of artificial synchronization. Asynchronous updating selects nodes stochastically or based on time delays, better reflecting true cellular kinetics.",
      "topic": "Boolean Networks",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-086",
      "question": "How does the CLR algorithm improve gene network inference over raw mutual information?",
      "options": [
        "Fitting ODEs using least-squares regression",
        "Calculating Pearson correlations across normalized counts",
        "Ranking gene pairs by Euclidean distance",
        "Scoring each pair's mutual information against both genes' background distributions"
      ],
      "correct": 3,
      "explanation": "CLR computes a likelihood score based on the joint z-scores of mutual information: z_i = (MI_ij - μ_i) / σ_i and z_j = (MI_ij - μ_j) / σ_j. This corrects for promiscuous 'sticky' genes that exhibit high background mutual information with many random targets.",
      "topic": "Network Reverse Engineering",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-087",
      "question": "In kinetic modeling parameter estimation, what does 'Structural Non-Identifiability' imply?",
      "options": [
        "Experimental error exceeds theoretical parameter bounds",
        "Certain parameters cannot be uniquely determined even with noiseless data",
        "The model has more equations than unknown parameters",
        "All steady-state metabolite concentrations are zero"
      ],
      "correct": 1,
      "explanation": "Structural identifiability is an intrinsic property of the model architecture and observational functions: if two different parameter sets yield mathematically identical output trajectories for all possible inputs, the parameters are structurally non-identifiable and cannot be resolved without model reparameterization.",
      "topic": "Parameter Estimation",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-088",
      "question": "In global sensitivity analysis, what does the Morris screening method measure?",
      "options": [
        "Normalized response coefficients at equilibrium",
        "First-order Sobol indices via Monte Carlo",
        "Mean and standard deviation of elementary effects along parameter trajectories",
        "Eigenvalues of the parameter covariance matrix"
      ],
      "correct": 2,
      "explanation": "The Morris method is an efficient global screening technique. By sampling parameter space along randomized trajectories where one parameter is changed by a step Δ at a time, it calculates the distribution of elementary effects (EE). High mean indicates strong overall influence; high standard deviation indicates non-linear or interaction effects.",
      "topic": "Sensitivity Analysis",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-089",
      "question": "From a resource-allocation view, why do rapidly proliferating cells use aerobic glycolysis (Warburg effect)?",
      "options": [
        "Glycolytic enzymes require less nitrogen than ribosomes",
        "Mitochondrial respiration produces more heat than glycolysis",
        "Glycolysis requires less proteome mass per ATP than oxidative phosphorylation",
        "Fermentation prevents all reactive oxygen species"
      ],
      "correct": 2,
      "explanation": "Recent proteome allocation models show that respiratory enzymes (TCA cycle, electron transport chain, ATP synthase) require a large fraction of cellular protein mass and mitochondrial membrane area. Although glycolysis has low molar ATP yield (2 ATP/glucose), its enzymes have very high catalytic rates, producing more ATP per gram of proteome investment.",
      "topic": "Metabolic Systems Biology",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-090",
      "question": "In Stricker et al.'s dual-feedback oscillator, what benefit comes from coupling positive and negative feedback?",
      "options": [
        "Robust, tunable oscillations over wider parameter ranges",
        "Permanent shutdown after one oscillatory peak",
        "Complete elimination of biological noise",
        "Operation without any inducer molecules or cofactors"
      ],
      "correct": 0,
      "explanation": "While pure negative feedback oscillators (like the Repressilator) require delicate tuning of parameters to avoid damped oscillations, coupling positive autoregulation (which accelerates transcription and delays promoter clearance) with delayed negative feedback creates robust, high-amplitude, and frequency-tunable oscillations.",
      "topic": "Synthetic Oscillators",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-091",
      "question": "What is the outcome of applying van Kampen's System Size Expansion (Ω-expansion) to the Chemical Master Equation?",
      "options": [
        "All noise orders vanish to zero under macroscopic system sizes",
        "Leading order produces discrete single-molecule Markov jumps",
        "Next order derives non-linear partial differential equations",
        "Leading order yields deterministic macroscopic rate equations"
      ],
      "correct": 3,
      "explanation": "Van Kampen's system size expansion expands molecular concentrations in powers of Ω^(-1/2) (where Ω is system volume). The macroscopic deterministic law emerges at order Ω^0, and fluctuations around the deterministic path are described by a linear Fokker-Planck equation (Linear Noise Approximation, LNA).",
      "topic": "Stochastic Modeling",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-092",
      "question": "In biological network analysis, how does the Louvain algorithm perform community detection via modularity optimization?",
      "options": [
        "Splitting the network along the longest geodesic path",
        "Greedily moving nodes between communities to maximize modularity, then aggregating",
        "Singular value decomposition on the adjacency matrix",
        "Sorting nodes strictly by molecular weight"
      ],
      "correct": 1,
      "explanation": "The Louvain method is a fast, multi-scale modularity optimization algorithm: Phase 1 evaluates local modularity gain ΔQ for moving each node into neighboring communities until a local maximum is reached. Phase 2 aggregates the communities into super-nodes, and the process repeats hierarchically.",
      "topic": "Community Detection",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-093",
      "question": "What distinct insight does Uniform Random Sampling of FBA solution spaces provide that standard Flux Balance Analysis cannot?",
      "options": [
        "Measures isotopic 13C incorporation rates",
        "Finds the single unique flux vector maximizing biomass",
        "Identifies essential genes whose knockout halts growth",
        "Estimates probability distributions of all feasible fluxes in the solution space"
      ],
      "correct": 3,
      "explanation": "Standard FBA optimizes a specific objective (e.g., max biomass), identifying one corner/edge of the feasible flux polytope. Markov Chain Monte Carlo (MCMC) sampling (e.g. ACHR or coordinate hit-and-run) samples thousands of feasible steady-state points, characterizing the entire geometry, flux correlations, and flexibility of the metabolic space.",
      "topic": "Constraint-Based Modeling",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-094",
      "question": "What computational capability distinguishes OptStrain from OptKnock in metabolic strain engineering?",
      "options": [
        "Simulates single-cell stochastic trajectories during differentiation",
        "Identifies knockouts AND non-native reaction insertions from databases",
        "Calculates protein-protein interaction docking scores in silico",
        "Constructs phylogenetic trees using maximum likelihood methods"
      ],
      "correct": 1,
      "explanation": "OptKnock is limited to deleting native reactions in a host network. OptStrain incorporates a curated universal database of biochemical reactions from diverse species, using mixed-integer linear programming to determine the optimal combination of heterologous pathway insertions (knock-ins) and native gene knockouts.",
      "topic": "Metabolic Engineering & Optimization",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-095",
      "question": "In computational systems biology, how is a Position Weight Matrix (PWM) utilized to identify transcription factor binding motifs?",
      "options": [
        "Euclidean distance between target DNA and consensus sequences",
        "Simple counts of nucleotide occurrences across raw FASTA reads",
        "Log-likelihood scores comparing observed frequencies to background",
        "Shannon entropy of amino acid distributions across homologous clades"
      ],
      "correct": 2,
      "explanation": "A PWM (or position-specific scoring matrix, PSSM) captures motif sequence variability. For a given DNA sequence window, the binding affinity score is calculated by summing the log-odds ratios of observing each base b at position i relative to background frequency: Score = Σ log2(p_i,b / q_b).",
      "topic": "Motif Analysis",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-096",
      "question": "In a bifurcation diagram, what does a bistable region bounded by two saddle-node points represent?",
      "options": [
        "A hysteresis zone where two stable steady states coexist",
        "A zone of continuous undamped chaos",
        "A region where all cells die instantly",
        "A condition where steady-state concentrations are zero"
      ],
      "correct": 0,
      "explanation": "In a bifurcation diagram plotting steady states against a control parameter (e.g., inducer concentration), an S-shaped curve features two fold/saddle-node bifurcations. Between these points, two stable states (upper and lower branches) coexist, separated by an unstable middle branch, creating an irreversible or hysteretic switch.",
      "topic": "Dynamical Systems",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-097",
      "question": "In synthetic developmental biology, what mechanism enables Turing pattern formation (reaction-diffusion systems)?",
      "options": [
        "Two molecules diffusing at identical rates without reacting",
        "A short-range self-enhancing activator coupled to a fast-diffusing inhibitor",
        "A single non-diffusible repressor degrading all mRNA",
        "Uniform mixing in a stirred bioreactor"
      ],
      "correct": 1,
      "explanation": "Alan Turing proved that spatial heterogeneity (spots, stripes) spontaneously emerges from a uniform state if an autocatalytic activator is coupled to an inhibitor, provided the inhibitor has a much larger diffusion coefficient (D_inhibitor >> D_activator), establishing 'local autoactivation and lateral/long-range inhibition'.",
      "topic": "Spatial Pattern Formation",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-098",
      "question": "How do synthetic CRISPR-based lineage recording systems (e.g., GESTALT or scGESTALT) reconstruct developmental cell family trees?",
      "options": [
        "Sequencing the entire host genome every 10 minutes",
        "Recording video microscopically inside live embryos",
        "Using Cas9 to accumulate heritable indel barcodes in target DNA arrays",
        "Injecting fluorescent microspheres into the blastocyst"
      ],
      "correct": 2,
      "explanation": "Lineage tracing arrays (e.g., GESTALT) place a synthetic DNA barcode targeted by Cas9/sgRNAs. As the embryo divides, stochastic non-homologous end joining (NHEJ) generates diverse irreversible insertion/deletion scars in the barcode. Sequencing barcodes from adult tissues enables hierarchical reconstruction of cell lineage trees.",
      "topic": "Synthetic Biology & Lineage Tracing",
      "difficulty": "Easy"
    },
    {
      "id": "SYS-099",
      "question": "What is the primary community role of the Synthetic Biology Open Language (SBOL) data standard?",
      "options": [
        "An open standard and visual notation for representing synthetic genetic designs",
        "A commercial language for high-pressure liquid chromatography",
        "A file format for storing raw mass spectrometry data",
        "A clinical database for patient electronic health records"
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
        "A directory of synthetic biology startups",
        "A collection of 3D structures of ribosomal proteins",
        "A database of synthetic PCR oligonucleotides",
        "A curated open repository of published quantitative biological models (SBML)"
      ],
      "correct": 3,
      "explanation": "BioModels (hosted by EMBL-EBI) is the premier reference repository for systems biology models. It stores curated models encoded in standard formats (SBML, CellML) whose simulations have been independently verified to reproduce the figures and results of the original peer-reviewed publication.",
      "topic": "Standards in Systems Biology",
      "difficulty": "Easy"
    }
  ]
};
