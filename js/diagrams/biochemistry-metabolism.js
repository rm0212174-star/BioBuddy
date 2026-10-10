/**
 * BioBuddy - Scientific Diagram Library
 * Category 3: Biochemistry and Metabolism (5 Diagrams)
 */

const BIOCHEMISTRY_METABOLISM_DIAGRAMS = [
  {
    "id": "glycolysis",
    "title": "Glycolysis with all 10 reactions in the correct order",
    "category": "Biochemistry and Metabolism",
    "categoryIcon": "⚡",
    "keywords": [
      "glycolysis",
      "Embden-Meyerhof-Parnas",
      "hexokinase",
      "PFK-1",
      "pyruvate kinase",
      "GAPDH",
      "ATP yield",
      "substrate-level phosphorylation"
    ],
    "overview": "Glycolysis (the Embden-Meyerhof-Parnas pathway) is the universal, evolutionarily ancient central metabolic pathway occurring in the cytosol of all living organisms. Operating under both aerobic and anaerobic conditions, glycolysis degrades one molecule of six-carbon D-glucose into two molecules of three-carbon pyruvate across ten discrete enzyme-catalyzed reactions. The pathway is partitioned into two distinct phases: an initial energy investment (preparatory) phase consuming 2 ATP to activate hexose intermediates, and an energy payoff phase generating 4 ATP via substrate-level phosphorylation and 2 NADH reducing equivalents, resulting in a net yield of 2 ATP, 2 NADH, and 2 Pyruvate per glucose.",
    "components": [
      {
        "name": "Hexokinase / Glucokinase (Reaction 1)",
        "function": "Irreversible priming reaction: transfers gamma-phosphate from ATP to glucose C6, trapping it as Glucose-6-phosphate (G6P); inhibited by G6P (hexokinase)."
      },
      {
        "name": "Phosphoglucose Isomerase (Reaction 2)",
        "function": "Reversible aldose-ketose isomerization of Glucose-6-phosphate (aldose) into Fructose-6-phosphate (ketose)."
      },
      {
        "name": "Phosphofructokinase-1 / PFK-1 (Reaction 3)",
        "function": "Committed, rate-limiting irreversible step: phosphorylates F6P to Fructose-1,6-bisphosphate using 1 ATP; allosterically stimulated by AMP/F-2,6-BP and inhibited by ATP/citrate."
      },
      {
        "name": "Aldolase (Reaction 4)",
        "function": "Catalyzes reversible retro-aldol cleavage of six-carbon F-1,6-BP into two interconvertible triose phosphates: DHAP and GAP."
      },
      {
        "name": "Triose Phosphate Isomerase / TPI (Reaction 5)",
        "function": "Diffusion-limited isomerase that rapidly converts dihydroxyacetone phosphate (DHAP) into glyceraldehyde-3-phosphate (GAP)."
      },
      {
        "name": "GAPDH (Reaction 6)",
        "function": "Oxidative phosphorylation of GAP into 1,3-bisphosphoglycerate (1,3-BPG), reducing NAD+ to NADH + H+; sensitive to arsenate and iodoacetate."
      },
      {
        "name": "Phosphoglycerate Kinase / PGK (Reaction 7)",
        "function": "First substrate-level phosphorylation: transfers high-energy acyl phosphate from 1,3-BPG to ADP, generating 3-phosphoglycerate and 2 ATP per glucose."
      },
      {
        "name": "Phosphoglycerate Mutase / PGM (Reaction 8)",
        "function": "Reversible intramolecular transfer of phosphate from C3 to C2, converting 3-phosphoglycerate into 2-phosphoglycerate via a 2,3-BPG intermediate."
      },
      {
        "name": "Enolase (Reaction 9)",
        "function": "Dehydration of 2-phosphoglycerate creating high-energy enol-phosphate bond in phosphoenolpyruvate (PEP); strongly inhibited by fluoride (F-)."
      },
      {
        "name": "Pyruvate Kinase / PK (Reaction 10)",
        "function": "Second substrate-level phosphorylation: transfers phosphate from PEP to ADP, generating pyruvate and 2 ATP per glucose; allosterically activated by F-1,6-BP (feedforward)."
      }
    ],
    "mechanism": [
      "Hexose Priming (Reactions 1–3): Glucose is phosphorylated by Hexokinase (consuming 1 ATP) to G6P, isomerized to F6P, and committedly phosphorylated by PFK-1 (consuming 1 ATP) to F-1,6-BP.",
      "Triose Cleavage & Isomerization (Reactions 4–5): Aldolase splits F-1,6-BP into GAP and DHAP. TPI rapidly isomerizes DHAP to a second GAP molecule; all subsequent reactions occur twice per original glucose.",
      "Oxidation & High-Energy Acyl-Phosphate Formation (Reaction 6): GAPDH oxidizes GAP using NAD+ and inorganic phosphate (Pi), producing high-energy mixed anhydride 1,3-BPG and 2 NADH.",
      "First Substrate-Level Phosphorylation (Reactions 7–8): PGK transfers phosphate from 1,3-BPG to ADP, producing 2 ATP and 3-PG (recovering invested ATP). PGM then shifts the phosphate to C2, forming 2-PG.",
      "Enol Formation & Second Substrate-Level Phosphorylation (Reactions 9–10): Enolase dehydrates 2-PG to PEP (forming a high-energy enol phosphate). Pyruvate kinase irreversibly transfers the phosphate to ADP, yielding 2 net ATP and 2 Pyruvate molecules."
    ],
    "keyFacts": [
      "Net Stoichiometry: 1 Glucose + 2 NAD+ + 2 ADP + 2 Pi -> 2 Pyruvate + 2 NADH + 2 H+ + 2 ATP + 2 H2O.",
      "Three Irreversible Thermodynamic Valves: Reactions 1 (Hexokinase), 3 (PFK-1), and 10 (Pyruvate Kinase) exhibit large negative ΔG values and represent the regulatory control checkpoints.",
      "Committed Step: Phosphofructokinase-1 (PFK-1) reaction is the dedicated committed step of glycolysis, subject to master regulation by Fructose-2,6-bisphosphate (synthesized by PFK-2).",
      "Arsenate Uncoupling: Inorganic arsenate (AsO4^3-) competes with phosphate in the GAPDH step, forming unstable 1-arseno-3-phosphoglycerate that spontaneously hydrolyzes without ATP generation.",
      "Fluoride Inhibition: Fluoride ions complex with magnesium and phosphate to inhibit Enolase; used in clinical blood collection tubes (gray-top tubes) to halt in vitro glycolysis before blood glucose analysis."
    ],
    "commonMistakes": [
      "Forgetting to multiply all steps in the payoff phase (Reactions 6–10) by two per original molecule of glucose.",
      "Confusing PFK-1 (glycolytic enzyme producing F-1,6-BP) with PFK-2 (bifunctional regulatory enzyme producing F-2,6-BP).",
      "Believing ATP generation in glycolysis occurs by oxidative phosphorylation; ATP is generated strictly by substrate-level phosphorylation (steps 7 and 10).",
      "Confusing Hexokinase (ubiquitous, low Km ~0.1 mM, inhibited by G6P) with Glucokinase (liver/beta-cells, high Km ~10 mM, sigmoidal kinetics, not inhibited by G6P)."
    ],
    "mcqs": [
      {
        "question": "Which of the following glycolytic reactions constitutes the primary committed, rate-limiting regulatory step of the pathway?",
        "options": [
          "Phosphorylation of Fructose-6-phosphate to Fructose-1,6-bisphosphate by PFK-1",
          "Phosphorylation of Glucose to Glucose-6-phosphate by Hexokinase",
          "Conversion of Phosphoenolpyruvate to Pyruvate by Pyruvate Kinase",
          "Oxidation of Glyceraldehyde-3-phosphate by GAPDH"
        ],
        "answerIndex": 0,
        "explanation": "Phosphofructokinase-1 (PFK-1) catalyzes the committed step of glycolysis. Unlike G6P (which can enter glycogen synthesis or the pentose phosphate pathway), F-1,6-BP is committed exclusively to glycolytic breakdown."
      },
      {
        "question": "Substrate-level phosphorylation in glycolysis occurs at which two specific enzymatic reactions?",
        "options": [
          "Phosphoglycerate Kinase (Reaction 7) and Pyruvate Kinase (Reaction 10)",
          "Hexokinase (Reaction 1) and PFK-1 (Reaction 3)",
          "GAPDH (Reaction 6) and Aldolase (Reaction 4)",
          "Enolase (Reaction 9) and Phosphoglucose Isomerase (Reaction 2)"
        ],
        "answerIndex": 0,
        "explanation": "Substrate-level phosphorylation transfers a high-energy phosphate from a metabolic intermediate directly to ADP: catalyzed by Phosphoglycerate Kinase (1,3-BPG to 3-PG) and Pyruvate Kinase (PEP to Pyruvate)."
      },
      {
        "question": "Why is sodium fluoride added to gray-top clinical blood collection tubes used for measuring blood glucose levels?",
        "options": [
          "Fluoride forms a magnesium-fluorophosphate complex that inhibits Enolase, halting in vitro glycolysis by erythrocytes",
          "Fluoride directly denatures serum albumin",
          "Fluoride hydrolyzes glucose into non-reactive galactose",
          "Fluoride blocks insulin secretion in vitro"
        ],
        "answerIndex": 0,
        "explanation": "In drawn unpreserved blood, erythrocytes rapidly consume glucose via glycolysis (~5–7% per hour). Fluoride binds Mg2+ and phosphate to inhibit Enolase (Reaction 9), preserving blood glucose concentration for accurate clinical analysis."
      },
      {
        "question": "What is the most potent physiological allosteric activator of mammalian Phosphofructokinase-1 (PFK-1)?",
        "options": [
          "Fructose-2,6-bisphosphate",
          "Citrate",
          "Adenosine Triphosphate (ATP)",
          "Glucose-6-phosphate"
        ],
        "answerIndex": 0,
        "explanation": "Fructose-2,6-bisphosphate (F-2,6-BP), synthesized by the bifunctional enzyme PFK-2/FBPase-2, is the master allosteric activator of PFK-1, overcoming allosteric inhibition by ATP and dramatically increasing affinity for F6P."
      },
      {
        "question": "How does inorganic arsenate (AsO4^3-) uncouple ATP production during glycolysis?",
        "options": [
          "It substitutes for inorganic phosphate in the GAPDH reaction, forming an unstable intermediate that hydrolyzes without ATP generation",
          "It competitive inhibits Hexokinase active site",
          "It prevents enolase from dehydrating 2-phosphoglycerate",
          "It traps pyruvate in an irreversible complex"
        ],
        "answerIndex": 0,
        "explanation": "Arsenate mimics phosphate (Pi) and is used by GAPDH to produce 1-arseno-3-phosphoglycerate. This acyl-arsenate spontaneously hydrolyzes into 3-phosphoglycerate without generating ATP, uncoupling oxidation from energy capture."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Explain the reciprocal hormonal regulation of Phosphofructokinase-1 (PFK-1) and Fructose-1,6-bisphosphatase (FBPase-1) in liver tissue by insulin and glucagon.",
        "answer": "Reciprocal regulation is mediated by Fructose-2,6-bisphosphate (F-2,6-BP) through the bifunctional tandem enzyme PFK-2/FBPase-2. Under fed conditions, insulin activates protein phosphatase 2A, which dephosphorylates the PFK-2/FBPase-2 complex, activating the PFK-2 domain. This elevates intracellular F-2,6-BP, which allosterically activates PFK-1 while potently inhibiting the gluconeogenic enzyme FBPase-1, stimulating glycolysis. Under fasting conditions, glucagon binds GPCRs, activating adenylyl cyclase to produce cAMP and activate Protein Kinase A (PKA). PKA phosphorylates the bifunctional enzyme, inactivating PFK-2 and activating the FBPase-2 domain. This destroys F-2,6-BP, relieving inhibition on FBPase-1 and shutting down PFK-1, shifting hepatic flux to gluconeogenesis."
      },
      {
        "question": "Contrast the physiological roles, kinetic parameters (Km and Vmax), and regulatory properties of Hexokinase I versus Glucokinase (Hexokinase IV).",
        "answer": "Hexokinase I is ubiquitously expressed across all extrahepatic tissues; it possesses a very low Km for glucose (~0.1 mM), ensuring near-maximal velocity (saturation) even under severe fasting blood glucose (~4–5 mM), and is allosterically inhibited by its product, Glucose-6-phosphate (preventing unnecessary cellular glucose trapping). Glucokinase (Hexokinase IV) is restricted to hepatocytes and pancreatic beta-cells; it has a high Km for glucose (~10 mM), exhibits positive cooperativity (sigmoidal kinetics with Hill coefficient ~1.7), and is NOT inhibited by Glucose-6-phosphate. This allows the liver to clear excess glucose postprandially without saturation, functioning as a glucose sensor that directly links blood glucose levels to glycogen synthesis and insulin secretion."
      }
    ],
    "svg": "<svg viewBox=\"0 0 800 500\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Glycolytic Pathway\">\n  <rect width=\"100%\" height=\"100%\" fill=\"var(--bg-surface, #ffffff)\" rx=\"12\"/>\n  <text x=\"30\" y=\"38\" font-family=\"system-ui, sans-serif\" font-size=\"18\" font-weight=\"800\" fill=\"#0f172a\">GLYCOLYSIS: THE EMBDEN-MEYERHOF-PARNAS PATHWAY</text>\n  <text x=\"30\" y=\"58\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0d9488\">10-Step Cytosolic Breakdown: Glucose (6C) → 2 Pyruvate (3C) [Net 2 ATP + 2 NADH]</text>\n\n  <!-- Left: Preparatory Phase (Investment) -->\n  <g transform=\"translate(40, 85)\">\n    <rect width=\"330\" height=\"385\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#f87171\" stroke-width=\"2\"/>\n    <rect x=\"0\" y=\"0\" width=\"330\" height=\"32\" rx=\"8\" fill=\"#ef4444\"/>\n    <text x=\"165\" y=\"21\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">PREPARATORY PHASE (INVESTS 2 ATP)</text>\n\n    <!-- Substrate Boxes -->\n    <rect x=\"25\" y=\"45\" width=\"130\" height=\"32\" rx=\"6\" fill=\"#ffffff\" stroke=\"#cbd5e1\"/>\n    <text x=\"90\" y=\"65\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">Glucose (6C)</text>\n\n    <!-- Step 1 ATP -> ADP -->\n    <path d=\"M 90,77 L 90,115\" stroke=\"#ef4444\" stroke-width=\"2.5\" marker-end=\"url(#rfArrow)\"/>\n    <text x=\"105\" y=\"98\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#dc2626\">Hexokinase (-1 ATP)</text>\n\n    <rect x=\"25\" y=\"115\" width=\"130\" height=\"32\" rx=\"6\" fill=\"#ffffff\" stroke=\"#cbd5e1\"/>\n    <text x=\"90\" y=\"135\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">Glucose-6-P</text>\n\n    <path d=\"M 90,147 L 90,175\" stroke=\"#64748b\" stroke-width=\"2\" marker-end=\"url(#rfArrow)\"/>\n    <text x=\"105\" y=\"165\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"600\" fill=\"#64748b\">Phosphohexose Isom</text>\n\n    <rect x=\"25\" y=\"175\" width=\"130\" height=\"32\" rx=\"6\" fill=\"#ffffff\" stroke=\"#cbd5e1\"/>\n    <text x=\"90\" y=\"195\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">Fructose-6-P</text>\n\n    <!-- Step 3 PFK-1 (Committed) -->\n    <path d=\"M 90,207 L 90,245\" stroke=\"#ef4444\" stroke-width=\"2.5\" marker-end=\"url(#rfArrow)\"/>\n    <text x=\"105\" y=\"228\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#b91c1c\">PFK-1 (-1 ATP) ⚡</text>\n\n    <rect x=\"25\" y=\"245\" width=\"130\" height=\"32\" rx=\"6\" fill=\"#ffffff\" stroke=\"#cbd5e1\"/>\n    <text x=\"90\" y=\"265\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">Fructose-1,6-BP</text>\n\n    <!-- Step 4 Aldolase Split -->\n    <path d=\"M 90,277 L 50,315\" stroke=\"#64748b\" stroke-width=\"2\" marker-end=\"url(#rfArrow)\"/>\n    <path d=\"M 90,277 L 130,315\" stroke=\"#64748b\" stroke-width=\"2\" marker-end=\"url(#rfArrow)\"/>\n    <text x=\"145\" y=\"295\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#0f172a\">Aldolase cleavage</text>\n\n    <rect x=\"15\" y=\"315\" width=\"70\" height=\"30\" rx=\"4\" fill=\"#fee2e2\" stroke=\"#ef4444\"/>\n    <text x=\"50\" y=\"334\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#991b1b\" text-anchor=\"middle\">DHAP</text>\n\n    <rect x=\"105\" y=\"315\" width=\"70\" height=\"30\" rx=\"4\" fill=\"#dcfce7\" stroke=\"#16a34a\"/>\n    <text x=\"140\" y=\"334\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#14532d\" text-anchor=\"middle\">G3P (GAP)</text>\n\n    <path d=\"M 85,330 L 105,330\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n    <text x=\"95\" y=\"325\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"800\" fill=\"#b45309\" text-anchor=\"middle\">TPI</text>\n  </g>\n\n  <!-- Big Arrow linking Phases -->\n  <path d=\"M 375,270 L 415,270\" stroke=\"#0284c7\" stroke-width=\"4\" marker-end=\"url(#rfArrow)\"/>\n  <text x=\"395\" y=\"255\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"900\" fill=\"#0284c7\" text-anchor=\"middle\">x2 G3P</text>\n\n  <!-- Right: Payoff Phase -->\n  <g transform=\"translate(420, 85)\">\n    <rect width=\"340\" height=\"385\" rx=\"10\" fill=\"#f0fdf4\" stroke=\"#4ade80\" stroke-width=\"2\"/>\n    <rect x=\"0\" y=\"0\" width=\"340\" height=\"32\" rx=\"8\" fill=\"#16a34a\"/>\n    <text x=\"170\" y=\"21\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">PAYOFF PHASE (YIELDS 4 ATP + 2 NADH)</text>\n\n    <rect x=\"35\" y=\"45\" width=\"150\" height=\"32\" rx=\"6\" fill=\"#ffffff\" stroke=\"#cbd5e1\"/>\n    <text x=\"110\" y=\"65\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">2x G3P (3-Carbon)</text>\n\n    <!-- Step 6: GAPDH (+2 NADH) -->\n    <path d=\"M 110,77 L 110,120\" stroke=\"#16a34a\" stroke-width=\"2.5\" marker-end=\"url(#rfArrow)\"/>\n    <text x=\"125\" y=\"100\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#15803d\">+2 NADH (GAPDH)</text>\n\n    <rect x=\"35\" y=\"120\" width=\"150\" height=\"32\" rx=\"6\" fill=\"#ffffff\" stroke=\"#cbd5e1\"/>\n    <text x=\"110\" y=\"140\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">2x 1,3-Bisphosphoglycerate</text>\n\n    <!-- Step 7: +2 ATP -->\n    <path d=\"M 110,152 L 110,195\" stroke=\"#16a34a\" stroke-width=\"2.5\" marker-end=\"url(#rfArrow)\"/>\n    <text x=\"125\" y=\"175\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#15803d\">+2 ATP (Substrate-level)</text>\n\n    <rect x=\"35\" y=\"195\" width=\"150\" height=\"32\" rx=\"6\" fill=\"#ffffff\" stroke=\"#cbd5e1\"/>\n    <text x=\"110\" y=\"215\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">2x 3-Phosphoglycerate</text>\n\n    <path d=\"M 110,227 L 110,265\" stroke=\"#64748b\" stroke-width=\"2\" marker-end=\"url(#rfArrow)\"/>\n    <text x=\"125\" y=\"250\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"600\" fill=\"#64748b\">Mutase &amp; Enolase (-2 H2O)</text>\n\n    <rect x=\"35\" y=\"265\" width=\"150\" height=\"32\" rx=\"6\" fill=\"#ffffff\" stroke=\"#cbd5e1\"/>\n    <text x=\"110\" y=\"285\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">2x Phosphoenolpyruvate (PEP)</text>\n\n    <!-- Step 10: Pyruvate Kinase (+2 ATP) -->\n    <path d=\"M 110,297 L 110,340\" stroke=\"#16a34a\" stroke-width=\"2.5\" marker-end=\"url(#rfArrow)\"/>\n    <text x=\"125\" y=\"320\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#15803d\">+2 ATP (Pyruvate Kinase)</text>\n\n    <rect x=\"35\" y=\"340\" width=\"150\" height=\"32\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2\"/>\n    <text x=\"110\" y=\"360\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"900\" fill=\"#14532d\" text-anchor=\"middle\">2x PYRUVATE (3C)</text>\n  </g>\n</svg>"
  },
  {
    "id": "pyruvate-oxidation-krebs",
    "title": "Pyruvate oxidation and the Krebs cycle",
    "category": "Biochemistry and Metabolism",
    "categoryIcon": "⚡",
    "keywords": [
      "Krebs cycle",
      "TCA cycle",
      "citric acid cycle",
      "pyruvate dehydrogenase",
      "acetyl-CoA",
      "succinate dehydrogenase",
      "GTP",
      "oxaloacetate"
    ],
    "overview": "Pyruvate oxidation and the Citric Acid Cycle (Tricarboxylic Acid / Krebs cycle), formulated by Hans Krebs in 1937, constitute the mitochondrial oxidative hub of aerobic cellular respiration. Pyruvate generated from glycolysis is transported into the mitochondrial matrix and oxidatively decarboxylated by the multienzyme Pyruvate Dehydrogenase Complex (PDC) into Acetyl-CoA. Acetyl-CoA enters the eight-step cyclical pathway by condensing with oxaloacetate to form citrate. Across each complete turn of the cycle, two carbons are oxidized to CO2, generating three NADH, one FADH2, and one GTP (or ATP) via substrate-level phosphorylation, while regenerating oxaloacetate for successive rounds.",
    "components": [
      {
        "name": "Pyruvate Dehydrogenase Complex (PDC)",
        "function": "Massive multienzyme assembly (E1 pyruvate decarboxylase, E2 dihydrolipoyl transacetylase, E3 dihydrolipoyl dehydrogenase) linking glycolysis to the Krebs cycle."
      },
      {
        "name": "Citrate Synthase (Reaction 1)",
        "function": "Irreversible condensation of 2-carbon Acetyl-CoA with 4-carbon Oxaloacetate to form 6-carbon Citrate, releasing CoA-SH; driven by thioester hydrolysis."
      },
      {
        "name": "Aconitase (Reaction 2)",
        "function": "Contains an iron-sulfur [4Fe-4S] cluster; catalyzes reversible stereospecific isomerization of citrate to isocitrate via cis-aconitate; inhibited by fluoroacetate."
      },
      {
        "name": "Isocitrate Dehydrogenase (Reaction 3)",
        "function": "Rate-limiting oxidative decarboxylation of isocitrate to 5-carbon alpha-ketoglutarate, generating the first CO2 and NADH; allosterically stimulated by ADP and inhibited by ATP/NADH."
      },
      {
        "name": "Alpha-Ketoglutarate Dehydrogenase (Reaction 4)",
        "function": "Multienzyme complex homologous to PDC; converts alpha-KG to 4-carbon Succinyl-CoA, releasing the second CO2 and second NADH."
      },
      {
        "name": "Succinyl-CoA Synthetase (Reaction 5)",
        "function": "Substrate-level phosphorylation: couples high-energy thioester bond cleavage of Succinyl-CoA to the phosphorylation of GDP to GTP (or ADP to ATP)."
      },
      {
        "name": "Succinate Dehydrogenase / Complex II (Reaction 6)",
        "function": "Only membrane-bound TCA enzyme, embedded in the inner mitochondrial membrane; oxidizes succinate to fumarate, reducing covalently bound FAD to FADH2; inhibited by malonate."
      },
      {
        "name": "Fumarase & Malate Dehydrogenase (Reactions 7–8)",
        "function": "Fumarase stereospecifically hydrates fumarate to L-malate; Malate Dehydrogenase oxidizes malate to regenerate Oxaloacetate, yielding the third NADH."
      }
    ],
    "mechanism": [
      "Pyruvate Decarboxylation: PDC decarboxylates pyruvate, transferring an acetyl moiety to CoA to yield Acetyl-CoA, CO2, and 1 NADH in the mitochondrial matrix.",
      "Citrate Condensation: Citrate Synthase condenses Acetyl-CoA with Oxaloacetate to form Citrate; hydrolysis of the high-energy thioester bond drives the reaction irreversibly forward.",
      "Isomerization & First Oxidative Decarboxylation: Aconitase rearranges citrate into isocitrate. Isocitrate dehydrogenase oxidizes and decarboxylates isocitrate to alpha-ketoglutarate, releasing the first CO2 and 1 NADH.",
      "Second Oxidative Decarboxylation & Substrate-Level Phosphorylation: Alpha-KG dehydrogenase oxidizes alpha-KG to Succinyl-CoA (releasing the second CO2 and second NADH). Succinyl-CoA synthetase cleaves the thioester to generate Succinate and 1 GTP.",
      "Dehydrogenations & Oxaloacetate Regeneration: Succinate Dehydrogenase (Complex II) oxidizes succinate to fumarate (yielding FADH2). Fumarase hydrates fumarate to malate, and Malate Dehydrogenase oxidizes malate to regenerate Oxaloacetate, generating the final NADH."
    ],
    "keyFacts": [
      "Stoichiometry per Acetyl-CoA Turn: 1 Acetyl-CoA + 3 NAD+ + 1 FAD + 1 GDP + 1 Pi + 2 H2O -> 2 CO2 + 3 NADH + 1 FADH2 + 1 GTP + 1 CoA-SH.",
      "PDC Coenzymes Mnemonic: \"Tender Loving Care For Nancy\": Thiamine pyrophosphate (TPP, E1), Lipoic acid (E2), Coenzyme A (E2), FAD (E3), and NAD+ (E3).",
      "Membrane-Bound Enzyme: Succinate Dehydrogenase is the only TCA cycle enzyme integrated directly into the inner mitochondrial membrane, functioning identically as Complex II of the electron transport chain.",
      "Amphibolic Nature: The cycle functions in both catabolism (energy extraction) and anabolism (intermediates serve as precursors for amino acids, heme, and fatty acids); replenished by anaplerotic reactions (e.g., pyruvate carboxylase).",
      "Competitive Inhibition by Malonate: Malonate is a structural analog of succinate (-OOC-CH2-COO-) and competitively inhibits succinate dehydrogenase, used historically by Hans Krebs to deduce the cyclical pathway."
    ],
    "commonMistakes": [
      "Forgetting that 1 glucose yields 2 pyruvates, meaning the Krebs cycle turns TWICE per glucose molecule (yielding 4 CO2, 6 NADH, 2 FADH2, and 2 GTP).",
      "Believing the two CO2 molecules released in a given cycle originate from the acetyl group that just entered; isotope tracing shows they originate from the oxaloacetate backbone.",
      "Confusing Succinate Dehydrogenase (which generates FADH2) with Succinyl-CoA Synthetase (which generates GTP).",
      "Assuming all Krebs cycle enzymes are soluble in the matrix; Succinate Dehydrogenase is firmly embedded in the inner mitochondrial membrane."
    ],
    "mcqs": [
      {
        "question": "Which enzyme of the Citric Acid Cycle is physically embedded in the inner mitochondrial membrane and functions simultaneously as Complex II of the electron transport chain?",
        "options": [
          "Succinate Dehydrogenase",
          "Isocitrate Dehydrogenase",
          "Citrate Synthase",
          "Malate Dehydrogenase"
        ],
        "answerIndex": 0,
        "explanation": "Succinate Dehydrogenase is an integral membrane protein complex anchored in the inner mitochondrial membrane, directly passing electrons from succinate oxidation through FAD and Fe-S clusters to Coenzyme Q in the respiratory chain."
      },
      {
        "question": "What are the five essential coenzymes required by the multienzyme Pyruvate Dehydrogenase Complex (PDC) to catalyze pyruvate oxidation?",
        "options": [
          "TPP, Lipoic acid, Coenzyme A, FAD, and NAD+",
          "Biotin, Pyridoxal phosphate, ATP, FMN, and NADP+",
          "Tetrahydrofolate, SAM, Ascorbate, GTP, and FAD",
          "Coenzyme Q, Cytochrome c, Heme, TPP, and NAD+"
        ],
        "answerIndex": 0,
        "explanation": "PDC requires five coenzymes: Thiamine pyrophosphate (TPP on E1), Lipoamide (on E2), Coenzyme A (substrate for E2), Flavin adenine dinucleotide (FAD on E3), and Nicotinamide adenine dinucleotide (NAD+ for E3)."
      },
      {
        "question": "Which dicarboxylic acid acts as a classic competitive inhibitor of Succinate Dehydrogenase due to its structural resemblance to succinate?",
        "options": [
          "Malonate",
          "Oxaloacetate",
          "Citrate",
          "Fumarate"
        ],
        "answerIndex": 0,
        "explanation": "Malonate (three-carbon dicarboxylic acid: ⁻OOC-CH₂-COO⁻) competitively binds the active site of Succinate Dehydrogenase, blocking succinate (four-carbon) oxidation; this was used by Hans Krebs to validate the cycle."
      },
      {
        "question": "What is the net yield of high-energy nucleoside triphosphates (GTP/ATP) and reduced electron carriers (NADH and FADH2) per single molecule of Glucose passing through Pyruvate Oxidation and the Krebs Cycle combined?",
        "options": [
          "2 GTP, 8 NADH, and 2 FADH2",
          "1 GTP, 3 NADH, and 1 FADH2",
          "2 GTP, 6 NADH, and 2 FADH2",
          "4 GTP, 10 NADH, and 4 FADH2"
        ],
        "answerIndex": 0,
        "explanation": "1 glucose yields 2 pyruvates. Pyruvate oxidation yields 2 NADH. Two turns of the Krebs cycle yield 6 NADH, 2 FADH2, and 2 GTP. Total combined yield: 8 NADH, 2 FADH2, and 2 GTP."
      },
      {
        "question": "Which anaplerotic reaction in mammalian liver primarily replenishes oxaloacetate when Krebs cycle intermediates are drawn off for biosynthesis?",
        "options": [
          "Carboxylation of pyruvate to oxaloacetate by Pyruvate Carboxylase (ATP and biotin-dependent)",
          "Decarboxylation of alpha-ketoglutarate by glutamate dehydrogenase",
          "Hydrolysis of citrate by ATP-citrate lyase",
          "Transamination of alanine to pyruvate"
        ],
        "answerIndex": 0,
        "explanation": "Pyruvate Carboxylase is the primary anaplerotic enzyme in mammalian mitochondria, catalyzing the ATP-dependent carboxylation of pyruvate to oxaloacetate in the presence of biotin and allosteric activator Acetyl-CoA."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Detail the covalent and allosteric regulatory mechanisms controlling the activity of the mammalian Pyruvate Dehydrogenase Complex (PDC).",
        "answer": "PDC is regulated through two levels of control: (1) Covalent Modification: Pyruvate Dehydrogenase Kinase (PDK) phosphorylates specific serine residues on the E1 subunit, rendering the complex inactive. Conversely, Pyruvate Dehydrogenase Phosphatase (PDP) dephosphorylates E1, restoring catalytic activity. PDK is allosterically activated by high energy charge indicators (ATP, NADH, Acetyl-CoA) and inhibited by pyruvate, ADP, and NAD+. PDP is activated by Ca2+ (signaling muscle contraction) and insulin (in adipocytes/liver). (2) Direct Allosteric Feedback: High ratios of [NADH]/[NAD+] competitively inhibit E3, and high [Acetyl-CoA]/[CoA] inhibits E2, instantly halting flux when downstream energy demand is satisfied."
      },
      {
        "question": "Explain what makes the Citric Acid Cycle an \"amphibolic\" pathway, providing examples of cataplerotic drain and anaplerotic replenishment.",
        "answer": "An amphibolic pathway functions in both catabolism (oxidative degradation to generate ATP) and anabolism (supplying precursor intermediates for biosynthesis). Cataplerotic drain occurs when TCA intermediates are drawn off: (1) Citrate is exported to the cytosol and cleaved by ATP-citrate lyase to yield Acetyl-CoA for fatty acid and cholesterol synthesis; (2) Alpha-ketoglutarate undergoes transamination to glutamate for purine and amino acid synthesis; (3) Succinyl-CoA condenses with glycine to initiate porphyrin and heme synthesis; (4) Oxaloacetate is transaminated to aspartate for pyrimidine synthesis or converted to PEP for gluconeogenesis. Anaplerotic reactions replenish depleted intermediates: the primary mammalian reaction is Pyruvate Carboxylase (Pyruvate + CO2 + ATP -> Oxaloacetate + ADP + Pi); additionally, glutamate dehydrogenase converts glutamate back to alpha-KG, and propionyl-CoA from odd-chain fatty acids enters as succinyl-CoA."
      }
    ],
    "svg": "<svg viewBox=\"0 0 800 500\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Citric Acid TCA Cycle\">\n  <rect width=\"100%\" height=\"100%\" fill=\"var(--bg-surface, #ffffff)\" rx=\"12\"/>\n  <text x=\"30\" y=\"38\" font-family=\"system-ui, sans-serif\" font-size=\"18\" font-weight=\"800\" fill=\"#0f172a\">KREBS / CITRIC ACID CYCLE (TCA CIRCUIT)</text>\n  <text x=\"30\" y=\"58\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0d9488\">Mitochondrial Matrix Oxidation of Acetyl-CoA Generating 3 NADH, 1 FADH2, 1 GTP</text>\n\n  <!-- Central Circle Loop -->\n  <circle cx=\"400\" cy=\"280\" r=\"140\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"32\"/>\n  <text x=\"400\" y=\"275\" font-family=\"system-ui, sans-serif\" font-size=\"16\" font-weight=\"900\" fill=\"#0f172a\" text-anchor=\"middle\">TCA CYCLE</text>\n  <text x=\"400\" y=\"295\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#64748b\" text-anchor=\"middle\">Mitochondrial Matrix</text>\n\n  <!-- Entry: Acetyl-CoA (Top center) -->\n  <g transform=\"translate(340, 75)\">\n    <rect width=\"120\" height=\"28\" rx=\"6\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"2\"/>\n    <text x=\"60\" y=\"18\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#854d0e\" text-anchor=\"middle\">Acetyl-CoA (2C)</text>\n    <path d=\"M 60,28 L 60,65\" stroke=\"#ca8a04\" stroke-width=\"2.5\" marker-end=\"url(#rfArrow)\"/>\n  </g>\n\n  <!-- Intermediate 1: Citrate (12 o'clock, 6C) -->\n  <g transform=\"translate(470, 150)\">\n    <circle cx=\"20\" cy=\"20\" r=\"28\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"2\"/>\n    <text x=\"20\" y=\"24\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#1e40af\" text-anchor=\"middle\">Citrate (6C)</text>\n  </g>\n\n  <!-- Intermediate 2: Isocitrate (2 o'clock) -->\n  <g transform=\"translate(530, 240)\">\n    <circle cx=\"20\" cy=\"20\" r=\"28\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"2\"/>\n    <text x=\"20\" y=\"24\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#1e40af\" text-anchor=\"middle\">Isocitrate (6C)</text>\n  </g>\n\n  <!-- Energy release: +NADH +CO2 -->\n  <text x=\"590\" y=\"305\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#059669\">+ NADH + CO2</text>\n\n  <!-- Intermediate 3: alpha-Ketoglutarate (4 o'clock, 5C) -->\n  <g transform=\"translate(480, 360)\">\n    <circle cx=\"20\" cy=\"20\" r=\"28\" fill=\"#fed7aa\" stroke=\"#f97316\" stroke-width=\"2\"/>\n    <text x=\"20\" y=\"24\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#9a3412\" text-anchor=\"middle\">α-KG (5C)</text>\n  </g>\n\n  <!-- Energy release: +NADH +CO2 -->\n  <text x=\"440\" y=\"445\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#059669\">+ NADH + CO2</text>\n\n  <!-- Intermediate 4: Succinyl-CoA (6 o'clock, 4C) -->\n  <g transform=\"translate(360, 395)\">\n    <circle cx=\"20\" cy=\"20\" r=\"28\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n    <text x=\"20\" y=\"24\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"800\" fill=\"#b45309\" text-anchor=\"middle\">Succ-CoA</text>\n  </g>\n\n  <!-- Energy release: +GTP -->\n  <text x=\"260\" y=\"430\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#d97706\">+ GTP (ATP)</text>\n\n  <!-- Intermediate 5: Succinate (8 o'clock, 4C) -->\n  <g transform=\"translate(250, 350)\">\n    <circle cx=\"20\" cy=\"20\" r=\"28\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <text x=\"20\" y=\"24\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#14532d\" text-anchor=\"middle\">Succinate (4C)</text>\n  </g>\n\n  <!-- Energy release: +FADH2 -->\n  <text x=\"180\" y=\"325\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#ca8a04\">+ FADH2 (Cplx II)</text>\n\n  <!-- Intermediate 6: Fumarate (9 o'clock) -->\n  <g transform=\"translate(225, 250)\">\n    <circle cx=\"20\" cy=\"20\" r=\"26\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <text x=\"20\" y=\"24\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"800\" fill=\"#14532d\" text-anchor=\"middle\">Fumarate</text>\n  </g>\n\n  <!-- Intermediate 7: Malate (10 o'clock) -->\n  <g transform=\"translate(250, 160)\">\n    <circle cx=\"20\" cy=\"20\" r=\"26\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <text x=\"20\" y=\"24\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"800\" fill=\"#14532d\" text-anchor=\"middle\">Malate</text>\n  </g>\n\n  <!-- Energy release: +NADH -->\n  <text x=\"200\" y=\"140\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#059669\">+ NADH</text>\n\n  <!-- Intermediate 8: Oxaloacetate (11 o'clock, 4C) -->\n  <g transform=\"translate(310, 120)\">\n    <circle cx=\"20\" cy=\"20\" r=\"28\" fill=\"#ede9fe\" stroke=\"#8b5cf6\" stroke-width=\"2\"/>\n    <text x=\"20\" y=\"24\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#5b21b6\" text-anchor=\"middle\">OAA (4C)</text>\n  </g>\n\n  <!-- Yield Summary Table (Top Right) -->\n  <g transform=\"translate(560, 80)\">\n    <rect width=\"210\" height=\"110\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/>\n    <text x=\"15\" y=\"22\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">NET YIELD (Per Turn):</text>\n    <text x=\"15\" y=\"44\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#059669\">• 3 NADH → 7.5 ATP in ETC</text>\n    <text x=\"15\" y=\"64\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#ca8a04\">• 1 FADH2 → 1.5 ATP in ETC</text>\n    <text x=\"15\" y=\"84\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#d97706\">• 1 GTP = 1 ATP (Substrate)</text>\n    <text x=\"15\" y=\"102\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#0284c7\">Total = 10 ATP / Acetyl-CoA</text>\n  </g>\n</svg>"
  },
  {
    "id": "etc-oxidative-phosphorylation",
    "title": "Electron transport chain and oxidative phosphorylation",
    "category": "Biochemistry and Metabolism",
    "categoryIcon": "⚡",
    "keywords": [
      "electron transport chain",
      "oxidative phosphorylation",
      "chemiosmosis",
      "ATP synthase",
      "Complex I",
      "Complex IV",
      "cytochrome c",
      "proton-motive force"
    ],
    "overview": "The Mitochondrial Electron Transport Chain (ETC) and Oxidative Phosphorylation, conceptualized through Peter Mitchell's chemiosmotic hypothesis (1961), represent the terminal pathway of aerobic cellular respiration. Four multimeric protein complexes (Complexes I–IV) embedded in the inner mitochondrial membrane execute a sequential cascade of exergonic redox transfers, passing electrons from NADH and FADH2 down a redox potential gradient to terminal molecular oxygen (reducing it to H2O). This electron flow is coupled vectorially to proton pumping from the matrix into the intermembrane space, generating a transmembrane electrochemical proton gradient (proton-motive force, Δp). Complex V (FoF1 ATP Synthase) harnesses this potential energy through rotary catalysis to drive the phosphorylation of ADP to ATP.",
    "components": [
      {
        "name": "Complex I (NADH-Ubiquinone Oxidoreductase)",
        "function": "L-shaped 45-subunit complex; oxidizes NADH via FMN and 8 Fe-S centers, reducing Coenzyme Q and pumping 4 H+ across the membrane; inhibited by Rotenone."
      },
      {
        "name": "Complex II (Succinate-Ubiquinone Oxidoreductase)",
        "function": "Oxidizes succinate to fumarate via FAD and Fe-S clusters, reducing Coenzyme Q; pumps ZERO protons across the membrane; inhibited by Malonate."
      },
      {
        "name": "Coenzyme Q (Ubiquinone / CoQ)",
        "function": "Lipid-soluble mobile electron carrier in the membrane core; shuttles 2 electrons and 2 protons between Complexes I/II and Complex III."
      },
      {
        "name": "Complex III (Cytochrome bc1 Complex)",
        "function": "Dimeric complex operating via the Q-cycle; oxidizes ubiquinol, passes electrons to Cytochrome c, and pumps 4 H+ across the membrane; inhibited by Antimycin A."
      },
      {
        "name": "Cytochrome c",
        "function": "Small water-soluble mobile hemeprotein in the intermembrane space; shuttles single electrons from Complex III to Complex IV."
      },
      {
        "name": "Complex IV (Cytochrome c Oxidase)",
        "function": "Contains hemes a/a3 and copper centers CuA/CuB; transfers 4 electrons to reduce O2 to 2 H2O, pumping 2 H+; inhibited by Cyanide (CN-), CO, and Azide."
      },
      {
        "name": "Proton-Motive Force (Δp)",
        "function": "Electrochemical gradient consisting of a membrane electrical potential (ΔΨ ≈ 160–180 mV, matrix negative) and chemical pH gradient (ΔpH ≈ 0.75–1.0 units, matrix alkaline)."
      },
      {
        "name": "Complex V (FoF1 ATP Synthase)",
        "function": "Molecular rotary motor: membrane-embedded Fo proton channel drives rotation of gamma stalk inside stationary (alpha-beta)3 F1 head, synthesizing ATP via Boyer's binding change mechanism."
      }
    ],
    "mechanism": [
      "NADH Oxidation (Complex I): NADH transfers 2 electrons to FMN in Complex I. Electrons travel through Fe-S centers to reduce CoQ to ubiquinol (QH2), driving conformational pumping of 4 H+ into the intermembrane space.",
      "FADH2 Oxidation (Complex II): Succinate transfers electrons to FAD in Complex II, which flow through Fe-S clusters to reduce CoQ; zero protons are pumped.",
      "Q-Cycle & Electron Transfer (Complex III): Ubiquinol (QH2) binds Complex III. Through the bifurcated Q-cycle, electrons pass sequentially to Cytochrome c, pumping 4 H+ per electron pair.",
      "Oxygen Reduction (Complex IV): Reduced Cytochrome c molecules deliver 4 electrons to Complex IV (CuA -> heme a -> heme a3-CuB), reducing one molecule of O2 to 2 H2O and vectorially pumping 2 H+ into the intermembrane space.",
      "Chemiosmotic ATP Synthesis (Complex V): Accumulated protons flow down the electrochemical gradient through the Fo c-ring subunit, driving rotary mechanical rotation of the central gamma stalk. The asymmetric stalk alters the conformation of catalytic beta subunits in the F1 head through Open (O), Loose (L), and Tight (T) states, condensing ADP and Pi into ATP."
    ],
    "keyFacts": [
      "Proton Stoichiometry: Per pair of electrons: NADH drives pumping of 10 H+ (4 by Complex I, 4 by Complex III, 2 by Complex IV); FADH2 drives pumping of 6 H+ (4 by Complex III, 2 by Complex IV).",
      "P/O Ratios: Modern consensus P/O ratios are ~2.5 ATP per NADH and ~1.5 ATP per FADH2, accounting for ~4 H+ required per ATP synthesized (3 H+ for Fo rotation + 1 H+ for phosphate symport).",
      "Peter Mitchell Nobel Prize: Peter Mitchell was awarded the 1978 Nobel Prize in Chemistry for establishing the Chemiosmotic Hypothesis.",
      "Paul Boyer Binding Change Mechanism: Paul Boyer and John Walker received the 1997 Nobel Prize for elucidating rotary catalysis: ATP synthesis does not require energy to form the phosphodiester bond, but to RELEASE bound ATP from the tight beta subunit.",
      "Chemical Uncouplers: 2,4-Dinitrophenol (2,4-DNP) and physiological Thermogenin (UCP1 in brown adipose tissue) dissipate the proton gradient as heat without generating ATP, uncoupling electron transport from phosphorylation."
    ],
    "commonMistakes": [
      "Claiming that Complex II pumps protons; Complex II pumps ZERO protons into the intermembrane space.",
      "Confusing ETC inhibitors (e.g., Cyanide, Rotenone) with Uncouplers (e.g., DNP); inhibitors halt both electron transport and ATP synthesis, while uncouplers accelerate electron transport and oxygen consumption while abolishing ATP synthesis.",
      "Locating Cytochrome c in the mitochondrial matrix; Cytochrome c is a soluble peripheral protein residing in the intermembrane space.",
      "Believing ATP synthase requires energy to synthesize ATP; energy is consumed to drive the conformational release of tightly bound ATP from the enzyme active site."
    ],
    "mcqs": [
      {
        "question": "Which respiratory chain complex does NOT pump protons across the inner mitochondrial membrane into the intermembrane space?",
        "options": [
          "Complex II (Succinate-Ubiquinone Oxidoreductase)",
          "Complex I (NADH-Ubiquinone Oxidoreductase)",
          "Complex III (Cytochrome bc1 Complex)",
          "Complex IV (Cytochrome c Oxidase)"
        ],
        "answerIndex": 0,
        "explanation": "Complex II (Succinate Dehydrogenase) has a free-energy change that is too small (ΔE°' between succinate/fumarate and CoQ is only ~0.03 V) to drive proton translocation, so it pumps zero protons."
      },
      {
        "question": "How many total protons are vectorially pumped into the intermembrane space per pair of electrons transferred from NADH to terminal molecular oxygen (O2)?",
        "options": [
          "10 protons (4 by Complex I, 4 by Complex III, 2 by Complex IV)",
          "6 protons",
          "12 protons",
          "4 protons"
        ],
        "answerIndex": 0,
        "explanation": "Electrons from NADH traverse Complex I (pumps 4 H+), Complex III (pumps 4 H+ via Q-cycle), and Complex IV (pumps 2 H+), yielding a total of 10 protons per electron pair."
      },
      {
        "question": "What is the molecular mechanism of toxicity of Cyanide (CN-) and Carbon Monoxide (CO) on mitochondrial cellular respiration?",
        "options": [
          "They bind tightly to the heme a3-CuB binuclear center of Complex IV, halting electron transfer to oxygen",
          "They dissipate the proton gradient by acting as lipophilic ionophores",
          "They block proton translocation through the Fo channel of ATP synthase",
          "They competitively inhibit NADH binding to Complex I"
        ],
        "answerIndex": 0,
        "explanation": "Cyanide and CO bind with high affinity to the oxidized (Fe3+) and reduced (Fe2+) forms of heme a3 in Complex IV (Cytochrome c Oxidase), respectively, preventing electron transfer to molecular oxygen and halting cellular respiration."
      },
      {
        "question": "According to Paul Boyer's Binding Change Mechanism of ATP Synthase, what is the primary role of the proton-motive force in ATP generation?",
        "options": [
          "Driving the conformational transition of the catalytic beta subunit to release tightly bound ATP",
          "Directly phosphorylating ADP via acid-base catalysis in the Fo pore",
          "Phosphorylating the gamma stalk to break covalent bonds",
          "Ionizing inorganic phosphate into high-energy metaphosphate"
        ],
        "answerIndex": 0,
        "explanation": "FoF1 ATP synthase forms tightly bound ATP at its active site without energetic input; the proton flow through Fo drives rotation of the gamma stalk, which forces the beta subunit from the \"Tight\" to the \"Open\" conformation, releasing the synthesized ATP."
      },
      {
        "question": "What physiological effect occurs when an uncoupling agent such as 2,4-Dinitrophenol (2,4-DNP) is added to actively respiring mitochondria?",
        "options": [
          "Oxygen consumption surges to maximum while ATP synthesis drops to zero, releasing energy as heat",
          "Both oxygen consumption and ATP synthesis halt immediately",
          "The proton-motive force increases to supranormal levels",
          "Complex I reverses and synthesizes NADH from NAD+"
        ],
        "answerIndex": 0,
        "explanation": "2,4-DNP is a lipophilic weak acid that binds protons in the intermembrane space, crosses the lipid bilayer, and releases protons into the matrix, dissipating the proton gradient. Relieved of respiratory back-pressure, electron flow and oxygen consumption surge while ATP synthesis ceases."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Derive Peter Mitchell's proton-motive force (Δp) equation, explaining its electrical and chemical components in intact mitochondria.",
        "answer": "The proton-motive force (Δp) represents the electrochemical potential energy stored across the inner mitochondrial membrane resulting from proton pumping. It is defined mathematically by Mitchell's equation: Δp = ΔΨ - (2.303 RT / F) ΔpH, which at 37°C simplifies to: Δp = ΔΨ - 60 ΔpH (expressed in millivolts, mV). It comprises two distinct thermodynamic components: (1) Electrical membrane potential (ΔΨ): across the inner membrane, ΔΨ is typically -160 to -180 mV (inside negative relative to intermembrane space), accounting for ~75–80% of the total driving force; (2) Chemical proton concentration gradient (ΔpH): the matrix is more alkaline than the intermembrane space by approximately 0.75 to 1.0 pH units (ΔpH = pH_matrix - pH_intermembrane ≈ 0.8), contributing ~50–60 mV. Thus, the total proton-motive force is approximately -220 mV, providing substantial free energy to drive ATP synthesis and transport processes."
      },
      {
        "question": "Detail the two mitochondrial shuttle systems—the Malate-Aspartate Shuttle and the Glycerol-3-Phosphate Shuttle—explaining their ATP yields.",
        "answer": "Cytosolic NADH generated during glycolysis cannot cross the impermeable inner mitochondrial membrane and must transfer its reducing equivalents via shuttles: (1) Malate-Aspartate Shuttle (predominant in liver, kidney, heart): Cytosolic malate dehydrogenase reduces oxaloacetate to malate using NADH. Malate crosses the inner membrane via the malate-alpha-ketoglutarate antiporter. Inside the matrix, mitochondrial malate dehydrogenase re-oxidizes malate to oxaloacetate, reducing matrix NAD+ to NADH. The NADH enters Complex I, yielding ~2.5 ATP per cytosolic NADH (total yield ~30–32 ATP/glucose); (2) Glycerol-3-Phosphate Shuttle (predominant in skeletal muscle and brain): Cytosolic glycerol-3-phosphate dehydrogenase oxidizes NADH, converting DHAP to glycerol-3-phosphate. Membrane-bound mitochondrial glycerol-3-phosphate dehydrogenase re-oxidizes G3P back to DHAP on the outer surface of the inner membrane, transferring electrons directly to FAD to form FADH2, which delivers electrons directly to Coenzyme Q (bypassing Complex I). This yields only ~1.5 ATP per cytosolic NADH (total yield ~30 ATP/glucose), sacrificing energy yield for high catalytic speed."
      }
    ],
    "svg": "<svg viewBox=\"0 0 800 500\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Electron Transport Chain\">\n  <rect width=\"100%\" height=\"100%\" fill=\"var(--bg-surface, #ffffff)\" rx=\"12\"/>\n  <text x=\"30\" y=\"38\" font-family=\"system-ui, sans-serif\" font-size=\"18\" font-weight=\"800\" fill=\"#0f172a\">OXIDATIVE PHOSPHORYLATION &amp; CHEMIOSMOSIS</text>\n  <text x=\"30\" y=\"58\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0d9488\">Complexes I, II, III, IV, Proton Gradient &amp; F0F1 ATP Synthase</text>\n\n  <!-- Intermembrane Space (Top, Pink) -->\n  <rect x=\"30\" y=\"80\" width=\"740\" height=\"90\" fill=\"#fee2e2\" opacity=\"0.6\"/>\n  <text x=\"45\" y=\"105\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">INTERMEMBRANE SPACE (HIGH [H+] / LOW pH 6.8)</text>\n\n  <!-- Inner Mitochondrial Membrane (Middle, Gray/teal) -->\n  <rect x=\"30\" y=\"170\" width=\"740\" height=\"70\" fill=\"#ccfbf1\" stroke=\"#0d9488\" stroke-width=\"2\"/>\n  <text x=\"45\" y=\"210\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#0f766e\">Inner Mitochondrial Membrane</text>\n\n  <!-- Matrix (Bottom, Yellow) -->\n  <rect x=\"30\" y=\"240\" width=\"740\" height=\"230\" fill=\"#fef9c3\" opacity=\"0.4\"/>\n  <text x=\"45\" y=\"270\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#854d0e\">MITOCHONDRIAL MATRIX (LOW [H+] / pH 7.8)</text>\n\n  <!-- Complex I -->\n  <g transform=\"translate(100, 150)\">\n    <rect width=\"70\" height=\"110\" rx=\"8\" fill=\"#3b82f6\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n    <text x=\"35\" y=\"45\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">CPLX I</text>\n    <text x=\"35\" y=\"60\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"700\" fill=\"#eff6ff\" text-anchor=\"middle\">NADH Dehyd</text>\n    <path d=\"M 35,95 L 35,-30\" stroke=\"#dc2626\" stroke-width=\"3\" marker-end=\"url(#rfArrow)\"/>\n    <text x=\"35\" y=\"-35\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"900\" fill=\"#dc2626\" text-anchor=\"middle\">4 H+</text>\n    <text x=\"35\" y=\"125\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#1e40af\" text-anchor=\"middle\">NADH→NAD+</text>\n  </g>\n\n  <!-- Mobile Carrier Q -->\n  <circle cx=\"210\" cy=\"190\" r=\"18\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/>\n  <text x=\"210\" y=\"195\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">Q</text>\n\n  <!-- Complex II -->\n  <g transform=\"translate(200, 235)\">\n    <rect width=\"65\" height=\"50\" rx=\"6\" fill=\"#eab308\" stroke=\"#ca8a04\" stroke-width=\"2\"/>\n    <text x=\"32\" y=\"22\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"900\" fill=\"#713f12\" text-anchor=\"middle\">CPLX II</text>\n    <text x=\"32\" y=\"36\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"700\" fill=\"#713f12\" text-anchor=\"middle\">Succinate DH</text>\n  </g>\n\n  <!-- Complex III -->\n  <g transform=\"translate(300, 150)\">\n    <rect width=\"70\" height=\"110\" rx=\"8\" fill=\"#3b82f6\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n    <text x=\"35\" y=\"45\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">CPLX III</text>\n    <text x=\"35\" y=\"60\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"700\" fill=\"#eff6ff\" text-anchor=\"middle\">Cyt bc1</text>\n    <path d=\"M 35,95 L 35,-30\" stroke=\"#dc2626\" stroke-width=\"3\" marker-end=\"url(#rfArrow)\"/>\n    <text x=\"35\" y=\"-35\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"900\" fill=\"#dc2626\" text-anchor=\"middle\">4 H+</text>\n  </g>\n\n  <!-- Mobile Carrier Cyt c -->\n  <circle cx=\"410\" cy=\"140\" r=\"16\" fill=\"#ec4899\" stroke=\"#db2777\" stroke-width=\"2\"/>\n  <text x=\"410\" y=\"144\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">Cyt c</text>\n\n  <!-- Complex IV -->\n  <g transform=\"translate(460, 150)\">\n    <rect width=\"70\" height=\"110\" rx=\"8\" fill=\"#3b82f6\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n    <text x=\"35\" y=\"45\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">CPLX IV</text>\n    <text x=\"35\" y=\"60\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"700\" fill=\"#eff6ff\" text-anchor=\"middle\">Cyt c Oxidase</text>\n    <path d=\"M 35,95 L 35,-30\" stroke=\"#dc2626\" stroke-width=\"3\" marker-end=\"url(#rfArrow)\"/>\n    <text x=\"35\" y=\"-35\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"900\" fill=\"#dc2626\" text-anchor=\"middle\">2 H+</text>\n    <text x=\"35\" y=\"125\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#1e40af\" text-anchor=\"middle\">1/2 O2→H2O</text>\n  </g>\n\n  <!-- Complex V (ATP Synthase) -->\n  <g transform=\"translate(610, 130)\">\n    <!-- F0 rotor in membrane -->\n    <rect x=\"20\" y=\"40\" width=\"50\" height=\"40\" rx=\"6\" fill=\"#10b981\" stroke=\"#059669\" stroke-width=\"2\"/>\n    <text x=\"45\" y=\"65\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"900\" fill=\"#ffffff\" text-anchor=\"middle\">F0 Rotor</text>\n\n    <!-- Stalk and F1 head in matrix -->\n    <line x1=\"45\" y1=\"80\" x2=\"45\" y2=\"120\" stroke=\"#059669\" stroke-width=\"6\"/>\n    <circle cx=\"45\" cy=\"145\" r=\"35\" fill=\"#34d399\" stroke=\"#059669\" stroke-width=\"3\"/>\n    <text x=\"45\" y=\"142\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"900\" fill=\"#064e3b\" text-anchor=\"middle\">F1 Catalytic</text>\n    <text x=\"45\" y=\"157\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"700\" fill=\"#065f46\" text-anchor=\"middle\">ADP + Pi → ATP</text>\n\n    <!-- Proton flow through synthase -->\n    <path d=\"M 45,0 L 45,35\" stroke=\"#dc2626\" stroke-width=\"4\" marker-end=\"url(#rfArrow)\"/>\n    <text x=\"45\" y=\"-8\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"900\" fill=\"#dc2626\" text-anchor=\"middle\">H+ INFLUX</text>\n  </g>\n</svg>"
  },
  {
    "id": "enzyme-inhibition",
    "title": "Enzyme inhibition: competitive, noncompetitive, and uncompetitive",
    "category": "Biochemistry and Metabolism",
    "categoryIcon": "⚡",
    "keywords": [
      "enzyme inhibition",
      "competitive inhibition",
      "noncompetitive inhibition",
      "uncompetitive inhibition",
      "Lineweaver-Burk",
      "Vmax",
      "Km",
      "Ki"
    ],
    "overview": "Reversible enzyme inhibition comprises three fundamental kinetic mechanisms—competitive, pure noncompetitive, and uncompetitive inhibition—distinguished by how the inhibitor binds free enzyme (E), enzyme-substrate complex (ES), or both. In competitive inhibition, a substrate analog competes for the free active site, raising apparent Km while leaving Vmax unchanged. In pure noncompetitive inhibition, the inhibitor binds an allosteric site on both E and ES with equal affinity, decreasing Vmax while leaving Km unaltered. In uncompetitive inhibition, the inhibitor binds exclusively to the enzyme-substrate complex (ES), decreasing both Vmax and Km by an identical factor, yielding characteristically parallel double-reciprocal Lineweaver-Burk lines.",
    "components": [
      {
        "name": "Competitive Inhibitor",
        "function": "Structural analog of substrate; binds reversibly to the free enzyme active site (E + I <-> EI); can be completely outcompeted by high substrate concentration [S]."
      },
      {
        "name": "Noncompetitive Inhibitor",
        "function": "Allosteric inhibitor; binds an allosteric site on both free enzyme (E) and ES complex with equal affinity (Ki = Ki'); cannot be overcome by high [S]."
      },
      {
        "name": "Uncompetitive Inhibitor",
        "function": "Binds exclusively to the enzyme-substrate complex (ES + I <-> ESI) after substrate binding induces a conformational change; rare in single-substrate enzymes."
      },
      {
        "name": "Apparent Michaelis Constant (Km')",
        "function": "Measures apparent substrate concentration at half-maximal velocity; increases in competitive (Km' = αKm), unchanged in noncompetitive, decreases in uncompetitive."
      },
      {
        "name": "Apparent Maximum Velocity (Vmax')",
        "function": "Reflects maximal catalytic capacity at saturation; unchanged in competitive, decreases in noncompetitive (Vmax' = Vmax / α), decreases in uncompetitive."
      },
      {
        "name": "Inhibition Constant (Ki)",
        "function": "Dissociation constant of the inhibitor from the enzyme: Ki = [E][I] / [EI]; lower Ki denotes a more potent inhibitor."
      },
      {
        "name": "Lineweaver-Burk Diagnostic Plot",
        "function": "Double reciprocal plot (1/v0 vs 1/[S]): competitive lines intersect at the y-axis; noncompetitive lines intersect at the x-axis; uncompetitive lines are strictly parallel."
      }
    ],
    "mechanism": [
      "Competitive Mechanism: Inhibitor binds free enzyme active site (forming EI). At saturating substrate concentrations ([S] -> infinity), substrate outcompetes the inhibitor, reaching the normal maximum velocity Vmax; however, a higher [S] is needed to reach half-maximal velocity, increasing apparent Km.",
      "Noncompetitive Mechanism: Inhibitor binds allosterically to both E and ES with equal dissociation constants (Ki = Ki'). Catalytic efficiency is reduced regardless of substrate saturation, decreasing Vmax; because substrate binding is not hindered, Km remains unchanged.",
      "Uncompetitive Mechanism: Substrate binding creates an allosteric pocket that allows the uncompetitive inhibitor to bind the ES complex (forming dead-end ESI). Le Chatelier's principle pulls the E + S <-> ES equilibrium toward ES, artificially increasing apparent affinity (lowering Km); simultaneously, catalytic turnover is crippled, lowering Vmax by the exact same ratio.",
      "Mixed Inhibition Mechanism: Inhibitor binds both E and ES with unequal affinities (Ki ≠ Ki'); Lineweaver-Burk plots intersect above or below the negative x-axis.",
      "Lineweaver-Burk Intersection Geometry: Competitive lines intersect ON the y-axis (identical 1/Vmax); Noncompetitive lines intersect ON the negative x-axis (identical -1/Km); Uncompetitive lines do not intersect (strictly parallel slopes)."
    ],
    "keyFacts": [
      "Diagnostic Summary Table: Competitive: Vmax unchanged, Km increases; Noncompetitive: Vmax decreases, Km unchanged; Uncompetitive: Vmax decreases, Km decreases.",
      "Clinical Competitive Inhibitors: Statins (Atorvastatin) competitively inhibit HMG-CoA reductase; Methotrexate competitively inhibits dihydrofolate reductase (DHFR); Captopril competitively inhibits ACE.",
      "Clinical Uncompetitive Inhibitors: Lithium inhibits inositol monophosphatase in bipolar disorder treatment; Glyphosate (Roundup) uncompetitively inhibits EPSP synthase in plants.",
      "Slope of Lineweaver-Burk Plot: Slope = Km / Vmax. In competitive inhibition, the slope increases; in uncompetitive inhibition, both Km and Vmax decrease equally, keeping the slope constant (parallel lines).",
      "Irreversible Inhibition Difference: Irreversible inhibitors (suicide inhibitors like Aspirin, Penicillin, Organophosphates) form covalent bonds with active-site residues, permanently destroying functional enzyme molecules."
    ],
    "commonMistakes": [
      "Believing noncompetitive inhibition can be overcome by adding more substrate; high [S] CANNOT overcome noncompetitive inhibition because the inhibitor binds an allosteric site.",
      "Claiming uncompetitive inhibitors bind free enzyme; uncompetitive inhibitors bind EXCLUSIVELY to the pre-formed enzyme-substrate (ES) complex.",
      "Stating that competitive inhibition decreases Km; competitive inhibition INCREASES apparent Km (meaning lower apparent substrate affinity).",
      "Confusing pure noncompetitive inhibition (Ki = Ki', lines intersect on x-axis) with mixed inhibition (Ki ≠ Ki', lines intersect off the axis)."
    ],
    "mcqs": [
      {
        "question": "In a Lineweaver-Burk double reciprocal plot, what graphical feature uniquely identifies pure UNCOMPETITIVE enzyme inhibition?",
        "options": [
          "A series of strictly parallel lines with identical slopes (Km / Vmax) shifted upward and to the left",
          "Lines intersecting precisely at the y-axis (1/Vmax)",
          "Lines intersecting precisely at the negative x-axis (-1/Km)",
          "Lines intersecting in the upper-left quadrant above the x-axis"
        ],
        "answerIndex": 0,
        "explanation": "In uncompetitive inhibition, both Vmax and Km are decreased by the exact same factor (α'). Because the slope of the Lineweaver-Burk plot is Km / Vmax, the slope remains unchanged, resulting in parallel lines."
      },
      {
        "question": "How do the apparent kinetic parameters Vmax and Km change in the presence of a classical reversible COMPETITIVE inhibitor?",
        "options": [
          "Vmax remains unchanged, and apparent Km increases",
          "Vmax decreases, and apparent Km remains unchanged",
          "Both Vmax and apparent Km decrease equally",
          "Both Vmax and apparent Km increase"
        ],
        "answerIndex": 0,
        "explanation": "In competitive inhibition, high substrate concentrations displace the inhibitor, so the original Vmax can still be attained. However, more substrate is required to achieve half-maximal velocity, increasing apparent Km."
      },
      {
        "question": "Which of the following pharmacological agents functions as a competitive inhibitor of HMG-CoA reductase in cholesterol biosynthesis?",
        "options": [
          "Atorvastatin (Lipitor)",
          "Aspirin",
          "Penicillin G",
          "Diisopropylfluorophosphate (DFP)"
        ],
        "answerIndex": 0,
        "explanation": "Statins (such as Atorvastatin) contain a structural motif mimicking the HMG intermediate, competitively binding to the active site of HMG-CoA reductase to inhibit de novo cholesterol synthesis."
      },
      {
        "question": "Under what binding condition does pure NONCOMPETITIVE inhibition occur?",
        "options": [
          "The inhibitor binds to an allosteric site on both the free enzyme (E) and the enzyme-substrate complex (ES) with equal affinity (Ki = Ki')",
          "The inhibitor binds exclusively to the free enzyme active site",
          "The inhibitor binds covalently to an active-site serine residue",
          "The inhibitor binds only when substrate concentration is zero"
        ],
        "answerIndex": 0,
        "explanation": "Pure noncompetitive inhibition requires the inhibitor to bind an allosteric regulatory site with identical dissociation constants for both the free enzyme (E) and the enzyme-substrate complex (ES), leaving Km unchanged."
      },
      {
        "question": "Why does an uncompetitive inhibitor cause an apparent INCREASE in substrate affinity (manifested as a lower apparent Km)?",
        "options": [
          "Binding of the inhibitor to the ES complex removes ES from equilibrium, shifting E + S <-> ES toward ES via Le Chatelier's principle",
          "The inhibitor chemically alters the substrate into a higher-affinity isomer",
          "The inhibitor increases the dielectric constant of the solvent",
          "The inhibitor donates a proton to the active site"
        ],
        "answerIndex": 0,
        "explanation": "Because the uncompetitive inhibitor binds exclusively to ES to form dead-end ESI, it depletes free ES. By Le Chatelier's principle, this pulls the equilibrium toward ES formation, appearing as higher apparent substrate affinity (lower Km)."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Derive the modified Michaelis-Menten equations for competitive versus uncompetitive enzyme inhibition, defining the modifier term alpha (α).",
        "answer": "In the presence of a reversible inhibitor, the modifier terms are defined as: α = 1 + [I] / Ki (for binding to free enzyme E) and α' = 1 + [I] / Ki' (for binding to ES complex). For Competitive Inhibition: The inhibitor binds only E, so α > 1 and α' = 1. The equation becomes: v0 = (Vmax [S]) / (α Km + [S]). Here, Vmax_app = Vmax (unchanged) and Km_app = α Km (increased). In the double-reciprocal form: 1/v0 = (α Km / Vmax) (1/[S]) + 1/Vmax; when 1/[S] = 0, 1/v0 = 1/Vmax (identical y-intercept). For Uncompetitive Inhibition: The inhibitor binds only ES, so α = 1 and α' > 1. The equation becomes: v0 = ((Vmax / α') [S]) / ((Km / α') + [S]). Here, Vmax_app = Vmax / α' (decreased) and Km_app = Km / α' (decreased). In double-reciprocal form: 1/v0 = (Km / Vmax) (1/[S]) + α' / Vmax; because the slope (Km / Vmax) is independent of α', the lines are strictly parallel."
      },
      {
        "question": "How do you distinguish between reversible noncompetitive inhibition and irreversible \"suicide\" inhibition experimentally in the laboratory?",
        "answer": "To distinguish between them: (1) Dialysis / Gel Filtration: The enzyme-inhibitor mixture is subjected to extensive dialysis against buffer or passed through a desalting column. If inhibition is reversible (noncompetitive), the inhibitor dissociates into the large buffer volume, and 100% of enzymatic activity is restored. If inhibition is irreversible (covalent suicide inactivation), the covalent bond persists and zero activity is restored; (2) Dilution Assay: The enzyme-inhibitor complex is diluted 100- to 1,000-fold into assay buffer containing substrate. Reversible inhibitors rapidly dissociate, and velocity increases toward normal; irreversible inhibitors remain inactive; (3) Time-Dependency: Irreversible inhibition exhibits progressive, time-dependent loss of activity following pseudo-first-order kinetics, whereas reversible inhibition reaches equilibrium almost instantaneously."
      }
    ],
    "svg": "<svg viewBox=\"0 0 800 500\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Enzyme Inhibition Kinetics\">\n  <rect width=\"100%\" height=\"100%\" fill=\"var(--bg-surface, #ffffff)\" rx=\"12\"/>\n  <text x=\"30\" y=\"38\" font-family=\"system-ui, sans-serif\" font-size=\"18\" font-weight=\"800\" fill=\"#0f172a\">ENZYME INHIBITION KINETICS: COMPETITIVE VS NONCOMPETITIVE</text>\n  <text x=\"30\" y=\"58\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0d9488\">Active Site Competition (Km Shifts) vs Allosteric Noncompetitive Inhibition (Vmax Shifts)</text>\n\n  <!-- Left: Competitive Inhibition -->\n  <g transform=\"translate(40, 90)\">\n    <rect width=\"340\" height=\"380\" rx=\"10\" fill=\"#f8fafc\" stroke=\"#3b82f6\" stroke-width=\"2\"/>\n    <rect x=\"0\" y=\"0\" width=\"340\" height=\"32\" rx=\"8\" fill=\"#2563eb\"/>\n    <text x=\"170\" y=\"21\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">A. COMPETITIVE INHIBITION</text>\n\n    <!-- Structural cartoon -->\n    <path d=\"M 60,65 L 120,65 L 120,115 L 60,115 L 60,95 L 80,95 L 80,80 L 60,80 Z\" fill=\"#93c5fd\" stroke=\"#1d4ed8\"/>\n    <!-- Substrate (Green) -->\n    <rect x=\"135\" y=\"65\" width=\"25\" height=\"15\" fill=\"#10b981\"/>\n    <text x=\"147\" y=\"76\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">S</text>\n    <!-- Inhibitor (Red, same shape) -->\n    <rect x=\"135\" y=\"90\" width=\"25\" height=\"15\" fill=\"#ef4444\"/>\n    <text x=\"147\" y=\"101\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">I</text>\n    <text x=\"235\" y=\"85\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#1e40af\">Competes for Active Site</text>\n\n    <!-- Lineweaver-Burk Plot -->\n    <g transform=\"translate(140, 240)\">\n      <!-- Axes -->\n      <line x1=\"-100\" y1=\"0\" x2=\"160\" y2=\"0\" stroke=\"#64748b\" stroke-width=\"2\"/>\n      <line x1=\"0\" y1=\"80\" x2=\"0\" y2=\"-100\" stroke=\"#64748b\" stroke-width=\"2\"/>\n      <text x=\"165\" y=\"4\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#64748b\">1/[S]</text>\n      <text x=\"4\" y=\"-105\" font-family=\"system-ui, sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#64748b\">1/v</text>\n\n      <!-- Uninhibited Line (Blue) -->\n      <line x1=\"-80\" y1=\"40\" x2=\"120\" y2=\"-60\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n      <!-- Inhibited Line (Red) - Shares SAME y-intercept! -->\n      <line x1=\"-40\" y1=\"40\" x2=\"120\" y2=\"-80\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n      <circle cx=\"0\" cy=\"-20\" r=\"5\" fill=\"#f59e0b\"/>\n      <text x=\"10\" y=\"-20\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"800\" fill=\"#b45309\">Same Y-intercept (1/Vmax)</text>\n    </g>\n\n    <text x=\"170\" y=\"340\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#1d4ed8\" text-anchor=\"middle\">• Vmax: UNCHANGED</text>\n    <text x=\"170\" y=\"360\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#dc2626\" text-anchor=\"middle\">• Km: INCREASES (Affinity appears lower)</text>\n  </g>\n\n  <!-- Right: Noncompetitive Inhibition -->\n  <g transform=\"translate(420, 90)\">\n    <rect width=\"340\" height=\"380\" rx=\"10\" fill=\"#f8fafc\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n    <rect x=\"0\" y=\"0\" width=\"340\" height=\"32\" rx=\"8\" fill=\"#d97706\"/>\n    <text x=\"170\" y=\"21\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">B. NONCOMPETITIVE INHIBITION</text>\n\n    <!-- Structural cartoon with allosteric site -->\n    <path d=\"M 60,65 L 120,65 L 120,115 L 60,115 L 60,95 L 80,95 L 80,80 L 60,80 Z\" fill=\"#fde68a\" stroke=\"#d97706\"/>\n    <!-- Allosteric inhibitor bound on back -->\n    <circle cx=\"120\" cy=\"115\" r=\"9\" fill=\"#dc2626\"/>\n    <text x=\"120\" y=\"118\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"800\" fill=\"#ffffff\" text-anchor=\"middle\">I</text>\n    <text x=\"235\" y=\"85\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#92400e\">Binds Allosteric Pocket</text>\n\n    <!-- Lineweaver-Burk Plot -->\n    <g transform=\"translate(140, 240)\">\n      <line x1=\"-100\" y1=\"0\" x2=\"160\" y2=\"0\" stroke=\"#64748b\" stroke-width=\"2\"/>\n      <line x1=\"0\" y1=\"80\" x2=\"0\" y2=\"-100\" stroke=\"#64748b\" stroke-width=\"2\"/>\n\n      <!-- Uninhibited Line (Blue) -->\n      <line x1=\"-60\" y1=\"30\" x2=\"120\" y2=\"-60\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n      <!-- Inhibited Line (Red) - Shares SAME x-intercept! -->\n      <line x1=\"-60\" y1=\"60\" x2=\"120\" y2=\"-90\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n      <circle cx=\"-60\" cy=\"0\" r=\"5\" fill=\"#f59e0b\"/>\n      <text x=\"-60\" y=\"-12\" font-family=\"system-ui, sans-serif\" font-size=\"8\" font-weight=\"800\" fill=\"#b45309\" text-anchor=\"middle\">Same X-intercept (-1/Km)</text>\n    </g>\n\n    <text x=\"170\" y=\"340\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#dc2626\" text-anchor=\"middle\">• Vmax: DECREASES (Catalytic turnover halted)</text>\n    <text x=\"170\" y=\"360\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#1d4ed8\" text-anchor=\"middle\">• Km: UNCHANGED (Substrate binding unaffected)</text>\n  </g>\n</svg>"
  },
  {
    "id": "michaelis-menten-kinetics",
    "title": "Michaelis-Menten enzyme kinetics",
    "category": "Biochemistry and Metabolism",
    "categoryIcon": "⚡",
    "keywords": [
      "Michaelis-Menten",
      "enzyme kinetics",
      "Vmax",
      "Km",
      "kcat",
      "catalytic efficiency",
      "Lineweaver-Burk",
      "steady-state assumption"
    ],
    "overview": "Michaelis-Menten kinetics, formulated by Leonor Michaelis and Maud Menten in 1913 and extended by G.E. Briggs and J.B.S. Haldane in 1925, provides the foundational mathematical framework for understanding enzyme catalytic rates. The model describes the hyperbolic relationship between initial reaction velocity (v0) and substrate concentration ([S]) under the steady-state assumption (d[ES]/dt = 0). The fundamental equation v0 = (Vmax [S]) / (Km + [S]) defines two critical kinetic constants: Vmax, the maximum velocity attained when the enzyme is completely saturated with substrate, and Km (the Michaelis constant), the substrate concentration at which the reaction velocity reaches exactly half of Vmax.",
    "components": [
      {
        "name": "Initial Velocity (v0)",
        "function": "Reaction rate measured during the initial linear phase (<5% substrate consumption) before product accumulation, back-reaction, or enzyme inactivation occurs."
      },
      {
        "name": "Substrate Concentration ([S])",
        "function": "Independent variable; in standard assays, [S] is present in vast molar excess over total enzyme concentration ([S] >> [E]t)."
      },
      {
        "name": "Maximum Velocity (Vmax)",
        "function": "Theoretical asymptotic velocity attained when 100% of enzyme active sites are saturated with substrate: Vmax = kcat × [E]t."
      },
      {
        "name": "Michaelis Constant (Km)",
        "function": "Intrinsic constant defined as (k-1 + k2) / k1; numerically equal to the substrate concentration at which v0 = 1/2 Vmax; inverse indicator of affinity when k2 << k-1."
      },
      {
        "name": "Turnover Number (kcat)",
        "function": "First-order rate constant of the catalytic step: kcat = Vmax / [E]t (units: s^-1); represents the number of substrate molecules converted to product per active site per second."
      },
      {
        "name": "Catalytic Efficiency (kcat / Km)",
        "function": "Second-order rate constant (units: M^-1 s^-1) measuring enzyme specificity and performance at low physiological substrate concentrations; upper diffusion limit is ~10^8–10^9 M^-1 s^-1."
      },
      {
        "name": "Lineweaver-Burk Double Reciprocal Plot",
        "function": "Linear transformation (1/v0 = (Km/Vmax)(1/[S]) + 1/Vmax); y-intercept = 1/Vmax, x-intercept = -1/Km, and slope = Km/Vmax."
      }
    ],
    "mechanism": [
      "Enzyme-Substrate Complex Formation: Free enzyme (E) and substrate (S) collide reversibly with association rate constant k1 and dissociation rate constant k-1 to form the ES complex.",
      "Catalytic Conversion: The ES complex converts substrate into product and releases free enzyme with catalytic rate constant k2 (or kcat).",
      "Briggs-Haldane Steady-State Assumption: Rapidly after initiation, the rate of ES formation equals the rate of ES breakdown: k1[E][S] = (k-1 + k2)[ES], maintaining [ES] constant (d[ES]/dt = 0).",
      "Hyperbolic Velocity Derivation: Substituting total enzyme [E]t = [E] + [ES] into the steady-state rate equation yields the classic Michaelis-Menten hyperbolic function: v0 = (Vmax [S]) / (Km + [S]).",
      "Linear Transformation: Taking the reciprocal of both sides yields the Lineweaver-Burk equation (1/v0 = (Km/Vmax)(1/[S]) + 1/Vmax), allowing graphical determination of Vmax and Km from linear regression."
    ],
    "keyFacts": [
      "Briggs-Haldane versus Michaelis-Menten: Michaelis and Menten originally assumed rapid equilibrium (k2 << k-1, so Km ≈ Kd); Briggs and Haldane generalized this to the steady-state model: Km = (k-1 + k2) / k1.",
      "Two Kinetic Limits: When [S] << Km, kinetics are FIRST-ORDER: v0 ≈ (Vmax / Km) [S]; when [S] >> Km, kinetics are ZERO-ORDER (saturated): v0 ≈ Vmax.",
      "Catalytically Perfect Enzymes: Enzymes operating near the aqueous diffusion-controlled limit (kcat/Km ≈ 10^8 to 10^9 M^-1 s^-1) include Triose Phosphate Isomerase, Carbonic Anhydrase, and Catalase.",
      "Alternative Linear Transformations: Eadie-Hofstee plot (v0 vs v0/[S]) and Hanes-Woolf plot ([S]/v0 vs [S]) distribute experimental errors more evenly than the Lineweaver-Burk double reciprocal plot.",
      "Hill Equation for Allosteric Enzymes: Multimeric allosteric enzymes (e.g. Aspartate Transcarbamoylase, Phosphofructokinase-1) do not obey hyperbolic Michaelis-Menten kinetics; they exhibit sigmoidal curves described by the Hill equation with Hill coefficient nH > 1."
    ],
    "commonMistakes": [
      "Defining Km as \"half of Vmax\"; Km is the SUBSTRATE CONCENTRATION at which velocity is half of Vmax.",
      "Assuming Km depends on enzyme concentration; Km is an intrinsic biochemical property independent of [E]t (Vmax changes with [E]t, but Km does not).",
      "Equating Km directly to dissociation constant Kd under all conditions; Km equals Kd only when k2 is negligible compared to k-1 (rapid equilibrium assumption).",
      "Relying solely on Lineweaver-Burk plots for experimental data without weighting errors; low [S] values have disproportionately large reciprocals (1/[S]), skewing linear fits."
    ],
    "mcqs": [
      {
        "question": "What is the precise biochemical definition of the Michaelis constant (Km)?",
        "options": [
          "The substrate concentration at which the initial reaction velocity reaches exactly half of Vmax",
          "Half of the maximum velocity (0.5 × Vmax)",
          "The rate constant of product formation (kcat)",
          "The total concentration of enzyme active sites"
        ],
        "answerIndex": 0,
        "explanation": "Km has units of concentration (M, mM, or μM) and is defined as the specific substrate concentration required for the enzyme to achieve half of its maximum velocity (v0 = 0.5 Vmax)."
      },
      {
        "question": "What is the catalytic efficiency of an enzyme that has a turnover number (kcat) of 5,000 s^-1 and a Michaelis constant (Km) of 2.5 × 10^-4 M?",
        "options": [
          "2.0 × 10^7 M^-1 s^-1",
          "1.25 × 10^7 M^-1 s^-1",
          "2.0 × 10^6 M^-1 s^-1",
          "5.0 × 10^4 M^-1 s^-1"
        ],
        "answerIndex": 0,
        "explanation": "Catalytic efficiency = kcat / Km = 5,000 s^-1 / (2.5 × 10^-4 M) = 2.0 × 10^7 M^-1 s^-1."
      },
      {
        "question": "Under what experimental condition does an enzyme-catalyzed reaction follow pseudo-FIRST-ORDER kinetics with respect to substrate?",
        "options": [
          "When substrate concentration is vastly lower than Km ([S] ≪ Km)",
          "When substrate concentration is vastly higher than Km ([S] ≫ Km)",
          "When substrate concentration equals Km ([S] = Km)",
          "When the enzyme is completely saturated with inhibitor"
        ],
        "answerIndex": 0,
        "explanation": "When [S] ≪ Km, the denominator of the Michaelis-Menten equation (Km + [S]) simplifies to Km. The equation reduces to v0 ≈ (Vmax / Km) [S], where velocity is directly proportional to [S] (first-order)."
      },
      {
        "question": "What is the theoretical upper limit for the catalytic efficiency (kcat / Km) of an enzyme in aqueous solution, defined by the rate of physical diffusion?",
        "options": [
          "10^8 to 10^9 M^-1 s^-1",
          "10^5 to 10^6 M^-1 s^-1",
          "10^12 to 10^14 M^-1 s^-1",
          "10^2 to 10^3 M^-1 s^-1"
        ],
        "answerIndex": 0,
        "explanation": "The maximum possible rate at which an enzyme and substrate can collide in aqueous solution is dictated by diffusion, setting an upper physical limit of ~10^8 to 10^9 M^-1 s^-1. Enzymes achieving this (e.g. catalase) are termed \"catalytically perfect\"."
      },
      {
        "question": "In a Lineweaver-Burk double reciprocal plot, what kinetic parameter is represented by the point of intersection on the negative x-axis?",
        "options": [
          "-1 / Km",
          "1 / Vmax",
          "Km / Vmax",
          "-Km"
        ],
        "answerIndex": 0,
        "explanation": "In the Lineweaver-Burk equation (1/v0 = (Km/Vmax)(1/[S]) + 1/Vmax), setting 1/v0 = 0 yields: 0 = (Km/Vmax)(1/[S]) + 1/Vmax => 1/[S] = -1/Km. Thus, the x-intercept is -1/Km."
      }
    ],
    "vivaQuestions": [
      {
        "question": "Derive the Michaelis-Menten equation from the Briggs-Haldane steady-state assumption (d[ES]/dt = 0), explicitly stating all underlying assumptions.",
        "answer": "Consider the reaction scheme: E + S <==> ES (with k1 forward, k-1 reverse) and ES --> E + P (with k2 catalytic). Assumptions: (1) [S] >> [E]t so free [S] ≈ total [S]; (2) Initial rate conditions: [P] ≈ 0, so reverse reaction E + P -> ES is negligible; (3) Steady-state assumption: [ES] forms and breaks down at equal rates: d[ES]/dt = k1 [E][S] - (k-1 + k2)[ES] = 0. Rearranging: [ES] = k1 [E][S] / (k-1 + k2). Define the Michaelis constant Km = (k-1 + k2) / k1, so [ES] = [E][S] / Km. Total enzyme is conserved: [E]t = [E] + [ES] => [E] = [E]t - [ES]. Substituting [E]: [ES] = ([E]t - [ES])[S] / Km. Multiplying by Km: [ES] Km = [E]t [S] - [ES][S] => [ES](Km + [S]) = [E]t [S] => [ES] = [E]t [S] / (Km + [S]). Because reaction velocity is v0 = k2 [ES], multiplying by k2 yields: v0 = k2 [E]t [S] / (Km + [S]). Defining maximum velocity Vmax = k2 [E]t yields the final equation: v0 = (Vmax [S]) / (Km + [S])."
      },
      {
        "question": "Why do allosteric enzymes (such as ATCase or Phosphofructokinase-1) fail to obey hyperbolic Michaelis-Menten kinetics, and how is cooperativity quantified?",
        "answer": "Michaelis-Menten kinetics assumes a single independent catalytic active site with constant substrate affinity. Allosteric enzymes possess multiple catalytic subunits and exhibit cooperative interactions between active sites. Binding of substrate to one subunit induces a concerted (Monod-Wyman-Changeux / MWC) or sequential (Koshland-Némethy-Filmer / KNF) conformational shift from a low-affinity Tense (T) state to a high-affinity Relaxed (R) state across all subunits. This produces a sigmoidal (S-shaped) velocity curve rather than a rectangular hyperbola. Cooperativity is quantified using the Hill equation: v0 = (Vmax [S]^nH) / (K0.5^nH + [S]^nH), where nH is the Hill coefficient. If nH = 1, there is no cooperativity (hyperbolic); if nH > 1, positive cooperativity occurs (substrate binding promotes further binding); if nH < 1, negative cooperativity occurs. Sigmoidal kinetics allows allosteric enzymes to act as sensitive metabolic switches, responding sharply to small fluctuations in substrate concentration around physiological thresholds."
      }
    ],
    "svg": "<svg viewBox=\"0 0 900 560\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Michaelis-Menten Enzyme Saturation Kinetics and Lineweaver-Burk Transformation\">\n  <defs>\n    <linearGradient id=\"curveGlow\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\">\n      <stop offset=\"0%\" stop-color=\"#38bdf8\"/>\n      <stop offset=\"100%\" stop-color=\"#0284c7\"/>\n    </linearGradient>\n    <marker id=\"axisArrow\" viewBox=\"0 0 10 10\" refX=\"5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 0 L 10 5 L 0 10 z\" fill=\"#94a3b8\"/>\n    </marker>\n    <marker id=\"insetArrow\" viewBox=\"0 0 10 10\" refX=\"5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 0 L 10 5 L 0 10 z\" fill=\"#64748b\"/>\n    </marker>\n  </defs>\n\n  <rect x=\"0\" y=\"0\" width=\"900\" height=\"560\" rx=\"16\" fill=\"#0b1120\"/>\n\n  <!-- Panel 1: Michaelis-Menten Saturation Curve (Left: v0 vs [S]) -->\n  <rect x=\"30\" y=\"25\" width=\"530\" height=\"510\" rx=\"10\" fill=\"#111827\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n  <text x=\"295\" y=\"55\" fill=\"#38bdf8\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">Michaelis-Menten Hyperbolic Saturation Curve</text>\n  <text x=\"295\" y=\"75\" fill=\"#94a3b8\" font-size=\"12\" text-anchor=\"middle\">v₀ = (Vₘₐₓ · [S]) / (Kₘ + [S])</text>\n\n  <!-- Main Axes -->\n  <line x1=\"90\" y1=\"440\" x2=\"520\" y2=\"440\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#axisArrow)\"/> <!-- X Axis -->\n  <line x1=\"90\" y1=\"440\" x2=\"90\" y2=\"100\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#axisArrow)\"/> <!-- Y Axis -->\n\n  <text x=\"510\" y=\"470\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"end\">Substrate Concentration [S] (mM)</text>\n  <text x=\"75\" y=\"105\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"end\" transform=\"rotate(-90,75,105)\">Initial Velocity v₀ (μmol/min)</text>\n  <text x=\"80\" y=\"455\" fill=\"#64748b\" font-size=\"11\">0</text>\n\n  <!-- Asymptote Line for Vmax -->\n  <line x1=\"90\" y1=\"160\" x2=\"510\" y2=\"160\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-dasharray=\"6,4\"/>\n  <circle cx=\"90\" cy=\"160\" r=\"4\" fill=\"#ef4444\"/>\n  <text x=\"80\" y=\"165\" fill=\"#ef4444\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"end\">Vₘₐₓ</text>\n  <text x=\"500\" y=\"152\" fill=\"#ef4444\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"end\">Theoretical Maximum Velocity (Vₘₐₓ)</text>\n\n  <!-- 1/2 Vmax Line -->\n  <line x1=\"90\" y1=\"300\" x2=\"225\" y2=\"300\" stroke=\"#f59e0b\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>\n  <circle cx=\"90\" cy=\"300\" r=\"4\" fill=\"#f59e0b\"/>\n  <text x=\"80\" y=\"304\" fill=\"#f59e0b\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"end\">½ Vₘₐₓ</text>\n\n  <!-- Km Drop-down Line -->\n  <line x1=\"225\" y1=\"300\" x2=\"225\" y2=\"440\" stroke=\"#f59e0b\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>\n  <circle cx=\"225\" cy=\"300\" r=\"6\" fill=\"#f59e0b\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <circle cx=\"225\" cy=\"440\" r=\"4\" fill=\"#f59e0b\"/>\n  <text x=\"225\" y=\"460\" fill=\"#f59e0b\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\">Kₘ</text>\n  <text x=\"235\" y=\"320\" fill=\"#f59e0b\" font-size=\"10\" font-weight=\"bold\">(Kₘ, ½ Vₘₐₓ)</text>\n\n  <!-- Hyperbolic Saturation Curve: y = 440 - (280 * x / (135 + x)) -->\n  <!-- at x=0 -> 440; at x=135 (Km) -> 440 - 140 = 300; at x=400 -> 440 - 209 = 231 -->\n  <path d=\"M 90 440 Q 150 360, 225 300 T 360 215 T 500 178\" fill=\"none\" stroke=\"url(#curveGlow)\" stroke-width=\"4\"/>\n\n  <!-- Kinetic Regimes Callout Boxes -->\n  <rect x=\"110\" y=\"375\" width=\"105\" height=\"50\" rx=\"4\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1\"/>\n  <text x=\"115\" y=\"392\" fill=\"#38bdf8\" font-size=\"10\" font-weight=\"bold\">First-Order Regime</text>\n  <text x=\"115\" y=\"407\" fill=\"#94a3b8\" font-size=\"9\">[S] ≪ Kₘ</text>\n  <text x=\"115\" y=\"419\" fill=\"#cbd5e1\" font-size=\"9\">v₀ ≈ (Vₘₐₓ/Kₘ)·[S]</text>\n\n  <rect x=\"360\" y=\"190\" width=\"135\" height=\"50\" rx=\"4\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"1\"/>\n  <text x=\"365\" y=\"207\" fill=\"#10b981\" font-size=\"10\" font-weight=\"bold\">Zero-Order Regime</text>\n  <text x=\"365\" y=\"222\" fill=\"#94a3b8\" font-size=\"9\">[S] ≫ Kₘ (Enzyme Saturated)</text>\n  <text x=\"365\" y=\"234\" fill=\"#cbd5e1\" font-size=\"9\">v₀ ≈ Vₘₐₓ (Independent of [S])</text>\n\n  <!-- Explanatory Strip -->\n  <rect x=\"45\" y=\"480\" width=\"500\" height=\"40\" rx=\"6\" fill=\"#1e293b\" stroke=\"#334155\"/>\n  <text x=\"55\" y=\"497\" fill=\"#cbd5e1\" font-size=\"10\">• Kₘ is the substrate concentration at which reaction rate is exactly half of Vₘₐₓ.</text>\n  <text x=\"55\" y=\"512\" fill=\"#94a3b8\" font-size=\"10\">• Lower Kₘ reflects higher substrate affinity (assuming k₋₁ ≫ k₂ in Briggs-Haldane).</text>\n\n  <!-- Panel 2: Lineweaver-Burk Double Reciprocal Plot (Right) -->\n  <rect x=\"580\" y=\"25\" width=\"290\" height=\"510\" rx=\"10\" fill=\"#111827\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n  <text x=\"725\" y=\"55\" fill=\"#a78bfa\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">Lineweaver-Burk Double Reciprocal</text>\n  <text x=\"725\" y=\"75\" fill=\"#94a3b8\" font-size=\"11\" text-anchor=\"middle\">1/v₀ = (Kₘ/Vₘₐₓ) · (1/[S]) + 1/Vₘₐₓ</text>\n\n  <!-- LB Axes -->\n  <line x1=\"600\" y1=\"380\" x2=\"850\" y2=\"380\" stroke=\"#64748b\" stroke-width=\"1.5\" marker-end=\"url(#insetArrow)\"/> <!-- X: 1/[S] -->\n  <line x1=\"680\" y1=\"450\" x2=\"680\" y2=\"110\" stroke=\"#64748b\" stroke-width=\"1.5\" marker-end=\"url(#insetArrow)\"/> <!-- Y: 1/v0 -->\n\n  <text x=\"850\" y=\"405\" fill=\"#94a3b8\" font-size=\"10\" text-anchor=\"end\">1/[S]</text>\n  <text x=\"670\" y=\"115\" fill=\"#94a3b8\" font-size=\"10\" text-anchor=\"end\">1/v₀</text>\n  <text x=\"685\" y=\"395\" fill=\"#64748b\" font-size=\"10\">0</text>\n\n  <!-- Linear Plot Line: y = mx + c -->\n  <line x1=\"620\" y1=\"430\" x2=\"840\" y2=\"150\" stroke=\"#a78bfa\" stroke-width=\"2.5\"/>\n\n  <!-- Y-Intercept: 1/Vmax -->\n  <circle cx=\"680\" cy=\"354\" r=\"5\" fill=\"#ef4444\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n  <text x=\"695\" y=\"358\" fill=\"#ef4444\" font-size=\"11\" font-weight=\"bold\">y-int = 1/Vₘₐₓ</text>\n\n  <!-- X-Intercept: -1/Km -->\n  <circle cx=\"637\" cy=\"380\" r=\"5\" fill=\"#f59e0b\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n  <text x=\"637\" y=\"370\" fill=\"#f59e0b\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">x-int = -1/Kₘ</text>\n\n  <!-- Slope Bracket Callout -->\n  <text x=\"760\" y=\"240\" fill=\"#a78bfa\" font-size=\"11\" font-weight=\"bold\">Slope = Kₘ / Vₘₐₓ</text>\n\n  <!-- Constants Table Box -->\n  <rect x=\"595\" y=\"440\" width=\"260\" height=\"80\" rx=\"6\" fill=\"#1e293b\" stroke=\"#334155\"/>\n  <text x=\"605\" y=\"460\" fill=\"#38bdf8\" font-size=\"10\" font-weight=\"bold\">Catalytic Constants:</text>\n  <text x=\"605\" y=\"478\" fill=\"#cbd5e1\" font-size=\"10\">• k_cat = Vₘₐₓ / [E]_t (Turnover number, s⁻¹)</text>\n  <text x=\"605\" y=\"495\" fill=\"#cbd5e1\" font-size=\"10\">• Catalytic Efficiency = k_cat / Kₘ (M⁻¹s⁻¹)</text>\n  <text x=\"605\" y=\"510\" fill=\"#10b981\" font-size=\"9\">Upper diffusion limit ≈ 10⁸–10⁹ M⁻¹s⁻¹</text>\n</svg>"
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = BIOCHEMISTRY_METABOLISM_DIAGRAMS;
}
if (typeof window !== 'undefined') {
  window.BIOBUDDY_DIAGRAMS_BIOCHEM = BIOCHEMISTRY_METABOLISM_DIAGRAMS;
}
