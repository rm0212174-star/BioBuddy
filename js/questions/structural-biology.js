/**
 * BioBuddy - Structural Biology Question Bank
 * Exactly 100 Beginner-Friendly, Clear & Practical MCQs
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
        "omega (ω, peptide bond rotation) and chi1 (χ1, side chain rotation)",
        "phi (φ, rotation around Cα-N bond) and psi (ψ, rotation around Cα-C bond)",
        "phi (φ, C=O bond rotation) and theta (θ, N-H bond angle)",
        "psi (ψ, side chain Cβ rotation) and zeta (ζ, disulfide bond angle)"
      ],
      "correct": 1,
      "explanation": "A Ramachandran plot displays the sterically allowed conformational space of the protein backbone by plotting phi (φ, rotation around the N-Cα bond) against psi (ψ, rotation around the Cα-C bond). The peptide bond omega (ω) is held planar at ~180° (trans).",
      "topic": "Ramachandran Plot",
      "difficulty": "Easy"
    },
    {
      "id": "STR-002",
      "question": "Why does Glycine populate significantly broader regions of the Ramachandran plot than all other canonical amino acids?",
      "options": [
        "Its side chain forms an intramolecular covalent bond with adjacent carbonyl groups",
        "It forms an exceptional five-membered ring restraining its backbone to a cis-peptide conformation",
        "It possesses a single hydrogen atom as its side chain",
        "It is the only amino acid whose backbone lacks a peptide carbonyl oxygen"
      ],
      "correct": 2,
      "explanation": "Glycine has only a hydrogen atom as its side chain (-H instead of a -CH3 or larger group at Cβ), so it experiences minimal steric collisions, permitting access to conformational quadrants that are sterically forbidden to all other 19 chiral amino acids.",
      "topic": "Protein Stereochemistry",
      "difficulty": "Easy"
    },
    {
      "id": "STR-003",
      "question": "What is the 'Phase Problem' in macromolecular X-ray crystallography?",
      "options": [
        "Detectors record intensities but lose phase angles needed for density",
        "X-ray wavelengths are too short to interact with atomic electrons",
        "Crystals decompose into amorphous glass under cryogenic gas streams",
        "Diffracted beams interfere destructively to cancel central reflections"
      ],
      "correct": 0,
      "explanation": "To calculate the 3D electron density map via inverse Fourier transformation, both the amplitude |F(hkl)| and the phase α(hkl) of each diffraction reflection are required. Detectors record only intensity I ~ |F|^2, completely losing phase information.",
      "topic": "X-ray Crystallography",
      "difficulty": "Easy"
    },
    {
      "id": "STR-004",
      "question": "In Cryo-EM, why are grids plunge-frozen in liquid ethane rather than directly in liquid nitrogen?",
      "options": [
        "Liquid ethane has higher heat transfer, forming vitrified ice",
        "Liquid nitrogen boils (Leidenfrost effect), forming damaging ice crystals",
        "Liquid ethane cross-links lysine side chains before imaging",
        "Liquid ethane avoids Leidenfrost boiling and cools fast enough to vitrify water"
      ],
      "correct": 3,
      "explanation": "Direct plunging into liquid nitrogen forms a gaseous insulating sheath (Leidenfrost effect) that slows cooling and promotes crystalline ice, which destroys protein structure and scatters electrons. Liquid ethane has superior thermal conductivity, ensuring true vitrification into amorphous ice.",
      "topic": "Cryo-EM Vitrification",
      "difficulty": "Easy"
    },
    {
      "id": "STR-005",
      "question": "What is the 'gold standard' Fourier Shell Correlation (FSC) cutoff for Cryo-EM map resolution?",
      "options": [
        "FSC = 0.143",
        "FSC = 0.500",
        "FSC = 0.950",
        "FSC = 0.001"
      ],
      "correct": 0,
      "explanation": "The FSC curve assesses cross-correlation between two independently reconstructed 3D half-maps across concentric spherical shells in Fourier space. Theoretical alignment with X-ray crystallographic figure of merit establishes FSC = 0.143 as the standard resolution criterion.",
      "topic": "Cryo-EM Resolution",
      "difficulty": "Easy"
    },
    {
      "id": "STR-006",
      "question": "In protein NMR, which effect provides through-space distance restraints between protons (< 5 Å)?",
      "options": [
        "Chemical exchange saturation transfer (CEST)",
        "Scalar J-coupling through covalent bonds",
        "Faraday magneto-optical effect",
        "Nuclear Overhauser Effect (NOE)"
      ],
      "correct": 3,
      "explanation": "The Nuclear Overhauser Effect (NOE) arises from dipole-dipole cross-relaxation through space. NOE peak intensity is inversely proportional to the sixth power of the inter-proton distance (I ~ 1/r^6), detecting protons within ~5 Å to establish 3D spatial restraints.",
      "topic": "Biomolecular NMR",
      "difficulty": "Easy"
    },
    {
      "id": "STR-007",
      "question": "In a canonical right-handed α-helix, what is the precise regular hydrogen bonding pattern connecting backbone peptide groups?",
      "options": [
        "The carbonyl oxygen of residue i forms a hydrogen bond with the amide hydrogen of residue i + 3",
        "The carbonyl oxygen of residue i forms a hydrogen bond with the amide hydrogen of residue i + 4",
        "The carbonyl oxygen of residue i forms a hydrogen bond with the amide hydrogen of residue i + 5",
        "The side chain carboxyl group of residue i bonds with the side chain amine of residue i + 2"
      ],
      "correct": 1,
      "explanation": "A canonical α-helix (3.6(13) helix) has 3.6 residues per turn and a translation rise of 1.5 Å per residue, stabilized by regular intra-chain hydrogen bonds between the C=O of residue i and the N-H of residue i + 4.",
      "topic": "Secondary Structure",
      "difficulty": "Easy"
    },
    {
      "id": "STR-008",
      "question": "In AlphaFold2 models, what does the per-residue metric 'pLDDT' measure?",
      "options": [
        "Thermal B-factor vibration in the crystal",
        "RMSD from experimental coordinates",
        "Predicted local structural confidence (0 to 100 scale)",
        "Solvent accessibility of hydrophobic cores"
      ],
      "correct": 2,
      "explanation": "AlphaFold2 outputs pLDDT on a scale of 0 to 100. Residues with pLDDT > 90 have very high confidence with highly reliable backbone and side-chain orientations; regions with pLDDT < 50 often correspond to intrinsically disordered protein regions (IDRs).",
      "topic": "AI Structure Prediction",
      "difficulty": "Easy"
    },
    {
      "id": "STR-009",
      "question": "In SAXS, what parameter is extracted from the slope of a Guinier plot (ln[I(q)] vs q^2)?",
      "options": [
        "Helical pitch of an alpha-helix",
        "Atomic coordinates of the active site",
        "Radius of gyration (Rg) of the macromolecule",
        "Number of proline cis-trans isomers"
      ],
      "correct": 2,
      "explanation": "In the low-angle Guinier region (q*Rg < 1.3), Guinier's approximation states ln[I(q)] = ln[I(0)] - (Rg^2 / 3) * q^2. The slope of this line yields the radius of gyration (Rg), reflecting the overall spatial expansion and dimensions of the particle in solution.",
      "topic": "SAXS",
      "difficulty": "Easy"
    },
    {
      "id": "STR-010",
      "question": "In a solved PDB macromolecular coordinate file, what does the isotropic atomic B-factor (temperature factor) mathematically describe?",
      "options": [
        "Mean-square displacement of an atom due to thermal motion and disorder",
        "Net electrostatic charge of an amino acid residue at neutral pH",
        "Stereochemical deviation of the peptide bond from standard planarity",
        "Relative occupancy of alternate side-chain conformations in the cell"
      ],
      "correct": 0,
      "explanation": "The B-factor (Debye-Waller factor) is defined as B = 8 * π^2 * <u^2>, where <u^2> is the mean-square displacement of the atom. High B-factors indicate flexible loops, mobile domains, or static disorder in the crystal lattice.",
      "topic": "PDB Structure Interpretation",
      "difficulty": "Easy"
    },
    {
      "id": "STR-011",
      "question": "What is the primary thermodynamic driving force governing the spontaneous folding of globular proteins in aqueous solutions?",
      "options": [
        "Decrease in conformational entropy of the polypeptide chain",
        "Enthalpic gain from the formation of internal peptide bonds",
        "Electrostatic repulsion between like-charged surface residues",
        "Hydrophobic effect driven by an increase in solvent water entropy"
      ],
      "correct": 3,
      "explanation": "While chain compaction causes an unfavorable loss of conformational entropy (-TΔS_chain > 0), burying hydrophobic side chains (Leu, Ile, Val, Phe) releases clathrate water cages back into bulk solvent, providing a large favorable gain in solvent entropy (+ΔS_water), driving folding.",
      "topic": "Protein Thermodynamics",
      "difficulty": "Easy"
    },
    {
      "id": "STR-012",
      "question": "Far-UV Circular Dichroism (CD) spectra between 190 nm and 250 nm of predominantly α-helical proteins characteristically exhibit:",
      "options": [
        "A single negative minimum at 218 nm and a positive peak at 195 nm",
        "Two negative minima at 208 nm and 222 nm, and a positive peak near 193 nm",
        "A strong positive peak at 280 nm and a flat baseline below 230 nm",
        "No optical activity due to helical symmetry"
      ],
      "correct": 1,
      "explanation": "Right-handed α-helices display a classic far-UV CD spectral signature characterized by two distinct negative ellipticities at 222 nm (n -> π* transition) and 208 nm (π -> π* parallel transition), along with a sharp positive peak at ~193 nm.",
      "topic": "Circular Dichroism",
      "difficulty": "Easy"
    },
    {
      "id": "STR-013",
      "question": "Which phasing method uses anomalous X-ray scattering from SeMet at multiple wavelengths?",
      "options": [
        "Direct Methods",
        "Molecular Replacement (MR)",
        "Single Isomorphous Replacement (SIR)",
        "Multi-wavelength Anomalous Dispersion (MAD)"
      ],
      "correct": 3,
      "explanation": "MAD incorporates anomalous scatterers (typically selenomethionine substituted for methionine) and collects diffraction data at multiple synchrotron wavelengths tuned around the Se K absorption edge (peak, inflection, remote) to mathematically solve phases without external templates.",
      "topic": "Crystallographic Phasing",
      "difficulty": "Easy"
    },
    {
      "id": "STR-014",
      "question": "Which technique images macromolecular complexes in 3D inside intact frozen-hydrated cells?",
      "options": [
        "X-ray powder diffraction",
        "Cryo-Electron Tomography (Cryo-ET) with cryo-FIB milling",
        "Negative-stain TEM on carbon grids",
        "Circular dichroism spectroscopy"
      ],
      "correct": 1,
      "explanation": "Cryo-ET tilts a vitreously frozen cell or FIB-milled thin lamella inside a transmission electron microscope, acquiring a tilt series that is computationally reconstructed into a 3D tomogram, revealing macromolecular assemblies in native cellular context.",
      "topic": "In Situ Structural Biology",
      "difficulty": "Easy"
    },
    {
      "id": "STR-015",
      "question": "In protein structures, why are anti-parallel β-sheets intrinsically more stable than parallel β-sheets?",
      "options": [
        "Peptide bonds alternate between cis and trans conformations",
        "Inter-strand hydrogen bonds are bent at an angle of roughly 120°",
        "Inter-strand hydrogen bonds are planar, linear (180°), and perpendicular",
        "Disulfide crosslinks form between every adjacent pair of strands"
      ],
      "correct": 2,
      "explanation": "In anti-parallel β-sheets, the C=O and N-H hydrogen bonds are collinearly aligned and perpendicular to the strand axis (optimal 180° geometry). In parallel sheets, the hydrogen bonds are angled and distorted, conferring lower intrinsic thermodynamic stability.",
      "topic": "Secondary Structure",
      "difficulty": "Easy"
    },
    {
      "id": "STR-016",
      "question": "Why is the trans peptide bond energetically favored over cis for non-proline residues?",
      "options": [
        "Trans minimizes steric clashes between adjacent Calpha and side-chain atoms",
        "Trans forms an extra hydrogen bond with solvent water",
        "Trans allows free 360-degree rotation around the C-N bond",
        "Cis forces carbonyl oxygens into an unstable peroxide bond"
      ],
      "correct": 0,
      "explanation": "In the trans conformation, adjacent C-alpha carbons and their side chains project in opposite directions across the planar peptide bond (omega ~ 180°), minimizing steric hindrance. In cis (omega ~ 0°), adjacent C-alpha groups and side chains clash sterically.",
      "topic": "Peptide Bond Stereochemistry",
      "difficulty": "Easy"
    },
    {
      "id": "STR-017",
      "question": "Why do X-Pro peptide bonds adopt the cis conformation much more often (~5-7%) than other bonds?",
      "options": [
        "Proline lacks a backbone nitrogen atom",
        "Proline's cyclic ring causes similar steric hindrance in both cis and trans",
        "Prolyl cis bonds are stabilized by calcium ions",
        "Proline is synthesized only as a D-stereoisomer"
      ],
      "correct": 1,
      "explanation": "Because proline's side chain is cyclized onto its backbone nitrogen forming a pyrrolidine ring, both the cis and trans isomers experience steric clash between C-alpha and ring carbons. This lowers the Delta G between cis and trans to only ~2 kJ/mol, allowing ~5-7% of X-Pro bonds to populate cis.",
      "topic": "Proline Isomerism",
      "difficulty": "Easy"
    },
    {
      "id": "STR-018",
      "question": "In X-ray diffraction, what physical condition is described by Bragg's Law (n*lambda = 2*d*sin(theta))?",
      "options": [
        "Complete absorption of X-rays by photoelectric resonance",
        "Inelastic Compton scattering into fluorescence",
        "Constructive interference of X-rays scattered by parallel lattice planes",
        "Crystal melting due to synchrotron heat"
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
        "A cross-validation metric calculated from a test set of reflections excluded entirely from refinement",
        "The fraction of amino acid residues that are free of any electron density",
        "The percentage of anomalous scattering atoms that are uncomplexed by heavy metals",
        "A measure of the percentage of free water molecules occupying the crystal lattice channels"
      ],
      "correct": 0,
      "explanation": "Introduced by Axel Brünger, R_free cross-validates crystallographic refinement. By omitting 5-10% of reflections from atomic parameter optimization and calculating agreement (R-factor) on this test set, R_free provides an unbiased metric to detect overfitting.",
      "topic": "Crystallographic Refinement",
      "difficulty": "Easy"
    },
    {
      "id": "STR-020",
      "question": "How does a 3_10-helix differ structurally from a canonical alpha-helix in protein architecture?",
      "options": [
        "It is stabilized entirely by inter-chain disulfide bridges rather than backbone hydrogen bonds",
        "It is wider and shorter with 4.4 residues per turn stabilized by i -> i+5 hydrogen bonds",
        "It contains strictly alternating D- and L-amino acids without backbone hydrogen bonds",
        "It has 3.0 residues per turn stabilized by i -> i+3 hydrogen bonds"
      ],
      "correct": 3,
      "explanation": "A 3_10-helix features 3.0 residues per turn, a 10-membered hydrogen-bonded ring, and regular C=O(i) ... H-N(i+3) hydrogen bonds. It is narrower and more tightly wound than the canonical alpha-helix (3.6_13 helix, i -> i+4), frequently occurring at helix ends or short transitions.",
      "topic": "Secondary Structure",
      "difficulty": "Easy"
    },
    {
      "id": "STR-021",
      "question": "In Cryo-EM, why is Contrast Transfer Function (CTF) correction required before 3D reconstruction?",
      "options": [
        "The microscope CTF oscillates between positive and negative values in Fourier space",
        "CTF correction aligns the mechanical tilt angle of the holder",
        "CTF corrects optical polarization from the carbon film",
        "CTF rehydrates frozen specimens during imaging"
      ],
      "correct": 0,
      "explanation": "Because biological Cryo-EM operates under defocus to generate phase contrast, the Contrast Transfer Function (CTF) modulates Fourier amplitudes and oscillates between positive and negative values (phase reversals). Phase flipping multiplies negative lobes by -1 to restore authentic projection contrast.",
      "topic": "Cryo-EM Image Processing",
      "difficulty": "Easy"
    },
    {
      "id": "STR-022",
      "question": "In biomolecular NMR spectroscopy of proteins larger than ~10 kDa, why is uniform isotopic enrichment with 15N and 13C required?",
      "options": [
        "To eliminate scalar spin-spin coupling between protons",
        "Because 12C and 14N cause unresolvable quadrupole broadening",
        "To raise the boiling point of the aqueous NMR sample",
        "To enable 3D triple-resonance experiments for backbone assignment"
      ],
      "correct": 3,
      "explanation": "Proteins >10 kDa suffer severe 1H spectral overlap. Recombinant expression in M9 media with 15NH4Cl and 13C-glucose incorporates NMR-active I=1/2 nuclei, enabling multi-dimensional heteronuclear experiments that correlate 1H, 15N, 13Ca, 13Cb, and 13C' to walk along the backbone.",
      "topic": "Biomolecular NMR",
      "difficulty": "Easy"
    },
    {
      "id": "STR-023",
      "question": "In the thermodynamic theory of protein folding, what characterizes the 'molten globule' intermediate state?",
      "options": [
        "A fully extended, random-coil state with no detectable secondary or tertiary structure",
        "Substantial native-like secondary structure and general hydrodynamic compactness",
        "A hyper-rigid, crystalline intermediate with higher kinetic stability than the native fold",
        "A covalently trapped homodimer held together by intermolecular dityrosine bonds"
      ],
      "correct": 1,
      "explanation": "The molten globule is a classic folding intermediate characterized by pronounced native-like secondary structure (detected by far-UV CD) and hydrodynamic compaction, but lacking the rigid, specific tertiary packing of side chains (loss of near-UV CD signals) and displaying dynamic hydrophobic patches.",
      "topic": "Protein Folding Intermediates",
      "difficulty": "Easy"
    },
    {
      "id": "STR-024",
      "question": "How does modern protein folding biophysics resolve Levinthal's Paradox?",
      "options": [
        "Proteins fold strictly as frozen solid aggregates",
        "Proteins fold only inside ATP-dependent chaperonins",
        "Folding follows a biased, funnel-shaped free energy landscape toward the native state",
        "The genetic code pre-determines atomic coordinates before translation"
      ],
      "correct": 2,
      "explanation": "Cyrus Levinthal noted that unbiased random searching across ~3^100 states would exceed the age of the universe. Folding occurs along a folding funnel where progressive native-like interactions bias conformations toward lower free energy states via multiple parallel microscopic trajectories.",
      "topic": "Protein Folding Thermodynamics",
      "difficulty": "Easy"
    },
    {
      "id": "STR-025",
      "question": "In X-ray crystallography, what is Molecular Replacement (MR) and when can it be used to solve the phase problem?",
      "options": [
        "Replacing sulfur atoms with selenium in recombinant proteins",
        "Soaking crystals in heavy-atom platinum or mercury salts",
        "Phasing diffraction data by positioning a homologous 3D structure in the unit cell",
        "Replacing crystal water with organic cryoprotectants"
      ],
      "correct": 2,
      "explanation": "Molecular Replacement uses a known homologous structure (>25-30% sequence identity) as a search model. By computing rotation and translation functions in Patterson space, the model is placed into the unit cell to calculate initial phases for the target diffraction reflections.",
      "topic": "Crystallographic Phasing",
      "difficulty": "Easy"
    },
    {
      "id": "STR-026",
      "question": "In Single-Particle Cryo-EM data processing, what is the primary role of reference-free 2D classification?",
      "options": [
        "Grouping noisy particle projections into classes of similar viewing orientations",
        "Separating enantiomers by circular dichroism spectra",
        "Calculating Calpha coordinates directly from raw micrographs",
        "Cross-linking subunits with digital image filters"
      ],
      "correct": 0,
      "explanation": "Raw Cryo-EM micrographs have very low signal-to-noise ratios (SNR). Reference-free 2D classification aligns and clusters similar particle images, averaging hundreds of particles per view to reveal clear structural details, verify sample homogeneity, and remove aggregates or ice contamination.",
      "topic": "Cryo-EM Data Processing",
      "difficulty": "Easy"
    },
    {
      "id": "STR-027",
      "question": "In protein NMR spectroscopy, what does a 2D 1H-15N HSQC spectrum represent for a well-folded monomeric protein?",
      "options": [
        "Cross-peaks between aromatic carbons and water",
        "Distance between N-terminus and C-terminus in Angstroms",
        "Molecular weight distribution of degraded peptides",
        "A spectral fingerprint with one cross-peak per non-proline backbone amide"
      ],
      "correct": 3,
      "explanation": "The 1H-15N HSQC correlates the 15N and 1H nuclei of directly bonded amide groups. Proline has no backbone amide proton and yields no peak. Well-folded proteins exhibit sharp, well-dispersed peaks; poorly dispersed, collapsed spectra indicate unfolded or intrinsically disordered proteins.",
      "topic": "Biomolecular NMR",
      "difficulty": "Easy"
    },
    {
      "id": "STR-028",
      "question": "In SAXS, how does a Kratky plot (q^2 * I(q) vs q) distinguish a folded protein from an IDP?",
      "options": [
        "Folded proteins give a flat zero line; IDPs give sharp Bragg peaks",
        "Folded proteins show a bell-shaped peak returning to baseline; IDPs plateau/rise",
        "Folded proteins have negative intensity; IDPs have positive intensity",
        "IDPs form concentric rings; folded proteins do not scatter"
      ],
      "correct": 1,
      "explanation": "In a Kratky plot (q^2 * I(q) vs q), compact globular macromolecules display a characteristic bell-shaped (parabolic) peak at low q that decays toward the baseline at high q (Porod's law). Flexible, extended, or unfolded chains lack this peak and rise monotonically toward a high-q plateau.",
      "topic": "Small-Angle Scattering",
      "difficulty": "Easy"
    },
    {
      "id": "STR-029",
      "question": "What thermodynamic parameters can be directly determined from a single isothermal titration calorimetry (ITC) experiment?",
      "options": [
        "Activation energy (Ea) and enzyme turnover rate (kcat)",
        "Hydrodynamic radius and rotational diffusion coefficient",
        "Crystallographic space group and unit cell angles",
        "Binding enthalpy (ΔH), affinity (Ka), and stoichiometry (n), yielding ΔG and ΔS"
      ],
      "correct": 3,
      "explanation": "ITC directly measures the heat released or absorbed upon ligand binding. By fitting the titration curve, the binding enthalpy (Delta H), binding affinity constant (Ka, where Kd = 1/Ka), and stoichiometry (n) are directly extracted, enabling calculation of Delta G = -RT ln Ka and -T Delta S = Delta G - Delta H.",
      "topic": "Biophysical Thermodynamics",
      "difficulty": "Easy"
    },
    {
      "id": "STR-030",
      "question": "In SPR biosensors, what physical change enables real-time, label-free measurement of binding?",
      "options": [
        "Fluorescence emission from tryptophan at 280 nm",
        "Refractive index shift at a gold sensor surface upon analyte binding",
        "Radioactive decay of tritium-labeled ligands",
        "Electrochemical reduction of peptide bonds"
      ],
      "correct": 1,
      "explanation": "Surface plasmons are coherent electron oscillations excited at the interface of a thin gold film and dielectric buffer. Analyte binding increases the local mass and refractive index within the evanescent field (~300 nm), shifting the resonance angle (measured in Response Units, RU) in real time to yield ka, kd, and KD.",
      "topic": "Biophysical Kinetics",
      "difficulty": "Easy"
    },
    {
      "id": "STR-031",
      "question": "In the AlphaFold2 deep learning architecture, what is the role of the 'Evoformer' module?",
      "options": [
        "Running all-atom molecular dynamics simulations in explicit water",
        "Synthesizing recombinant mRNA for cell-free expression",
        "Refining MSA and residue-pair representations using attention mechanisms",
        "Fitting raw Cryo-EM density maps into PDB format"
      ],
      "correct": 2,
      "explanation": "The Evoformer is the central neural network engine of AlphaFold2. It performs cross-attention between MSA representations (co-evolutionary couplings) and pair representations (residue-residue spatial distances and orientations), iteratively updating geometric constraints before passing them to the Structure Module.",
      "topic": "AI Structure Prediction",
      "difficulty": "Easy"
    },
    {
      "id": "STR-032",
      "question": "In the phase diagram of macromolecular crystallization, what characterizes the 'metastable zone'?",
      "options": [
        "Supersaturation supports growth of existing crystal nuclei without spontaneous nucleation",
        "Proteins unfold into amorphous precipitates",
        "Crystals dissolve rapidly in an undersaturated solution",
        "The solution separates into organic solvent and dry powder"
      ],
      "correct": 0,
      "explanation": "In crystallization phase diagrams, the supersaturated region is divided into the nucleation zone (high supersaturation, spontaneous formation of nuclei) and the metastable zone (moderate supersaturation, nuclei grow into large single crystals without excessive spontaneous nucleation; ideal for micro-seeding).",
      "topic": "Protein Crystallization",
      "difficulty": "Easy"
    },
    {
      "id": "STR-033",
      "question": "Why are biological macromolecule crystals restricted to 65 Sohncke space groups?",
      "options": [
        "Synchrotron X-rays destroy non-cubic crystals",
        "Biological polymers are chiral (L-amino acids, D-sugars), forbidding inversion/mirror symmetry",
        "Unit cell edges cannot exceed 100 Å",
        "High solvent content forces hexagonal symmetry"
      ],
      "correct": 1,
      "explanation": "Natural proteins are built from chiral L-amino acids. Symmetry operations like inversion centers, reflection (mirror) planes, and glide planes invert chirality from L to D. Therefore, macromolecular crystals can only possess pure proper rotation and screw axes, restricting them to the 65 Sohncke space groups.",
      "topic": "Crystallographic Symmetry",
      "difficulty": "Easy"
    },
    {
      "id": "STR-034",
      "question": "Why did the introduction of Direct Electron Detectors (DEDs) revolutionize Cryo-EM, sparking the 'resolution revolution'?",
      "options": [
        "They chemically freeze biological grids inside the microscope column without liquid ethane",
        "They eliminate the requirement for an electron vacuum in the microscope column",
        "They detect electrons directly without a light-converting phosphor screen",
        "They convert transmission electron microscopes into X-ray diffraction synchrotrons"
      ],
      "correct": 2,
      "explanation": "Traditional CCDs converted electrons to light photons using a phosphor screen, introducing spatial blur and poor detective quantum efficiency. Direct Electron Detectors (e.g., Gatan K2/K3, Falcon) detect electrons directly in CMOS sensors, recording movie frames at hundreds of frames/sec to correct beam-induced motion.",
      "topic": "Cryo-EM Instrumentation",
      "difficulty": "Easy"
    },
    {
      "id": "STR-035",
      "question": "What structural topology defines the 'Greek key' supersecondary motif found in many all-beta proteins (such as gamma-crystallin)?",
      "options": [
        "Four antiparallel beta-strands arranged with +3, -1, -1 connectivity",
        "An alternating beta-alpha-beta-alpha motif with a Rossmann pocket",
        "Three helices in a coiled-coil stabilized by leucine repeats",
        "Two parallel alpha-helices joined by a 30-residue disordered loop"
      ],
      "correct": 0,
      "explanation": "The Greek key motif consists of four consecutive antiparallel beta-strands with strand order 1-2-3-4 in sequence, but packed in space in the order 3-2-1-4 (or 4-1-2-3). It can be viewed as folding over a long hairpin loop between strands 1 and 4.",
      "topic": "Supersecondary Motifs",
      "difficulty": "Easy"
    },
    {
      "id": "STR-036",
      "question": "In biomolecular NMR relaxation studies, what does a low 15N{1H} heteronuclear NOE value (< 0.6) for a backbone amide signify?",
      "options": [
        "Irreversible precipitation into amyloid fibrils",
        "Rigid tertiary structure in a stable beta-sheet",
        "Disulfide bond formation with an adjacent cysteine",
        "Enhanced local flexibility on the picosecond-to-nanosecond timescale"
      ],
      "correct": 3,
      "explanation": "The steady-state 15N{1H} heteronuclear NOE is highly sensitive to fast (ps-ns) local dynamics. Rigid secondary structure elements typically exhibit values between 0.75 and 0.85. Values below 0.6 indicate significant local flexibility, commonly seen in disordered terminal tails or mobile solvent-exposed loops.",
      "topic": "NMR Dynamics & Relaxation",
      "difficulty": "Easy"
    },
    {
      "id": "STR-037",
      "question": "In circular dichroism (CD) spectroscopy, what structural information is provided by the Near-UV region (250 to 320 nm)?",
      "options": [
        "Tertiary structure and local environments of aromatic side chains and disulfides",
        "Percentage of alpha-helix and beta-sheet secondary structure",
        "Quaternary stoichiometry of homooligomeric complexes",
        "Ionization states of C-terminal carboxylate groups"
      ],
      "correct": 0,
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
        "Difference maps indicate the optical rotation angle of the cryoprotectant solution",
        "Positive peaks indicate electron density present in experimental data but missing from the model"
      ],
      "correct": 3,
      "explanation": "The Fo - Fc difference map compares experimental structure factor amplitudes (Fo) against amplitudes calculated from the current model (Fc). Positive density (+3 sigma) indicates atoms (ligands, ions, missing side chains) present in the crystal but omitted from the model; negative density indicates misplaced atoms.",
      "topic": "Electron Density Maps",
      "difficulty": "Easy"
    },
    {
      "id": "STR-039",
      "question": "What structural architecture characterizes the classical Rossmann fold, and which cofactors does it universally bind?",
      "options": [
        "An all-alpha bundle coordinating [4Fe-4S] clusters",
        "An alternating beta-alpha-beta fold with a parallel beta-sheet binding dinucleotides (NAD+)",
        "A tandem zinc-finger domain binding dsDNA",
        "An 8-stranded antiparallel beta-barrel transporting retinol"
      ],
      "correct": 1,
      "explanation": "First identified by Michael Rossmann, the Rossmann fold consists of alternating beta-strands and alpha-helices with a central parallel beta-sheet. It contains a characteristic Gly-X-Gly-X-X-Gly fingerprint loop that accommodates the diphosphate moiety of dinucleotide cofactors (NAD/NADP/FAD).",
      "topic": "Protein Folds",
      "difficulty": "Easy"
    },
    {
      "id": "STR-040",
      "question": "In Cryo-Electron Tomography (Cryo-ET), what causes the 'missing wedge' artifact and how does it distort 3D tomographic reconstructions?",
      "options": [
        "Loss of low-molecular-weight proteins through the pores of carbon support films",
        "Vitrified ice sublimation under vacuum leaving empty triangular cracks in the grid",
        "Mechanical limits prevent tilting the specimen holder beyond ~+/-60 to 70 degrees",
        "Selective absorption of electrons by heavy metal grid bars"
      ],
      "correct": 2,
      "explanation": "In Cryo-ET, tilt series are typically acquired from -60° to +60° because at higher angles the grid holder and thick ice attenuate the beam. The uncollected 60° region in Fourier space forms a 'missing wedge', resulting in anisotropic resolution and elongation along the Z (optical) axis.",
      "topic": "Cryo-Electron Tomography",
      "difficulty": "Easy"
    },
    {
      "id": "STR-041",
      "question": "In HDX-MS, which hydrogens exchange at rates reflecting protein secondary structure and dynamics?",
      "options": [
        "Aliphatic side-chain C-H hydrogens",
        "Terminal methyl hydrogens on alanine",
        "Polypeptide backbone amide hydrogens (N-H)",
        "Aromatic ring hydrogens on Phe and Tyr"
      ],
      "correct": 2,
      "explanation": "Side-chain polar hydrogens (-OH, -NH2, -COOH) exchange within sub-milliseconds (too fast to trap). Carbon-bound hydrogens (C-H) do not exchange. Backbone amide hydrogens (-NH-) exchange on timescale of seconds to days: amides involved in stable secondary structure or buried in cores exchange slowly.",
      "topic": "HDX-MS",
      "difficulty": "Easy"
    },
    {
      "id": "STR-042",
      "question": "How does the bacterial GroEL/GroES chaperonin assist protein folding?",
      "options": [
        "Encapsulating misfolded substrates in an ATP-regulated chamber to fold in isolation",
        "Acting as a protease to digest non-native loops",
        "Attaching ubiquitin for proteasomal degradation",
        "Phosphorylating Ser/Thr residues for electrostatic repulsion"
      ],
      "correct": 0,
      "explanation": "GroEL is a tetradecameric double-ring chaperonin. Hydrophobic apical domains capture exposed hydrophobic patches of misfolded proteins. Binding of ATP and the heptameric GroES lid triggers a conformational change that expands the cavity and turns its lining hydrophilic ('Anfinsen cage'), allowing folding without aggregation.",
      "topic": "Molecular Chaperones",
      "difficulty": "Easy"
    },
    {
      "id": "STR-043",
      "question": "In X-ray crystallography, what is the physical basis of anomalous X-ray dispersion (scattering) used in SAD and MAD phasing?",
      "options": [
        "Light atoms like carbon and oxygen absorb X-rays and re-emit them as monochromatic neutrons",
        "Thermal vibrations in the crystal lattice cause all diffraction spots to undergo a Doppler shift",
        "The incident beam is polarized circularly, converting right-handed helices into left-handed sheets",
        "When the X-ray wavelength is close to the absorption edge of an inner-shell electron of a heavy atom"
      ],
      "correct": 3,
      "explanation": "Normal Thomson scattering is elastic and wavelength-independent. Near an inner-shell electron absorption edge, atomic scattering becomes f = f0 + f' + i*f''. The imaginary component f'' introduces a phase shift, breaking Friedel's law (|F(hkl)| != |F(-h,-k,-l)|) to generate anomalous differences used in SAD/MAD phasing.",
      "topic": "Crystallographic Phasing",
      "difficulty": "Easy"
    },
    {
      "id": "STR-044",
      "question": "On a Ramachandran plot, where do right-handed alpha-helix angles (phi ~ -60°, psi ~ -45°) cluster?",
      "options": [
        "Upper-left quadrant (negative phi, positive psi)",
        "Lower-left quadrant (negative phi, negative psi)",
        "Upper-right quadrant (positive phi, positive psi)",
        "Lower-right quadrant (positive phi, negative psi)"
      ],
      "correct": 1,
      "explanation": "Right-handed alpha-helices cluster in the lower-left quadrant around phi ~ -57° to -60° and psi ~ -47° to -50°. In contrast, beta-sheets occupy the upper-left quadrant (phi negative, psi positive), and left-handed alpha-helices occupy the upper-right quadrant.",
      "topic": "Ramachandran Plot",
      "difficulty": "Easy"
    },
    {
      "id": "STR-045",
      "question": "Why is 'preferred orientation' of macromolecular particles on cryo-EM grids a major bottleneck in single-particle 3D reconstruction?",
      "options": [
        "Aligned particles cancel out electron scattering",
        "It prevents detectors from operating in movie mode",
        "It causes vitrified ice to crystallize into frost",
        "Adsorption in one predominant orientation leaves missing views in 3D reconstruction"
      ],
      "correct": 3,
      "explanation": "3D reconstruction requires sampling projections from all spatial orientations. When molecules preferentially adsorb to the air-water interface or carbon film in a single orientation (e.g., top view only), Fourier space lacks views from side angles, causing conical or directional resolution loss.",
      "topic": "Cryo-EM Vitrification",
      "difficulty": "Easy"
    },
    {
      "id": "STR-046",
      "question": "What structural arrangement defines the TIM barrel fold, one of the most common enzyme architectures in the Protein Data Bank?",
      "options": [
        "A bundle of four antiparallel alpha-helices",
        "A central cylinder of eight parallel beta-strands surrounded by eight alpha-helices",
        "A flattened beta-sandwich of two four-stranded sheets",
        "A single continuous alpha-helix around a tryptophan core"
      ],
      "correct": 1,
      "explanation": "The TIM barrel ((beta/alpha)8 barrel), first found in triosephosphate isomerase, consists of eight parallel beta-strands forming an inner stave-like cylinder, enclosed by eight amphipathic alpha-helices on the exterior. Enzymatic active sites are almost universally located at the C-terminal loops of the beta-strands.",
      "topic": "Protein Folds",
      "difficulty": "Easy"
    },
    {
      "id": "STR-047",
      "question": "In solid-state NMR (ssNMR) spectroscopy of membrane proteins and amyloid fibrils, what is Magic Angle Spinning (MAS)?",
      "options": [
        "Spinning the sample at 90 degrees for paramagnetic relaxation",
        "Aligning lipid bilayers parallel to the RF coil",
        "Spinning the sample at 54.74 degrees to average out anisotropic broadening",
        "Freezing samples at absolute zero to stop molecular motion"
      ],
      "correct": 2,
      "explanation": "In non-crystalline or membrane-bound solids, molecules cannot tumble isotropically, leading to broad lines from chemical shift anisotropy and dipolar couplings governed by the term (3*cos^2(theta) - 1). Spinning the rotor at the 'magic angle' theta = 54.74° sets this term to zero, yielding sharp, high-resolution peaks.",
      "topic": "Solid-State NMR",
      "difficulty": "Easy"
    },
    {
      "id": "STR-048",
      "question": "Why does Tryptophan fluorescence blue-shift (~350 nm to ~330 nm) upon protein folding?",
      "options": [
        "The indole ring moves from polar solvent into a nonpolar hydrophobic core",
        "The indole ring forms an ester bond with aspartate",
        "Tryptophan is reduced to tyrosine during folding",
        "Peptide bonds absorb excitation light instead of side chains"
      ],
      "correct": 0,
      "explanation": "Tryptophan has a large excited-state dipole moment. In water, polar solvent dipoles reorient around the excited state, lowering its energy and shifting emission to ~350-355 nm (red shift). When buried in a non-polar hydrophobic protein interior, solvent relaxation is absent, shifting emission to ~328-335 nm (blue shift).",
      "topic": "Fluorescence Spectroscopy",
      "difficulty": "Easy"
    },
    {
      "id": "STR-049",
      "question": "What is the primary function of Protein Disulfide Isomerase (PDI) in the ER?",
      "options": [
        "Hydrolyzing peptide bonds next to proline",
        "Catalyzing formation, reduction, and isomerization of disulfide bonds",
        "Attaching N-linked oligosaccharides to asparagine",
        "Unfolding aggregated proteins inside a double-ring barrel"
      ],
      "correct": 1,
      "explanation": "PDI possesses thioredoxin-like domains with Cys-Gly-His-Cys (CGHC) active sites. It introduces disulfides into nascent chains and, critically, acts as an isomerase by attacking incorrect non-native disulfide bonds to allow reshuffling until the thermodynamically most stable native disulfide pairing is achieved.",
      "topic": "Molecular Chaperones",
      "difficulty": "Easy"
    },
    {
      "id": "STR-050",
      "question": "What is the typical solvent content by volume in macromolecular crystals of proteins, and what is its physiological significance?",
      "options": [
        "Less than 1% solvent, forming a dry rock-like lattice",
        "99.5% solvent, behaving like liquid droplets",
        "30% to 70% solvent, maintaining native-like hydration and allowing ligand diffusion",
        "0% solvent, displaced by precipitant salts"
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
        "Expected distance error (Å) at residue x when aligned on residue y",
        "Thermodynamic enthalpy change of unfolding per bond",
        "Probability of forming an anomalous scattering center",
        "Likelihood of degradation by intracellular proteasomes"
      ],
      "correct": 0,
      "explanation": "While pLDDT reflects local confidence within individual residues/domains, the PAE matrix evaluates relative inter-domain and inter-subunit positioning. A low PAE between two domains indicates confident relative orientation; a high PAE indicates domains connected by flexible linkers with uncertain relative positions.",
      "topic": "AI Structure Prediction",
      "difficulty": "Easy"
    },
    {
      "id": "STR-052",
      "question": "In FRET, how does energy transfer efficiency (E) depend on donor-acceptor distance (r)?",
      "options": [
        "Independent of distance; depends only on viscosity",
        "Linearly proportional: E = r / R0",
        "Inversely proportional to distance squared: E = 1 / r^2",
        "Inversely proportional to the sixth power: E = R0^6 / (R0^6 + r^6)"
      ],
      "correct": 3,
      "explanation": "FRET arises through non-radiative dipole-dipole coupling between a donor and acceptor fluorophore. The transfer efficiency is E = 1 / (1 + (r/R0)^6), where R0 is the Förster distance (typically 2-6 nm). Because of the 1/r^6 dependence, FRET serves as a sensitive 'spectroscopic ruler' over 10-100 Å distances.",
      "topic": "Biophysical Methods",
      "difficulty": "Easy"
    },
    {
      "id": "STR-053",
      "question": "What is the macroscopic 'helix dipole' in an alpha-helix, and how does it arise?",
      "options": [
        "Aligned peptide bond dipoles creating positive N- and negative C-termini",
        "Magnetic field generated by circulating electrons around the central pore",
        "Negative electrostatic charge concentrated exclusively at basic N-termini",
        "Net optical torque caused by asymmetric rotation of chiral side chains"
      ],
      "correct": 0,
      "explanation": "Each peptide bond possesses a permanent electric dipole (~3.5 Debye) pointing from C=O to N-H. In an alpha-helix, all peptide dipoles point in the same direction parallel to the helix axis, creating an aggregate macroscopic dipole of ~0.5 to 0.7 unit charges positive at the N-terminus and negative at the C-terminus.",
      "topic": "Secondary Structure",
      "difficulty": "Easy"
    },
    {
      "id": "STR-054",
      "question": "In Cryo-EM imaging, what is the key optical advantage provided by a Volta Phase Plate (VPP)?",
      "options": [
        "It focuses electrons onto a single focal point to perform X-ray microanalysis",
        "It absorbs all scattered electrons to eliminate spherical aberration",
        "It continuously heats the cryo-grid to prevent frost deposition",
        "It imparts a 90-degree phase shift to the unscattered electron beam"
      ],
      "correct": 3,
      "explanation": "Small biological macromolecules scatter weakly, yielding poor contrast near focus. The Volta Phase Plate (heated thin carbon film at the objective back focal plane) creates a pi/2 phase shift in the unscattered central beam, transforming phase contrast into amplitude-like contrast without requiring high defocus.",
      "topic": "Cryo-EM Instrumentation",
      "difficulty": "Easy"
    },
    {
      "id": "STR-055",
      "question": "In crystallographic diffraction theory, what is the Ewald sphere?",
      "options": [
        "A glass sphere used to center crystals on the goniometer",
        "A reciprocal-space sphere of radius 1/lambda defining Bragg diffraction geometry",
        "A calibration tool for synchrotron beamline mirrors",
        "The hydration shell of ordered water around a protein"
      ],
      "correct": 1,
      "explanation": "The Ewald sphere is a geometric construction in reciprocal space with radius 1/lambda. A reflection occurs only when a reciprocal lattice point lies exactly on the surface of the Ewald sphere, satisfying the Laue/Bragg diffraction conditions.",
      "topic": "Diffraction Theory",
      "difficulty": "Easy"
    },
    {
      "id": "STR-056",
      "question": "In XL-MS, which protein groups are targeted by NHS-ester cross-linkers like DSS and BS3?",
      "options": [
        "Aromatic rings of Phe and Trp",
        "Thiol groups of cysteine residues",
        "Primary amines (lysine side chains and N-terminus)",
        "Carboxylate groups of Asp and Glu"
      ],
      "correct": 2,
      "explanation": "DSS (disuccinimidyl suberate) and BS3 (bis(sulfosuccinimidyl)suberate) are homobifunctional crosslinkers containing NHS esters at both ends separated by an 11.4 Å spacer arm. They react specifically with unprotonated primary amines (lysine side chains and N-terminal amines) to define spatial proximity constraints (<30 Å Calpha-Calpha).",
      "topic": "Cross-Linking Mass Spectrometry",
      "difficulty": "Easy"
    },
    {
      "id": "STR-057",
      "question": "In biomolecular NMR, what are Residual Dipolar Couplings (RDCs) and what structural information do they uniquely provide?",
      "options": [
        "Short-range through-bond scalar couplings that determine covalent connectivity",
        "Through-space distance measurements restricted strictly to pairs of protons within 3 Angstroms",
        "Dipolar couplings partially re-introduced in dilute liquid-crystalline alignment media",
        "Direct measurements of translational diffusion coefficients across lipid bilayers"
      ],
      "correct": 2,
      "explanation": "In isotropic solution, dipole-dipole interactions average to zero. By introducing dilute anisotropic alignment media (bicelles, Pf1 bacteriophage), macromolecules experience slight steric alignment (~1 in 1000). The resulting residual dipolar couplings report the angle of bond vectors (e.g., N-H) relative to the molecular alignment tensor.",
      "topic": "Biomolecular NMR",
      "difficulty": "Easy"
    },
    {
      "id": "STR-058",
      "question": "In protein secondary structures, why does a Type II beta-turn strictly require a Glycine residue at position i+2?",
      "options": [
        "Backbone dihedral angles at i+2 cause steric clashes for any C-beta atom",
        "Glycine has a hydrophobic side chain buried in the turn",
        "Glycine is the only residue that forms disulfide bonds",
        "Glycine's nitrogen carries a permanent negative charge"
      ],
      "correct": 0,
      "explanation": "In a Type II beta-turn, residue i+2 adopts a positive phi angle (~ +80°). For any amino acid possessing a C-beta carbon, this conformation produces severe steric clash with the carbonyl oxygen of residue i+1. Only glycine (with a hydrogen atom instead of C-beta) can fit without steric clash.",
      "topic": "Secondary Structure",
      "difficulty": "Easy"
    },
    {
      "id": "STR-059",
      "question": "What experimental condition preserves intact non-covalent complexes in Native Mass Spectrometry?",
      "options": [
        "Dissolving complexes in 100% TFA and 8 M guanidine",
        "Using 70 eV electron ionization at 300 °C",
        "Denaturing proteins with 10% SDS before injection",
        "Spraying from volatile neutral buffers (ammonium acetate) under gentle desolvation"
      ],
      "correct": 3,
      "explanation": "Native MS preserves non-covalent subunit interactions, cofactors, and lipid ligands in the gas phase by exchanging non-volatile salts into aqueous ammonium acetate (pH ~7.0) and utilizing soft electrospray desolvation (low cone voltage, collision cooling at elevated backing pressures) to prevent collisional unfolding.",
      "topic": "Native Mass Spectrometry",
      "difficulty": "Easy"
    },
    {
      "id": "STR-060",
      "question": "In X-ray crystallography, what is a Patterson map and how does it fundamentally differ from a standard electron density map?",
      "options": [
        "Calculated using only phase angles without intensities",
        "Calculated from diffraction intensities alone without phase information",
        "Displays solvent channel distribution in the unit cell",
        "Visualizes side-chain stereochemical chirality"
      ],
      "correct": 1,
      "explanation": "A Patterson map is a Fourier summation using |F(hkl)|^2 as coefficients with phases set to zero. Peak positions correspond to vectors connecting pairs of atoms (u, v, w = x1-x2, y1-y2, z1-z2), with peak heights proportional to the product of their atomic numbers (Z1*Z2), making it indispensable for locating heavy atoms.",
      "topic": "Patterson Synthesis",
      "difficulty": "Easy"
    },
    {
      "id": "STR-061",
      "question": "Which mathematical theorem lets Cryo-EM reconstruct a 3D map from 2D projection images?",
      "options": [
        "Heisenberg uncertainty principle",
        "Stokes' law of sedimentation",
        "Henderson-Hasselbalch equation",
        "Fourier Projection-Slice Theorem"
      ],
      "correct": 3,
      "explanation": "The Central Slice Theorem states that the 2D Fourier transform of a parallel projection of a 3D density distribution equals a central plane (slice passing through the origin) of the 3D Fourier transform of that object. By gathering slices from multiple orientations, 3D Fourier space is populated and inverted to yield the 3D map.",
      "topic": "Cryo-EM Reconstruction Theory",
      "difficulty": "Easy"
    },
    {
      "id": "STR-062",
      "question": "Which method computes long-range electrostatics in periodic all-atom MD simulations?",
      "options": [
        "Direct all-to-all pair summation without truncation",
        "Particle Mesh Ewald (PME), combining real-space and Fourier sums",
        "Hard-sphere cutoff at 3 Å with no dielectric correction",
        "Monte Carlo random sampling of dielectric constants"
      ],
      "correct": 1,
      "explanation": "Due to the 1/r decay of Coulombic interactions, simple spherical truncation introduces large artifacts in periodic systems. PME splits the potential into a rapidly decaying direct-space sum and a smooth reciprocal-space sum solved on a 3D grid via Fast Fourier Transforms in O(N log N) computational time.",
      "topic": "Molecular Dynamics",
      "difficulty": "Easy"
    },
    {
      "id": "STR-063",
      "question": "What structural hallmark defines the dimerization interface of the basic-leucine zipper (bZIP) transcription factor family?",
      "options": [
        "A beta-barrel enclosing 11-cis retinal",
        "A planar zinc finger coordinating magnesium",
        "A parallel two-stranded coiled-coil with leucine at every seventh position",
        "An antiparallel beta-sandwich with tryptophan bridges"
      ],
      "correct": 2,
      "explanation": "In bZIP proteins, two alpha-helices form a coiled-coil dimer. A heptad repeat (a-b-c-d-e-f-g) positions hydrophobic leucines at every seventh residue (position 'd'), which interlock like a zipper with hydrophobic residues at position 'a' of the opposing helix, flanked by basic DNA-contacting basic segments.",
      "topic": "DNA-Binding Motifs",
      "difficulty": "Easy"
    },
    {
      "id": "STR-064",
      "question": "In Differential Scanning Fluorimetry (DSF), how does SYPRO Orange report protein unfolding?",
      "options": [
        "Fluorescence increases dramatically upon binding exposed hydrophobic cores",
        "It cleaves peptide bonds above 50 °C",
        "It reacts with surface lysines to form a Schiff base",
        "It acts as a FRET acceptor for GFP emission"
      ],
      "correct": 0,
      "explanation": "SYPRO Orange is an environmentally sensitive extrinsic fluorophore. In water, its fluorescence is quenched by solvent polar interactions. As temperature rises and the protein unfolds, buried hydrophobic cores become exposed; SYPRO Orange binds these non-polar surfaces, causing an intense fluorescence increase.",
      "topic": "Thermal Shift Assays",
      "difficulty": "Easy"
    },
    {
      "id": "STR-065",
      "question": "In a refined PDB coordinate file, what does an atomic occupancy value of 0.5 for a specific side chain atom signify?",
      "options": [
        "The atom has half its standard atomic weight",
        "The atom occupies that position in 50% of the crystal's unit cells",
        "The atom was modeled with 50% confidence by AlphaFold2",
        "The atom absorbs 50% of incident synchrotron energy"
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
        "Crystallizing whole cells without protein purification",
        "Measuring nuclear spins inside frozen crystalline precipitates",
        "Collecting 3D electron diffraction from sub-micron nanocrystals too small for X-rays",
        "Determining molecular weight from Rayleigh light scattering"
      ],
      "correct": 2,
      "explanation": "Because electrons interact with matter much more strongly than X-rays (Coulomb potential vs electron cloud scattering), MicroED can collect high-resolution diffraction data from 3D crystals that are only tens to hundreds of nanometers thick—submicroscopic crystals that would yield negligible diffraction with X-rays.",
      "topic": "MicroED",
      "difficulty": "Easy"
    },
    {
      "id": "STR-067",
      "question": "In biomolecular NMR relaxation, what physical process does the longitudinal relaxation time (T1, spin-lattice relaxation) govern?",
      "options": [
        "Recovery of Z-axis magnetization via energy exchange with the molecular lattice",
        "Chemical exchange rate between folded and unfolded states",
        "Rotation of the RF coil during pulse generation",
        "Dephasing of X-Y transverse magnetization via spin-spin interactions"
      ],
      "correct": 0,
      "explanation": "Longitudinal relaxation (T1) is the process by which nuclear spins exchange energy with their surroundings (the lattice) to return to thermal Boltzmann equilibrium along the main magnetic field axis (Z). In contrast, transverse relaxation (T2, spin-spin) describes loss of coherence in the X-Y plane.",
      "topic": "NMR Relaxation",
      "difficulty": "Easy"
    },
    {
      "id": "STR-068",
      "question": "How does Serial Femtosecond Crystallography (SFX) with XFELs avoid radiation damage at room temperature?",
      "options": [
        "Coating microcrystals with lead shields",
        "Freezing microcrystals to absolute zero during exposure",
        "XFEL photons have zero momentum",
        "Diffraction-before-destruction: ultrafast pulses finish before Coulomb explosion"
      ],
      "correct": 3,
      "explanation": "XFEL pulses deliver an enormous photon dose within a few femtoseconds (10^-15 s). Photoionization strips electrons, creating a plasma that undergoes Coulomb explosion; however, because inertia prevents atomic nuclei from moving significantly within <50 fs, a pristine Bragg diffraction pattern is captured before destruction.",
      "topic": "XFEL Crystallography",
      "difficulty": "Easy"
    },
    {
      "id": "STR-069",
      "question": "What sequence feature prevents Intrinsically Disordered Proteins (IDPs) from folding into compact structures?",
      "options": [
        "High proportion of charged/polar residues and low hydrophobic content",
        "High cysteine content forming interlocking disulfides",
        "Abundance of D-amino acids",
        "Non-canonical amino acids lacking peptide carbonyls"
      ],
      "correct": 0,
      "explanation": "As established by Uversky and Dunker, IDPs lack the hydrophobic driving force required for spontaneous collapse. They are enriched in structure-breaking and hydrophilic residues (Pro, Gly, Glu, Lys, Ser, Gln) and depleted in hydrophobic core-forming residues (Ile, Leu, Val, Phe, Trp, Tyr).",
      "topic": "Intrinsically Disordered Proteins",
      "difficulty": "Easy"
    },
    {
      "id": "STR-070",
      "question": "Why are cryoprotectants (glycerol, PEG 400) added before flash-cooling protein crystals?",
      "options": [
        "To cross-link surface lysine residues",
        "To lower atomic B-factors of disordered loops to zero",
        "To strip away mother liquor and leave dry crystals",
        "To prevent solvent water from forming damaging crystalline hexagonal ice"
      ],
      "correct": 3,
      "explanation": "Freezing aqueous solutions without cryoprotectants causes water to freeze into hexagonal ice, expanding and destroying the crystal lattice while creating intense polycrystalline ice diffraction rings at 3.66 Å, 3.44 Å, and 2.25 Å. Cryoprotectants promote vitrification into clear amorphous ice.",
      "topic": "Cryocrystallography",
      "difficulty": "Easy"
    },
    {
      "id": "STR-071",
      "question": "In a classical Cys2His2 zinc-finger structural domain, how is the structural zinc ion coordinated to maintain domain fold stability?",
      "options": [
        "Octahedrally by six solvent water molecules",
        "Tetrahedrally by two cysteines and two histidines",
        "Intercalated between adjacent guanine bases in DNA",
        "Electrostatically by four aspartate carboxylate oxygens"
      ],
      "correct": 1,
      "explanation": "The classical C2H2 zinc finger domain (~30 residues) folds into a compact beta-beta-alpha structure. A single Zn2+ ion is tetrahedrally coordinated by two invariant cysteines in the beta-hairpin and two invariant histidines in the C-terminal alpha-helix, locking the fold without requiring a large hydrophobic core.",
      "topic": "Zinc Finger Domains",
      "difficulty": "Easy"
    },
    {
      "id": "STR-072",
      "question": "Why is a 'soft mask' applied around protein density in Cryo-EM 3D refinement and FSC?",
      "options": [
        "To dissolve detergent micelles around membrane proteins",
        "To shield the cryo-grid from radiation damage",
        "To exclude noisy solvent background and avoid inflating FSC resolution",
        "To invert the chirality of the reconstructed map"
      ],
      "correct": 2,
      "explanation": "Unmasked reconstructions include large volumes of featureless, noisy vitreous ice. Applying a soft mask (with smooth cosine edges to prevent Fourier ringing) restricts resolution assessment and alignment to the macromolecular envelope, preventing noise correlation and overestimation of resolution.",
      "topic": "Cryo-EM Image Processing",
      "difficulty": "Easy"
    },
    {
      "id": "STR-073",
      "question": "In biomolecular NMR structure determination, what is the role of empirical prediction programs such as TALOS (TALOS-N)?",
      "options": [
        "Predicting protein melting temperature in Celsius",
        "Calculating the number of water molecules in the hydration shell",
        "Predicting backbone dihedral angles (phi, psi) from NMR chemical shifts",
        "Predicting optimal crystallization precipitants"
      ],
      "correct": 2,
      "explanation": "TALOS (Torsion Angle Likelihood Obtained from Shift and sequence) uses experimentally measured backbone NMR chemical shifts (1H, 13C, 15N) to search a database of high-resolution structures, predicting phi and psi torsion angle restraints for NMR structure calculations.",
      "topic": "Biomolecular NMR",
      "difficulty": "Easy"
    },
    {
      "id": "STR-074",
      "question": "In macromolecular structure validation using MolProbity, what does the 'Clashscore' measure?",
      "options": [
        "Number of serious steric overlaps per 1,000 atoms",
        "Percentage of broken disulfide bonds",
        "Number of Ramachandran outlier residues",
        "Ratio of anomalous scatterers to canonical amino acids"
      ],
      "correct": 0,
      "explanation": "MolProbity evaluates atomic coordinate realism. The Clashscore counts non-bonded atom pairs where van der Waals radii overlap by more than 0.4 Å (serious steric clashes), normalized per 1,000 atoms. High-resolution, well-refined structures typically have Clashscores below 5.",
      "topic": "Structure Validation",
      "difficulty": "Easy"
    },
    {
      "id": "STR-075",
      "question": "In SANS, how does 'contrast variation' (H2O/D2O matching) dissect multicomponent complexes?",
      "options": [
        "Deuteration converts neutrons into X-rays",
        "Deuterium suppresses all thermal background noise",
        "Neutrons cleave peptide bonds at un-deuterated sites",
        "1H and 2H have vastly different neutron scattering lengths, masking matched subunits"
      ],
      "correct": 3,
      "explanation": "Neutrons scatter from atomic nuclei; 1H has a negative scattering length (-3.74 fm), whereas 2H has a positive scattering length (+6.67 fm). By tuning the H2O/D2O ratio, the scattering length density of the solvent can be matched to that of protein (~42% D2O) or nucleic acid (~70% D2O), contrast-matching it to zero.",
      "topic": "Small-Angle Scattering",
      "difficulty": "Easy"
    },
    {
      "id": "STR-076",
      "question": "In multidimensional protein NMR backbone resonance assignment, what nuclei are correlated in the 3D HNCO experiment?",
      "options": [
        "1H-alpha and 13C-alpha of residue i with 1H-beta of i+1",
        "Backbone amide 1H and 15N of residue i with carbonyl 13C of residue i-1",
        "15N of residue i with aromatic carbons of residue i",
        "1H of residue i with solvent water protons"
      ],
      "correct": 1,
      "explanation": "HNCO is the most sensitive 3D triple-resonance NMR experiment. Magnetization originates on 1H(i), transfers via J-coupling to 15N(i), and exclusively across the peptide bond to the preceding carbonyl 13C'(i-1), providing unambiguous sequential linking.",
      "topic": "Triple Resonance NMR",
      "difficulty": "Easy"
    },
    {
      "id": "STR-077",
      "question": "In X-ray crystallographic data processing, what two structural properties are estimated from the slope and intercept of a Wilson plot?",
      "options": [
        "Molecular weight and number of proline cis-trans isomers",
        "Solvent viscosity and kinetic activation energy",
        "Optical refractive index and laser wavelength",
        "Overall average B-factor and absolute intensity scale factor"
      ],
      "correct": 3,
      "explanation": "A Wilson plot graphs ln(<I> / sum(f_i^2)) against (sin(theta)/lambda)^2. Under the assumption of randomly distributed atoms, the negative slope yields the overall thermal B-factor (-2B), and the Y-intercept provides the absolute scaling factor for measured intensities.",
      "topic": "Crystallographic Data Processing",
      "difficulty": "Easy"
    },
    {
      "id": "STR-078",
      "question": "In protein secondary structures, what is a 'beta-bulge' and what effect does it have on a beta-sheet?",
      "options": [
        "A four-residue hairpin turn reversing chain direction",
        "A localized irregularity caused by an extra residue in one beta-strand",
        "A covalent cross-link between beta-strands via arginine",
        "A transition from an antiparallel beta-sheet to an alpha-helix"
      ],
      "correct": 1,
      "explanation": "A beta-bulge occurs where an additional residue is accommodated into one strand of a beta-sheet without destroying the overall sheet structure. This extra residue loops outward, forcing adjacent residues out of register and introducing a bend, twist, or flip in the beta-sheet.",
      "topic": "Secondary Structure Irregularities",
      "difficulty": "Easy"
    },
    {
      "id": "STR-079",
      "question": "What is the biological function of Peptidyl Prolyl cis-trans Isomerases (PPIases) during folding?",
      "options": [
        "Cleaving signal peptides upon ER translocation",
        "Phosphorylating proline residues to prevent aggregation",
        "Catalyzing the slow cis-trans isomerization of X-Pro peptide bonds",
        "Transferring ubiquitin onto lysine side chains"
      ],
      "correct": 2,
      "explanation": "Peptide bond isomerization has a high activation energy (~80 kJ/mol), resulting in half-lives of minutes for spontaneous X-Pro cis-trans interconversion. PPIases (cyclophilins, FKBPs, parvulins) catalyze this isomerization, accelerating folding and avoiding kinetic trapping.",
      "topic": "Molecular Chaperones",
      "difficulty": "Easy"
    },
    {
      "id": "STR-080",
      "question": "In Cryo-EM, what is 'beam-induced motion' and how do motion-correction algorithms (e.g., MotionCor2) resolve it?",
      "options": [
        "Electron-beam-induced specimen drift in vitrified ice, corrected by frame alignment",
        "Boiling of vitrified ice, corrected by adding liquid ethane",
        "Magnetization of the aperture, corrected by demagnetizing coils",
        "Brownian motion in liquid water, corrected by lowering voltage"
      ],
      "correct": 0,
      "explanation": "When the high-energy electron beam hits the specimen, radiolysis, electrostatic charge accumulation, and release of mechanical stress cause the vitrified ice dome and embedded particles to buckle and drift. Recording movie stacks on direct detectors allows software to track and correct motion trajectory frame-by-frame.",
      "topic": "Cryo-EM Motion Correction",
      "difficulty": "Easy"
    },
    {
      "id": "STR-081",
      "question": "In ITC, why do heat pulses progressively decrease with successive ligand injections?",
      "options": [
        "Sample cell temperature rises continuously",
        "Available binding sites on the macromolecule become progressively saturated",
        "The ligand degrades chemically with each injection",
        "Peltier elements lose sensitivity over time"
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
        "Growth of two different proteins in one crystal",
        "Cleavage of unit cells during cryo-cooling",
        "Crystal domains sharing identical lattice parameters in different orientations",
        "Presence of both D- and L-amino acids in one polypeptide"
      ],
      "correct": 2,
      "explanation": "Twinning occurs when two or more distinct crystal domains are intergrown. In merohedral twinning, the lattice of the twin domains coincides in three dimensions because the twin operation belongs to the crystal system but not the space group, causing exact spatial overlap of diffraction reflections.",
      "topic": "Crystallographic Pathology",
      "difficulty": "Easy"
    },
    {
      "id": "STR-083",
      "question": "In AlphaFold2, what does the Invariant Point Attention (IPA) module directly operate on?",
      "options": [
        "3D rigid-body coordinate frames of each residue backbone directly in Euclidean space",
        "Two-dimensional pixel grids of electron density micrographs",
        "Scalar mass-to-charge ratios derived from tandem mass spectrometry",
        "One-dimensional amino acid sequence strings using standard natural language transformers"
      ],
      "correct": 0,
      "explanation": "The Structure Module of AlphaFold2 utilizes Invariant Point Attention (IPA). Unlike standard 2D transformers, IPA updates each residue's Euclidean coordinate frame (represented as a 3D rotation matrix and translation vector) in an SE(3)-equivariant manner.",
      "topic": "AI Structure Prediction",
      "difficulty": "Easy"
    },
    {
      "id": "STR-084",
      "question": "In NMR, what conformational exchange timescale is probed by CPMG relaxation dispersion?",
      "options": [
        "Permanent covalent bond cleavage",
        "Picosecond-timescale bond librations",
        "Hour-timescale amyloid aggregation",
        "Microsecond-to-millisecond exchange between ground and excited states"
      ],
      "correct": 3,
      "explanation": "CPMG relaxation dispersion varies the frequency of 180° refocusing pulses in a spin-echo train. When chemical exchange between states occurs on the microsecond-to-millisecond timescale (k_ex ~ 100-2000 s^-1), CPMG quantifies exchange rates, chemical shift differences, and populations of hidden 'invisible' excited states (<5%).",
      "topic": "NMR Dynamics & Relaxation",
      "difficulty": "Easy"
    },
    {
      "id": "STR-085",
      "question": "In macromolecular crystallography, what is the Matthews coefficient (Vm) and what is its typical range for soluble protein crystals?",
      "options": [
        "Crystal volume per unit of protein mass (Å^3/Da), typically 1.7-3.5",
        "Ratio of X-ray wavelength to detector distance (0.1-0.5)",
        "Fraction of anomalous scatterers per unit cell (10-50)",
        "Ratio of alpha-helices to beta-sheets (0.8-1.2)"
      ],
      "correct": 0,
      "explanation": "Brian Matthews demonstrated that protein crystal unit cell volume divided by total molecular mass in the cell (Vm = V / (Z * MW)) clusters tightly between 1.7 and 3.5 Å^3/Da (most often ~2.4 Å^3/Da, corresponding to ~40-50% solvent content), enabling determination of how many monomer subunits exist per asymmetric unit.",
      "topic": "Crystallographic Parameters",
      "difficulty": "Easy"
    },
    {
      "id": "STR-086",
      "question": "What far-UV circular dichroism (CD) signature is characteristic of an all-beta-sheet protein?",
      "options": [
        "Negative minima at 208 and 222 nm, positive peak at 193 nm",
        "Flat baseline across 190-250 nm with zero ellipticity",
        "Sharp negative peak at 280 nm and positive peak at 320 nm",
        "Broad negative minimum near 216-218 nm and positive maximum near 195-200 nm"
      ],
      "correct": 3,
      "explanation": "Predominantly beta-sheet proteins display a distinct Far-UV CD signature characterized by a single broad negative ellipticity minimum near 216-218 nm (due to n -> pi* transition) and a positive peak around 195-200 nm (pi -> pi* transition).",
      "topic": "Circular Dichroism",
      "difficulty": "Easy"
    },
    {
      "id": "STR-087",
      "question": "In single-particle Cryo-EM workflow, what is 'ab initio 3D reconstruction' (e.g., using Stochastic Gradient Descent in cryoSPARC)?",
      "options": [
        "Predicting atomic coordinates from sequence alone",
        "Generating a low-resolution 3D starting model directly from 2D projections",
        "Simulating protein crystallization via Monte Carlo docking",
        "Subtracting vitrified water density from raw micrographs"
      ],
      "correct": 1,
      "explanation": "To avoid model bias from external structural templates, ab initio reconstruction algorithms use stochastic gradient descent or common-line approaches to build an initial 3D density volume directly from experimental 2D projections without prior knowledge of the structure.",
      "topic": "Cryo-EM 3D Reconstruction",
      "difficulty": "Easy"
    },
    {
      "id": "STR-088",
      "question": "What is the primary thermodynamic contribution of intramolecular disulfide bonds to the stability of secreted, extracellular proteins?",
      "options": [
        "They completely eliminate the hydrophobic effect in aqueous environments",
        "They introduce strong electrostatic attractions between oppositely charged sulfur atoms",
        "They decrease the conformational entropy of the unfolded polypeptide state",
        "They act as high-energy phosphate donors to fuel chaperone-assisted folding"
      ],
      "correct": 2,
      "explanation": "By crosslinking two distant cysteines covalently, a disulfide bond restricts the number of accessible conformations in the unfolded chain. This reduces the conformational entropy of the unfolded state (Delta S_unfolding decreases), which makes unfolding thermodynamically less favorable.",
      "topic": "Protein Stability",
      "difficulty": "Easy"
    },
    {
      "id": "STR-089",
      "question": "In crystallographic phase improvement, what is the underlying physical assumption behind 'solvent flattening' (density modification)?",
      "options": [
        "All solvent water molecules are permanently frozen into rigid tetrahedral ice crystals",
        "Protein molecules have zero internal electron density",
        "The disordered bulk solvent occupying crystal channels has a flat, uniform electron density",
        "The X-ray beam loses exactly half its wavelength when passing through solvent channels"
      ],
      "correct": 2,
      "explanation": "Solvent flattening exploits the fact that bulk solvent in crystal channels is dynamically disordered and has uniform electron density (~0.33 e-/Å^3). By masking the protein envelope and resetting all electron density outside it to a flat constant value, back-Fourier transformation yields significantly improved phases.",
      "topic": "Phase Improvement",
      "difficulty": "Easy"
    },
    {
      "id": "STR-090",
      "question": "In single-molecule FRET (smFRET), what fundamental insight is gained that is inaccessible to conventional ensemble FRET measurements?",
      "options": [
        "Resolution of conformational heterogeneity",
        "Elimination of the requirement for fluorescent donor and acceptor dyes",
        "Direct determination of sub-angstrom atomic coordinates without crystallography or Cryo-EM",
        "Ability to measure protein folding at temperatures exceeding 200 degrees Celsius"
      ],
      "correct": 0,
      "explanation": "Ensemble FRET averages signals over billions of molecules, blurring out rare, unsynchronized, or transient conformational states. Single-molecule FRET tracks individual immobilized or freely diffusing molecules over time, revealing sub-populations, dwell times, and intermediate state transitions.",
      "topic": "Single-Molecule Biophysics",
      "difficulty": "Easy"
    },
    {
      "id": "STR-091",
      "question": "What structural feature characterizes the coiled-coil motif found in proteins like tropomyosin, kinesin, and leucine zippers?",
      "options": [
        "A stack of parallel beta-sheets with one-residue turns",
        "A right-handed superhelix of polyproline II helices",
        "An alternating assembly of alpha- and 3_10-helices",
        "Two or more alpha-helices wrapped into a left-handed superhelix"
      ],
      "correct": 3,
      "explanation": "Coiled-coils consist of 2 to 7 right-handed alpha-helices winding around a central axis with a left-handed superhelical twist. They feature a heptad repeat (a-b-c-d-e-f-g)n where positions 'a' and 'd' are hydrophobic and interlock via Crick's 'knobs-into-holes' packing, flanked by charged residues at 'e' and 'g'.",
      "topic": "Coiled-Coil Motifs",
      "difficulty": "Easy"
    },
    {
      "id": "STR-092",
      "question": "Why is synchrotron radiation preferred over home X-ray sources for macromolecular crystallography?",
      "options": [
        "It produces neutrons, eliminating radiation damage",
        "High photon flux, tight collimation, and tunable wavelength for MAD/SAD phasing",
        "It lets crystals diffract without an X-ray beam",
        "It forces all crystals into cubic space groups"
      ],
      "correct": 1,
      "explanation": "Synchrotrons accelerate electrons to relativistic speeds, generating X-ray beams orders of magnitude brighter and more collimated than laboratory anodes. Crucially, synchrotrons allow continuous tuning of X-ray energy (wavelength), permitting data collection at absorption edges (e.g., Se-K edge at 0.979 Å) for anomalous phasing.",
      "topic": "Synchrotron Crystallography",
      "difficulty": "Easy"
    },
    {
      "id": "STR-093",
      "question": "In NMR, what is observed when two states (A and B) are in the 'slow exchange' regime?",
      "options": [
        "A single coalesced peak at the population-weighted average",
        "Randomly fluctuating chemical shifts as background noise",
        "Complete obliteration of signals by destructive interference",
        "Two distinct peaks at omega_A and omega_B proportional to their populations"
      ],
      "correct": 3,
      "explanation": "When interconversion rate k_ex is much slower than the difference in resonance frequency Delta omega (|omega_A - omega_B|), the nuclear spins precess in both states independently long enough to produce two discrete, sharp peaks whose volumes reflect their relative fractional populations.",
      "topic": "NMR Chemical Exchange",
      "difficulty": "Easy"
    },
    {
      "id": "STR-094",
      "question": "In digital imaging and Cryo-EM image processing, what is the 'Nyquist frequency' and what does it define?",
      "options": [
        "The frequency of the alternating current powering the electron microscope vacuum pumps",
        "The maximum spatial frequency that can be faithfully digitized without aliasing",
        "The rate at which vitrified ice undergoes sublimation inside the cold stage",
        "The frequency of light emission from the microscope luminescent screen"
      ],
      "correct": 1,
      "explanation": "According to the Nyquist-Shannon sampling theorem, capturing a spatial signal of frequency f requires at least 2 sampling points per period. The Nyquist limit is f_Nyquist = 1 / (2 * d_pixel), meaning a detector calibrated at 1.0 Å/pixel cannot resolve features finer than 2.0 Å without super-resolution mode.",
      "topic": "Cryo-EM Sampling",
      "difficulty": "Easy"
    },
    {
      "id": "STR-095",
      "question": "In X-ray crystallography, what is the precise geometric relationship between the 'asymmetric unit' (ASU) and the 'unit cell'?",
      "options": [
        "The unit cell has one atom; the ASU has the entire crystal",
        "The ASU is always eight times larger than the unit cell",
        "The ASU is the smallest unique part that generates the unit cell via symmetry",
        "The unit cell is protein; the ASU is mother liquor"
      ],
      "correct": 2,
      "explanation": "The unit cell is the fundamental repeating box that tiles the 3D crystal by simple translations. Within each unit cell, space group symmetry operations (rotations, screw axes) relate identical copies of the asymmetric unit. Solving the structure of the asymmetric unit determines the complete crystal structure.",
      "topic": "Crystallographic Symmetry",
      "difficulty": "Easy"
    },
    {
      "id": "STR-096",
      "question": "What physical components constitute an authentic 'salt bridge' stabilizing protein tertiary and quaternary structures?",
      "options": [
        "Long-range electrostatic attraction plus a short-range hydrogen bond",
        "A coordinate bond between two cysteines and a sodium ion",
        "A hydrophobic van der Waals contact between leucines",
        "An interaction between Na+ and Cl- dehydrating the surface"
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
        "Rate of protein translation on ribosomes in the gas phase",
        "Changes in collision cross-section (CCS) as complexes unfold under activation",
        "Cleavage of peptide bonds into b- and y-ions",
        "Optical rotation of polarized light by gas-phase ions"
      ],
      "correct": 1,
      "explanation": "In CIU, intact gas-phase protein complexes are subjected to incrementally increasing collision voltages prior to entering the ion mobility drift cell. Monitoring the resulting transitions in arrival time distributions (collision cross-sections) yields a 'fingerprint' of domain unfolding and ligand stabilization.",
      "topic": "Native Mass Spectrometry",
      "difficulty": "Easy"
    },
    {
      "id": "STR-098",
      "question": "Why does uniform deuteration (2H) improve NMR spectra of large proteins (> 30 kDa)?",
      "options": [
        "Deuteration locks proteins into a rigid alpha-helix",
        "Deuterons eliminate the solvent water peak",
        "Deuterons have a much smaller gyromagnetic ratio, reducing dipolar relaxation broadening",
        "Deuterated proteins ignore the external magnetic field"
      ],
      "correct": 2,
      "explanation": "In large macromolecules (>30 kDa), slow tumbling causes rapid transverse relaxation (short T2) driven by dense 1H-1H dipole-dipole networks, producing broad, overlapping peaks. Replacing aliphatic protons with deuterons (2H has a 6.5-fold lower gyromagnetic ratio) drastically reduces dipolar relaxation, narrowing lines.",
      "topic": "Biomolecular NMR",
      "difficulty": "Easy"
    },
    {
      "id": "STR-099",
      "question": "In Small-Angle X-ray Scattering (SAXS), what information is directly provided by the pair distance distribution function, P(r)?",
      "options": [
        "A real-space histogram of all intra-particle electron-pair distances r",
        "The rate of protein aggregation plotted as a function of temperature",
        "The percentage of hydrophobic residues buried in the core",
        "The exact atomic coordinates of all catalytic amino acid residues in the active site"
      ],
      "correct": 0,
      "explanation": "Obtained by indirect Fourier transformation of the scattering curve I(q), the pair distance distribution function P(r) represents the distribution of all inter-atomic vectors within the particle. Symmetrical bells indicate spherical particles; skewed or bimodal distributions indicate elongated or multi-domain proteins; the point where P(r) hits zero is Dmax.",
      "topic": "Small-Angle Scattering",
      "difficulty": "Easy"
    },
    {
      "id": "STR-100",
      "question": "In structure-based computational drug design, what distinguishes 'flexible ligand docking' from 'rigid-body docking'?",
      "options": [
        "Flexible docking assumes zero mass for protein and ligand",
        "Flexible docking dynamically changes the ligand's chemical formula",
        "Rigid docking simulates covalent synthesis inside the active site",
        "Flexible ligand docking samples internal ligand conformations to find optimal binding poses"
      ],
      "correct": 3,
      "explanation": "Rigid-body docking treats the ligand as a fixed 3D shape, varying only translational and rotational coordinates. Flexible docking samples internal rotatable bonds (dihedral angles) of the ligand (e.g., using genetic algorithms or Monte Carlo sampling) to identify the energetically optimal binding pose inside the binding site.",
      "topic": "Molecular Docking",
      "difficulty": "Easy"
    }
  ]
};
