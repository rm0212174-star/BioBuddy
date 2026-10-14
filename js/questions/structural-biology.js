/**
 * BioBuddy - Structural Biology Question Bank (Educational Practice Pack)
 * 100 MSc Biotechnology Level MCQs
 */

window.BIOBUDDY_QUESTION_BANK = window.BIOBUDDY_QUESTION_BANK || {};

window.BIOBUDDY_QUESTION_BANK["structural-biology"] = {
  "subjectId": "structural-biology",
  "subjectName": "Structural Biology",
  "category": "Core Molecular & Cellular",
  "total": 100,
  "questions": [
    {
      "id": "STR-001",
      "question": "In a Ramachandran plot, what two polypeptide backbone torsional dihedral angles are plotted on the abscissa and ordinate?",
      "options": [
        "phi (φ, rotation around Cα-N bond) and psi (ψ, rotation around Cα-C bond)",
        "omega (ω, peptide bond rotation) and chi1 (χ1, side chain rotation)",
        "phi (φ, C=O bond rotation) and theta (θ, N-H bond angle)",
        "psi (ψ, side chain Cβ rotation) and zeta (ζ, disulfide bond angle)"
      ],
      "correct": 0,
      "explanation": "A Ramachandran plot displays the sterically allowed conformational space of the protein backbone by plotting phi (φ, rotation around the N-Cα bond) against psi (ψ, rotation around the Cα-C bond). The peptide bond omega (ω) is held planar at ~180° (trans).",
      "topic": "Ramachandran Plot",
      "difficulty": "Easy"
    },
    {
      "id": "STR-002",
      "question": "Why does Glycine populate significantly broader regions of the Ramachandran plot than all other canonical amino acids?",
      "options": [
        "It possesses a single hydrogen atom as its side chain, eliminating steric hindrance between Cβ and the backbone",
        "It forms an exceptional five-membered ring restraining its backbone to a cis-peptide conformation",
        "Its side chain forms an intramolecular covalent bond with adjacent carbonyl groups",
        "It is the only amino acid whose backbone lacks a peptide carbonyl oxygen"
      ],
      "correct": 0,
      "explanation": "Glycine has only a hydrogen atom as its side chain (-H instead of a -CH3 or larger group at Cβ), so it experiences minimal steric collisions, permitting access to conformational quadrants that are sterically forbidden to all other 19 chiral amino acids.",
      "topic": "Protein Stereochemistry",
      "difficulty": "Easy"
    },
    {
      "id": "STR-003",
      "question": "What is the 'Phase Problem' in macromolecular X-ray crystallography?",
      "options": [
        "X-ray detectors record only diffraction spot intensities (amplitudes squared), losing the relative phase angles of structure factors needed for Fourier synthesis of electron density",
        "Protein crystals melt immediately when transferred between the precipitant and cryoprotectant phases",
        "X-ray photons cannot penetrate crystals containing more than 50% solvent content",
        "Diffraction spots undergo incoherent Compton scattering that changes the X-ray wavelength"
      ],
      "correct": 0,
      "explanation": "To calculate the 3D electron density map via inverse Fourier transformation, both the amplitude |F(hkl)| and the phase α(hkl) of each diffraction reflection are required. Detectors record only intensity I ~ |F|^2, completely losing phase information.",
      "topic": "X-ray Crystallography",
      "difficulty": "Medium"
    },
    {
      "id": "STR-004",
      "question": "In Single-Particle Cryo-Electron Microscopy (Cryo-EM), why are biological specimens plunge-frozen into liquid ethane cooled by liquid nitrogen rather than directly into liquid nitrogen alone?",
      "options": [
        "Liquid ethane has an extremely high heat transfer capacity, cooling water faster than 10^6 °C/sec to form amorphous vitrified ice without destructive ice crystals",
        "Liquid nitrogen forms a boiling vapor layer (Leidenfrost effect) that insulates the grid and causes hexagonal ice crystals that rupture protein structure",
        "Liquid ethane chemically crosslinks protein lysine side chains prior to beam illumination",
        "Both A and B are correct"
      ],
      "correct": 3,
      "explanation": "Direct plunging into liquid nitrogen forms a gaseous insulating sheath (Leidenfrost effect) that slows cooling and promotes crystalline ice, which destroys protein structure and scatters electrons. Liquid ethane has superior thermal conductivity, ensuring true vitrification into amorphous ice.",
      "topic": "Cryo-EM Vitrification",
      "difficulty": "Hard"
    },
    {
      "id": "STR-005",
      "question": "What is the internationally accepted 'gold standard' Fourier Shell Correlation (FSC) cutoff used to report the effective resolution of Cryo-EM 3D reconstruction maps?",
      "options": [
        "FSC = 0.143",
        "FSC = 0.500",
        "FSC = 0.950",
        "FSC = 0.001"
      ],
      "correct": 0,
      "explanation": "The FSC curve assesses cross-correlation between two independently reconstructed 3D half-maps across concentric spherical shells in Fourier space. Theoretical alignment with X-ray crystallographic figure of merit establishes FSC = 0.143 as the standard resolution criterion.",
      "topic": "Cryo-EM Resolution",
      "difficulty": "Hard"
    },
    {
      "id": "STR-006",
      "question": "In multidimensional protein NMR spectroscopy, what physical phenomenon provides through-space distance constraints between protons within ~5 Angstroms (Å)?",
      "options": [
        "Nuclear Overhauser Effect (NOE / NOESY)",
        "Scalar J-coupling through covalent chemical bonds",
        "Faraday magneto-optical effect",
        "Chemical exchange saturation transfer (CEST)"
      ],
      "correct": 0,
      "explanation": "The Nuclear Overhauser Effect (NOE) arises from dipole-dipole cross-relaxation through space. NOE peak intensity is inversely proportional to the sixth power of the inter-proton distance (I ~ 1/r^6), detecting protons within ~5 Å to establish 3D spatial restraints.",
      "topic": "Biomolecular NMR",
      "difficulty": "Medium"
    },
    {
      "id": "STR-007",
      "question": "In a canonical right-handed α-helix, what is the precise regular hydrogen bonding pattern connecting backbone peptide groups?",
      "options": [
        "The carbonyl oxygen of residue i forms a hydrogen bond with the amide hydrogen of residue i + 4",
        "The carbonyl oxygen of residue i forms a hydrogen bond with the amide hydrogen of residue i + 3",
        "The carbonyl oxygen of residue i forms a hydrogen bond with the amide hydrogen of residue i + 5",
        "The side chain carboxyl group of residue i bonds with the side chain amine of residue i + 2"
      ],
      "correct": 0,
      "explanation": "A canonical α-helix (3.6(13) helix) has 3.6 residues per turn and a translation rise of 1.5 Å per residue, stabilized by regular intra-chain hydrogen bonds between the C=O of residue i and the N-H of residue i + 4.",
      "topic": "Secondary Structure",
      "difficulty": "Easy"
    },
    {
      "id": "STR-008",
      "question": "In AlphaFold2 structural models, what does the per-residue confidence metric 'pLDDT' (predicted Local Distance Difference Test) quantify?",
      "options": [
        "A scale from 0 to 100 assessing model confidence, where values >90 represent high accuracy with well-modeled side chains",
        "The probability that a residue forms a covalent disulfide bond with another subunit",
        "The physical B-factor thermal motion measured during liquid helium exposure",
        "The thermodynamic folding free energy (ΔG) in kcal/mol for that specific residue"
      ],
      "correct": 0,
      "explanation": "AlphaFold2 outputs pLDDT on a scale of 0 to 100. Residues with pLDDT > 90 have very high confidence with highly reliable backbone and side-chain orientations; regions with pLDDT < 50 often correspond to intrinsically disordered protein regions (IDRs).",
      "topic": "AI Structure Prediction",
      "difficulty": "Medium"
    },
    {
      "id": "STR-009",
      "question": "In Small-Angle X-ray Scattering (SAXS) analysis of macromolecules in solution, what information is directly extracted from the linear slope of a Guinier plot (ln[I(q)] vs q^2) at low scattering angles?",
      "options": [
        "The radius of gyration (Rg) of the macromolecule",
        "The precise atomic coordinates of the catalytic active site",
        "The helical pitch of an alpha helix in nanometers",
        "The exact number of proline cis-trans isomers"
      ],
      "correct": 0,
      "explanation": "In the low-angle Guinier region (q*Rg < 1.3), Guinier's approximation states ln[I(q)] = ln[I(0)] - (Rg^2 / 3) * q^2. The slope of this line yields the radius of gyration (Rg), reflecting the overall spatial expansion and dimensions of the particle in solution.",
      "topic": "SAXS",
      "difficulty": "Hard"
    },
    {
      "id": "STR-010",
      "question": "In a solved PDB macromolecular coordinate file, what does the isotropic atomic B-factor (temperature factor) mathematically describe?",
      "options": [
        "The mean-square displacement of an atom from its average position due to thermal vibration and lattice disorder",
        "The optical refractive index of the cryo-protectant solution",
        "The binding affinity constant (Kd) of a co-crystallized ligand",
        "The net formal electrostatic charge of the amino acid residue"
      ],
      "correct": 0,
      "explanation": "The B-factor (Debye-Waller factor) is defined as B = 8 * π^2 * <u^2>, where <u^2> is the mean-square displacement of the atom. High B-factors indicate flexible loops, mobile domains, or static disorder in the crystal lattice.",
      "topic": "PDB Structure Interpretation",
      "difficulty": "Medium"
    },
    {
      "id": "STR-011",
      "question": "What is the primary thermodynamic driving force governing the spontaneous folding of globular proteins in aqueous solutions?",
      "options": [
        "The hydrophobic effect, driven by an increase in solvent entropy as water molecules ordered around non-polar side chains are released into the bulk solvent",
        "A large net positive conformational enthalpy change resulting from peptide bond cleavage",
        "The electrostatic repulsion between similarly charged surface acidic residues",
        "The decrease in conformational entropy of the polypeptide chain as it collapses"
      ],
      "correct": 0,
      "explanation": "While chain compaction causes an unfavorable loss of conformational entropy (-TΔS_chain > 0), burying hydrophobic side chains (Leu, Ile, Val, Phe) releases clathrate water cages back into bulk solvent, providing a large favorable gain in solvent entropy (+ΔS_water), driving folding.",
      "topic": "Protein Thermodynamics",
      "difficulty": "Medium"
    },
    {
      "id": "STR-012",
      "question": "Far-UV Circular Dichroism (CD) spectra between 190 nm and 250 nm of predominantly α-helical proteins characteristically exhibit:",
      "options": [
        "Two prominent negative minima at 208 nm and 222 nm, and a positive peak at ~193 nm",
        "A single broad negative minimum at 218 nm and a positive peak at 195 nm",
        "A strong positive peak at 280 nm and a flat zero baseline everywhere below 230 nm",
        "No optical activity due to chiral symmetry in helical backbones"
      ],
      "correct": 0,
      "explanation": "Right-handed α-helices display a classic far-UV CD spectral signature characterized by two distinct negative ellipticities at 222 nm (n -> π* transition) and 208 nm (π -> π* parallel transition), along with a sharp positive peak at ~193 nm.",
      "topic": "Circular Dichroism",
      "difficulty": "Easy"
    },
    {
      "id": "STR-013",
      "question": "In X-ray crystallographic phasing, which method solves the phase problem by measuring anomalous X-ray scattering from incorporated selenomethionine (SeMet) at multiple wavelengths around the Selenium absorption edge?",
      "options": [
        "Multi-wavelength Anomalous Dispersion (MAD)",
        "Molecular Replacement (MR) using a homologous template",
        "Single Isomorphous Replacement (SIR)",
        "Direct Methods for small organic molecules"
      ],
      "correct": 0,
      "explanation": "MAD incorporates anomalous scatterers (typically selenomethionine substituted for methionine) and collects diffraction data at multiple synchrotron wavelengths tuned around the Se K absorption edge (peak, inflection, remote) to mathematically solve phases without external templates.",
      "topic": "Crystallographic Phasing",
      "difficulty": "Hard"
    },
    {
      "id": "STR-014",
      "question": "Which imaging technology allows in situ, label-free three-dimensional visualization of macromolecular complexes and organelles inside intact, frozen-hydrated eukaryotic cells?",
      "options": [
        "Cryo-Electron Tomography (Cryo-ET) coupled with cryo-focused ion beam (cryo-FIB) milling",
        "Atomic force microscopy on air-dried glass slides",
        "Single-crystal X-ray micro-crystallography",
        "Matrix-assisted laser desorption ionization imaging"
      ],
      "correct": 0,
      "explanation": "Cryo-ET tilts a vitreously frozen cell or FIB-milled thin lamella inside a transmission electron microscope, acquiring a tilt series that is computationally reconstructed into a 3D tomogram, revealing macromolecular assemblies in native cellular context.",
      "topic": "In Situ Structural Biology",
      "difficulty": "Medium"
    },
    {
      "id": "STR-015",
      "question": "In protein structures, why are anti-parallel β-sheets intrinsically more stable than parallel β-sheets?",
      "options": [
        "The inter-strand hydrogen bonds in anti-parallel sheets are nearly planar, linear (180°), and perpendicular to the strands, maximizing bonding energy",
        "Anti-parallel sheets contain exclusively D-amino acid enantiomers",
        "Parallel sheets cannot accommodate any hydrophobic side chains",
        "Anti-parallel sheets do not require peptide backbone amide groups"
      ],
      "correct": 0,
      "explanation": "In anti-parallel β-sheets, the C=O and N-H hydrogen bonds are collinearly aligned and perpendicular to the strand axis (optimal 180° geometry). In parallel sheets, the hydrogen bonds are angled and distorted, conferring lower intrinsic thermodynamic stability.",
      "topic": "Secondary Structure",
      "difficulty": "Medium"
    },
    {
      "id": "STR-016",
      "question": "In polypeptide backbone stereochemistry, why is the trans configuration of peptide bonds energetically favored over cis by approximately 8 to 12 kJ/mol for non-proline residues?",
      "options": [
        "Steric clashes between the C-alpha atoms and side chain groups of adjacent residues are minimized in the trans conformation",
        "The trans peptide bond forms an extra intramolecular hydrogen bond with the solvent",
        "The trans conformation allows free 360-degree rotation around the C-N partial double bond",
        "The cis conformation forces adjacent carbonyl oxygens to form an unstable peroxide linkage"
      ],
      "correct": 0,
      "explanation": "In the trans conformation, adjacent C-alpha carbons and their side chains project in opposite directions across the planar peptide bond (omega ~ 180°), minimizing steric hindrance. In cis (omega ~ 0°), adjacent C-alpha groups and side chains clash sterically.",
      "topic": "Peptide Bond Stereochemistry",
      "difficulty": "Easy"
    },
    {
      "id": "STR-017",
      "question": "Why do peptide bonds preceding a Proline residue (X-Pro) exhibit an unusually high frequency (~5-7%) of adopting the cis conformation compared to less than 0.1% for other amino acids?",
      "options": [
        "Proline lacks a nitrogen atom in its backbone to support a trans peptide dipole",
        "The cyclic pyrrolidine ring of proline imparts comparable steric hindrance to the preceding C-alpha in both the cis and trans conformations, greatly reducing their energy difference",
        "Prolyl cis bonds are stabilized by coordinate covalent bonds with intracellular calcium ions",
        "Proline can only be synthesized as an uncharged D-stereoisomer"
      ],
      "correct": 1,
      "explanation": "Because proline's side chain is cyclized onto its backbone nitrogen forming a pyrrolidine ring, both the cis and trans isomers experience steric clash between C-alpha and ring carbons. This lowers the Delta G between cis and trans to only ~2 kJ/mol, allowing ~5-7% of X-Pro bonds to populate cis.",
      "topic": "Proline Isomerism",
      "difficulty": "Medium"
    },
    {
      "id": "STR-018",
      "question": "In X-ray diffraction from macromolecular crystals, what physical condition is satisfied when Bragg's Law (n * lambda = 2 * d * sin(theta)) holds true?",
      "options": [
        "Complete absorption of the incident X-ray beam by photoelectric resonance",
        "Inelastic Compton scattering converts X-ray photons into fluorescence emission",
        "Constructive interference occurs between X-rays elastically scattered by parallel lattice planes separated by distance d",
        "The crystal undergoes destructive melting due to synchrotron heat dissipation"
      ],
      "correct": 2,
      "explanation": "Bragg's law defines the condition where the path length difference between X-ray waves scattered elastically from successive parallel lattice planes (separated by spacing d) equals an integer number of wavelengths (n * lambda), resulting in constructive interference and a discrete diffraction peak.",
      "topic": "X-ray Diffraction Principles",
      "difficulty": "Easy"
    },
    {
      "id": "STR-019",
      "question": "In macromolecular crystallographic refinement, what is the 'R-free' (R_free) factor and why is it essential?",
      "options": [
        "A measure of the percentage of free water molecules occupying the crystal lattice channels",
        "The fraction of amino acid residues that are free of any electron density",
        "The percentage of anomalous scattering atoms that are uncomplexed by heavy metals",
        "A cross-validation metric calculated from a test set of reflections (5-10%) excluded entirely from refinement, serving as an unbiased detector of model overfitting"
      ],
      "correct": 3,
      "explanation": "Introduced by Axel Brünger, R_free cross-validates crystallographic refinement. By omitting 5-10% of reflections from atomic parameter optimization and calculating agreement (R-factor) on this test set, R_free provides an unbiased metric to detect overfitting.",
      "topic": "Crystallographic Refinement",
      "difficulty": "Hard"
    },
    {
      "id": "STR-020",
      "question": "How does a 3_10-helix differ structurally from a canonical alpha-helix in protein architecture?",
      "options": [
        "It has 3.0 residues per turn stabilized by i -> i+3 hydrogen bonds, making it tighter, narrower, and less common than the i -> i+4 alpha-helix",
        "It is wider and shorter with 4.4 residues per turn stabilized by i -> i+5 hydrogen bonds",
        "It contains strictly alternating D- and L-amino acids without backbone hydrogen bonds",
        "It is stabilized entirely by inter-chain disulfide bridges rather than backbone hydrogen bonds"
      ],
      "correct": 0,
      "explanation": "A 3_10-helix features 3.0 residues per turn, a 10-membered hydrogen-bonded ring, and regular C=O(i) ... H-N(i+3) hydrogen bonds. It is narrower and more tightly wound than the canonical alpha-helix (3.6_13 helix, i -> i+4), frequently occurring at helix ends or short transitions.",
      "topic": "Secondary Structure",
      "difficulty": "Medium"
    },
    {
      "id": "STR-021",
      "question": "In Cryo-EM image processing, why is Contrast Transfer Function (CTF) estimation and correction (phase flipping) mandatory before 3D reconstruction?",
      "options": [
        "CTF correction aligns the mechanical tilt angle of the cryo-specimen holder",
        "The CTF of the electron microscope oscillates between positive and negative values in Fourier space, causing periodic contrast reversals and spatial frequency dampening that must be mathematically restored",
        "CTF corrects the optical polarization shift caused by the carbon coating on the grid",
        "CTF chemically rehydrates the frozen protein specimens during beam exposure"
      ],
      "correct": 1,
      "explanation": "Because biological Cryo-EM operates under defocus to generate phase contrast, the Contrast Transfer Function (CTF) modulates Fourier amplitudes and oscillates between positive and negative values (phase reversals). Phase flipping multiplies negative lobes by -1 to restore authentic projection contrast.",
      "topic": "Cryo-EM Image Processing",
      "difficulty": "Hard"
    },
    {
      "id": "STR-022",
      "question": "In biomolecular NMR spectroscopy of proteins larger than ~10 kDa, why is uniform isotopic enrichment with 15N and 13C required?",
      "options": [
        "To permanently eliminate scalar spin-spin coupling between all protons",
        "Because 12C and 14N have spin I = 1/2 and produce unresolvable quadrupole broadening",
        "To allow 3D and 4D heteronuclear triple-resonance experiments (e.g., HNCA, CBCA(CO)NH) that resolve chemical shifts and achieve sequential backbone assignment",
        "To increase the boiling point of the aqueous protein sample inside the NMR tube"
      ],
      "correct": 2,
      "explanation": "Proteins >10 kDa suffer severe 1H spectral overlap. Recombinant expression in M9 media with 15NH4Cl and 13C-glucose incorporates NMR-active I=1/2 nuclei, enabling multi-dimensional heteronuclear experiments that correlate 1H, 15N, 13Ca, 13Cb, and 13C' to walk along the backbone.",
      "topic": "Biomolecular NMR",
      "difficulty": "Medium"
    },
    {
      "id": "STR-023",
      "question": "In the thermodynamic theory of protein folding, what characterizes the 'molten globule' intermediate state?",
      "options": [
        "A fully extended, random-coil state with no detectable secondary or tertiary structure",
        "A covalently trapped homodimer held together by intermolecular dityrosine bonds",
        "A hyper-rigid, crystalline intermediate with higher kinetic stability than the native fold",
        "Substantial native-like secondary structure and general hydrodynamic compactness, but lacking tight, rigid tertiary side-chain packing and exhibiting fluctuating hydrophobic surfaces"
      ],
      "correct": 3,
      "explanation": "The molten globule is a classic folding intermediate characterized by pronounced native-like secondary structure (detected by far-UV CD) and hydrodynamic compaction, but lacking the rigid, specific tertiary packing of side chains (loss of near-UV CD signals) and displaying dynamic hydrophobic patches.",
      "topic": "Protein Folding Intermediates",
      "difficulty": "Medium"
    },
    {
      "id": "STR-024",
      "question": "Levinthal's Paradox highlights that if an unfolded 100-residue protein sampled all possible conformations randomly, folding would take billions of years. How is this paradox resolved in modern folding biophysics?",
      "options": [
        "Protein folding is not a random search but a biased thermodynamic collapse along a funnel-shaped free energy landscape toward the free energy minimum",
        "Proteins only fold when catalyzed by ATP-dependent chaperonins in vivo",
        "Proteins undergo folding strictly as frozen solid aggregates",
        "The genetic code pre-determines the physical coordinates of atoms before translation"
      ],
      "correct": 0,
      "explanation": "Cyrus Levinthal noted that unbiased random searching across ~3^100 states would exceed the age of the universe. Folding occurs along a folding funnel where progressive native-like interactions bias conformations toward lower free energy states via multiple parallel microscopic trajectories.",
      "topic": "Protein Folding Thermodynamics",
      "difficulty": "Easy"
    },
    {
      "id": "STR-025",
      "question": "In X-ray crystallography, what is Molecular Replacement (MR) and when can it be used to solve the phase problem?",
      "options": [
        "Replacing all sulfur atoms in the protein with selenium by recombinant expression",
        "Phasing target diffraction data by orienting and positioning an existing homologous 3D structure in the unit cell using rotation and translation Patterson search functions",
        "Soaking crystals in heavy-atom platinum or mercury salts to induce isomorphous intensity changes",
        "Replacing water molecules in the crystallization drop with organic cryoprotectants"
      ],
      "correct": 1,
      "explanation": "Molecular Replacement uses a known homologous structure (>25-30% sequence identity) as a search model. By computing rotation and translation functions in Patterson space, the model is placed into the unit cell to calculate initial phases for the target diffraction reflections.",
      "topic": "Crystallographic Phasing",
      "difficulty": "Medium"
    },
    {
      "id": "STR-026",
      "question": "In Single-Particle Cryo-EM data processing, what is the primary role of reference-free 2D classification?",
      "options": [
        "Calculating the exact atomic coordinates of each alpha-carbon directly from raw micrographs",
        "Separating enantiomers based on their circular dichroism spectra",
        "Grouping tens of thousands of noisy particle projections into distinct classes representing different viewing orientations, averaging them to boost SNR and discard junk/damaged particles",
        "Crosslinking subunits covalently using digital image filter algorithms"
      ],
      "correct": 2,
      "explanation": "Raw Cryo-EM micrographs have very low signal-to-noise ratios (SNR). Reference-free 2D classification aligns and clusters similar particle images, averaging hundreds of particles per view to reveal clear structural details, verify sample homogeneity, and remove aggregates or ice contamination.",
      "topic": "Cryo-EM Data Processing",
      "difficulty": "Medium"
    },
    {
      "id": "STR-027",
      "question": "In protein NMR spectroscopy, what does a 2D 1H-15N HSQC spectrum represent for a well-folded monomeric protein?",
      "options": [
        "A spectrum displaying only cross-peaks between aromatic ring carbons and solvent water",
        "A measure of the distance between the N-terminus and C-terminus in Angstroms",
        "A distribution of the absolute molecular weights of degraded peptide fragments",
        "A spectral fingerprint displaying one cross-peak for each non-proline backbone amide (N-H) group, plus side-chain amides of Asn, Gln, Trp, and Arg"
      ],
      "correct": 3,
      "explanation": "The 1H-15N HSQC correlates the 15N and 1H nuclei of directly bonded amide groups. Proline has no backbone amide proton and yields no peak. Well-folded proteins exhibit sharp, well-dispersed peaks; poorly dispersed, collapsed spectra indicate unfolded or intrinsically disordered proteins.",
      "topic": "Biomolecular NMR",
      "difficulty": "Easy"
    },
    {
      "id": "STR-028",
      "question": "In Small-Angle X-ray Scattering (SAXS), how does a Kratky plot (q^2 * I(q) vs q) effectively differentiate a folded globular protein from an intrinsically disordered protein (IDP)?",
      "options": [
        "A folded globular protein displays a distinct bell-shaped maximum that returns toward the baseline at higher q, whereas an IDP exhibits a plateau or monotonically rising curve",
        "Folded proteins show a strictly horizontal zero line, while IDPs show sharp Bragg diffraction peaks",
        "Folded proteins exhibit negative intensity values, whereas IDPs produce positive intensities",
        "IDPs produce concentric circular rings on Kratky plots, whereas folded proteins do not scatter"
      ],
      "correct": 0,
      "explanation": "In a Kratky plot (q^2 * I(q) vs q), compact globular macromolecules display a characteristic bell-shaped (parabolic) peak at low q that decays toward the baseline at high q (Porod's law). Flexible, extended, or unfolded chains lack this peak and rise monotonically toward a high-q plateau.",
      "topic": "Small-Angle Scattering",
      "difficulty": "Hard"
    },
    {
      "id": "STR-029",
      "question": "What thermodynamic parameters can be directly determined from a single isothermal titration calorimetry (ITC) experiment?",
      "options": [
        "The activation energy (Ea) and enzyme turnover rate (kcat) at infinite substrate concentration",
        "The binding enthalpy (Delta H), association equilibrium constant (Ka), and binding stoichiometry (n), from which Delta G and Delta S are calculated",
        "The crystallographic space group and unit cell angles of the protein-ligand complex",
        "The hydrodynamic radius and rotational diffusion coefficient of the macromolecule"
      ],
      "correct": 1,
      "explanation": "ITC directly measures the heat released or absorbed upon ligand binding. By fitting the titration curve, the binding enthalpy (Delta H), binding affinity constant (Ka, where Kd = 1/Ka), and stoichiometry (n) are directly extracted, enabling calculation of Delta G = -RT ln Ka and -T Delta S = Delta G - Delta H.",
      "topic": "Biophysical Thermodynamics",
      "difficulty": "Medium"
    },
    {
      "id": "STR-030",
      "question": "In Surface Plasmon Resonance (SPR) biosensors, what physical principle allows label-free measurement of macromolecular binding kinetics in real time?",
      "options": [
        "Emission of fluorescent photons by tryptophan residues excited at 280 nm",
        "Radioactive decay of tritium-labeled ligands measured by scintillation counters",
        "Binding of an analyte to an immobilized ligand alters the refractive index at the sensor gold surface, shifting the angle of minimum reflected light intensity (surface plasmon resonance angle)",
        "Electrochemical reduction of peptide bonds generating a measurable microampere current"
      ],
      "correct": 2,
      "explanation": "Surface plasmons are coherent electron oscillations excited at the interface of a thin gold film and dielectric buffer. Analyte binding increases the local mass and refractive index within the evanescent field (~300 nm), shifting the resonance angle (measured in Response Units, RU) in real time to yield ka, kd, and KD.",
      "topic": "Biophysical Kinetics",
      "difficulty": "Medium"
    },
    {
      "id": "STR-031",
      "question": "In the AlphaFold2 deep learning architecture, what is the role of the 'Evoformer' module?",
      "options": [
        "Running all-atom molecular dynamics simulations in explicit water for 100 nanoseconds",
        "Synthesizing recombinant mRNA sequences for cell-free protein expression",
        "Fitting raw Cryo-EM electron density maps directly into PDB format",
        "Iteratively processing and refining paired evolutionary representations from multiple sequence alignments (MSAs) and spatial residue pair representations using attention mechanisms"
      ],
      "correct": 3,
      "explanation": "The Evoformer is the central neural network engine of AlphaFold2. It performs cross-attention between MSA representations (co-evolutionary couplings) and pair representations (residue-residue spatial distances and orientations), iteratively updating geometric constraints before passing them to the Structure Module.",
      "topic": "AI Structure Prediction",
      "difficulty": "Hard"
    },
    {
      "id": "STR-032",
      "question": "In the phase diagram of macromolecular crystallization, what characterizes the 'metastable zone'?",
      "options": [
        "Supersaturation is sufficient for pre-existing crystal nuclei or seeds to grow, but insufficient for spontaneous, de novo nucleation to occur",
        "Proteins spontaneously unfold into amorphous irreversible precipitates",
        "Crystals dissolve rapidly because the solution is undersaturated",
        "The solution phase-separates into pure organic solvent and dry protein powder"
      ],
      "correct": 0,
      "explanation": "In crystallization phase diagrams, the supersaturated region is divided into the nucleation zone (high supersaturation, spontaneous formation of nuclei) and the metastable zone (moderate supersaturation, nuclei grow into large single crystals without excessive spontaneous nucleation; ideal for micro-seeding).",
      "topic": "Protein Crystallization",
      "difficulty": "Medium"
    },
    {
      "id": "STR-033",
      "question": "Why are crystals of chiral biological macromolecules (proteins and nucleic acids) restricted to only 65 Sohncke space groups out of the 230 crystallographic space groups?",
      "options": [
        "Synchrotron radiation destroys crystals that belong to non-cubic space groups",
        "Biological polymers contain strictly chiral L-amino acids (or D-sugars), which preclude inversion centers, mirror planes, and glide planes from the crystal symmetry",
        "Macromolecules cannot form crystals with unit cell edges longer than 100 Angstroms",
        "The high solvent content of protein crystals forces them into hexagonal symmetry only"
      ],
      "correct": 1,
      "explanation": "Natural proteins are built from chiral L-amino acids. Symmetry operations like inversion centers, reflection (mirror) planes, and glide planes invert chirality from L to D. Therefore, macromolecular crystals can only possess pure proper rotation and screw axes, restricting them to the 65 Sohncke space groups.",
      "topic": "Crystallographic Symmetry",
      "difficulty": "Hard"
    },
    {
      "id": "STR-034",
      "question": "Why did the introduction of Direct Electron Detectors (DEDs) revolutionize Cryo-EM, sparking the 'resolution revolution'?",
      "options": [
        "They chemically freeze biological grids inside the microscope column without liquid ethane",
        "They eliminate the requirement for an electron vacuum in the microscope column",
        "They detect electrons directly without a light-converting phosphor screen, achieving high Detective Quantum Efficiency (DQE) and ultrafast frame rates that enable movie-mode motion correction",
        "They convert transmission electron microscopes into X-ray diffraction synchrotrons"
      ],
      "correct": 2,
      "explanation": "Traditional CCDs converted electrons to light photons using a phosphor screen, introducing spatial blur and poor detective quantum efficiency. Direct Electron Detectors (e.g., Gatan K2/K3, Falcon) detect electrons directly in CMOS sensors, recording movie frames at hundreds of frames/sec to correct beam-induced motion.",
      "topic": "Cryo-EM Instrumentation",
      "difficulty": "Medium"
    },
    {
      "id": "STR-035",
      "question": "What structural topology defines the 'Greek key' supersecondary motif found in many all-beta proteins (such as gamma-crystallin)?",
      "options": [
        "Two parallel alpha-helices joined by a 30-residue intrinsically disordered loop",
        "An alternating beta-alpha-beta-alpha motif containing an Rossmann dinucleotide binding pocket",
        "Three helices packing in a coiled-coil stabilized by leucine repeats",
        "Four antiparallel beta-strands arranged with a connectivity pattern of +3, -1, -1, forming a topology resembling an ancient decorative design"
      ],
      "correct": 3,
      "explanation": "The Greek key motif consists of four consecutive antiparallel beta-strands with strand order 1-2-3-4 in sequence, but packed in space in the order 3-2-1-4 (or 4-1-2-3). It can be viewed as folding over a long hairpin loop between strands 1 and 4.",
      "topic": "Supersecondary Motifs",
      "difficulty": "Medium"
    },
    {
      "id": "STR-036",
      "question": "In biomolecular NMR relaxation studies, what does a low 15N{1H} heteronuclear NOE value (< 0.6) for a backbone amide signify?",
      "options": [
        "Enhanced local conformational flexibility and rapid internal motions on the fast picosecond-to-nanosecond timescale (e.g., flexible loops or disordered termini)",
        "Rigid, tightly locked tertiary structure engaged in stable beta-sheet hydrogen bonding",
        "Covalent disulfide bond formation with an adjacent cysteine residue",
        "Irreversible precipitation of the protein into insoluble amyloid fibrils"
      ],
      "correct": 0,
      "explanation": "The steady-state 15N{1H} heteronuclear NOE is highly sensitive to fast (ps-ns) local dynamics. Rigid secondary structure elements typically exhibit values between 0.75 and 0.85. Values below 0.6 indicate significant local flexibility, commonly seen in disordered terminal tails or mobile solvent-exposed loops.",
      "topic": "NMR Dynamics & Relaxation",
      "difficulty": "Hard"
    },
    {
      "id": "STR-037",
      "question": "In circular dichroism (CD) spectroscopy, what structural information is provided by the Near-UV region (250 to 320 nm)?",
      "options": [
        "The precise percentage of alpha-helix and beta-sheet backbone secondary structure",
        "Tertiary structure and the asymmetric local environments of aromatic side chains (Trp, Tyr, Phe) and disulfide bonds",
        "The quaternary stoichiometry of homooligomeric protein complexes",
        "The ionization states of backbone C-terminal carboxylate groups"
      ],
      "correct": 1,
      "explanation": "While Far-UV CD (190-250 nm) probes backbone secondary structures, Near-UV CD (250-320 nm) reflects the tertiary asymmetric environment of aromatic side chains (Phe at 255-270 nm, Tyr at 275-285 nm, Trp at 290-305 nm) and disulfide bonds. A native tertiary fold produces distinct Near-UV CD peaks.",
      "topic": "Circular Dichroism",
      "difficulty": "Easy"
    },
    {
      "id": "STR-038",
      "question": "In X-ray crystallographic model building, how is a difference Fourier map (Fo - Fc) interpreted?",
      "options": [
        "Positive peaks indicate hydrophobic regions, while negative peaks denote acidic residues",
        "Positive peaks represent disordered solvent, and negative peaks represent the crystallographic beam stop",
        "Positive peaks (often green) indicate electron density present in experimental data but missing from the model; negative peaks (red) indicate model features absent from experimental data",
        "Difference maps indicate the optical rotation angle of the cryoprotectant solution"
      ],
      "correct": 2,
      "explanation": "The Fo - Fc difference map compares experimental structure factor amplitudes (Fo) against amplitudes calculated from the current model (Fc). Positive density (+3 sigma) indicates atoms (ligands, ions, missing side chains) present in the crystal but omitted from the model; negative density indicates misplaced atoms.",
      "topic": "Electron Density Maps",
      "difficulty": "Medium"
    },
    {
      "id": "STR-039",
      "question": "What structural architecture characterizes the classical Rossmann fold, and which cofactors does it universally bind?",
      "options": [
        "An all-alpha-helical bundle that specifically coordinates iron-sulfur [4Fe-4S] clusters",
        "A closed cylindrical 8-stranded antiparallel beta-barrel that transports lipophilic retinol",
        "A tandem zinc-finger domain that recognizes double-stranded promoter DNA",
        "An alternating beta-alpha-beta-alpha-beta core with a central parallel beta-sheet that binds dinucleotide cofactors such as NAD+, NADH, NADP+, and FAD"
      ],
      "correct": 3,
      "explanation": "First identified by Michael Rossmann, the Rossmann fold consists of alternating beta-strands and alpha-helices with a central parallel beta-sheet. It contains a characteristic Gly-X-Gly-X-X-Gly fingerprint loop that accommodates the diphosphate moiety of dinucleotide cofactors (NAD/NADP/FAD).",
      "topic": "Protein Folds",
      "difficulty": "Easy"
    },
    {
      "id": "STR-040",
      "question": "In Cryo-Electron Tomography (Cryo-ET), what causes the 'missing wedge' artifact and how does it distort 3D tomographic reconstructions?",
      "options": [
        "Mechanical limits prevent tilting the specimen holder beyond ~+/-60 to 70 degrees, leaving an unsampled wedge in Fourier space that elongates reconstructed features along the beam axis and blurs vertical surfaces",
        "Vitrified ice sublimation under vacuum leaving empty triangular cracks in the grid",
        "Loss of low-molecular-weight proteins through the pores of carbon support films",
        "Selective absorption of electrons by heavy metal grid bars"
      ],
      "correct": 0,
      "explanation": "In Cryo-ET, tilt series are typically acquired from -60° to +60° because at higher angles the grid holder and thick ice attenuate the beam. The uncollected 60° region in Fourier space forms a 'missing wedge', resulting in anisotropic resolution and elongation along the Z (optical) axis.",
      "topic": "Cryo-Electron Tomography",
      "difficulty": "Hard"
    },
    {
      "id": "STR-041",
      "question": "In Hydrogen-Deuterium Exchange Mass Spectrometry (HDX-MS), which hydrogen atoms provide structurally informative exchange rates that reflect secondary structure and conformational dynamics?",
      "options": [
        "Aliphatic side-chain C-H hydrogens on leucine, isoleucine, and valine",
        "Polypeptide backbone amide hydrogens (-NH-), whose exchange rates vary by orders of magnitude depending on hydrogen bonding and solvent accessibility",
        "Terminal methyl hydrogens on alanine residues",
        "Aromatic ring hydrogens on phenylalanine and tyrosine"
      ],
      "correct": 1,
      "explanation": "Side-chain polar hydrogens (-OH, -NH2, -COOH) exchange within sub-milliseconds (too fast to trap). Carbon-bound hydrogens (C-H) do not exchange. Backbone amide hydrogens (-NH-) exchange on timescale of seconds to days: amides involved in stable secondary structure or buried in cores exchange slowly.",
      "topic": "HDX-MS",
      "difficulty": "Medium"
    },
    {
      "id": "STR-042",
      "question": "What is the molecular mechanism by which the bacterial chaperonin GroEL/GroES complex assists protein folding in an ATP-dependent manner?",
      "options": [
        "It covalently links ubiquitin moieties to target misfolded proteins for proteasomal destruction",
        "It acts as a protease that specifically digests non-native loop regions of the substrate",
        "GroEL binds misfolded hydrophobic substrates in its open ring; binding of ATP and GroES capping encapsulates the substrate inside a hydrophilic chamber ('Anfinsen cage') for folding in isolation",
        "It phosphorylates all serine and threonine residues to induce electrostatic repulsion"
      ],
      "correct": 2,
      "explanation": "GroEL is a tetradecameric double-ring chaperonin. Hydrophobic apical domains capture exposed hydrophobic patches of misfolded proteins. Binding of ATP and the heptameric GroES lid triggers a conformational change that expands the cavity and turns its lining hydrophilic ('Anfinsen cage'), allowing folding without aggregation.",
      "topic": "Molecular Chaperones",
      "difficulty": "Medium"
    },
    {
      "id": "STR-043",
      "question": "In X-ray crystallography, what is the physical basis of anomalous X-ray dispersion (scattering) used in SAD and MAD phasing?",
      "options": [
        "Light atoms like carbon and oxygen absorb X-rays and re-emit them as monochromatic neutrons",
        "Thermal vibrations in the crystal lattice cause all diffraction spots to undergo a Doppler shift",
        "The incident beam is polarized circularly, converting right-handed helices into left-handed sheets",
        "When the X-ray wavelength is close to the absorption edge of an inner-shell electron of a heavy atom (e.g., Se, Fe, Pt), scattering factors acquire imaginary components (f' and f''), breaking Friedel's law"
      ],
      "correct": 3,
      "explanation": "Normal Thomson scattering is elastic and wavelength-independent. Near an inner-shell electron absorption edge, atomic scattering becomes f = f0 + f' + i*f''. The imaginary component f'' introduces a phase shift, breaking Friedel's law (|F(hkl)| != |F(-h,-k,-l)|) to generate anomalous differences used in SAD/MAD phasing.",
      "topic": "Crystallographic Phasing",
      "difficulty": "Hard"
    },
    {
      "id": "STR-044",
      "question": "On a Ramachandran plot, in which region do the backbone dihedral angles (phi ~ -60 degrees, psi ~ -45 degrees) of a canonical right-handed alpha-helix cluster?",
      "options": [
        "The lower-left quadrant (negative phi, negative psi)",
        "The upper-left quadrant (negative phi, positive psi)",
        "The upper-right quadrant (positive phi, positive psi)",
        "The lower-right quadrant (positive phi, negative psi)"
      ],
      "correct": 0,
      "explanation": "Right-handed alpha-helices cluster in the lower-left quadrant around phi ~ -57° to -60° and psi ~ -47° to -50°. In contrast, beta-sheets occupy the upper-left quadrant (phi negative, psi positive), and left-handed alpha-helices occupy the upper-right quadrant.",
      "topic": "Ramachandran Plot",
      "difficulty": "Easy"
    },
    {
      "id": "STR-045",
      "question": "Why is 'preferred orientation' of macromolecular particles on cryo-EM grids a major bottleneck in single-particle 3D reconstruction?",
      "options": [
        "Particles oriented in the same direction cancel out each other's electron scattering completely",
        "If particles adsorb to the air-water interface in one predominant orientation, the resulting reconstruction suffers from missing angular views in Fourier space, causing severe anisotropic resolution and distortion",
        "Preferred orientation causes spontaneous crystallization of vitrified ice into hexagonal frost",
        "It prevents direct electron detectors from operating in movie mode"
      ],
      "correct": 1,
      "explanation": "3D reconstruction requires sampling projections from all spatial orientations. When molecules preferentially adsorb to the air-water interface or carbon film in a single orientation (e.g., top view only), Fourier space lacks views from side angles, causing conical or directional resolution loss.",
      "topic": "Cryo-EM Vitrification",
      "difficulty": "Medium"
    },
    {
      "id": "STR-046",
      "question": "What structural arrangement defines the TIM barrel fold, one of the most common enzyme architectures in the Protein Data Bank?",
      "options": [
        "A bundle of four antiparallel alpha-helices connected by short hairpin loops",
        "A flattened antiparallel beta-sandwich consisting of two four-stranded sheets",
        "An eight-fold repeat of (beta-alpha) motifs forming a central cylinder of eight parallel beta-strands surrounded by eight parallel alpha-helices, with the active site at the C-terminal end of the barrel",
        "A single continuous alpha-helix that wraps around a core of thirteen tryptophan residues"
      ],
      "correct": 2,
      "explanation": "The TIM barrel ((beta/alpha)8 barrel), first found in triosephosphate isomerase, consists of eight parallel beta-strands forming an inner stave-like cylinder, enclosed by eight amphipathic alpha-helices on the exterior. Enzymatic active sites are almost universally located at the C-terminal loops of the beta-strands.",
      "topic": "Protein Folds",
      "difficulty": "Easy"
    },
    {
      "id": "STR-047",
      "question": "In solid-state NMR (ssNMR) spectroscopy of membrane proteins and amyloid fibrils, what is Magic Angle Spinning (MAS)?",
      "options": [
        "Spinning the sample at 90 degrees to induce complete paramagnetic relaxation",
        "Orienting lipid bilayers parallel to the radiofrequency coil using high-voltage static fields",
        "Freezing samples at absolute zero to eliminate all molecular motion",
        "Rapid mechanical rotation of the sample at the 'magic angle' of 54.74 degrees relative to the external magnetic field, which averages anisotropic dipolar couplings and chemical shift anisotropy to zero"
      ],
      "correct": 3,
      "explanation": "In non-crystalline or membrane-bound solids, molecules cannot tumble isotropically, leading to broad lines from chemical shift anisotropy and dipolar couplings governed by the term (3*cos^2(theta) - 1). Spinning the rotor at the 'magic angle' theta = 54.74° sets this term to zero, yielding sharp, high-resolution peaks.",
      "topic": "Solid-State NMR",
      "difficulty": "Hard"
    },
    {
      "id": "STR-048",
      "question": "Why does the intrinsic fluorescence emission maximum of a Tryptophan residue shift from ~350 nm to ~330 nm (blue shift) when an unfolded protein folds into its native state?",
      "options": [
        "The indole chromophore moves from a polar, highly solvated aqueous environment to a rigid, non-polar hydrophobic protein core",
        "The indole ring forms a covalent ester linkage with adjacent aspartate residues",
        "Tryptophan undergoes photochemical reduction into tyrosine during folding",
        "The excitation light is absorbed by backbone peptide bonds rather than side chains"
      ],
      "correct": 0,
      "explanation": "Tryptophan has a large excited-state dipole moment. In water, polar solvent dipoles reorient around the excited state, lowering its energy and shifting emission to ~350-355 nm (red shift). When buried in a non-polar hydrophobic protein interior, solvent relaxation is absent, shifting emission to ~328-335 nm (blue shift).",
      "topic": "Fluorescence Spectroscopy",
      "difficulty": "Medium"
    },
    {
      "id": "STR-049",
      "question": "What is the primary enzymatic activity of Protein Disulfide Isomerase (PDI) in assisting nascent protein folding in the endoplasmic reticulum?",
      "options": [
        "Hydrolyzing peptide bonds adjacent to proline residues to release steric strain",
        "Catalyzing the formation, reduction, and isomerization of native disulfide bonds via thiol-disulfide exchange reactions between its active-site CXXC motifs and substrate cysteines",
        "Attaching N-linked oligosaccharide cores to asparagine residues in Asn-X-Ser/Thr motifs",
        "ATP-dependent unfolding of aggregated proteins inside a double-ring barrel complex"
      ],
      "correct": 1,
      "explanation": "PDI possesses thioredoxin-like domains with Cys-Gly-His-Cys (CGHC) active sites. It introduces disulfides into nascent chains and, critically, acts as an isomerase by attacking incorrect non-native disulfide bonds to allow reshuffling until the thermodynamically most stable native disulfide pairing is achieved.",
      "topic": "Molecular Chaperones",
      "difficulty": "Medium"
    },
    {
      "id": "STR-050",
      "question": "What is the typical solvent content by volume in macromolecular crystals of proteins, and what is its physiological significance?",
      "options": [
        "Less than 1% solvent, creating a dense anhydrous rock-like lattice",
        "Exactly 99.5% solvent, meaning crystals are essentially free liquid droplets",
        "30% to 70% solvent, providing large open solvent channels that preserve a native-like aqueous environment and allow small ligands to diffuse into the crystal",
        "Solvent is completely displaced by organic precipitant salts"
      ],
      "correct": 2,
      "explanation": "Unlike small-molecule organic crystals packed tightly with minimal void space, protein crystals typically contain 30% to 70% solvent (water and salts). This high solvent content means the protein maintains its native hydrated solution-like conformation, permitting enzymatic turnover or ligand soaking in the crystal.",
      "topic": "Protein Crystals",
      "difficulty": "Easy"
    },
    {
      "id": "STR-051",
      "question": "In AlphaFold2 structural models, what does the Predicted Aligned Error (PAE) plot represent?",
      "options": [
        "The likelihood that a given residue is degraded by intracellular proteasomes",
        "The thermodynamic enthalpy change of unfolding for each peptide bond",
        "The probability that a residue forms an anomalous scattering center for X-ray diffraction",
        "The expected distance error in Angstroms between residue x and residue y if the true and predicted structures were aligned on residue y, indicating confidence in domain-domain orientations"
      ],
      "correct": 3,
      "explanation": "While pLDDT reflects local confidence within individual residues/domains, the PAE matrix evaluates relative inter-domain and inter-subunit positioning. A low PAE between two domains indicates confident relative orientation; a high PAE indicates domains connected by flexible linkers with uncertain relative positions.",
      "topic": "AI Structure Prediction",
      "difficulty": "Medium"
    },
    {
      "id": "STR-052",
      "question": "In Förster Resonance Energy Transfer (FRET), how does the efficiency of non-radiative energy transfer (E) depend on the donor-to-acceptor separation distance (r)?",
      "options": [
        "It is inversely proportional to the sixth power of distance: E = R0^6 / (R0^6 + r^6)",
        "It is linearly proportional to distance: E = r / R0",
        "It is inversely proportional to distance squared: E = 1 / r^2",
        "It is independent of distance and depends strictly on solution viscosity"
      ],
      "correct": 0,
      "explanation": "FRET arises through non-radiative dipole-dipole coupling between a donor and acceptor fluorophore. The transfer efficiency is E = 1 / (1 + (r/R0)^6), where R0 is the Förster distance (typically 2-6 nm). Because of the 1/r^6 dependence, FRET serves as a sensitive 'spectroscopic ruler' over 10-100 Å distances.",
      "topic": "Biophysical Methods",
      "difficulty": "Easy"
    },
    {
      "id": "STR-053",
      "question": "What is the macroscopic 'helix dipole' in an alpha-helix, and how does it arise?",
      "options": [
        "A magnetic field generated by circulating electrons around the central pore of the helix",
        "The alignment of individual peptide bond electric dipoles parallel to the helix axis creates a cumulative dipole with a partial positive charge at the N-terminus and a partial negative charge at the C-terminus",
        "A negative electrostatic charge concentrated exclusively at the N-terminus due to basic residues",
        "An optical torque caused by the rotation of L-amino acid side chains"
      ],
      "correct": 1,
      "explanation": "Each peptide bond possesses a permanent electric dipole (~3.5 Debye) pointing from C=O to N-H. In an alpha-helix, all peptide dipoles point in the same direction parallel to the helix axis, creating an aggregate macroscopic dipole of ~0.5 to 0.7 unit charges positive at the N-terminus and negative at the C-terminus.",
      "topic": "Secondary Structure",
      "difficulty": "Medium"
    },
    {
      "id": "STR-054",
      "question": "In Cryo-EM imaging, what is the key optical advantage provided by a Volta Phase Plate (VPP)?",
      "options": [
        "It focuses electrons onto a single focal point to perform X-ray microanalysis",
        "It absorbs all scattered electrons to eliminate spherical aberration",
        "It imparts a 90-degree (pi/2) phase shift to the unscattered electron beam, generating high phase contrast at low spatial frequencies near focus, facilitating imaging of small macromolecules (<100 kDa)",
        "It continuously heats the cryo-grid to prevent frost deposition"
      ],
      "correct": 2,
      "explanation": "Small biological macromolecules scatter weakly, yielding poor contrast near focus. The Volta Phase Plate (heated thin carbon film at the objective back focal plane) creates a pi/2 phase shift in the unscattered central beam, transforming phase contrast into amplitude-like contrast without requiring high defocus.",
      "topic": "Cryo-EM Instrumentation",
      "difficulty": "Hard"
    },
    {
      "id": "STR-055",
      "question": "In crystallographic diffraction theory, what is the Ewald sphere?",
      "options": [
        "A physical glass sphere used to center the protein crystal on the goniometer head",
        "A sphere representing the hydration shell of ordered water molecules around a protein",
        "A calibration device used to align the synchrotron beamline mirrors",
        "A geometric sphere of radius 1/lambda in reciprocal space whose surface intersection with reciprocal lattice points defines the conditions that satisfy Bragg's law"
      ],
      "correct": 3,
      "explanation": "The Ewald sphere is a geometric construction in reciprocal space with radius 1/lambda. A reflection occurs only when a reciprocal lattice point lies exactly on the surface of the Ewald sphere, satisfying the Laue/Bragg diffraction conditions.",
      "topic": "Diffraction Theory",
      "difficulty": "Hard"
    },
    {
      "id": "STR-056",
      "question": "In Chemical Cross-Linking Mass Spectrometry (XL-MS), which amino acid side chains are covalently targeted by standard N-hydroxysuccinimide (NHS) ester homobifunctional crosslinkers like DSS and BS3?",
      "options": [
        "Primary amines (epsilon-amino groups of lysine residues and the protein N-terminus)",
        "Thiol groups of cysteine residues forming thioether linkages",
        "Aromatic rings of phenylalanine and tryptophan via electrophilic aromatic substitution",
        "Carboxylate groups of aspartate and glutamate residues"
      ],
      "correct": 0,
      "explanation": "DSS (disuccinimidyl suberate) and BS3 (bis(sulfosuccinimidyl)suberate) are homobifunctional crosslinkers containing NHS esters at both ends separated by an 11.4 Å spacer arm. They react specifically with unprotonated primary amines (lysine side chains and N-terminal amines) to define spatial proximity constraints (<30 Å Calpha-Calpha).",
      "topic": "Cross-Linking Mass Spectrometry",
      "difficulty": "Medium"
    },
    {
      "id": "STR-057",
      "question": "In biomolecular NMR, what are Residual Dipolar Couplings (RDCs) and what structural information do they uniquely provide?",
      "options": [
        "Short-range through-bond scalar couplings that determine covalent connectivity",
        "Dipolar couplings partially re-introduced in dilute liquid-crystalline alignment media, providing long-range orientational restraints of internuclear vectors relative to a common external frame",
        "Through-space distance measurements restricted strictly to pairs of protons within 3 Angstroms",
        "Direct measurements of translational diffusion coefficients across lipid bilayers"
      ],
      "correct": 1,
      "explanation": "In isotropic solution, dipole-dipole interactions average to zero. By introducing dilute anisotropic alignment media (bicelles, Pf1 bacteriophage), macromolecules experience slight steric alignment (~1 in 1000). The resulting residual dipolar couplings report the angle of bond vectors (e.g., N-H) relative to the molecular alignment tensor.",
      "topic": "Biomolecular NMR",
      "difficulty": "Hard"
    },
    {
      "id": "STR-058",
      "question": "In protein secondary structures, why does a Type II beta-turn strictly require a Glycine residue at position i+2?",
      "options": [
        "Glycine is the only amino acid that can form an intramolecular disulfide bond",
        "Glycine possesses a hydrophobic side chain that buries into the turn interior",
        "The main-chain dihedral angles at position i+2 (phi ~ +80 degrees, psi ~ 0 degrees) cause severe steric clashes between any C-beta atom and the carbonyl oxygen of residue i+1",
        "The nitrogen of glycine carries a permanent formal negative charge"
      ],
      "correct": 2,
      "explanation": "In a Type II beta-turn, residue i+2 adopts a positive phi angle (~ +80°). For any amino acid possessing a C-beta carbon, this conformation produces severe steric clash with the carbonyl oxygen of residue i+1. Only glycine (with a hydrogen atom instead of C-beta) can fit without steric clash.",
      "topic": "Secondary Structure",
      "difficulty": "Medium"
    },
    {
      "id": "STR-059",
      "question": "In Native Mass Spectrometry of macromolecular assemblies, what experimental condition is essential to preserve intact non-covalent quaternary protein complexes in the gas phase?",
      "options": [
        "Dissolving complexes in 100% trifluoroacetic acid with 8 M guanidine hydrochloride",
        "Using 70 eV electron ionization at 300 degrees Celsius in high vacuum",
        "Denaturing proteins with 10% sodium dodecyl sulfate (SDS) prior to injection",
        "Spraying from volatile, neutral-pH aqueous electrolytes (e.g., 50-200 mM ammonium acetate) under gentle desolvation voltages and elevated source pressures"
      ],
      "correct": 3,
      "explanation": "Native MS preserves non-covalent subunit interactions, cofactors, and lipid ligands in the gas phase by exchanging non-volatile salts into aqueous ammonium acetate (pH ~7.0) and utilizing soft electrospray desolvation (low cone voltage, collision cooling at elevated backing pressures) to prevent collisional unfolding.",
      "topic": "Native Mass Spectrometry",
      "difficulty": "Medium"
    },
    {
      "id": "STR-060",
      "question": "In X-ray crystallography, what is a Patterson map and how does it fundamentally differ from a standard electron density map?",
      "options": [
        "It is calculated using experimental diffraction intensities (|F|^2) without phase information, generating a vector map whose peaks correspond to inter-atomic vectors rather than atomic positions",
        "It is calculated using only phase angles without any measured reflection amplitudes",
        "It displays the distribution of solvent channels throughout the unit cell",
        "It visualizes the stereochemical chirality of individual amino acid side chains"
      ],
      "correct": 0,
      "explanation": "A Patterson map is a Fourier summation using |F(hkl)|^2 as coefficients with phases set to zero. Peak positions correspond to vectors connecting pairs of atoms (u, v, w = x1-x2, y1-y2, z1-z2), with peak heights proportional to the product of their atomic numbers (Z1*Z2), making it indispensable for locating heavy atoms.",
      "topic": "Patterson Synthesis",
      "difficulty": "Hard"
    },
    {
      "id": "STR-061",
      "question": "What mathematical foundation allows single-particle Cryo-EM to reconstruct a 3D object from thousands of 2D transmission projection images?",
      "options": [
        "The Heisenberg uncertainty principle relating position and momentum",
        "The Fourier Projection-Slice Theorem (Central Slice Theorem), which states that the 2D Fourier transform of a projection is a central slice through the 3D Fourier transform of the object",
        "The Henderson-Hasselbalch equation for weak acid dissociation",
        "Stokes' law of sedimentation in an analytical ultracentrifuge"
      ],
      "correct": 1,
      "explanation": "The Central Slice Theorem states that the 2D Fourier transform of a parallel projection of a 3D density distribution equals a central plane (slice passing through the origin) of the 3D Fourier transform of that object. By gathering slices from multiple orientations, 3D Fourier space is populated and inverted to yield the 3D map.",
      "topic": "Cryo-EM Reconstruction Theory",
      "difficulty": "Hard"
    },
    {
      "id": "STR-062",
      "question": "In all-atom Molecular Dynamics (MD) simulations of biological macromolecules, what algorithm is standardly used to compute long-range electrostatic interactions under periodic boundary conditions?",
      "options": [
        "Direct all-to-all pair summation with no spatial truncation",
        "Simple hard-sphere cutoff at 3 Angstroms with no dielectric correction",
        "Particle Mesh Ewald (PME), which splits electrostatic interactions into a short-range real-space sum and a long-range reciprocal-space Fourier sum",
        "Monte Carlo random sampling of dielectric constants"
      ],
      "correct": 2,
      "explanation": "Due to the 1/r decay of Coulombic interactions, simple spherical truncation introduces large artifacts in periodic systems. PME splits the potential into a rapidly decaying direct-space sum and a smooth reciprocal-space sum solved on a 3D grid via Fast Fourier Transforms in O(N log N) computational time.",
      "topic": "Molecular Dynamics",
      "difficulty": "Hard"
    },
    {
      "id": "STR-063",
      "question": "What structural hallmark defines the dimerization interface of the basic-leucine zipper (bZIP) transcription factor family?",
      "options": [
        "A beta-barrel enclosing an 11-cis retinal chromophore",
        "A planar zinc finger coordinating two magnesium ions",
        "An antiparallel beta-sandwich stabilized by alternating tryptophan bridges",
        "A parallel two-stranded coiled-coil where leucine residues occur at every seventh position (the 'd' position of a heptad repeat), packing closely into a hydrophobic core"
      ],
      "correct": 3,
      "explanation": "In bZIP proteins, two alpha-helices form a coiled-coil dimer. A heptad repeat (a-b-c-d-e-f-g) positions hydrophobic leucines at every seventh residue (position 'd'), which interlock like a zipper with hydrophobic residues at position 'a' of the opposing helix, flanked by basic DNA-contacting basic segments.",
      "topic": "DNA-Binding Motifs",
      "difficulty": "Easy"
    },
    {
      "id": "STR-064",
      "question": "In Differential Scanning Fluorimetry (DSF / Thermal Shift Assay), how does the dye SYPRO Orange report macromolecular thermal denaturation (Tm)?",
      "options": [
        "SYPRO Orange fluorescence is heavily quenched in aqueous solution, but increases dramatically upon binding to exposed hydrophobic core regions as the protein thermally unfolds",
        "It covalently cleaves peptide bonds at temperatures above 50 degrees Celsius",
        "It reacts with surface lysine residues to form a fluorescent Schiff base",
        "It acts as a FRET acceptor for green fluorescent protein (GFP) tag emission"
      ],
      "correct": 0,
      "explanation": "SYPRO Orange is an environmentally sensitive extrinsic fluorophore. In water, its fluorescence is quenched by solvent polar interactions. As temperature rises and the protein unfolds, buried hydrophobic cores become exposed; SYPRO Orange binds these non-polar surfaces, causing an intense fluorescence increase.",
      "topic": "Thermal Shift Assays",
      "difficulty": "Medium"
    },
    {
      "id": "STR-065",
      "question": "In a refined PDB coordinate file, what does an atomic occupancy value of 0.5 for a specific side chain atom signify?",
      "options": [
        "The atom has an atomic weight half that of its standard chemical value",
        "The atom is present in that specific spatial position in 50% of the crystal's unit cells (indicating alternate conformations or partial ligand occupancy)",
        "The atom was modeled with 50% confidence by AlphaFold2",
        "The atom absorbs 50% of the incident synchrotron beam energy"
      ],
      "correct": 1,
      "explanation": "Atomic occupancy ranges from 0.0 to 1.0. A value of 1.0 means the atom is present at those coordinates in every unit cell across the crystal. An occupancy of 0.5 denotes that the side chain or ligand occupies that position in 50% of unit cells, often paired with an alternate conformation with occupancy 0.5.",
      "topic": "PDB Coordinate Files",
      "difficulty": "Easy"
    },
    {
      "id": "STR-066",
      "question": "What is Microcrystal Electron Diffraction (MicroED) and what major crystallographic barrier does it overcome?",
      "options": [
        "A technique that crystallizes whole cells without requiring protein purification",
        "An NMR method that measures nuclear spins inside frozen crystalline precipitates",
        "A Cryo-EM technique using an electron beam in diffraction mode to collect 3D diffraction patterns from sub-micron nanocrystals that are too tiny for synchrotron X-ray crystallography",
        "A light scattering method that determines molecular weight from Rayleigh ratios"
      ],
      "correct": 2,
      "explanation": "Because electrons interact with matter much more strongly than X-rays (Coulomb potential vs electron cloud scattering), MicroED can collect high-resolution diffraction data from 3D crystals that are only tens to hundreds of nanometers thick—submicroscopic crystals that would yield negligible diffraction with X-rays.",
      "topic": "MicroED",
      "difficulty": "Hard"
    },
    {
      "id": "STR-067",
      "question": "In biomolecular NMR relaxation, what physical process does the longitudinal relaxation time (T1, spin-lattice relaxation) govern?",
      "options": [
        "The dephasing of transverse magnetization in the X-Y plane due to spin-spin interactions",
        "The rate of chemical exchange between folded and unfolded states",
        "The rotation of the RF coil during pulse generation",
        "The exponential recovery of net magnetization along the longitudinal Z-axis (parallel to the external magnetic field) through energy exchange with the thermal molecular lattice"
      ],
      "correct": 3,
      "explanation": "Longitudinal relaxation (T1) is the process by which nuclear spins exchange energy with their surroundings (the lattice) to return to thermal Boltzmann equilibrium along the main magnetic field axis (Z). In contrast, transverse relaxation (T2, spin-spin) describes loss of coherence in the X-Y plane.",
      "topic": "NMR Relaxation",
      "difficulty": "Medium"
    },
    {
      "id": "STR-068",
      "question": "In Serial Femtosecond Crystallography (SFX) using X-ray Free-Electron Lasers (XFELs), what phenomenon enables collecting undamaged diffraction data from microcrystals at room temperature?",
      "options": [
        "'Diffraction-before-destruction': the ultrafast (<50 femtosecond) high-intensity X-ray pulse terminates before radiation-induced atomic displacement and Coulomb explosion destroy the crystal",
        "The laser beam freezes the microcrystals instantly to absolute zero during exposure",
        "XFEL photons have zero momentum and cannot displace atomic nuclei",
        "Microcrystals are coated with lead shields that absorb all radiation damage"
      ],
      "correct": 0,
      "explanation": "XFEL pulses deliver an enormous photon dose within a few femtoseconds (10^-15 s). Photoionization strips electrons, creating a plasma that undergoes Coulomb explosion; however, because inertia prevents atomic nuclei from moving significantly within <50 fs, a pristine Bragg diffraction pattern is captured before destruction.",
      "topic": "XFEL Crystallography",
      "difficulty": "Hard"
    },
    {
      "id": "STR-069",
      "question": "What compositional feature is universally characteristic of Intrinsically Disordered Proteins (IDPs) that prevents them from folding spontaneously into compact globular structures?",
      "options": [
        "A very high content of cysteine residues forming multiple interlocking disulfide bonds",
        "A high proportion of charged and polar amino acids (Glu, Asp, Lys, Arg, Ser, Pro) combined with a low content of bulky hydrophobic residues (Leu, Ile, Val, Phe, Trp)",
        "An abundance of D-amino acids that cannot fit into standard secondary structures",
        "Exclusive composition of non-canonical amino acids lacking peptide carbonyls"
      ],
      "correct": 1,
      "explanation": "As established by Uversky and Dunker, IDPs lack the hydrophobic driving force required for spontaneous collapse. They are enriched in structure-breaking and hydrophilic residues (Pro, Gly, Glu, Lys, Ser, Gln) and depleted in hydrophobic core-forming residues (Ile, Leu, Val, Phe, Trp, Tyr).",
      "topic": "Intrinsically Disordered Proteins",
      "difficulty": "Easy"
    },
    {
      "id": "STR-070",
      "question": "In macromolecular cryocrystallography, why is the inclusion of cryoprotectants (e.g., 20-30% glycerol, PEG 400, MPD) essential prior to flash-cooling crystals in liquid nitrogen?",
      "options": [
        "To permanently crosslink lysine residues on the crystal surface",
        "To lower the atomic B-factors of all disordered loops to zero",
        "To prevent water molecules in the crystal solvent channels from nucleating into crystalline hexagonal ice, which produces disruptive ice diffraction rings and damages the crystal lattice",
        "To strip away the maternal mother liquor and leave crystals completely dry"
      ],
      "correct": 2,
      "explanation": "Freezing aqueous solutions without cryoprotectants causes water to freeze into hexagonal ice, expanding and destroying the crystal lattice while creating intense polycrystalline ice diffraction rings at 3.66 Å, 3.44 Å, and 2.25 Å. Cryoprotectants promote vitrification into clear amorphous ice.",
      "topic": "Cryocrystallography",
      "difficulty": "Medium"
    },
    {
      "id": "STR-071",
      "question": "In a classical Cys2His2 zinc-finger structural domain, how is the structural zinc ion coordinated to maintain domain fold stability?",
      "options": [
        "Octahedrally coordinated by six water molecules in the solvent channel",
        "Bound electrostatically to four negatively charged aspartate carboxylate oxygens",
        "Intercalated between adjacent guanine bases in double-stranded DNA",
        "Tetrahedrally coordinated by two invariant cysteine residues in the beta-hairpin and two invariant histidine residues in the alpha-helix"
      ],
      "correct": 3,
      "explanation": "The classical C2H2 zinc finger domain (~30 residues) folds into a compact beta-beta-alpha structure. A single Zn2+ ion is tetrahedrally coordinated by two invariant cysteines in the beta-hairpin and two invariant histidines in the C-terminal alpha-helix, locking the fold without requiring a large hydrophobic core.",
      "topic": "Zinc Finger Domains",
      "difficulty": "Easy"
    },
    {
      "id": "STR-072",
      "question": "In single-particle Cryo-EM 3D reconstruction, why is a 'soft mask' applied around the protein density during iterative refinement and gold-standard FSC calculation?",
      "options": [
        "To exclude noisy background solvent regions from interfering with particle alignment and avoid artificial inflation of FSC resolution values",
        "To physically shield the cryo-grid from high-energy radiation damage",
        "To chemically dissolve detergent micelles surrounding membrane proteins",
        "To invert the chirality of the reconstructed macromolecule"
      ],
      "correct": 0,
      "explanation": "Unmasked reconstructions include large volumes of featureless, noisy vitreous ice. Applying a soft mask (with smooth cosine edges to prevent Fourier ringing) restricts resolution assessment and alignment to the macromolecular envelope, preventing noise correlation and overestimation of resolution.",
      "topic": "Cryo-EM Image Processing",
      "difficulty": "Hard"
    },
    {
      "id": "STR-073",
      "question": "In biomolecular NMR structure determination, what is the role of empirical prediction programs such as TALOS (TALOS-N)?",
      "options": [
        "Predicting the absolute melting temperature of the protein in Celsius",
        "Predicting protein backbone dihedral angles (phi and psi) from experimental backbone chemical shifts (13Ca, 13Cb, 13C', 15N, 1Ha) by searching databases of known structural fragments",
        "Calculating the exact number of water molecules bound in the hydration shell",
        "Predicting the optimal crystallization precipitant conditions"
      ],
      "correct": 1,
      "explanation": "TALOS (Torsion Angle Likelihood Obtained from Shift and sequence) uses experimentally measured backbone NMR chemical shifts (1H, 13C, 15N) to search a database of high-resolution structures, predicting phi and psi torsion angle restraints for NMR structure calculations.",
      "topic": "Biomolecular NMR",
      "difficulty": "Medium"
    },
    {
      "id": "STR-074",
      "question": "In macromolecular structure validation using MolProbity, what does the 'Clashscore' measure?",
      "options": [
        "The number of amino acid residues that violate Ramachandran favored angles",
        "The percentage of disulfide bonds that are broken during crystallization",
        "The number of serious steric overlaps (> 0.4 Angstroms) per 1,000 atoms between non-bonded atomic van der Waals spheres",
        "The ratio of anomalous scatterers to canonical amino acids"
      ],
      "correct": 2,
      "explanation": "MolProbity evaluates atomic coordinate realism. The Clashscore counts non-bonded atom pairs where van der Waals radii overlap by more than 0.4 Å (serious steric clashes), normalized per 1,000 atoms. High-resolution, well-refined structures typically have Clashscores below 5.",
      "topic": "Structure Validation",
      "difficulty": "Medium"
    },
    {
      "id": "STR-075",
      "question": "In Small-Angle Neutron Scattering (SANS), how does 'contrast variation' (deuterium labeling and H2O/D2O buffer matching) enable structural dissection of multicomponent complexes?",
      "options": [
        "Deuteration converts neutron beams into monochromatic X-ray beams",
        "Deuterium completely suppresses all incoherent thermal background noise",
        "Neutrons selectively cleave peptide bonds at un-deuterated positions",
        "Because 1H and 2H (deuterium) have vastly different neutron scattering lengths, adjusting the buffer H2O/D2O ratio can match the scattering density of one component (e.g., protein or RNA), rendering it 'invisible' while the other is measured"
      ],
      "correct": 3,
      "explanation": "Neutrons scatter from atomic nuclei; 1H has a negative scattering length (-3.74 fm), whereas 2H has a positive scattering length (+6.67 fm). By tuning the H2O/D2O ratio, the scattering length density of the solvent can be matched to that of protein (~42% D2O) or nucleic acid (~70% D2O), contrast-matching it to zero.",
      "topic": "Small-Angle Scattering",
      "difficulty": "Hard"
    },
    {
      "id": "STR-076",
      "question": "In multidimensional protein NMR backbone resonance assignment, what nuclei are correlated in the 3D HNCO experiment?",
      "options": [
        "The backbone amide 1H and 15N of residue i with the carbonyl carbon (13C') of the preceding residue i-1",
        "The 1H-alpha and 13C-alpha of residue i with the 1H-beta of residue i+1",
        "The 15N of residue i with the side-chain aromatic carbons of residue i",
        "The 1H of residue i with the solvent water protons"
      ],
      "correct": 0,
      "explanation": "HNCO is the most sensitive 3D triple-resonance NMR experiment. Magnetization originates on 1H(i), transfers via J-coupling to 15N(i), and exclusively across the peptide bond to the preceding carbonyl 13C'(i-1), providing unambiguous sequential linking.",
      "topic": "Triple Resonance NMR",
      "difficulty": "Medium"
    },
    {
      "id": "STR-077",
      "question": "In X-ray crystallographic data processing, what two structural properties are estimated from the slope and intercept of a Wilson plot?",
      "options": [
        "The exact molecular weight and the number of proline cis-trans isomers",
        "The overall average atomic temperature factor (B-factor) and the absolute scale factor converting relative diffraction intensities to an absolute scale",
        "The optical refractive index and the laser excitation wavelength",
        "The solvent viscosity and the kinetic activation energy"
      ],
      "correct": 1,
      "explanation": "A Wilson plot graphs ln(<I> / sum(f_i^2)) against (sin(theta)/lambda)^2. Under the assumption of randomly distributed atoms, the negative slope yields the overall thermal B-factor (-2B), and the Y-intercept provides the absolute scaling factor for measured intensities.",
      "topic": "Crystallographic Data Processing",
      "difficulty": "Hard"
    },
    {
      "id": "STR-078",
      "question": "In protein secondary structures, what is a 'beta-bulge' and what effect does it have on a beta-sheet?",
      "options": [
        "A complete reversal of chain direction forming a four-residue hairpin turn",
        "A covalent crosslink between adjacent beta-strands mediated by an arginine residue",
        "A localized structural irregularity caused by the insertion of an extra residue into one strand of a beta-sheet, disrupting regular hydrogen bonding and producing a pronounced bend or twist",
        "A transition from an antiparallel beta-sheet into an uninterrupted alpha-helix"
      ],
      "correct": 2,
      "explanation": "A beta-bulge occurs where an additional residue is accommodated into one strand of a beta-sheet without destroying the overall sheet structure. This extra residue loops outward, forcing adjacent residues out of register and introducing a bend, twist, or flip in the beta-sheet.",
      "topic": "Secondary Structure Irregularities",
      "difficulty": "Medium"
    },
    {
      "id": "STR-079",
      "question": "What is the biological function of Peptidyl Prolyl cis-trans Isomerases (PPIases, such as Cyclophilin and FKBP) during protein folding in the cell?",
      "options": [
        "Cleaving signal peptides from secretory proteins upon translocation into the ER",
        "Phosphorylating proline residues to prevent protein aggregation",
        "Transferring ubiquitin molecules onto lysine side chains for degradation",
        "Catalyzing the intrinsically slow, rate-limiting cis-trans isomerization of peptide bonds preceding proline residues to accelerate folding to the native state"
      ],
      "correct": 3,
      "explanation": "Peptide bond isomerization has a high activation energy (~80 kJ/mol), resulting in half-lives of minutes for spontaneous X-Pro cis-trans interconversion. PPIases (cyclophilins, FKBPs, parvulins) catalyze this isomerization, accelerating folding and avoiding kinetic trapping.",
      "topic": "Molecular Chaperones",
      "difficulty": "Easy"
    },
    {
      "id": "STR-080",
      "question": "In Cryo-EM, what is 'beam-induced motion' and how do motion-correction algorithms (e.g., MotionCor2) resolve it?",
      "options": [
        "The electron beam induces radiation damage and mechanical stress that cause particles to drift in vitrified ice; movie-mode multi-frame alignment tracks and corrects sub-pixel motion frame-by-frame",
        "The electron beam boils the vitrified ice into gas, corrected by adding liquid ethane continuously",
        "Electrons magnetize the objective aperture, corrected by demagnetizing the lens coils",
        "Particles undergo Brownian motion in liquid water, corrected by lowering beam voltage"
      ],
      "correct": 0,
      "explanation": "When the high-energy electron beam hits the specimen, radiolysis, electrostatic charge accumulation, and release of mechanical stress cause the vitrified ice dome and embedded particles to buckle and drift. Recording movie stacks on direct detectors allows software to track and correct motion trajectory frame-by-frame.",
      "topic": "Cryo-EM Motion Correction",
      "difficulty": "Medium"
    },
    {
      "id": "STR-081",
      "question": "In Isothermal Titration Calorimetry (ITC), why do the observed injection heat pulses progressively decrease in magnitude as successive ligand injections are made?",
      "options": [
        "The temperature of the sample cell steadily rises until thermal equilibrium is impossible",
        "Because the available binding sites on the macromolecule in the sample cell become progressively saturated, eventually leaving only small heats of dilution",
        "The ligand undergoes irreversible chemical degradation with each injection",
        "The thermoelectric Peltier elements lose sensitivity over the course of the experiment"
      ],
      "correct": 1,
      "explanation": "During early injections, most added ligand binds to free macromolecule binding sites, generating large heat signals. As binding sites approach 100% saturation, less ligand can bind, causing the heats of reaction to diminish until only non-specific heats of dilution remain.",
      "topic": "Biophysical Calorimetry",
      "difficulty": "Easy"
    },
    {
      "id": "STR-082",
      "question": "In macromolecular X-ray crystallography, what is 'merohedral twinning'?",
      "options": [
        "The growth of two completely different protein species within the same crystal droplet",
        "The cleavage of unit cells into disordered amorphous fragments during cryo-cooling",
        "A crystal pathology where two or more distinct crystal domains share identical real-space metric lattice parameters and orientations, causing their diffraction spots to overlap exactly on the detector",
        "The presence of two different enantiomeric forms of an amino acid in the same polypeptide"
      ],
      "correct": 2,
      "explanation": "Twinning occurs when two or more distinct crystal domains are intergrown. In merohedral twinning, the lattice of the twin domains coincides in three dimensions because the twin operation belongs to the crystal system but not the space group, causing exact spatial overlap of diffraction reflections.",
      "topic": "Crystallographic Pathology",
      "difficulty": "Hard"
    },
    {
      "id": "STR-083",
      "question": "In AlphaFold2, what does the Invariant Point Attention (IPA) module directly operate on?",
      "options": [
        "One-dimensional amino acid sequence strings using standard natural language transformers",
        "Two-dimensional pixel grids of electron density micrographs",
        "Scalar mass-to-charge ratios derived from tandem mass spectrometry",
        "3D rigid-body coordinate frames (rotations and translations) of each residue backbone directly in Euclidean space, enforcing SE(3) equivariance"
      ],
      "correct": 3,
      "explanation": "The Structure Module of AlphaFold2 utilizes Invariant Point Attention (IPA). Unlike standard 2D transformers, IPA updates each residue's Euclidean coordinate frame (represented as a 3D rotation matrix and translation vector) in an SE(3)-equivariant manner.",
      "topic": "AI Structure Prediction",
      "difficulty": "Hard"
    },
    {
      "id": "STR-084",
      "question": "In biomolecular NMR, what conformational exchange phenomenon is specifically probed and quantified by Carr-Purcell-Meiboom-Gill (CPMG) relaxation dispersion experiments?",
      "options": [
        "Microsecond-to-millisecond (microsecond-millisecond) timescale chemical exchange between a ground state and sparsely populated, transiently formed excited conformational states",
        "Fast picosecond-timescale bond librations of methyl groups",
        "Slow hour-timescale irreversible aggregation into amyloid fibrils",
        "Permanent covalent bond cleavage catalyzed by metabolic enzymes"
      ],
      "correct": 0,
      "explanation": "CPMG relaxation dispersion varies the frequency of 180° refocusing pulses in a spin-echo train. When chemical exchange between states occurs on the microsecond-to-millisecond timescale (k_ex ~ 100-2000 s^-1), CPMG quantifies exchange rates, chemical shift differences, and populations of hidden 'invisible' excited states (<5%).",
      "topic": "NMR Dynamics & Relaxation",
      "difficulty": "Hard"
    },
    {
      "id": "STR-085",
      "question": "In macromolecular crystallography, what is the Matthews coefficient (Vm) and what is its typical range for soluble protein crystals?",
      "options": [
        "The ratio of X-ray beam wavelength to detector distance, typically between 0.1 and 0.5",
        "The crystal volume per unit of macromolecular mass (V_cell / (n * MW)), typically ranging between 1.7 and 3.5 Angstrom^3/Da, used to estimate the number of molecules per asymmetric unit and solvent fraction",
        "The fraction of anomalous scatterers per unit cell, typically ranging from 10 to 50",
        "The ratio of alpha-helices to beta-sheets, typically between 0.8 and 1.2"
      ],
      "correct": 1,
      "explanation": "Brian Matthews demonstrated that protein crystal unit cell volume divided by total molecular mass in the cell (Vm = V / (Z * MW)) clusters tightly between 1.7 and 3.5 Å^3/Da (most often ~2.4 Å^3/Da, corresponding to ~40-50% solvent content), enabling determination of how many monomer subunits exist per asymmetric unit.",
      "topic": "Crystallographic Parameters",
      "difficulty": "Medium"
    },
    {
      "id": "STR-086",
      "question": "In circular dichroism (CD) spectroscopy of proteins, what characteristic far-UV spectral signature is exhibited by a canonical all-beta-sheet protein?",
      "options": [
        "Two pronounced negative minima at 208 nm and 222 nm, and a strong positive peak at 193 nm",
        "A completely flat baseline across 190 to 250 nm with zero ellipticity",
        "A broad negative minimum around 216 to 218 nm and a positive maximum near 195 to 200 nm",
        "A sharp negative peak at 280 nm and a positive peak at 320 nm"
      ],
      "correct": 2,
      "explanation": "Predominantly beta-sheet proteins display a distinct Far-UV CD signature characterized by a single broad negative ellipticity minimum near 216-218 nm (due to n -> pi* transition) and a positive peak around 195-200 nm (pi -> pi* transition).",
      "topic": "Circular Dichroism",
      "difficulty": "Easy"
    },
    {
      "id": "STR-087",
      "question": "In single-particle Cryo-EM workflow, what is 'ab initio 3D reconstruction' (e.g., using Stochastic Gradient Descent in cryoSPARC)?",
      "options": [
        "Calculating the atomic coordinates solely from the primary amino acid sequence using homology",
        "Extracting the electron density of vitrified water to subtract from raw images",
        "Synthesizing full-length protein crystals in silico using Monte Carlo docking",
        "Generating a reliable, low-resolution 3D starting model directly from 2D particle projections without requiring an external structural template or crystallographic model"
      ],
      "correct": 3,
      "explanation": "To avoid model bias from external structural templates, ab initio reconstruction algorithms use stochastic gradient descent or common-line approaches to build an initial 3D density volume directly from experimental 2D projections without prior knowledge of the structure.",
      "topic": "Cryo-EM 3D Reconstruction",
      "difficulty": "Medium"
    },
    {
      "id": "STR-088",
      "question": "What is the primary thermodynamic contribution of intramolecular disulfide bonds to the stability of secreted, extracellular proteins?",
      "options": [
        "They decrease the conformational entropy of the unfolded polypeptide state (-Delta S_unfolded), thereby thermodynamically destabilizing the unfolded state relative to the folded native state",
        "They introduce strong electrostatic attractions between oppositely charged sulfur atoms",
        "They completely eliminate the hydrophobic effect in aqueous environments",
        "They act as high-energy phosphate donors to fuel chaperone-assisted folding"
      ],
      "correct": 0,
      "explanation": "By crosslinking two distant cysteines covalently, a disulfide bond restricts the number of accessible conformations in the unfolded chain. This reduces the conformational entropy of the unfolded state (Delta S_unfolding decreases), which makes unfolding thermodynamically less favorable.",
      "topic": "Protein Stability",
      "difficulty": "Medium"
    },
    {
      "id": "STR-089",
      "question": "In crystallographic phase improvement, what is the underlying physical assumption behind 'solvent flattening' (density modification)?",
      "options": [
        "All solvent water molecules are permanently frozen into rigid tetrahedral ice crystals",
        "The disordered bulk solvent occupying crystal channels has a flat, uniform electron density, allowing truncation of spurious density fluctuations outside the macromolecular envelope",
        "Protein molecules are completely devoid of any internal electron density",
        "The X-ray beam loses exactly half its wavelength when passing through solvent channels"
      ],
      "correct": 1,
      "explanation": "Solvent flattening exploits the fact that bulk solvent in crystal channels is dynamically disordered and has uniform electron density (~0.33 e-/Å^3). By masking the protein envelope and resetting all electron density outside it to a flat constant value, back-Fourier transformation yields significantly improved phases.",
      "topic": "Phase Improvement",
      "difficulty": "Hard"
    },
    {
      "id": "STR-090",
      "question": "In single-molecule FRET (smFRET), what fundamental insight is gained that is inaccessible to conventional ensemble FRET measurements?",
      "options": [
        "Direct determination of sub-angstrom atomic coordinates without crystallography or Cryo-EM",
        "Elimination of the requirement for fluorescent donor and acceptor dyes",
        "Resolution of conformational heterogeneity, transient folding intermediates, and unsynchronized kinetic transitions between conformational states without ensemble averaging",
        "Ability to measure protein folding at temperatures exceeding 200 degrees Celsius"
      ],
      "correct": 2,
      "explanation": "Ensemble FRET averages signals over billions of molecules, blurring out rare, unsynchronized, or transient conformational states. Single-molecule FRET tracks individual immobilized or freely diffusing molecules over time, revealing sub-populations, dwell times, and intermediate state transitions.",
      "topic": "Single-Molecule Biophysics",
      "difficulty": "Medium"
    },
    {
      "id": "STR-091",
      "question": "What structural feature characterizes the coiled-coil motif found in proteins like tropomyosin, kinesin, and leucine zippers?",
      "options": [
        "A stack of parallel beta-sheets connected by short one-residue turns",
        "A right-handed superhelix formed exclusively by polyproline II helices",
        "An alternating assembly of one alpha-helix and one 3_10-helix",
        "Two or more alpha-helices wrapped around each other in a gentle left-handed superhelical twist, stabilized by knobs-into-holes packing of hydrophobic residues at the 'a' and 'd' positions of a heptad repeat"
      ],
      "correct": 3,
      "explanation": "Coiled-coils consist of 2 to 7 right-handed alpha-helices winding around a central axis with a left-handed superhelical twist. They feature a heptad repeat (a-b-c-d-e-f-g)n where positions 'a' and 'd' are hydrophobic and interlock via Crick's 'knobs-into-holes' packing, flanked by charged residues at 'e' and 'g'.",
      "topic": "Coiled-Coil Motifs",
      "difficulty": "Medium"
    },
    {
      "id": "STR-092",
      "question": "Why is synchrotron radiation indispensable for modern macromolecular X-ray crystallography compared to home laboratory rotating-anode sources?",
      "options": [
        "It delivers extremely high photon flux, exceptional beam collimation, and continuous wavelength tunability across heavy-atom absorption edges essential for MAD/SAD phasing",
        "It produces neutrons rather than photons, eliminating all radiation damage to crystals",
        "It allows crystals to diffract without being placed in an X-ray beam",
        "It guarantees that all protein crystals solve in the highest-symmetry cubic space group"
      ],
      "correct": 0,
      "explanation": "Synchrotrons accelerate electrons to relativistic speeds, generating X-ray beams orders of magnitude brighter and more collimated than laboratory anodes. Crucially, synchrotrons allow continuous tuning of X-ray energy (wavelength), permitting data collection at absorption edges (e.g., Se-K edge at 0.979 Å) for anomalous phasing.",
      "topic": "Synchrotron Crystallography",
      "difficulty": "Easy"
    },
    {
      "id": "STR-093",
      "question": "In biomolecular NMR, what occurs when two interconverting conformational states (A and B) are in the 'slow exchange' regime on the NMR timescale (k_ex << |omega_A - omega_B|)?",
      "options": [
        "A single coalesced peak appears at the exact population-weighted average frequency",
        "Two separate, distinct resonance peaks are observed at frequencies omega_A and omega_B, with peak intensities proportional to their relative equilibrium populations",
        "All resonance signals are completely obliterated by destructive interference",
        "The chemical shifts fluctuate randomly as broad instrument background noise"
      ],
      "correct": 1,
      "explanation": "When interconversion rate k_ex is much slower than the difference in resonance frequency Delta omega (|omega_A - omega_B|), the nuclear spins precess in both states independently long enough to produce two discrete, sharp peaks whose volumes reflect their relative fractional populations.",
      "topic": "NMR Chemical Exchange",
      "difficulty": "Hard"
    },
    {
      "id": "STR-094",
      "question": "In digital imaging and Cryo-EM image processing, what is the 'Nyquist frequency' and what does it define?",
      "options": [
        "The frequency of the alternating current powering the electron microscope vacuum pumps",
        "The rate at which vitrified ice undergoes sublimation inside the cold stage",
        "The maximum spatial frequency that can be faithfully digitized without aliasing, equal to 1 / (2 * pixel size), defining the theoretical resolution limit for that detector sampling",
        "The frequency of light emission from the microscope luminescent screen"
      ],
      "correct": 2,
      "explanation": "According to the Nyquist-Shannon sampling theorem, capturing a spatial signal of frequency f requires at least 2 sampling points per period. The Nyquist limit is f_Nyquist = 1 / (2 * d_pixel), meaning a detector calibrated at 1.0 Å/pixel cannot resolve features finer than 2.0 Å without super-resolution mode.",
      "topic": "Cryo-EM Sampling",
      "difficulty": "Medium"
    },
    {
      "id": "STR-095",
      "question": "In X-ray crystallography, what is the precise geometric relationship between the 'asymmetric unit' (ASU) and the 'unit cell'?",
      "options": [
        "The unit cell contains exactly one atom, whereas the asymmetric unit contains the entire crystal",
        "The asymmetric unit is always eight times larger than the unit cell",
        "The unit cell describes the protein structure, while the asymmetric unit describes only the mother liquor",
        "The asymmetric unit is the smallest unique portion of the crystal structure that, when operated on by all crystallographic space group symmetry operations, generates the entire unit cell"
      ],
      "correct": 3,
      "explanation": "The unit cell is the fundamental repeating box that tiles the 3D crystal by simple translations. Within each unit cell, space group symmetry operations (rotations, screw axes) relate identical copies of the asymmetric unit. Solving the structure of the asymmetric unit determines the complete crystal structure.",
      "topic": "Crystallographic Symmetry",
      "difficulty": "Easy"
    },
    {
      "id": "STR-096",
      "question": "What physical components constitute an authentic 'salt bridge' stabilizing protein tertiary and quaternary structures?",
      "options": [
        "A combination of long-range electrostatic attraction and a short-range, directional hydrogen bond between oppositely charged ion pairs (e.g., Asp/Glu carboxylate and Lys/Arg ammonium/guanidinium)",
        "A covalent coordinate bond formed between two cysteine thiols and a sodium cation",
        "A hydrophobic van der Waals contact between two aliphatic leucine side chains",
        "An interaction between sodium and chloride ions that dehydrates the protein surface"
      ],
      "correct": 0,
      "explanation": "A salt bridge is a composite non-covalent interaction pairing an anionic carboxylate (Asp, Glu) with a cationic group (Lys, Arg, or protonated His) within ~4 Å. It combines electrostatic Coulombic attraction with a specific, geometrically oriented hydrogen bond.",
      "topic": "Non-Covalent Interactions",
      "difficulty": "Easy"
    },
    {
      "id": "STR-097",
      "question": "In Native Mass Spectrometry coupled with Ion Mobility (IM-MS), what does Collision-Induced Unfolding (CIU) measure?",
      "options": [
        "The rate of protein translation on ribosomes in the gas phase",
        "Changes in ion collision cross-section (CCS) as non-covalent protein complexes are subjected to stepwise energetic activation, revealing stability and domain unfolding pathways",
        "The cleavage of peptide bonds into b- and y-type sequence ions",
        "The optical rotation of polarized light by gas-phase protein ions"
      ],
      "correct": 1,
      "explanation": "In CIU, intact gas-phase protein complexes are subjected to incrementally increasing collision voltages prior to entering the ion mobility drift cell. Monitoring the resulting transitions in arrival time distributions (collision cross-sections) yields a 'fingerprint' of domain unfolding and ligand stabilization.",
      "topic": "Native Mass Spectrometry",
      "difficulty": "Hard"
    },
    {
      "id": "STR-098",
      "question": "Why does uniform deuteration (2H substitution for 1H) substantially improve the resolution and sensitivity of NMR spectra for large macromolecules (> 30 kDa)?",
      "options": [
        "Deuteration permanently locks all proteins into a single rigid alpha-helical conformation",
        "Deuterons completely eliminate the solvent water peak from the spectrum",
        "Deuterons have a much smaller gyromagnetic ratio (~6.5-fold lower) than protons, dramatically reducing 1H-1H dipole-dipole relaxation, which prolongs T2 and narrows spectral linewidths",
        "Deuterated proteins are unaffected by the external magnetic field"
      ],
      "correct": 2,
      "explanation": "In large macromolecules (>30 kDa), slow tumbling causes rapid transverse relaxation (short T2) driven by dense 1H-1H dipole-dipole networks, producing broad, overlapping peaks. Replacing aliphatic protons with deuterons (2H has a 6.5-fold lower gyromagnetic ratio) drastically reduces dipolar relaxation, narrowing lines.",
      "topic": "Biomolecular NMR",
      "difficulty": "Hard"
    },
    {
      "id": "STR-099",
      "question": "In Small-Angle X-ray Scattering (SAXS), what information is directly provided by the pair distance distribution function, P(r)?",
      "options": [
        "The exact atomic coordinates of all catalytic amino acid residues in the active site",
        "The rate of protein aggregation plotted as a function of temperature",
        "The percentage of hydrophobic residues buried in the core",
        "A real-space histogram of all intra-particle electron-pair distances r, revealing particle shape and providing the maximum particle dimension (Dmax) where P(r) drops to zero"
      ],
      "correct": 3,
      "explanation": "Obtained by indirect Fourier transformation of the scattering curve I(q), the pair distance distribution function P(r) represents the distribution of all inter-atomic vectors within the particle. Symmetrical bells indicate spherical particles; skewed or bimodal distributions indicate elongated or multi-domain proteins; the point where P(r) hits zero is Dmax.",
      "topic": "Small-Angle Scattering",
      "difficulty": "Hard"
    },
    {
      "id": "STR-100",
      "question": "In structure-based computational drug design, what distinguishes 'flexible ligand docking' from 'rigid-body docking'?",
      "options": [
        "Flexible ligand docking explores the internal conformational degrees of freedom (torsional dihedral angles) of the small molecule to find the lowest-energy binding pose in the receptor pocket",
        "Flexible docking allows the chemical elemental formula of the ligand to change dynamically during docking",
        "Rigid docking simulates the covalent synthesis of the ligand inside the active site",
        "Flexible docking assumes that both the protein and the ligand have zero mass"
      ],
      "correct": 0,
      "explanation": "Rigid-body docking treats the ligand as a fixed 3D shape, varying only translational and rotational coordinates. Flexible docking samples internal rotatable bonds (dihedral angles) of the ligand (e.g., using genetic algorithms or Monte Carlo sampling) to identify the energetically optimal binding pose inside the binding site.",
      "topic": "Molecular Docking",
      "difficulty": "Easy"
    }
  ]
};
