/**
 * BioBuddy - Laboratory Equipment Database
 * 30 Verified Instruments spanning core wet-lab, molecular biology, microscopy, and analytical instrumentation.
 * Viva questions and answers simplified for student clarity and practical understanding.
 */

window.BIOBUDDY_EQUIPMENT_CATEGORIES = [
  "All",
  "Microscopy & Imaging",
  "Centrifugation",
  "Liquid Handling",
  "Molecular Amplification",
  "Electrophoresis",
  "Sterilization & Aseptic",
  "Incubation & Culture",
  "Spectroscopy & Photometry",
  "Analytical & Measurement",
  "Chromatography",
  "Bioprocessing & Mixing",
  "Thermal & Drying"
];

window.BIOBUDDY_EQUIPMENT = [
  {
    "id": "compound-microscope",
    "number": 1,
    "name": "Compound Microscope",
    "category": "Microscopy & Imaging",
    "icon": "🔬",
    "image": "assets/equipment/compound_microscope.png",
    "shortDesc": "High-resolution optical microscope utilizing a compound two-lens system for visualizing stained cellular specimens, bacteria, and tissue sections.",
    "principle": "Operates on transmitted light illumination and two-stage optical magnification. Visible light from the sub-stage illuminator passes through a condenser that focuses light onto the specimen. The objective lens produces a real, inverted, and magnified intermediate image, which is then magnified further by the ocular eyepiece lens to produce a virtual, enlarged image viewed by the observer.",
    "labeledParts": [
      {
        "part": "Eyepiece (ocular lens)",
        "function": "Magnifies the primary image produced by the objective lens, typically by 10x or 15x; houses the pointer or reticle.",
        "name": "Eyepiece (ocular lens)",
        "desc": "Magnifies the primary image produced by the objective lens, typically by 10x or 15x; houses the pointer or reticle."
      },
      {
        "part": "Body tube",
        "function": "Maintains the optical distance between the ocular eyepiece and the objective nosepiece (typically 160 mm standard mechanical tube length).",
        "name": "Body tube",
        "desc": "Maintains the optical distance between the ocular eyepiece and the objective nosepiece (typically 160 mm standard mechanical tube length)."
      },
      {
        "part": "Revolving nosepiece",
        "function": "Rotating turret holding multiple parfocal objective lenses (4x, 10x, 40x, 100x), allowing rapid switching of magnification without losing focus.",
        "name": "Revolving nosepiece",
        "desc": "Rotating turret holding multiple parfocal objective lenses (4x, 10x, 40x, 100x), allowing rapid switching of magnification without losing focus."
      },
      {
        "part": "Objective lenses",
        "function": "Primary optical elements that gather light from the specimen and generate intermediate magnified images with high resolving power.",
        "name": "Objective lenses",
        "desc": "Primary optical elements that gather light from the specimen and generate intermediate magnified images with high resolving power."
      },
      {
        "part": "Stage",
        "function": "Flat mechanical platform with specimen clips and coaxial X-Y vernier controls for secure positioning and smooth translation of slides.",
        "name": "Stage",
        "desc": "Flat mechanical platform with specimen clips and coaxial X-Y vernier controls for secure positioning and smooth translation of slides."
      },
      {
        "part": "Condenser",
        "function": "Substage lens assembly that concentrates and focuses parallel light rays into a solid cone illuminating the specimen plane evenly.",
        "name": "Condenser",
        "desc": "Substage lens assembly that concentrates and focuses parallel light rays into a solid cone illuminating the specimen plane evenly."
      },
      {
        "part": "Iris diaphragm",
        "function": "Adjustable sub-condenser aperture controlling beam diameter, matching the numerical aperture (NA) to optimize image resolution and contrast.",
        "name": "Iris diaphragm",
        "desc": "Adjustable sub-condenser aperture controlling beam diameter, matching the numerical aperture (NA) to optimize image resolution and contrast."
      },
      {
        "part": "Light source",
        "function": "Built-in halogen or LED sub-stage lamp providing uniform white illumination across the field of view.",
        "name": "Light source",
        "desc": "Built-in halogen or LED sub-stage lamp providing uniform white illumination across the field of view."
      },
      {
        "part": "Coarse adjustment knob",
        "function": "Moves the stage rapidly up and down over large vertical distances for initial sample acquisition under low-power (4x/10x) lenses.",
        "name": "Coarse adjustment knob",
        "desc": "Moves the stage rapidly up and down over large vertical distances for initial sample acquisition under low-power (4x/10x) lenses."
      },
      {
        "part": "Fine adjustment knob",
        "function": "Provides micro-metric vertical stage movement for sharp, critical focusing under high-power (40x) and oil immersion (100x) objectives.",
        "name": "Fine adjustment knob",
        "desc": "Provides micro-metric vertical stage movement for sharp, critical focusing under high-power (40x) and oil immersion (100x) objectives."
      }
    ],
    "applications": [
      "Gram staining and morphological classification of bacterial cultures",
      "Histopathological observation of paraffin-embedded tissue biopsies",
      "Hemocytometer cell counting (viability assays via Trypan Blue exclusion)",
      "Examination of fungal hyphae, spores, and protozoan parasites",
      "Microscopic verification of plant and animal tissue cell cultures"
    ],
    "sop": [
      "1. Place the microscope on a stable bench away from direct vibrations. Clean oculars and objectives using optical lens paper only.",
      "2. Rotate the nosepiece to the lowest power objective (4x or 10x) and lower the mechanical stage.",
      "3. Mount the glass slide on the stage and secure with stage clips; center the specimen over the light cone.",
      "4. Turn on the illuminator, adjust intensity, and raise the stage using the coarse knob until the specimen is visible.",
      "5. Refine image focus using the fine adjustment knob and adjust iris diaphragm for optimal contrast.",
      "6. Transition to 40x or 100x oil immersion (placing 1 drop of immersion oil directly on the coverslip for 100x only).",
      "7. Post-inspection, lower stage, rotate back to 4x, wipe oil off 100x lens with isopropanol/lens paper, turn off lamp, and cover."
    ],
    "precautions": [
      "Never use the coarse adjustment knob while focusing under 40x or 100x oil objectives to avoid smashing the glass slide or cracking lens elements.",
      "Never use paper towels, Kimwipes, or clothing to clean optical lenses; use only optical lens cleaning paper.",
      "Always clean immersion oil off the 100x lens immediately after use to prevent oil seepage into internal cemented optics."
    ],
    "maintenance": [
      "Daily: Wipe optical surfaces with dry lens tissue; remove oil residue with lens paper moistened with 70% isopropanol or specialized lens cleaner.",
      "Monthly: Inspect alignment of sub-stage condenser, check bulb seating, and lubricate mechanical stage rack gears if stiff.",
      "Storage: Always store under a dust cover with cord neatly wrapped and objective set to lowest power."
    ],
    "vivaQuestions": [
      {
        "question": "What is the role of immersion oil when using the 100x objective lens?",
        "answer": "Immersion oil has the same refractive index (n ≈ 1.515) as glass. It eliminates the air gap between the coverslip and objective lens, preventing light refraction and loss of rays, thereby increasing the Numerical Aperture (NA) and optical resolving power..",
        "q": "What is the role of immersion oil when using the 100x objective lens?",
        "a": "Immersion oil has the same refractive index (n ≈ 1.515) as glass. It eliminates the air gap between the coverslip and objective lens, preventing light refraction and loss of rays, thereby increasing the Numerical Aperture (NA) and optical resolving power.."
      },
      {
        "question": "Define the limit of resolution of a brightfield compound light microscope.?",
        "answer": "The theoretical limit of resolution is approximately 0.2 µm (200 nm), calculated using Abbe's formula: d = λ / (2 * NA), where λ is the wavelength of illuminating light (approx. 500-550 nm) and NA is numerical aperture.",
        "q": "Define the limit of resolution of a brightfield compound light microscope.?",
        "a": "The theoretical limit of resolution is approximately 0.2 µm (200 nm), calculated using Abbe's formula: d = λ / (2 * NA), where λ is the wavelength of illuminating light (approx. 500-550 nm) and NA is numerical aperture."
      },
      {
        "question": "What is the difference between magnification and resolution?",
        "answer": "Magnification is the enlargement of the apparent size of an object, whereas resolution is the ability of an optical system to distinguish two adjacent points as separate entities.",
        "q": "What is the difference between magnification and resolution?",
        "a": "Magnification is the enlargement of the apparent size of an object, whereas resolution is the ability of an optical system to distinguish two adjacent points as separate entities."
      },
      {
        "question": "Why should you never use the coarse focus knob on 40x or 100x objectives?",
        "answer": "The working distance between the high-power objective lens and the slide is less than 0.5 mm. Using the coarse knob risks driving the lens into the slide, breaking both the slide and the delicate objective lens.",
        "q": "Why should you never use the coarse focus knob on 40x or 100x objectives?",
        "a": "The working distance between the high-power objective lens and the slide is less than 0.5 mm. Using the coarse knob risks driving the lens into the slide, breaking both the slide and the delicate objective lens."
      },
      {
        "question": "What is Köhler illumination and why is it important?",
        "answer": "Köhler illumination is a method of specimen illumination that provides an even illumination field and ensures the image of the light source is not visible in the specimen image plane, maximizing resolution and contrast.",
        "q": "What is Köhler illumination and why is it important?",
        "a": "Köhler illumination is a method of specimen illumination that provides an even illumination field and ensures the image of the light source is not visible in the specimen image plane, maximizing resolution and contrast."
      }
    ],
    "description": "High-resolution optical microscope utilizing a compound two-lens system for visualizing stained cellular specimens, bacteria, and tissue sections.",
    "parts": [
      {
        "part": "Eyepiece (ocular lens)",
        "function": "Magnifies the primary image produced by the objective lens, typically by 10x or 15x; houses the pointer or reticle.",
        "name": "Eyepiece (ocular lens)",
        "desc": "Magnifies the primary image produced by the objective lens, typically by 10x or 15x; houses the pointer or reticle."
      },
      {
        "part": "Body tube",
        "function": "Maintains the optical distance between the ocular eyepiece and the objective nosepiece (typically 160 mm standard mechanical tube length).",
        "name": "Body tube",
        "desc": "Maintains the optical distance between the ocular eyepiece and the objective nosepiece (typically 160 mm standard mechanical tube length)."
      },
      {
        "part": "Revolving nosepiece",
        "function": "Rotating turret holding multiple parfocal objective lenses (4x, 10x, 40x, 100x), allowing rapid switching of magnification without losing focus.",
        "name": "Revolving nosepiece",
        "desc": "Rotating turret holding multiple parfocal objective lenses (4x, 10x, 40x, 100x), allowing rapid switching of magnification without losing focus."
      },
      {
        "part": "Objective lenses",
        "function": "Primary optical elements that gather light from the specimen and generate intermediate magnified images with high resolving power.",
        "name": "Objective lenses",
        "desc": "Primary optical elements that gather light from the specimen and generate intermediate magnified images with high resolving power."
      },
      {
        "part": "Stage",
        "function": "Flat mechanical platform with specimen clips and coaxial X-Y vernier controls for secure positioning and smooth translation of slides.",
        "name": "Stage",
        "desc": "Flat mechanical platform with specimen clips and coaxial X-Y vernier controls for secure positioning and smooth translation of slides."
      },
      {
        "part": "Condenser",
        "function": "Substage lens assembly that concentrates and focuses parallel light rays into a solid cone illuminating the specimen plane evenly.",
        "name": "Condenser",
        "desc": "Substage lens assembly that concentrates and focuses parallel light rays into a solid cone illuminating the specimen plane evenly."
      },
      {
        "part": "Iris diaphragm",
        "function": "Adjustable sub-condenser aperture controlling beam diameter, matching the numerical aperture (NA) to optimize image resolution and contrast.",
        "name": "Iris diaphragm",
        "desc": "Adjustable sub-condenser aperture controlling beam diameter, matching the numerical aperture (NA) to optimize image resolution and contrast."
      },
      {
        "part": "Light source",
        "function": "Built-in halogen or LED sub-stage lamp providing uniform white illumination across the field of view.",
        "name": "Light source",
        "desc": "Built-in halogen or LED sub-stage lamp providing uniform white illumination across the field of view."
      },
      {
        "part": "Coarse adjustment knob",
        "function": "Moves the stage rapidly up and down over large vertical distances for initial sample acquisition under low-power (4x/10x) lenses.",
        "name": "Coarse adjustment knob",
        "desc": "Moves the stage rapidly up and down over large vertical distances for initial sample acquisition under low-power (4x/10x) lenses."
      },
      {
        "part": "Fine adjustment knob",
        "function": "Provides micro-metric vertical stage movement for sharp, critical focusing under high-power (40x) and oil immersion (100x) objectives.",
        "name": "Fine adjustment knob",
        "desc": "Provides micro-metric vertical stage movement for sharp, critical focusing under high-power (40x) and oil immersion (100x) objectives."
      }
    ],
    "safety": [
      "Never use the coarse adjustment knob while focusing under 40x or 100x oil objectives to avoid smashing the glass slide or cracking lens elements.",
      "Never use paper towels, Kimwipes, or clothing to clean optical lenses; use only optical lens cleaning paper.",
      "Always clean immersion oil off the 100x lens immediately after use to prevent oil seepage into internal cemented optics."
    ],
    "technique": "Gram staining and morphological classification of bacterial cultures"
  },
  {
    "id": "centrifuge",
    "number": 2,
    "name": "Centrifuge",
    "category": "Centrifugation",
    "icon": "🔄",
    "image": "assets/equipment/centrifuge.png",
    "shortDesc": "Benchtop centrifugal separation instrument used to sediment particulate matter, precipitate DNA, harvest cells, and clarify biological solutions.",
    "principle": "Utilizes centrifugal force generated by high-speed rotational acceleration to separate suspended particles according to size, shape, density, and medium viscosity. Particles denser than the solvent experience a net outward centrifugal force (Relative Centrifugal Force, RCF = 1.118 × 10⁻⁵ × r × RPM²) causing rapid sedimentation towards the tube bottom.",
    "labeledParts": [
      {
        "part": "Lid",
        "function": "Heavy-duty locking barrier with safety interlock that seals the chamber during spin cycles to prevent aerosol escape and operator injury.",
        "name": "Lid",
        "desc": "Heavy-duty locking barrier with safety interlock that seals the chamber during spin cycles to prevent aerosol escape and operator injury."
      },
      {
        "part": "Rotor",
        "function": "Central precision-machined rotating unit (fixed-angle or swinging-bucket) engineered with tube wells to hold centrifugal samples securely at high G-forces.",
        "name": "Rotor",
        "desc": "Central precision-machined rotating unit (fixed-angle or swinging-bucket) engineered with tube wells to hold centrifugal samples securely at high G-forces."
      },
      {
        "part": "Centrifuge tubes",
        "function": "Conical polypropylene or polycarbonate containers holding biological samples, rated to withstand high centrifugal pressures.",
        "name": "Centrifuge tubes",
        "desc": "Conical polypropylene or polycarbonate containers holding biological samples, rated to withstand high centrifugal pressures."
      },
      {
        "part": "Control panel (speed, time)",
        "function": "Digital interface with tactile keys and LED display for setting rotational speed (RPM or RCF/g), acceleration/deceleration profiles, and run duration.",
        "name": "Control panel (speed, time)",
        "desc": "Digital interface with tactile keys and LED display for setting rotational speed (RPM or RCF/g), acceleration/deceleration profiles, and run duration."
      },
      {
        "part": "Body",
        "function": "Robust steel housing with vibration-dampening feet, containing the brushless induction motor, refrigeration compressor (in refrigerated units), and emergency safety braking system.",
        "name": "Body",
        "desc": "Robust steel housing with vibration-dampening feet, containing the brushless induction motor, refrigeration compressor (in refrigerated units), and emergency safety braking system."
      }
    ],
    "applications": [
      "Pelleting bacterial cells from liquid culture during plasmid DNA extraction",
      "Separating blood fractions into plasma, buffy coat, and erythrocyte pellets",
      "Ethanol and isopropanol precipitation of nucleic acids",
      "Clarification of cell lysates and crude enzyme homogenates",
      "Differential centrifugation for subcellular organelle fractionation"
    ],
    "sop": [
      "1. Ensure the rotor cavity is completely dry and free of debris or cracked tube fragments.",
      "2. Pipette sample volumes into matching centrifuge tubes; weigh opposing tubes on an analytical balance to balance within ±0.01 g.",
      "3. Place balanced tubes diametrically opposite each other in the rotor.",
      "4. Secure the rotor safety lid (if equipped with aerosol lid) and close the main outer centrifuge lid until latch clicks.",
      "5. Program desired speed (RPM or RCF), temperature, and run duration on the digital control panel.",
      "6. Press Start and remain beside the unit until it reaches target speed without abnormal noise or vibration.",
      "7. Allow rotor to coast to a complete stop; never manually open or brake the rotor."
    ],
    "precautions": [
      "CRITICAL: Always balance opposing tubes by mass, not just liquid volume, especially when spinning viscous solutions or high-density gradients.",
      "Never attempt to open the centrifuge lid or defeat the safety interlock while the rotor is in motion.",
      "Immediately stop the run if excessive vibration or rattling noise occurs; re-check balance and tube integrity."
    ],
    "maintenance": [
      "Wipe rotor cavity and buckets with 70% ethanol after each session; dry thoroughly to prevent corrosion.",
      "Clean rubber lid gaskets and inspect rotors annually for stress corrosion cracking or micro-fissures.",
      "Autoclave rotors periodically according to manufacturer instructions if biohazardous spills occur."
    ],
    "vivaQuestions": [
      {
        "question": "What is the difference between RPM and RCF (g-force)?",
        "answer": "RPM (Revolutions Per Minute) simply measures rotor rotational frequency. RCF (Relative Centrifugal Force) measures the actual gravitational acceleration experienced by the sample, which depends on both RPM and rotor radius: RCF = 1.118 × 10⁻⁵ × r × (RPM)².",
        "q": "What is the difference between RPM and RCF (g-force)?",
        "a": "RPM (Revolutions Per Minute) simply measures rotor rotational frequency. RCF (Relative Centrifugal Force) measures the actual gravitational acceleration experienced by the sample, which depends on both RPM and rotor radius: RCF = 1.118 × 10⁻⁵ × r × (RPM)²."
      },
      {
        "question": "Why must centrifuge tubes be balanced by weight rather than visual liquid volume?",
        "answer": "Liquids can have different densities, and tube wall thicknesses may vary slightly. An imbalance of even 0.05 g rotating at 14,000 RPM creates destructive oscillatory torque that can destroy the motor drive shaft and cause explosive rotor failure.",
        "q": "Why must centrifuge tubes be balanced by weight rather than visual liquid volume?",
        "a": "Liquids can have different densities, and tube wall thicknesses may vary slightly. An imbalance of even 0.05 g rotating at 14,000 RPM creates destructive oscillatory torque that can destroy the motor drive shaft and cause explosive rotor failure."
      },
      {
        "question": "What is the difference between a fixed-angle rotor and a swinging-bucket rotor?",
        "answer": "Fixed-angle rotors hold tubes at a rigid angle (typically 45°), producing a pellet along the side/bottom with shorter path length for fast sedimentation. Swinging-bucket rotors swing tubes horizontal (90°) during rotation, producing a flat, level pellet at the very bottom..",
        "q": "What is the difference between a fixed-angle rotor and a swinging-bucket rotor?",
        "a": "Fixed-angle rotors hold tubes at a rigid angle (typically 45°), producing a pellet along the side/bottom with shorter path length for fast sedimentation. Swinging-bucket rotors swing tubes horizontal (90°) during rotation, producing a flat, level pellet at the very bottom.."
      },
      {
        "question": "What is differential centrifugation?",
        "answer": "A classical method for separating subcellular components by subjecting cell homogenates to sequentially increasing centrifugal forces: low speed pellets nuclei, medium speed pellets mitochondria/lysosomes, and high speed pellets microsomes/ribosomes.",
        "q": "What is differential centrifugation?",
        "a": "A classical method for separating subcellular components by subjecting cell homogenates to sequentially increasing centrifugal forces: low speed pellets nuclei, medium speed pellets mitochondria/lysosomes, and high speed pellets microsomes/ribosomes."
      },
      {
        "question": "Why are refrigerated centrifuges used when preparing proteins and nucleic acids?",
        "answer": "High rotational friction generates significant heat inside the rotor bowl. Cooling to 4°C prevents thermal denaturation of sensitive proteins and inhibits endogenous nucleases (DNases/RNases).",
        "q": "Why are refrigerated centrifuges used when preparing proteins and nucleic acids?",
        "a": "High rotational friction generates significant heat inside the rotor bowl. Cooling to 4°C prevents thermal denaturation of sensitive proteins and inhibits endogenous nucleases (DNases/RNases)."
      }
    ],
    "description": "Benchtop centrifugal separation instrument used to sediment particulate matter, precipitate DNA, harvest cells, and clarify biological solutions.",
    "parts": [
      {
        "part": "Lid",
        "function": "Heavy-duty locking barrier with safety interlock that seals the chamber during spin cycles to prevent aerosol escape and operator injury.",
        "name": "Lid",
        "desc": "Heavy-duty locking barrier with safety interlock that seals the chamber during spin cycles to prevent aerosol escape and operator injury."
      },
      {
        "part": "Rotor",
        "function": "Central precision-machined rotating unit (fixed-angle or swinging-bucket) engineered with tube wells to hold centrifugal samples securely at high G-forces.",
        "name": "Rotor",
        "desc": "Central precision-machined rotating unit (fixed-angle or swinging-bucket) engineered with tube wells to hold centrifugal samples securely at high G-forces."
      },
      {
        "part": "Centrifuge tubes",
        "function": "Conical polypropylene or polycarbonate containers holding biological samples, rated to withstand high centrifugal pressures.",
        "name": "Centrifuge tubes",
        "desc": "Conical polypropylene or polycarbonate containers holding biological samples, rated to withstand high centrifugal pressures."
      },
      {
        "part": "Control panel (speed, time)",
        "function": "Digital interface with tactile keys and LED display for setting rotational speed (RPM or RCF/g), acceleration/deceleration profiles, and run duration.",
        "name": "Control panel (speed, time)",
        "desc": "Digital interface with tactile keys and LED display for setting rotational speed (RPM or RCF/g), acceleration/deceleration profiles, and run duration."
      },
      {
        "part": "Body",
        "function": "Robust steel housing with vibration-dampening feet, containing the brushless induction motor, refrigeration compressor (in refrigerated units), and emergency safety braking system.",
        "name": "Body",
        "desc": "Robust steel housing with vibration-dampening feet, containing the brushless induction motor, refrigeration compressor (in refrigerated units), and emergency safety braking system."
      }
    ],
    "safety": [
      "CRITICAL: Always balance opposing tubes by mass, not just liquid volume, especially when spinning viscous solutions or high-density gradients.",
      "Never attempt to open the centrifuge lid or defeat the safety interlock while the rotor is in motion.",
      "Immediately stop the run if excessive vibration or rattling noise occurs; re-check balance and tube integrity."
    ],
    "technique": "Pelleting bacterial cells from liquid culture during plasmid DNA extraction"
  },
  {
    "id": "micropipette",
    "number": 3,
    "name": "Micropipette and Types",
    "category": "Liquid Handling",
    "icon": "💧",
    "image": "assets/equipment/micropipette.png",
    "shortDesc": "Precision air-displacement volumetric instrument used for accurately measuring and dispensing microliter volumes of liquids.",
    "principle": "Operates on the air displacement principle. Depressing the plunger displaces a defined column of air inside the piston cylinder. When released, negative pressure draws an exact equivalent volume of liquid into the disposable polypropylene tip. Forward pipetting uses two stops: first stop for accurate aspiration, second stop for complete expulsion.",
    "labeledParts": [
      {
        "part": "Plunger",
        "function": "Top push button with dual-stop mechanism (first stop for measuring/aspiration; second 'blow-out' stop for complete droplet expulsion).",
        "name": "Plunger",
        "desc": "Top push button with dual-stop mechanism (first stop for measuring/aspiration; second 'blow-out' stop for complete droplet expulsion)."
      },
      {
        "part": "Tip ejector",
        "function": "Spring-loaded button that drives the ejector sleeve downwards to discard contaminated tips into biohazard waste without finger contact.",
        "name": "Tip ejector",
        "desc": "Spring-loaded button that drives the ejector sleeve downwards to discard contaminated tips into biohazard waste without finger contact."
      },
      {
        "part": "Volume adjustment dial",
        "function": "Micrometer mechanism connected to a digital volumeter display allowing continuous adjustment of aspiration volume.",
        "name": "Volume adjustment dial",
        "desc": "Micrometer mechanism connected to a digital volumeter display allowing continuous adjustment of aspiration volume."
      },
      {
        "part": "Body",
        "function": "Ergonomic insulated handle housing the internal piston, spring assembly, and volumetric screw.",
        "name": "Body",
        "desc": "Ergonomic insulated handle housing the internal piston, spring assembly, and volumetric screw."
      },
      {
        "part": "Tip cone",
        "function": "Tapered narrow barrel providing an airtight friction seal when fitted into a disposable pipette tip.",
        "name": "Tip cone",
        "desc": "Tapered narrow barrel providing an airtight friction seal when fitted into a disposable pipette tip."
      },
      {
        "part": "Disposable tip",
        "function": "Autoclaved polypropylene tip containing the liquid, preventing sample-to-pipette cross-contamination.",
        "name": "Disposable tip",
        "desc": "Autoclaved polypropylene tip containing the liquid, preventing sample-to-pipette cross-contamination."
      },
      {
        "part": "Fixed volume micropipette",
        "function": "Single-volume calibrated pipette designed for repetitive routine dispensing with zero volume drift.",
        "name": "Fixed volume micropipette",
        "desc": "Single-volume calibrated pipette designed for repetitive routine dispensing with zero volume drift."
      },
      {
        "part": "Variable volume micropipette",
        "function": "Adjustable pipette covering designated volumetric spans (e.g. P10: 0.5-10 µL, P200: 20-200 µL, P1000: 100-1000 µL).",
        "name": "Variable volume micropipette",
        "desc": "Adjustable pipette covering designated volumetric spans (e.g. P10: 0.5-10 µL, P200: 20-200 µL, P1000: 100-1000 µL)."
      },
      {
        "part": "Multichannel micropipette",
        "function": "8- or 12-channel pipette manifold for rapid, simultaneous liquid dispensing across 96-well microplates in PCR, ELISA, and cell culture.",
        "name": "Multichannel micropipette",
        "desc": "8- or 12-channel pipette manifold for rapid, simultaneous liquid dispensing across 96-well microplates in PCR, ELISA, and cell culture."
      }
    ],
    "applications": [
      "Setting up PCR and qPCR reaction master mixes (dispensing 0.5–20 µL reagents)",
      "Loading DNA fragments and protein ladders into agarose and SDS-PAGE wells",
      "Serial dilutions for microbial colony counts and ELISA assays",
      "Reconstitution of lyophilized primers, antibodies, and restriction enzymes",
      "Cell culture media plating in 96-well and 384-well microplates"
    ],
    "sop": [
      "1. Select the appropriate micropipette range (P10 for 0.5-10 µL, P20 for 2-20 µL, P200 for 20-200 µL, P1000 for 100-1000 µL).",
      "2. Turn the adjustment dial to set the desired volume, never exceeding the pipette's rated minimum or maximum bounds.",
      "3. Firmly press the tip cone into an autoclaved tip from the tip box; do not repeatedly bang the pipette onto tips.",
      "4. Depress the plunger smoothly to the FIRST STOP before entering the liquid.",
      "5. Immerse the tip 2-3 mm vertically into the liquid, and release the plunger smoothly at a constant rate.",
      "6. Pause 1-2 seconds, withdraw tip vertically, touch the wall of the destination tube, and depress plunger to the FIRST STOP, then SECOND STOP to expel all liquid.",
      "7. Release plunger, withdraw pipette, and press the tip ejector over a biohazard disposal bin."
    ],
    "precautions": [
      "Never rotate the volume dial beyond the maximum or minimum limits indicated on the pipette barrel; doing so strips internal threading.",
      "Never invert or lay a micropipette down flat horizontally when liquid is inside the tip; liquid will flood into the piston and corrode the shaft.",
      "Never snap or pop the plunger back quickly; rapid release creates aerosols that enter the barrel and causes volumetric inaccuracy."
    ],
    "maintenance": [
      "Daily: Wipe outer casing with 70% ethanol.",
      "Gravimetric Calibration: Periodically weigh 10 replicates of deionized water at 20°C on an analytical balance to verify accuracy and precision (CV < 1%).",
      "Service: Disassemble tip cone and piston annually to replace internal O-rings, seals, and apply specialized fluorosilicone lubricant."
    ],
    "vivaQuestions": [
      {
        "question": "Explain the difference between forward pipetting and reverse pipetting.?",
        "answer": "In forward pipetting, depress to the first stop, aspirate, then expel to the second stop. In reverse pipetting, depress to the second stop, aspirate excess volume, and dispense only to the first stop.",
        "q": "Explain the difference between forward pipetting and reverse pipetting.?",
        "a": "In forward pipetting, depress to the first stop, aspirate, then expel to the second stop. In reverse pipetting, depress to the second stop, aspirate excess volume, and dispense only to the first stop."
      },
      {
        "question": "Why should micropipette tips never be reused during PCR setup?",
        "answer": "Reusing tips causes cross-contamination and introduces DNA or nuclease aerosols into master mixes, resulting in false-positive PCR amplifications or sample degradation.",
        "q": "Why should micropipette tips never be reused during PCR setup?",
        "a": "Reusing tips causes cross-contamination and introduces DNA or nuclease aerosols into master mixes, resulting in false-positive PCR amplifications or sample degradation."
      },
      {
        "question": "What is the function of the second stop on a micropipette plunger?",
        "answer": "The second stop provides an extra burst of displaced air ('blow-out') to expel the last residual drop of liquid clinging to the tip orifice by surface tension.",
        "q": "What is the function of the second stop on a micropipette plunger?",
        "a": "The second stop provides an extra burst of displaced air ('blow-out') to expel the last residual drop of liquid clinging to the tip orifice by surface tension."
      },
      {
        "question": "Why is a filter tip (aerosol barrier tip) used in RNA and forensic laboratories?",
        "answer": "Filter tips contain a polyethylene barrier that blocks liquid aerosols and vapors from entering the pipette shaft, preventing instrument-mediated cross-contamination between consecutive reactions.",
        "q": "Why is a filter tip (aerosol barrier tip) used in RNA and forensic laboratories?",
        "a": "Filter tips contain a polyethylene barrier that blocks liquid aerosols and vapors from entering the pipette shaft, preventing instrument-mediated cross-contamination between consecutive reactions."
      },
      {
        "question": "How do you choose between a P20 and P200 when pipetting 20 µL?",
        "answer": "Always choose the smallest pipette whose volume range covers the target volume. Pipetting 20 µL with a P20 utilizes the upper end of its stroke (maximum piston travel), providing significantly higher precision and accuracy than the lowest 10% stroke of a P200..",
        "q": "How do you choose between a P20 and P200 when pipetting 20 µL?",
        "a": "Always choose the smallest pipette whose volume range covers the target volume. Pipetting 20 µL with a P20 utilizes the upper end of its stroke (maximum piston travel), providing significantly higher precision and accuracy than the lowest 10% stroke of a P200.."
      }
    ],
    "description": "Precision air-displacement volumetric instrument used for accurately measuring and dispensing microliter volumes of liquids.",
    "parts": [
      {
        "part": "Plunger",
        "function": "Top push button with dual-stop mechanism (first stop for measuring/aspiration; second 'blow-out' stop for complete droplet expulsion).",
        "name": "Plunger",
        "desc": "Top push button with dual-stop mechanism (first stop for measuring/aspiration; second 'blow-out' stop for complete droplet expulsion)."
      },
      {
        "part": "Tip ejector",
        "function": "Spring-loaded button that drives the ejector sleeve downwards to discard contaminated tips into biohazard waste without finger contact.",
        "name": "Tip ejector",
        "desc": "Spring-loaded button that drives the ejector sleeve downwards to discard contaminated tips into biohazard waste without finger contact."
      },
      {
        "part": "Volume adjustment dial",
        "function": "Micrometer mechanism connected to a digital volumeter display allowing continuous adjustment of aspiration volume.",
        "name": "Volume adjustment dial",
        "desc": "Micrometer mechanism connected to a digital volumeter display allowing continuous adjustment of aspiration volume."
      },
      {
        "part": "Body",
        "function": "Ergonomic insulated handle housing the internal piston, spring assembly, and volumetric screw.",
        "name": "Body",
        "desc": "Ergonomic insulated handle housing the internal piston, spring assembly, and volumetric screw."
      },
      {
        "part": "Tip cone",
        "function": "Tapered narrow barrel providing an airtight friction seal when fitted into a disposable pipette tip.",
        "name": "Tip cone",
        "desc": "Tapered narrow barrel providing an airtight friction seal when fitted into a disposable pipette tip."
      },
      {
        "part": "Disposable tip",
        "function": "Autoclaved polypropylene tip containing the liquid, preventing sample-to-pipette cross-contamination.",
        "name": "Disposable tip",
        "desc": "Autoclaved polypropylene tip containing the liquid, preventing sample-to-pipette cross-contamination."
      },
      {
        "part": "Fixed volume micropipette",
        "function": "Single-volume calibrated pipette designed for repetitive routine dispensing with zero volume drift.",
        "name": "Fixed volume micropipette",
        "desc": "Single-volume calibrated pipette designed for repetitive routine dispensing with zero volume drift."
      },
      {
        "part": "Variable volume micropipette",
        "function": "Adjustable pipette covering designated volumetric spans (e.g. P10: 0.5-10 µL, P200: 20-200 µL, P1000: 100-1000 µL).",
        "name": "Variable volume micropipette",
        "desc": "Adjustable pipette covering designated volumetric spans (e.g. P10: 0.5-10 µL, P200: 20-200 µL, P1000: 100-1000 µL)."
      },
      {
        "part": "Multichannel micropipette",
        "function": "8- or 12-channel pipette manifold for rapid, simultaneous liquid dispensing across 96-well microplates in PCR, ELISA, and cell culture.",
        "name": "Multichannel micropipette",
        "desc": "8- or 12-channel pipette manifold for rapid, simultaneous liquid dispensing across 96-well microplates in PCR, ELISA, and cell culture."
      }
    ],
    "safety": [
      "Never rotate the volume dial beyond the maximum or minimum limits indicated on the pipette barrel; doing so strips internal threading.",
      "Never invert or lay a micropipette down flat horizontally when liquid is inside the tip; liquid will flood into the piston and corrode the shaft.",
      "Never snap or pop the plunger back quickly; rapid release creates aerosols that enter the barrel and causes volumetric inaccuracy."
    ],
    "technique": "Setting up PCR and qPCR reaction master mixes (dispensing 0.5–20 µL reagents)"
  },
  {
    "id": "pcr-thermal-cycler",
    "number": 4,
    "name": "PCR Thermal Cycler",
    "category": "Molecular Amplification",
    "icon": "🧬",
    "image": "assets/equipment/pcr_thermal_cycler.png",
    "shortDesc": "Automated benchtop thermal cycler utilizing Peltier thermoelectric elements to amplify specific DNA fragments exponentially through programmed thermal steps.",
    "principle": "Automates the three cyclic stages of Polymerase Chain Reaction (PCR): Denaturation (~94-98°C) to melt double-stranded DNA into single strands; Annealing (~50-65°C) allowing forward and reverse primers to hybridize to flanking target sequences; and Extension (~72°C) where thermostable DNA polymerase synthesizes complementary strands. Peltier semiconductor heat pumps rapidly heat and cool the metal sample block.",
    "labeledParts": [
      {
        "part": "Heated lid",
        "function": "Maintains temperature at 105°C during cycling to prevent water vaporization and condensation on the tube caps, maintaining stable reaction volume without mineral oil overlays.",
        "name": "Heated lid",
        "desc": "Maintains temperature at 105°C during cycling to prevent water vaporization and condensation on the tube caps, maintaining stable reaction volume without mineral oil overlays."
      },
      {
        "part": "Reaction tube block",
        "function": "High thermal conductivity aluminum or silver-gold alloy block accommodating 0.2 mL microcentrifuge tubes or 96-well PCR plates.",
        "name": "Reaction tube block",
        "desc": "High thermal conductivity aluminum or silver-gold alloy block accommodating 0.2 mL microcentrifuge tubes or 96-well PCR plates."
      },
      {
        "part": "Peltier thermoelectric module",
        "function": "Solid-state semiconductor heat pump situated between the sample block and heat sink, providing rapid bi-directional heating and cooling rates up to 4-5°C/second.",
        "name": "Peltier thermoelectric module",
        "desc": "Solid-state semiconductor heat pump situated between the sample block and heat sink, providing rapid bi-directional heating and cooling rates up to 4-5°C/second."
      },
      {
        "part": "Touch screen control panel",
        "function": "Interactive digital display used to program multi-step temperature profiles, ramp rates, cycle counts, gradient temperatures, and hold steps.",
        "name": "Touch screen control panel",
        "desc": "Interactive digital display used to program multi-step temperature profiles, ramp rates, cycle counts, gradient temperatures, and hold steps."
      },
      {
        "part": "Cooling fan & heat sink",
        "function": "High-efficiency forced-air heat dissipation assembly that exhausts heat during rapid cooling phases to maintain precise thermal cycling.",
        "name": "Cooling fan & heat sink",
        "desc": "High-efficiency forced-air heat dissipation assembly that exhausts heat during rapid cooling phases to maintain precise thermal cycling."
      },
      {
        "part": "PID thermal controller",
        "function": "Microprocessor executing proportional-integral-derivative algorithms to eliminate temperature undershoot and overshoot across thermal transitions.",
        "name": "PID thermal controller",
        "desc": "Microprocessor executing proportional-integral-derivative algorithms to eliminate temperature undershoot and overshoot across thermal transitions."
      },
      {
        "part": "USB port",
        "function": "Interface for exporting run logs, updating firmware, and transferring programmed PCR cycling protocols across laboratory instruments.",
        "name": "USB port",
        "desc": "Interface for exporting run logs, updating firmware, and transferring programmed PCR cycling protocols across laboratory instruments."
      }
    ],
    "applications": [
      "Amplification of target genes for molecular cloning and recombinant plasmid construction",
      "Genotyping, forensic STR profiling, and genetic linkage analysis",
      "Detection of viral and bacterial pathogens in clinical and agricultural samples",
      "Site-directed mutagenesis and sequence-specific primer extension assays",
      "Preparation of DNA templates for Sanger and Next-Generation Sequencing (NGS)"
    ],
    "sop": [
      "1. Prepare 20-50 µL PCR mixtures on ice containing DNA template, forward/reverse primers, dNTP mix, reaction buffer with MgCl2, and thermostable DNA polymerase.",
      "2. Place reaction tubes into the sample block wells; distribute tubes symmetrically to ensure uniform heated lid pressure.",
      "3. Close and lock the heated lid securely over the tubes.",
      "4. Turn on power and select or program the desired thermal cycle: Initial Denaturation (95°C, 3 min), 30 cycles of [Denaturation (95°C, 30s) -> Annealing (Tm-5°C, 30s) -> Extension (72°C, 1 min/kb)], and Final Extension (72°C, 5 min), followed by 4°C hold.",
      "5. Set heated lid temperature to 105°C and start the run.",
      "6. Following cycle completion, retrieve tubes and store at -20°C or proceed to agarose gel electrophoresis."
    ],
    "precautions": [
      "Always set the heated lid to at least 100-105°C; otherwise reaction liquid will evaporate and condense on caps, altering salt molarity and preventing polymerase activity.",
      "Never touch the internal block or underside of the lid immediately after a run because temperatures exceed 100°C.",
      "Ensure all tube caps are fully sealed to prevent evaporation during high-temperature cycles."
    ],
    "maintenance": [
      "Periodically wipe block wells with a cotton swab dipped in 70% ethanol to remove dust or spilled salts.",
      "Perform annual temperature verification using an external multi-channel thermal probe to verify temperature accuracy and uniformity across all 96 wells.",
      "Keep rear and bottom air vents free of obstruction to ensure efficient fan cooling of heatsinks."
    ],
    "vivaQuestions": [
      {
        "question": "Why is a heated lid necessary in modern PCR thermal cyclers?",
        "answer": "The heated lid is held at 105°C, higher than the internal liquid boiling/cycling temperatures. This creates a thermal gradient that prevents reaction buffer from evaporating and condensing on the underside of tube caps, eliminating the historical need for messy mineral oil overlays..",
        "q": "Why is a heated lid necessary in modern PCR thermal cyclers?",
        "a": "The heated lid is held at 105°C, higher than the internal liquid boiling/cycling temperatures. This creates a thermal gradient that prevents reaction buffer from evaporating and condensing on the underside of tube caps, eliminating the historical need for messy mineral oil overlays.."
      },
      {
        "question": "How does a Peltier element achieve both heating and cooling in a thermal cycler?",
        "answer": "A Peltier device is a solid-state thermoelectric heat pump. When direct electric current flows through the junction of two dissimilar semiconductors, heat is absorbed on one side and dissipated on the other.",
        "q": "How does a Peltier element achieve both heating and cooling in a thermal cycler?",
        "a": "A Peltier device is a solid-state thermoelectric heat pump. When direct electric current flows through the junction of two dissimilar semiconductors, heat is absorbed on one side and dissipated on the other."
      },
      {
        "question": "How is primer annealing temperature (Ta) calculated?",
        "answer": "Ta is typically set 3°C to 5°C below the lowest calculated melting temperature (Tm) of the primer pair: Tm = 2(A+T) + 4(G+C) for short primers, or via nearest-neighbor thermodynamic calculations.",
        "q": "How is primer annealing temperature (Ta) calculated?",
        "a": "Ta is typically set 3°C to 5°C below the lowest calculated melting temperature (Tm) of the primer pair: Tm = 2(A+T) + 4(G+C) for short primers, or via nearest-neighbor thermodynamic calculations."
      },
      {
        "question": "What is the difference between Taq polymerase and Pfu polymerase in PCR?",
        "answer": "Taq polymerase (from Thermus aquaticus) has high processivity (60 nt/s) but lacks 3'->5' proofreading exonuclease activity (error rate ~1 in 9,000 nt) and leaves 3'-A overhangs. Pfu polymerase (from Pyrococcus furiosus) has 3'->5' proofreading, yields blunt ends, and has 10x higher fidelity..",
        "q": "What is the difference between Taq polymerase and Pfu polymerase in PCR?",
        "a": "Taq polymerase (from Thermus aquaticus) has high processivity (60 nt/s) but lacks 3'->5' proofreading exonuclease activity (error rate ~1 in 9,000 nt) and leaves 3'-A overhangs. Pfu polymerase (from Pyrococcus furiosus) has 3'->5' proofreading, yields blunt ends, and has 10x higher fidelity.."
      },
      {
        "question": "What is Gradient PCR?",
        "answer": "Gradient PCR allows programming a temperature gradient (e.g., 50°C to 65°C) across the columns of the 96-well block during the annealing step, enabling researchers to determine the empirical optimal annealing temperature in a single run.",
        "q": "What is Gradient PCR?",
        "a": "Gradient PCR allows programming a temperature gradient (e.g., 50°C to 65°C) across the columns of the 96-well block during the annealing step, enabling researchers to determine the empirical optimal annealing temperature in a single run."
      }
    ],
    "description": "Automated benchtop thermal cycler utilizing Peltier thermoelectric elements to amplify specific DNA fragments exponentially through programmed thermal steps.",
    "parts": [
      {
        "part": "Heated lid",
        "function": "Maintains temperature at 105°C during cycling to prevent water vaporization and condensation on the tube caps, maintaining stable reaction volume without mineral oil overlays.",
        "name": "Heated lid",
        "desc": "Maintains temperature at 105°C during cycling to prevent water vaporization and condensation on the tube caps, maintaining stable reaction volume without mineral oil overlays."
      },
      {
        "part": "Reaction tube block",
        "function": "High thermal conductivity aluminum or silver-gold alloy block accommodating 0.2 mL microcentrifuge tubes or 96-well PCR plates.",
        "name": "Reaction tube block",
        "desc": "High thermal conductivity aluminum or silver-gold alloy block accommodating 0.2 mL microcentrifuge tubes or 96-well PCR plates."
      },
      {
        "part": "Peltier thermoelectric module",
        "function": "Solid-state semiconductor heat pump situated between the sample block and heat sink, providing rapid bi-directional heating and cooling rates up to 4-5°C/second.",
        "name": "Peltier thermoelectric module",
        "desc": "Solid-state semiconductor heat pump situated between the sample block and heat sink, providing rapid bi-directional heating and cooling rates up to 4-5°C/second."
      },
      {
        "part": "Touch screen control panel",
        "function": "Interactive digital display used to program multi-step temperature profiles, ramp rates, cycle counts, gradient temperatures, and hold steps.",
        "name": "Touch screen control panel",
        "desc": "Interactive digital display used to program multi-step temperature profiles, ramp rates, cycle counts, gradient temperatures, and hold steps."
      },
      {
        "part": "Cooling fan & heat sink",
        "function": "High-efficiency forced-air heat dissipation assembly that exhausts heat during rapid cooling phases to maintain precise thermal cycling.",
        "name": "Cooling fan & heat sink",
        "desc": "High-efficiency forced-air heat dissipation assembly that exhausts heat during rapid cooling phases to maintain precise thermal cycling."
      },
      {
        "part": "PID thermal controller",
        "function": "Microprocessor executing proportional-integral-derivative algorithms to eliminate temperature undershoot and overshoot across thermal transitions.",
        "name": "PID thermal controller",
        "desc": "Microprocessor executing proportional-integral-derivative algorithms to eliminate temperature undershoot and overshoot across thermal transitions."
      },
      {
        "part": "USB port",
        "function": "Interface for exporting run logs, updating firmware, and transferring programmed PCR cycling protocols across laboratory instruments.",
        "name": "USB port",
        "desc": "Interface for exporting run logs, updating firmware, and transferring programmed PCR cycling protocols across laboratory instruments."
      }
    ],
    "safety": [
      "Always set the heated lid to at least 100-105°C; otherwise reaction liquid will evaporate and condense on caps, altering salt molarity and preventing polymerase activity.",
      "Never touch the internal block or underside of the lid immediately after a run because temperatures exceed 100°C.",
      "Ensure all tube caps are fully sealed to prevent evaporation during high-temperature cycles."
    ],
    "technique": "Amplification of target genes for molecular cloning and recombinant plasmid construction"
  },
  {
    "id": "qpcr-machine",
    "number": 5,
    "name": "qPCR Machine (Real-Time PCR)",
    "category": "Molecular Amplification",
    "icon": "📈",
    "image": "assets/equipment/qpcr_machine.png",
    "shortDesc": "Quantitative real-time PCR instrument with integrated optics and thermal block for simultaneous amplification and fluorescent quantification of nucleic acids.",
    "principle": "Combines thermal cycling with continuous optical fluorescence detection during each amplification cycle. Intercalating dyes (SYBR Green I) or sequence-specific fluorogenic hydrolysis probes (TaqMan) emit fluorescence proportional to accumulated amplicon mass. The cycle number at which fluorescence crosses a designated background threshold is defined as the quantification cycle (Cq or Ct), which is inversely proportional to the logarithm of initial template copy number.",
    "labeledParts": [
      {
        "part": "Sample block (inside)",
        "function": "Precision Peltier thermal block integrated with excitation light guides and emission filters, housing optical 96-well plates or optical strip tubes.",
        "name": "Sample block (inside)",
        "desc": "Precision Peltier thermal block integrated with excitation light guides and emission filters, housing optical 96-well plates or optical strip tubes."
      },
      {
        "part": "Touch screen control panel",
        "function": "Graphical interface to program thermal profiles, designate fluorescent reporter channels (FAM, VIC, ROX, Cy5), and monitor real-time amplification curves.",
        "name": "Touch screen control panel",
        "desc": "Graphical interface to program thermal profiles, designate fluorescent reporter channels (FAM, VIC, ROX, Cy5), and monitor real-time amplification curves."
      },
      {
        "part": "Optical excitation source",
        "function": "High-intensity multi-channel LED array or quartz-tungsten halogen lamp with excitation filters (FAM: ~495 nm, VIC/HEX: ~538 nm, ROX: ~585 nm, Cy5: ~650 nm).",
        "name": "Optical excitation source",
        "desc": "High-intensity multi-channel LED array or quartz-tungsten halogen lamp with excitation filters (FAM: ~495 nm, VIC/HEX: ~538 nm, ROX: ~585 nm, Cy5: ~650 nm)."
      },
      {
        "part": "Fluorescence emission detector",
        "function": "High-sensitivity cooled CCD camera or PMT detector array capturing fluorescent emission signals at the end of each extension cycle.",
        "name": "Fluorescence emission detector",
        "desc": "High-sensitivity cooled CCD camera or PMT detector array capturing fluorescent emission signals at the end of each extension cycle."
      },
      {
        "part": "Heated lid assembly",
        "function": "Maintains 105°C temperature to prevent sample condensation on optical seals without interfering with fluorescent excitation and emission light paths.",
        "name": "Heated lid assembly",
        "desc": "Maintains 105°C temperature to prevent sample condensation on optical seals without interfering with fluorescent excitation and emission light paths."
      },
      {
        "part": "Emission filter wheel",
        "function": "Rotating dichroic filter wheel isolating specific wavelength emissions to resolve multiplexed fluorophores without spectral bleed-through.",
        "name": "Emission filter wheel",
        "desc": "Rotating dichroic filter wheel isolating specific wavelength emissions to resolve multiplexed fluorophores without spectral bleed-through."
      },
      {
        "part": "Power button",
        "function": "Main electrical switch controlling instrument startup, optical self-calibration, and laser/LED/CCD diagnostic checks.",
        "name": "Power button",
        "desc": "Main electrical switch controlling instrument startup, optical self-calibration, and laser/LED/CCD diagnostic checks."
      }
    ],
    "applications": [
      "Gene expression analysis (measuring relative mRNA transcript levels using ΔΔCt method)",
      "Absolute quantification of viral load (e.g., HIV, Hepatitis B, SARS-CoV-2)",
      "Validation of RNA-Seq and microarray differential expression datasets",
      "Copy Number Variation (CNV) and single nucleotide polymorphism (SNP) genotyping",
      "High-Resolution Melt (HRM) curve analysis for mutation scanning"
    ],
    "sop": [
      "1. Prepare qPCR master mixes using optical-grade reagents, keeping fluorophores shielded from direct light.",
      "2. Dispense reaction mixtures into an optical 96-well plate; seal firmly with optical adhesive film or optical flat caps.",
      "3. Spin the plate briefly at 1,000 RPM in a plate centrifuge to collect liquid at the bottom and eliminate micro-bubbles.",
      "4. Open the qPCR drawer, seat the plate firmly in the block, and verify correct well A1 orientation.",
      "5. In the software, specify plate layout, target genes, dye chemistry (SYBR Green or TaqMan), and passive reference dye (ROX).",
      "6. Set thermal cycling protocol: 95°C activation (2-5 min), followed by 40 cycles of [95°C denaturation (15s) -> 60°C anneal/extension with optical read (60s)], followed by melt curve analysis.",
      "7. Execute run and evaluate Cq values, standard curve linearity (R² > 0.99, efficiency 90-110%), and melt curve peak specificity."
    ],
    "precautions": [
      "Never touch the optical seal or tops of optical caps with bare hands; finger smudges and dust refract light and distort fluorescence reads.",
      "Ensure all air bubbles are eliminated by centrifuging plates prior to loading; bubbles reflect excitation light and cause spurious spikes.",
      "Always include No Template Controls (NTC) and Reverse Transcriptase minus (RT-) controls to rule out primer-dimers and genomic DNA contamination."
    ],
    "maintenance": [
      "Perform monthly optical background and pure dye spectral calibration runs according to factory specs.",
      "Clean thermal block wells with optical cotton swabs moistened with isopropanol to remove dust and fluorescent debris.",
      "Inspect optical detection window periodically for condensation, dust, or scratches."
    ],
    "vivaQuestions": [
      {
        "question": "What is Ct (Threshold Cycle) or Cq (Quantification Cycle)?",
        "answer": "Ct or Cq is the cycle number at which the fluorescence signal generated by the amplicon crosses a statistically significant threshold above baseline background noise. It is inversely proportional to the log of the initial template quantity.",
        "q": "What is Ct (Threshold Cycle) or Cq (Quantification Cycle)?",
        "a": "Ct or Cq is the cycle number at which the fluorescence signal generated by the amplicon crosses a statistically significant threshold above baseline background noise. It is inversely proportional to the log of the initial template quantity."
      },
      {
        "question": "Explain the difference between SYBR Green I and TaqMan probe chemistry.?",
        "answer": "SYBR Green I is a non-specific intercalating dye that fluoresces only when bound to double-stranded DNA; it binds all dsDNA including primer-dimers. TaqMan probes are sequence-specific dual-labeled fluorogenic oligonucleotides (reporter fluorophore at 5', quencher at 3') that rely on 5'->3' exonuclease activity of Taq polymerase for cleavage, ensuring absolute sequence specificity..",
        "q": "Explain the difference between SYBR Green I and TaqMan probe chemistry.?",
        "a": "SYBR Green I is a non-specific intercalating dye that fluoresces only when bound to double-stranded DNA; it binds all dsDNA including primer-dimers. TaqMan probes are sequence-specific dual-labeled fluorogenic oligonucleotides (reporter fluorophore at 5', quencher at 3') that rely on 5'->3' exonuclease activity of Taq polymerase for cleavage, ensuring absolute sequence specificity.."
      },
      {
        "question": "Why is a Melt Curve (Dissociation Curve) performed after SYBR Green qPCR?",
        "answer": "Because SYBR Green binds non-specifically, a melt curve (heating from 65°C to 95°C while monitoring fluorescence decline) is essential. A single sharp peak confirms a single specific amplicon, while secondary peaks at lower melting temperatures indicate primer-dimers or non-specific products..",
        "q": "Why is a Melt Curve (Dissociation Curve) performed after SYBR Green qPCR?",
        "a": "Because SYBR Green binds non-specifically, a melt curve (heating from 65°C to 95°C while monitoring fluorescence decline) is essential. A single sharp peak confirms a single specific amplicon, while secondary peaks at lower melting temperatures indicate primer-dimers or non-specific products.."
      },
      {
        "question": "What is the ΔΔCt method and what assumption does it rely upon?",
        "answer": "The Livak ΔΔCt method calculates relative fold-change in gene expression between experimental and control samples normalized to an endogenous reference gene (e.g., GAPDH or ACTB). It assumes that the amplification efficiencies of both target and reference genes are identical and approximately 100% (doubling every cycle)..",
        "q": "What is the ΔΔCt method and what assumption does it rely upon?",
        "a": "The Livak ΔΔCt method calculates relative fold-change in gene expression between experimental and control samples normalized to an endogenous reference gene (e.g., GAPDH or ACTB). It assumes that the amplification efficiencies of both target and reference genes are identical and approximately 100% (doubling every cycle).."
      },
      {
        "question": "What is the purpose of the passive reference dye ROX in qPCR?",
        "answer": "ROX is an inert fluorescent dye included at constant concentration that does not participate in PCR amplification. Software divides reporter dye signal by ROX signal (yielding Normalized Reporter Rn) to correct for minor pipetting discrepancies, well volume fluctuations, and optical anomalies..",
        "q": "What is the purpose of the passive reference dye ROX in qPCR?",
        "a": "ROX is an inert fluorescent dye included at constant concentration that does not participate in PCR amplification. Software divides reporter dye signal by ROX signal (yielding Normalized Reporter Rn) to correct for minor pipetting discrepancies, well volume fluctuations, and optical anomalies.."
      }
    ],
    "description": "Quantitative real-time PCR instrument with integrated optics and thermal block for simultaneous amplification and fluorescent quantification of nucleic acids.",
    "parts": [
      {
        "part": "Sample block (inside)",
        "function": "Precision Peltier thermal block integrated with excitation light guides and emission filters, housing optical 96-well plates or optical strip tubes.",
        "name": "Sample block (inside)",
        "desc": "Precision Peltier thermal block integrated with excitation light guides and emission filters, housing optical 96-well plates or optical strip tubes."
      },
      {
        "part": "Touch screen control panel",
        "function": "Graphical interface to program thermal profiles, designate fluorescent reporter channels (FAM, VIC, ROX, Cy5), and monitor real-time amplification curves.",
        "name": "Touch screen control panel",
        "desc": "Graphical interface to program thermal profiles, designate fluorescent reporter channels (FAM, VIC, ROX, Cy5), and monitor real-time amplification curves."
      },
      {
        "part": "Optical excitation source",
        "function": "High-intensity multi-channel LED array or quartz-tungsten halogen lamp with excitation filters (FAM: ~495 nm, VIC/HEX: ~538 nm, ROX: ~585 nm, Cy5: ~650 nm).",
        "name": "Optical excitation source",
        "desc": "High-intensity multi-channel LED array or quartz-tungsten halogen lamp with excitation filters (FAM: ~495 nm, VIC/HEX: ~538 nm, ROX: ~585 nm, Cy5: ~650 nm)."
      },
      {
        "part": "Fluorescence emission detector",
        "function": "High-sensitivity cooled CCD camera or PMT detector array capturing fluorescent emission signals at the end of each extension cycle.",
        "name": "Fluorescence emission detector",
        "desc": "High-sensitivity cooled CCD camera or PMT detector array capturing fluorescent emission signals at the end of each extension cycle."
      },
      {
        "part": "Heated lid assembly",
        "function": "Maintains 105°C temperature to prevent sample condensation on optical seals without interfering with fluorescent excitation and emission light paths.",
        "name": "Heated lid assembly",
        "desc": "Maintains 105°C temperature to prevent sample condensation on optical seals without interfering with fluorescent excitation and emission light paths."
      },
      {
        "part": "Emission filter wheel",
        "function": "Rotating dichroic filter wheel isolating specific wavelength emissions to resolve multiplexed fluorophores without spectral bleed-through.",
        "name": "Emission filter wheel",
        "desc": "Rotating dichroic filter wheel isolating specific wavelength emissions to resolve multiplexed fluorophores without spectral bleed-through."
      },
      {
        "part": "Power button",
        "function": "Main electrical switch controlling instrument startup, optical self-calibration, and laser/LED/CCD diagnostic checks.",
        "name": "Power button",
        "desc": "Main electrical switch controlling instrument startup, optical self-calibration, and laser/LED/CCD diagnostic checks."
      }
    ],
    "safety": [
      "Never touch the optical seal or tops of optical caps with bare hands; finger smudges and dust refract light and distort fluorescence reads.",
      "Ensure all air bubbles are eliminated by centrifuging plates prior to loading; bubbles reflect excitation light and cause spurious spikes.",
      "Always include No Template Controls (NTC) and Reverse Transcriptase minus (RT-) controls to rule out primer-dimers and genomic DNA contamination."
    ],
    "technique": "Gene expression analysis (measuring relative mRNA transcript levels using ΔΔCt method)"
  },
  {
    "id": "agarose-gel-electrophoresis",
    "number": 6,
    "name": "Agarose Gel Electrophoresis Apparatus",
    "category": "Electrophoresis",
    "icon": "⚡",
    "image": "assets/equipment/agarose_gel_electrophoresis.png",
    "shortDesc": "Horizontal electrophoresis tank and casting system for resolving, sizing, and purifying DNA and RNA fragments based on molecular weight.",
    "principle": "Utilizes an electric field applied across a horizontal porous agarose gel matrix submerged in conductive buffer (TAE or TBE). Negatively charged phosphate backbones give nucleic acids a uniform charge-to-mass ratio, causing them to migrate from the cathode (negative electrode, black) towards the anode (positive electrode, red). The agarose mesh acts as a molecular sieve, resolving fragments inversely proportional to the log of their base-pair size.",
    "labeledParts": [
      {
        "part": "Electrode (+)",
        "function": "Positive anode (red terminal) positioned at the downstream end where negatively charged DNA molecules migrate toward.",
        "name": "Electrode (+)",
        "desc": "Positive anode (red terminal) positioned at the downstream end where negatively charged DNA molecules migrate toward."
      },
      {
        "part": "Electrode (-)",
        "function": "Negative cathode (black terminal) positioned near sample loading wells; establishes the initial negative potential driving DNA forward.",
        "name": "Electrode (-)",
        "desc": "Negative cathode (black terminal) positioned near sample loading wells; establishes the initial negative potential driving DNA forward."
      },
      {
        "part": "Lid",
        "function": "Transparent acrylic safety cover with integrated safety interlock leads that prevents electric shock while allowing visual monitoring of tracking dyes.",
        "name": "Lid",
        "desc": "Transparent acrylic safety cover with integrated safety interlock leads that prevents electric shock while allowing visual monitoring of tracking dyes."
      },
      {
        "part": "Agarose gel",
        "function": "Polymerized porous polysaccharide matrix containing wells cast with Teflon combs, providing the molecular sieving sieve for nucleic acid fragments.",
        "name": "Agarose gel",
        "desc": "Polymerized porous polysaccharide matrix containing wells cast with Teflon combs, providing the molecular sieving sieve for nucleic acid fragments."
      },
      {
        "part": "Buffer tank",
        "function": "Reservoir holding conductive electrophoresis running buffer (1x TAE or 1x TBE) that maintains stable pH and dissipates electrical heat.",
        "name": "Buffer tank",
        "desc": "Reservoir holding conductive electrophoresis running buffer (1x TAE or 1x TBE) that maintains stable pH and dissipates electrical heat."
      }
    ],
    "applications": [
      "Analyzing PCR amplification products for correct size and specificity",
      "Restriction endonuclease digest mapping of recombinant plasmids",
      "Assessing genomic DNA and total RNA extraction integrity",
      "Gel extraction and purification of specific DNA bands for molecular cloning",
      "Southern blot nucleic acid preparation"
    ],
    "sop": [
      "1. Prepare 0.8% - 2.0% agarose solution in 1x TAE/TBE buffer and microwave until completely dissolved and clear.",
      "2. Cool molten agarose to ~55°C, add DNA intercalating stain (e.g., GelRed, SYBR Safe, or Ethidium Bromide), and pour into casting tray with well comb inserted.",
      "3. Allow gel to solidify (30-40 min at room temp), remove comb carefully, and place gel tray into the buffer tank with wells near the black (cathode) terminal.",
      "4. Fill tank with 1x running buffer until the gel surface is submerged under 2-3 mm of buffer.",
      "5. Mix DNA samples with loading dye (bromophenol blue/glycerol) and load into wells alongside a calibrated DNA ladder.",
      "6. Place safety lid, connect electrodes (Black to -, Red to +), and apply voltage (typically 80-120 V, ~5 V/cm inter-electrode distance).",
      "7. Stop run when tracking dye travels ~75% down the gel, and visualize under UV or blue LED transilluminator."
    ],
    "precautions": [
      "Always remember the rule: 'Run to Red' (DNA runs from negative black cathode to positive red anode). Loading reversed electrodes runs DNA backwards out of the wells.",
      "Never turn on power supply without the safety lid fully engaged.",
      "Treat all Ethidium Bromide gels and buffer as mutagenic waste; use nitrile gloves and dispose in dedicated biohazard waste bins."
    ],
    "maintenance": [
      "Rinse electrophoresis tank, casting trays, and combs with deionized water after every run; air dry.",
      "Inspect platinum wire electrodes along the tank bottom regularly for bending or breakage.",
      "Discard running buffer after 3-5 runs or when buffer buffer-capacity deteriorates (indicated by erratic current or pH changes)."
    ],
    "vivaQuestions": [
      {
        "question": "Why does DNA migrate towards the anode (positive electrode) during electrophoresis?",
        "answer": "The phosphodiester backbone of DNA carries one negatively charged phosphate group per nucleotide at physiological pH (~8.0), giving DNA a constant negative net charge-to-mass ratio and directing its migration toward the positive electrode (anode).",
        "q": "Why does DNA migrate towards the anode (positive electrode) during electrophoresis?",
        "a": "The phosphodiester backbone of DNA carries one negatively charged phosphate group per nucleotide at physiological pH (~8.0), giving DNA a constant negative net charge-to-mass ratio and directing its migration toward the positive electrode (anode)."
      },
      {
        "question": "What is the difference between TAE and TBE running buffer?",
        "answer": "TAE (Tris-Acetate-EDTA) provides optimal resolution for large DNA fragments (>2 kb) and has lower buffering capacity (can deplete during long runs). TBE (Tris-Borate-EDTA) has high ionic strength and high buffering capacity, ideal for small fragments (<1 kb) and high-voltage runs, but borate can inhibit subsequent DNA ligase enzymes..",
        "q": "What is the difference between TAE and TBE running buffer?",
        "a": "TAE (Tris-Acetate-EDTA) provides optimal resolution for large DNA fragments (>2 kb) and has lower buffering capacity (can deplete during long runs). TBE (Tris-Borate-EDTA) has high ionic strength and high buffering capacity, ideal for small fragments (<1 kb) and high-voltage runs, but borate can inhibit subsequent DNA ligase enzymes.."
      },
      {
        "question": "What role does glycerol or Ficoll play in DNA gel loading buffer?",
        "answer": "Glycerol increases the density of the sample solution relative to the running buffer, ensuring the DNA sample sinks neatly to the bottom of the well without diffusing away into the buffer.",
        "q": "What role does glycerol or Ficoll play in DNA gel loading buffer?",
        "a": "Glycerol increases the density of the sample solution relative to the running buffer, ensuring the DNA sample sinks neatly to the bottom of the well without diffusing away into the buffer."
      },
      {
        "question": "How does agarose concentration affect DNA resolution?",
        "answer": "Higher agarose concentrations (e.g. 2.0%) produce smaller pore sizes, providing superior resolution for small DNA fragments (100-1000 bp).",
        "q": "How does agarose concentration affect DNA resolution?",
        "a": "Higher agarose concentrations (e.g. 2.0%) produce smaller pore sizes, providing superior resolution for small DNA fragments (100-1000 bp)."
      },
      {
        "question": "Why is Ethidium Bromide hazardous, and what is its mechanism of DNA detection?",
        "answer": "Ethidium bromide is a potent mutagen and potential carcinogen. It intercalates between adjacent base pairs of double-stranded DNA; when excited by ultraviolet light (~300 nm), it emits orange-red fluorescence (~590 nm) with 20-fold increased quantum yield compared to free dye..",
        "q": "Why is Ethidium Bromide hazardous, and what is its mechanism of DNA detection?",
        "a": "Ethidium bromide is a potent mutagen and potential carcinogen. It intercalates between adjacent base pairs of double-stranded DNA; when excited by ultraviolet light (~300 nm), it emits orange-red fluorescence (~590 nm) with 20-fold increased quantum yield compared to free dye.."
      }
    ],
    "description": "Horizontal electrophoresis tank and casting system for resolving, sizing, and purifying DNA and RNA fragments based on molecular weight.",
    "parts": [
      {
        "part": "Electrode (+)",
        "function": "Positive anode (red terminal) positioned at the downstream end where negatively charged DNA molecules migrate toward.",
        "name": "Electrode (+)",
        "desc": "Positive anode (red terminal) positioned at the downstream end where negatively charged DNA molecules migrate toward."
      },
      {
        "part": "Electrode (-)",
        "function": "Negative cathode (black terminal) positioned near sample loading wells; establishes the initial negative potential driving DNA forward.",
        "name": "Electrode (-)",
        "desc": "Negative cathode (black terminal) positioned near sample loading wells; establishes the initial negative potential driving DNA forward."
      },
      {
        "part": "Lid",
        "function": "Transparent acrylic safety cover with integrated safety interlock leads that prevents electric shock while allowing visual monitoring of tracking dyes.",
        "name": "Lid",
        "desc": "Transparent acrylic safety cover with integrated safety interlock leads that prevents electric shock while allowing visual monitoring of tracking dyes."
      },
      {
        "part": "Agarose gel",
        "function": "Polymerized porous polysaccharide matrix containing wells cast with Teflon combs, providing the molecular sieving sieve for nucleic acid fragments.",
        "name": "Agarose gel",
        "desc": "Polymerized porous polysaccharide matrix containing wells cast with Teflon combs, providing the molecular sieving sieve for nucleic acid fragments."
      },
      {
        "part": "Buffer tank",
        "function": "Reservoir holding conductive electrophoresis running buffer (1x TAE or 1x TBE) that maintains stable pH and dissipates electrical heat.",
        "name": "Buffer tank",
        "desc": "Reservoir holding conductive electrophoresis running buffer (1x TAE or 1x TBE) that maintains stable pH and dissipates electrical heat."
      }
    ],
    "safety": [
      "Always remember the rule: 'Run to Red' (DNA runs from negative black cathode to positive red anode). Loading reversed electrodes runs DNA backwards out of the wells.",
      "Never turn on power supply without the safety lid fully engaged.",
      "Treat all Ethidium Bromide gels and buffer as mutagenic waste; use nitrile gloves and dispose in dedicated biohazard waste bins."
    ],
    "technique": "Analyzing PCR amplification products for correct size and specificity"
  },
  {
    "id": "sds-page-apparatus",
    "number": 7,
    "name": "SDS-PAGE Apparatus",
    "category": "Electrophoresis",
    "icon": "🧪",
    "image": "assets/equipment/sds_page_apparatus.png",
    "shortDesc": "Vertical slab gel electrophoresis system for separating proteins strictly according to their molecular mass using polyacrylamide matrices.",
    "principle": "Sodium Dodecyl Sulfate Polyacrylamide Gel Electrophoresis (SDS-PAGE) separates proteins based solely on molecular weight. The anionic detergent SDS denatures tertiary and secondary protein conformations and coats polypeptides at a constant stoichiometric ratio of ~1.4 g SDS per gram of protein (one SDS per two amino acids). This masks intrinsic protein charges with a uniform negative charge. Reducing agents (DTT or β-mercaptoethanol) cleave disulfide bridges. When current is applied across a vertical polyacrylamide gel, proteins migrate toward the anode at rates inversely proportional to the logarithm of their molecular mass.",
    "labeledParts": [
      {
        "part": "Electrode cables",
        "function": "Heavy-duty color-coded insulated leads transmitting DC voltage from the external power supply to the platinum wire electrodes.",
        "name": "Electrode cables",
        "desc": "Heavy-duty color-coded insulated leads transmitting DC voltage from the external power supply to the platinum wire electrodes."
      },
      {
        "part": "Lid",
        "function": "Safety interlocking enclosure covering the upper chamber that prevents accidental contact with high-voltage running buffer.",
        "name": "Lid",
        "desc": "Safety interlocking enclosure covering the upper chamber that prevents accidental contact with high-voltage running buffer."
      },
      {
        "part": "Upper buffer tank",
        "function": "Inner reservoir enclosing the top of the gel cassette, submerging sample wells in cathode buffer containing SDS.",
        "name": "Upper buffer tank",
        "desc": "Inner reservoir enclosing the top of the gel cassette, submerging sample wells in cathode buffer containing SDS."
      },
      {
        "part": "Gel cassette (with gel)",
        "function": "Glass plate sandwich (short plate and spacer plate) holding the discontinuous polyacrylamide gel: upper stacking gel (low pH 6.8, low acrylamide) and lower resolving gel (pH 8.8, high acrylamide).",
        "name": "Gel cassette (with gel)",
        "desc": "Glass plate sandwich (short plate and spacer plate) holding the discontinuous polyacrylamide gel: upper stacking gel (low pH 6.8, low acrylamide) and lower resolving gel (pH 8.8, high acrylamide)."
      },
      {
        "part": "Lower buffer tank",
        "function": "Outer clear acrylic chamber filled with anode buffer that acts as a heat sink and completes the vertical electrical circuit.",
        "name": "Lower buffer tank",
        "desc": "Outer clear acrylic chamber filled with anode buffer that acts as a heat sink and completes the vertical electrical circuit."
      }
    ],
    "applications": [
      "Determining protein molecular weights using pre-stained protein standards",
      "Assessing recombinant protein expression and chromatographic purity",
      "Monitoring protein purification workflows (crude lysate, flow-through, eluates)",
      "First step of Western Blotting (transferring separated proteins to PVDF/nitrocellulose)",
      "Analyzing subunit stoichiometry of multimeric protein complexes"
    ],
    "sop": [
      "1. Assemble clean glass plates with spacers into the casting clamp; test seal with water to ensure leak-proof assembly.",
      "2. Cast resolving gel mixture (8-15% acrylamide, Tris-HCl pH 8.8, SDS, APS, and TEMED); overlay with isopropanol to exclude oxygen and create a flat interface.",
      "3. Once polymerized (30 min), decant isopropanol, rinse, pour 4-5% stacking gel mixture (Tris-HCl pH 6.8), and insert comb.",
      "4. After stacking gel sets, place cassette into the electrophoresis clamp and transfer into the tank.",
      "5. Fill upper and lower chambers with 1x Tris-Glycine-SDS running buffer; carefully pull out well comb.",
      "6. Boil protein samples at 95-100°C for 5 min in 1x Laemmli sample buffer (containing SDS, β-ME/DTT, glycerol, bromophenol blue).",
      "7. Load samples into wells alongside protein molecular weight marker; run at 80 V through stacking gel, then 120-150 V through resolving gel.",
      "8. Dismantle cassette, stain gel with Coomassie Brilliant Blue R-250 or Silver Stain, or proceed to electroblotting."
    ],
    "precautions": [
      "Unpolymerized acrylamide is a potent neurotoxin and suspected carcinogen; handle monomer solutions with extreme care, wearing gloves and working in a fume hood.",
      "Always boil protein samples with SDS and reducing agent to ensure complete denaturation and reduction of intra- and inter-chain disulfide bridges.",
      "Avoid overheating during electrophoresis; high temperatures can smile bands or crack glass plates."
    ],
    "maintenance": [
      "Thoroughly clean glass plates with detergent, warm water, and 70% ethanol immediately after gel removal to prevent protein or polymer build-up.",
      "Inspect silicone gaskets on clamping frames for tears or warping that could cause buffer leaks.",
      "Rinse electrophoresis tanks with deionized water; inspect platinum wires for corrosion."
    ],
    "vivaQuestions": [
      {
        "question": "Why does SDS-PAGE use a discontinuous buffer system (stacking gel vs resolving gel)?",
        "answer": "The stacking gel (4% acrylamide, pH 6.8) and resolving gel (10-12%, pH 8.8) create an isotachophoresis sandwich. In the stacking gel, glycine exists as a neutral zwitterion (trailing ion), while chloride ions are fast (leading ions).",
        "q": "Why does SDS-PAGE use a discontinuous buffer system (stacking gel vs resolving gel)?",
        "a": "The stacking gel (4% acrylamide, pH 6.8) and resolving gel (10-12%, pH 8.8) create an isotachophoresis sandwich. In the stacking gel, glycine exists as a neutral zwitterion (trailing ion), while chloride ions are fast (leading ions)."
      },
      {
        "question": "What is the role of SDS in SDS-PAGE?",
        "answer": "SDS (Sodium Dodecyl Sulfate) denatures proteins and binds at a constant ratio (~1.4 g SDS per g protein), conferring an overwhelming uniform negative charge that masks the native charges of proteins. As a result, separation depends exclusively on molecular mass..",
        "q": "What is the role of SDS in SDS-PAGE?",
        "a": "SDS (Sodium Dodecyl Sulfate) denatures proteins and binds at a constant ratio (~1.4 g SDS per g protein), conferring an overwhelming uniform negative charge that masks the native charges of proteins. As a result, separation depends exclusively on molecular mass.."
      },
      {
        "question": "What are the roles of APS and TEMED in polyacrylamide gel polymerization?",
        "answer": "Ammonium persulfate (APS) acts as a free radical initiator via homolytic cleavage of persulfate ions. TEMED (tetramethylethylenediamine) acts as a tertiary amine catalyst that accelerates free radical formation from APS, driving the vinyl polymerization of acrylamide and bis-acrylamide..",
        "q": "What are the roles of APS and TEMED in polyacrylamide gel polymerization?",
        "a": "Ammonium persulfate (APS) acts as a free radical initiator via homolytic cleavage of persulfate ions. TEMED (tetramethylethylenediamine) acts as a tertiary amine catalyst that accelerates free radical formation from APS, driving the vinyl polymerization of acrylamide and bis-acrylamide.."
      },
      {
        "question": "Why are β-mercaptoethanol or DTT added to protein loading buffer?",
        "answer": "They are reducing agents that cleave covalent disulfide (-S-S-) bonds between cysteine residues, ensuring that multi-subunit proteins fully dissociate into individual monomeric polypeptide chains.",
        "q": "Why are β-mercaptoethanol or DTT added to protein loading buffer?",
        "a": "They are reducing agents that cleave covalent disulfide (-S-S-) bonds between cysteine residues, ensuring that multi-subunit proteins fully dissociate into individual monomeric polypeptide chains."
      },
      {
        "question": "What is the difference between SDS-PAGE and Native-PAGE?",
        "answer": "In SDS-PAGE, proteins are denatured and separated strictly by molecular mass. In Native-PAGE, no SDS or reducing agents are added; proteins retain their native folded conformation and biological activity, separating based on a combined function of mass, charge, and native three-dimensional shape..",
        "q": "What is the difference between SDS-PAGE and Native-PAGE?",
        "a": "In SDS-PAGE, proteins are denatured and separated strictly by molecular mass. In Native-PAGE, no SDS or reducing agents are added; proteins retain their native folded conformation and biological activity, separating based on a combined function of mass, charge, and native three-dimensional shape.."
      }
    ],
    "description": "Vertical slab gel electrophoresis system for separating proteins strictly according to their molecular mass using polyacrylamide matrices.",
    "parts": [
      {
        "part": "Electrode cables",
        "function": "Heavy-duty color-coded insulated leads transmitting DC voltage from the external power supply to the platinum wire electrodes.",
        "name": "Electrode cables",
        "desc": "Heavy-duty color-coded insulated leads transmitting DC voltage from the external power supply to the platinum wire electrodes."
      },
      {
        "part": "Lid",
        "function": "Safety interlocking enclosure covering the upper chamber that prevents accidental contact with high-voltage running buffer.",
        "name": "Lid",
        "desc": "Safety interlocking enclosure covering the upper chamber that prevents accidental contact with high-voltage running buffer."
      },
      {
        "part": "Upper buffer tank",
        "function": "Inner reservoir enclosing the top of the gel cassette, submerging sample wells in cathode buffer containing SDS.",
        "name": "Upper buffer tank",
        "desc": "Inner reservoir enclosing the top of the gel cassette, submerging sample wells in cathode buffer containing SDS."
      },
      {
        "part": "Gel cassette (with gel)",
        "function": "Glass plate sandwich (short plate and spacer plate) holding the discontinuous polyacrylamide gel: upper stacking gel (low pH 6.8, low acrylamide) and lower resolving gel (pH 8.8, high acrylamide).",
        "name": "Gel cassette (with gel)",
        "desc": "Glass plate sandwich (short plate and spacer plate) holding the discontinuous polyacrylamide gel: upper stacking gel (low pH 6.8, low acrylamide) and lower resolving gel (pH 8.8, high acrylamide)."
      },
      {
        "part": "Lower buffer tank",
        "function": "Outer clear acrylic chamber filled with anode buffer that acts as a heat sink and completes the vertical electrical circuit.",
        "name": "Lower buffer tank",
        "desc": "Outer clear acrylic chamber filled with anode buffer that acts as a heat sink and completes the vertical electrical circuit."
      }
    ],
    "safety": [
      "Unpolymerized acrylamide is a potent neurotoxin and suspected carcinogen; handle monomer solutions with extreme care, wearing gloves and working in a fume hood.",
      "Always boil protein samples with SDS and reducing agent to ensure complete denaturation and reduction of intra- and inter-chain disulfide bridges.",
      "Avoid overheating during electrophoresis; high temperatures can smile bands or crack glass plates."
    ],
    "technique": "Determining protein molecular weights using pre-stained protein standards"
  },
  {
    "id": "autoclave",
    "number": 8,
    "name": "Autoclave",
    "category": "Sterilization & Aseptic",
    "icon": "♨️",
    "image": "assets/equipment/autoclave.png",
    "shortDesc": "Pressurized steam sterilizer destroying all forms of microbial life, including bacterial endospores, through saturated moist heat at 121°C.",
    "principle": "Utilizes saturated steam under high pressure (typically 121°C at 15 psi / 103 kPa gauge pressure for 15-20 minutes). High-pressure steam has tremendous latent heat capacity and penetrates materials rapidly, denaturing structural proteins, inactivating cellular enzymes, and melting lipid membranes. Saturated steam kills even highly heat-resistant endospores (such as Geobacillus stearothermophilus) that survive boiling water.",
    "labeledParts": [
      {
        "part": "Pressure gauge",
        "function": "Mechanical dial or digital transducer indicating internal chamber steam pressure (psi and bar/kPa).",
        "name": "Pressure gauge",
        "desc": "Mechanical dial or digital transducer indicating internal chamber steam pressure (psi and bar/kPa)."
      },
      {
        "part": "Lid with safety valve",
        "function": "Heavy-duty locking lid with spring-loaded pressure relief valve that automatically vents steam if internal pressure exceeds safe thresholds.",
        "name": "Lid with safety valve",
        "desc": "Heavy-duty locking lid with spring-loaded pressure relief valve that automatically vents steam if internal pressure exceeds safe thresholds."
      },
      {
        "part": "Control panel (temperature, pressure, time)",
        "function": "Electronic interface for programming cycle parameters (sterilization temperature 121°C or 134°C, sterilization hold time, drying cycle).",
        "name": "Control panel (temperature, pressure, time)",
        "desc": "Electronic interface for programming cycle parameters (sterilization temperature 121°C or 134°C, sterilization hold time, drying cycle)."
      },
      {
        "part": "Chamber (inside)",
        "function": "Thick-walled stainless steel pressure vessel housing perforated baskets, heating elements, water reservoir, and temperature sensors.",
        "name": "Chamber (inside)",
        "desc": "Thick-walled stainless steel pressure vessel housing perforated baskets, heating elements, water reservoir, and temperature sensors."
      }
    ],
    "applications": [
      "Sterilization of microbial culture media (LB broth, nutrient agar, potato dextrose agar)",
      "Sterilization of heat-stable glassware, pipette tips, centrifuge tubes, and surgical tools",
      "Decontamination and biosafety disposal of discarded biohazardous cultures and petri dishes",
      "Preparation of sterile deionized water, buffers, and physiological saline solutions",
      "Sterilization of fermentation accessories and bioreactor fittings"
    ],
    "sop": [
      "1. Check water level inside the chamber; ensure heating elements are submerged in deionized/distilled water.",
      "2. Loosely cap bottles containing media (never seal tightly) and apply autoclave indicator tape on items.",
      "3. Load items into the wire basket, ensuring adequate space between containers for steam circulation.",
      "4. Close lid and tighten wing-nuts symmetrically in opposing diagonal pairs to ensure an even gasket seal.",
      "5. Open air exhaust vent, turn on heaters, and allow steam to displace air for 5-7 minutes before closing exhaust vent.",
      "6. Sterilize at 121°C (15 psi) for 15-20 minutes (or longer for large media volumes > 1 L).",
      "7. Turn off heater and allow autoclave to cool naturally until pressure gauge reads EXACTLY 0 psi before unlatching lid.",
      "8. Open lid slightly while standing back, wear heat-resistant thermal gloves, and retrieve sterilized materials."
    ],
    "precautions": [
      "CRITICAL: Never autoclave sealed or tightly capped bottles; pressure imbalance will cause catastrophic glass explosion.",
      "Never attempt to open the lid while the chamber is under pressure (>0 psi); boiling liquids will violently superheat and erupt.",
      "Never autoclave volatile solvents, flammable chemicals, corrosive acids, or bleach (sodium hypochlorite releases toxic chlorine gas and pits steel)."
    ],
    "maintenance": [
      "Daily: Drain chamber water and wipe inside with a lint-free cloth; check door gasket for cracks or debris.",
      "Weekly: Run biological indicator spore test (Geobacillus stearothermophilus ampoules) to validate sterilization efficacy.",
      "Annual: Inspect and recertify pressure relief safety valves by certified safety engineers."
    ],
    "vivaQuestions": [
      {
        "question": "Why is moist heat sterilization (autoclaving) more effective than dry heat sterilization?",
        "answer": "Moist heat kills microorganisms primarily through rapid irreversible protein denaturation and coagulation. Saturated steam has high latent heat of vaporization (2260 kJ/kg); when it condenses on cooler surfaces, it releases this massive thermal energy instantly and penetrates porous structures far faster than dry air..",
        "q": "Why is moist heat sterilization (autoclaving) more effective than dry heat sterilization?",
        "a": "Moist heat kills microorganisms primarily through rapid irreversible protein denaturation and coagulation. Saturated steam has high latent heat of vaporization (2260 kJ/kg); when it condenses on cooler surfaces, it releases this massive thermal energy instantly and penetrates porous structures far faster than dry air.."
      },
      {
        "question": "Why must air be completely evacuated from the autoclave chamber before sterilization begins?",
        "answer": "Air is a poor conductor of heat compared to saturated steam. A steam-air mixture produces lower temperature at a given pressure (Dalton's Law of Partial Pressures).",
        "q": "Why must air be completely evacuated from the autoclave chamber before sterilization begins?",
        "a": "Air is a poor conductor of heat compared to saturated steam. A steam-air mixture produces lower temperature at a given pressure (Dalton's Law of Partial Pressures)."
      },
      {
        "question": "What biological indicator is standard for verifying autoclave performance?",
        "answer": "Endospores of Geobacillus stearothermophilus (D121 value ~1.5-3.0 minutes). After autoclaving, the spore ampoule is incubated at 55-60°C; lack of bacterial growth (no color change in pH indicator) confirms complete cycle sterility.",
        "q": "What biological indicator is standard for verifying autoclave performance?",
        "a": "Endospores of Geobacillus stearothermophilus (D121 value ~1.5-3.0 minutes). After autoclaving, the spore ampoule is incubated at 55-60°C; lack of bacterial growth (no color change in pH indicator) confirms complete cycle sterility."
      },
      {
        "question": "Why are standard autoclave conditions set to 121°C at 15 psi for 15-20 minutes?",
        "answer": "At 15 psi above atmospheric pressure, the boiling point of water rises to 121°C. At this temperature, 15 minutes provides a massive margin of safety (far exceeding the 12-D decimal reduction time) required to inactivate the most heat-resistant bacterial endospores..",
        "q": "Why are standard autoclave conditions set to 121°C at 15 psi for 15-20 minutes?",
        "a": "At 15 psi above atmospheric pressure, the boiling point of water rises to 121°C. At this temperature, 15 minutes provides a massive margin of safety (far exceeding the 12-D decimal reduction time) required to inactivate the most heat-resistant bacterial endospores.."
      },
      {
        "question": "Why can't antibiotics and vitamins be sterilized by autoclaving?",
        "answer": "Antibiotics (ampicillin, kanamycin) and vitamins are heat-labile biomolecules that degrade and lose biological activity at elevated temperatures (121°C). They must be filter-sterilized through 0.22 µm membrane filters.",
        "q": "Why can't antibiotics and vitamins be sterilized by autoclaving?",
        "a": "Antibiotics (ampicillin, kanamycin) and vitamins are heat-labile biomolecules that degrade and lose biological activity at elevated temperatures (121°C). They must be filter-sterilized through 0.22 µm membrane filters."
      }
    ],
    "description": "Pressurized steam sterilizer destroying all forms of microbial life, including bacterial endospores, through saturated moist heat at 121°C.",
    "parts": [
      {
        "part": "Pressure gauge",
        "function": "Mechanical dial or digital transducer indicating internal chamber steam pressure (psi and bar/kPa).",
        "name": "Pressure gauge",
        "desc": "Mechanical dial or digital transducer indicating internal chamber steam pressure (psi and bar/kPa)."
      },
      {
        "part": "Lid with safety valve",
        "function": "Heavy-duty locking lid with spring-loaded pressure relief valve that automatically vents steam if internal pressure exceeds safe thresholds.",
        "name": "Lid with safety valve",
        "desc": "Heavy-duty locking lid with spring-loaded pressure relief valve that automatically vents steam if internal pressure exceeds safe thresholds."
      },
      {
        "part": "Control panel (temperature, pressure, time)",
        "function": "Electronic interface for programming cycle parameters (sterilization temperature 121°C or 134°C, sterilization hold time, drying cycle).",
        "name": "Control panel (temperature, pressure, time)",
        "desc": "Electronic interface for programming cycle parameters (sterilization temperature 121°C or 134°C, sterilization hold time, drying cycle)."
      },
      {
        "part": "Chamber (inside)",
        "function": "Thick-walled stainless steel pressure vessel housing perforated baskets, heating elements, water reservoir, and temperature sensors.",
        "name": "Chamber (inside)",
        "desc": "Thick-walled stainless steel pressure vessel housing perforated baskets, heating elements, water reservoir, and temperature sensors."
      }
    ],
    "safety": [
      "CRITICAL: Never autoclave sealed or tightly capped bottles; pressure imbalance will cause catastrophic glass explosion.",
      "Never attempt to open the lid while the chamber is under pressure (>0 psi); boiling liquids will violently superheat and erupt.",
      "Never autoclave volatile solvents, flammable chemicals, corrosive acids, or bleach (sodium hypochlorite releases toxic chlorine gas and pits steel)."
    ],
    "technique": "Sterilization of microbial culture media (LB broth, nutrient agar, potato dextrose agar)"
  },
  {
    "id": "biosafety-cabinet",
    "number": 9,
    "name": "Biosafety Cabinet (Class II)",
    "category": "Sterilization & Aseptic",
    "icon": "🛡️",
    "image": "assets/equipment/biosafety_cabinet.png",
    "shortDesc": "Primary biological containment engineering control providing triple protection (operator, environment, and sample) for handling infectious pathogens and mammalian cell cultures.",
    "principle": "Utilizes laminar High Efficiency Particulate Air (HEPA) filtration combined with an air barrier at the front sash. Room air is drawn into the front grille (creating an air curtain protecting the worker) without crossing the work surface. A blower drives air through a supply HEPA filter, delivering ISO Class 5 sterile downward unidirectional laminar flow over the work surface (protecting the sample). Exhaust air passes through an exhaust HEPA filter before release (protecting the environment). Class II Type A2 recirculates ~70% and exhausts ~30% of filtered air.",
    "labeledParts": [
      {
        "part": "Control panel",
        "function": "Microprocessor interface displaying face velocity, laminar downflow airflow velocity, filter life hours, and controls for blower, fluorescent light, and germicidal UV lamp.",
        "name": "Control panel",
        "desc": "Microprocessor interface displaying face velocity, laminar downflow airflow velocity, filter life hours, and controls for blower, fluorescent light, and germicidal UV lamp."
      },
      {
        "part": "HEPA filter (inside)",
        "function": "High Efficiency Particulate Air filter composed of pleated borosilicate fiberglass fibers, trapping particles ≥0.3 µm with minimum 99.97% efficiency via interception, impaction, and diffusion.",
        "name": "HEPA filter (inside)",
        "desc": "High Efficiency Particulate Air filter composed of pleated borosilicate fiberglass fibers, trapping particles ≥0.3 µm with minimum 99.97% efficiency via interception, impaction, and diffusion."
      },
      {
        "part": "Work area",
        "function": "Crevice-free 304/316 stainless steel recessed tray where aseptic microbiological manipulations and hazardous pipetting are performed.",
        "name": "Work area",
        "desc": "Crevice-free 304/316 stainless steel recessed tray where aseptic microbiological manipulations and hazardous pipetting are performed."
      },
      {
        "part": "Front glass sash",
        "function": "Counterbalanced laminated tempered glass shield maintaining the certified aerodynamic working opening height (usually 8 or 10 inches) to ensure face velocity containment.",
        "name": "Front glass sash",
        "desc": "Counterbalanced laminated tempered glass shield maintaining the certified aerodynamic working opening height (usually 8 or 10 inches) to ensure face velocity containment."
      },
      {
        "part": "Air grille",
        "function": "Perforated front suction intake that captures room air inflow and recirculating cabinet downflow, preventing pathogen escape into the laboratory.",
        "name": "Air grille",
        "desc": "Perforated front suction intake that captures room air inflow and recirculating cabinet downflow, preventing pathogen escape into the laboratory."
      }
    ],
    "applications": [
      "Culture and maintenance of mammalian, stem cell, and primary tissue lines",
      "Manipulating Risk Group 2 and Risk Group 3 microbiological pathogens",
      "Lentiviral, retroviral, and adenoviral transduction vector experiments",
      "Clinical diagnostic processing of patient blood, serum, and sputum specimens",
      "Preparation of sterile injectables and pharmaceutical formulations"
    ],
    "sop": [
      "1. Check certification sticker to verify airflow testing is current within the past 12 months.",
      "2. Turn off germicidal UV lamp (never work with UV on) and turn on blower 10-15 minutes prior to use to purge airborne particles.",
      "3. Adjust glass sash to the designated operational height mark; silence alarm if active.",
      "4. Wipe all interior surfaces (work surface, back wall, side walls) with 70% ethanol from top to bottom and back to front.",
      "5. Surface-decontaminate all materials and pipettes with 70% ethanol before placing them inside.",
      "6. Arrange items logically: clean items on one side, active work in center, waste on opposite side; do not block front or rear air grilles.",
      "7. Work with slow, smooth arm movements perpendicular to the face opening.",
      "8. Upon completion, wipe work surface with disinfectant, run blower for 5 minutes, turn off light, lower sash, and turn on UV if per SOP."
    ],
    "precautions": [
      "CRITICAL: Never block the front air intake grille with arms, notebooks, or pipettes; blocking grilles destroys the air curtain and exposes the operator to bioaerosols.",
      "Never use open Bunsen burner flames inside a biosafety cabinet; heat plumes disrupt laminar flow and can ignite volatile alcohol or melt HEPA filters.",
      "Never turn on the UV lamp while personnel are in the room; UV-C radiation causes severe corneal burns and erythema."
    ],
    "maintenance": [
      "Daily: Surface disinfect stainless steel with 70% ethanol or quaternary ammonium disinfectant.",
      "Monthly: Clean underneath the removable work tray and catch basin to remove spilled liquids.",
      "Annual: Professional re-certification (HEPA filter integrity DOP/PAO leak test, downflow velocity, and inflow face velocity profiling)."
    ],
    "vivaQuestions": [
      {
        "question": "What is the critical difference between a Class II Biosafety Cabinet and a Laminar Flow Clean Bench?",
        "answer": "A Class II BSC protects the operator, environment, AND product by drawing room air into front intake grilles and filtering all exhaust air through HEPA filters. A Laminar Flow Clean Bench blows HEPA-filtered air directly toward the operator, protecting ONLY the sample while blowing pathogens or allergens straight into the user's face; clean benches must NEVER be used with biohazards..",
        "q": "What is the critical difference between a Class II Biosafety Cabinet and a Laminar Flow Clean Bench?",
        "a": "A Class II BSC protects the operator, environment, AND product by drawing room air into front intake grilles and filtering all exhaust air through HEPA filters. A Laminar Flow Clean Bench blows HEPA-filtered air directly toward the operator, protecting ONLY the sample while blowing pathogens or allergens straight into the user's face; clean benches must NEVER be used with biohazards.."
      },
      {
        "question": "How does a HEPA filter capture microscopic particles down to 0.3 µm?",
        "answer": "HEPA filters do not work like a simple sieve. They capture particles via four physical mechanisms: Impaction (large particles collide with fibers due to inertia), Interception (particles following streamlines brush fibers), Diffusion (sub-0.1 µm particles undergo Brownian motion and strike fibers), and Electrostatic attraction..",
        "q": "How does a HEPA filter capture microscopic particles down to 0.3 µm?",
        "a": "HEPA filters do not work like a simple sieve. They capture particles via four physical mechanisms: Impaction (large particles collide with fibers due to inertia), Interception (particles following streamlines brush fibers), Diffusion (sub-0.1 µm particles undergo Brownian motion and strike fibers), and Electrostatic attraction.."
      },
      {
        "question": "What is the certified sash height and why is it strictly enforced?",
        "answer": "The certified sash height (usually 8 or 10 inches / 20-25 cm) is the exact opening calibrated to produce the optimal inflow velocity (typically 100-105 feet/minute or 0.51 m/s). Raising the sash above this mark reduces face velocity, causing containment failure and aerosol escape..",
        "q": "What is the certified sash height and why is it strictly enforced?",
        "a": "The certified sash height (usually 8 or 10 inches / 20-25 cm) is the exact opening calibrated to produce the optimal inflow velocity (typically 100-105 feet/minute or 0.51 m/s). Raising the sash above this mark reduces face velocity, causing containment failure and aerosol escape.."
      },
      {
        "question": "Why should open flames (Bunsen burners) never be used inside a biosafety cabinet?",
        "answer": "The upward thermal convection column of an open flame disrupts the downward unidirectional laminar airflow, causing air turbulence and compromising sample sterility. Furthermore, open flames can burn HEPA filter media and pose an explosion hazard when 70% ethanol sprays are nearby..",
        "q": "Why should open flames (Bunsen burners) never be used inside a biosafety cabinet?",
        "a": "The upward thermal convection column of an open flame disrupts the downward unidirectional laminar airflow, causing air turbulence and compromising sample sterility. Furthermore, open flames can burn HEPA filter media and pose an explosion hazard when 70% ethanol sprays are nearby.."
      },
      {
        "question": "What is the difference between Class II Type A2 and Class II Type B2 cabinets?",
        "answer": "Class II Type A2 recirculates approximately 70% of air through the supply HEPA filter and exhausts 30% back into the lab or through a thimble duct. Class II Type B2 is a total exhaust cabinet (100% exhausted through dedicated facility ductwork, 0% recirculated), required when working with volatile toxic chemicals or radionuclides alongside pathogens..",
        "q": "What is the difference between Class II Type A2 and Class II Type B2 cabinets?",
        "a": "Class II Type A2 recirculates approximately 70% of air through the supply HEPA filter and exhausts 30% back into the lab or through a thimble duct. Class II Type B2 is a total exhaust cabinet (100% exhausted through dedicated facility ductwork, 0% recirculated), required when working with volatile toxic chemicals or radionuclides alongside pathogens.."
      }
    ],
    "description": "Primary biological containment engineering control providing triple protection (operator, environment, and sample) for handling infectious pathogens and mammalian cell cultures.",
    "parts": [
      {
        "part": "Control panel",
        "function": "Microprocessor interface displaying face velocity, laminar downflow airflow velocity, filter life hours, and controls for blower, fluorescent light, and germicidal UV lamp.",
        "name": "Control panel",
        "desc": "Microprocessor interface displaying face velocity, laminar downflow airflow velocity, filter life hours, and controls for blower, fluorescent light, and germicidal UV lamp."
      },
      {
        "part": "HEPA filter (inside)",
        "function": "High Efficiency Particulate Air filter composed of pleated borosilicate fiberglass fibers, trapping particles ≥0.3 µm with minimum 99.97% efficiency via interception, impaction, and diffusion.",
        "name": "HEPA filter (inside)",
        "desc": "High Efficiency Particulate Air filter composed of pleated borosilicate fiberglass fibers, trapping particles ≥0.3 µm with minimum 99.97% efficiency via interception, impaction, and diffusion."
      },
      {
        "part": "Work area",
        "function": "Crevice-free 304/316 stainless steel recessed tray where aseptic microbiological manipulations and hazardous pipetting are performed.",
        "name": "Work area",
        "desc": "Crevice-free 304/316 stainless steel recessed tray where aseptic microbiological manipulations and hazardous pipetting are performed."
      },
      {
        "part": "Front glass sash",
        "function": "Counterbalanced laminated tempered glass shield maintaining the certified aerodynamic working opening height (usually 8 or 10 inches) to ensure face velocity containment.",
        "name": "Front glass sash",
        "desc": "Counterbalanced laminated tempered glass shield maintaining the certified aerodynamic working opening height (usually 8 or 10 inches) to ensure face velocity containment."
      },
      {
        "part": "Air grille",
        "function": "Perforated front suction intake that captures room air inflow and recirculating cabinet downflow, preventing pathogen escape into the laboratory.",
        "name": "Air grille",
        "desc": "Perforated front suction intake that captures room air inflow and recirculating cabinet downflow, preventing pathogen escape into the laboratory."
      }
    ],
    "safety": [
      "CRITICAL: Never block the front air intake grille with arms, notebooks, or pipettes; blocking grilles destroys the air curtain and exposes the operator to bioaerosols.",
      "Never use open Bunsen burner flames inside a biosafety cabinet; heat plumes disrupt laminar flow and can ignite volatile alcohol or melt HEPA filters.",
      "Never turn on the UV lamp while personnel are in the room; UV-C radiation causes severe corneal burns and erythema."
    ],
    "technique": "Culture and maintenance of mammalian, stem cell, and primary tissue lines"
  },
  {
    "id": "laminar-flow-cabinet",
    "number": 10,
    "name": "Laminar Flow Cabinet (Clean Bench)",
    "category": "Sterilization & Aseptic",
    "icon": "💨",
    "image": "assets/equipment/laminar_flow_cabinet.png",
    "shortDesc": "Aseptic product-protection hood providing particulate-free, sterile laminar airflow for non-hazardous materials, media prep, and plant tissue culture.",
    "principle": "Draws room air through a pre-filter and blower fan, forcing it through a terminal HEPA filter to generate continuous, uniform, parallel streams of clean air (laminar flow velocity ~0.3-0.5 m/s) moving in a single direction (horizontal or vertical) across the work area. This constant positive pressure sweeps away airborne contaminants, maintaining an ISO Class 5 sterile environment. Note: Air exhausts directly into the room towards the operator.",
    "labeledParts": [
      {
        "part": "Control panel",
        "function": "Interface for operating the blower fan motor, fluorescent illumination light, and timing the germicidal UV disinfection cycle.",
        "name": "Control panel",
        "desc": "Interface for operating the blower fan motor, fluorescent illumination light, and timing the germicidal UV disinfection cycle."
      },
      {
        "part": "HEPA filter (inside)",
        "function": "High-efficiency particulate filter that purifies incoming air, removing 99.97% of airborne spores, bacteria, and particulates ≥0.3 µm.",
        "name": "HEPA filter (inside)",
        "desc": "High-efficiency particulate filter that purifies incoming air, removing 99.97% of airborne spores, bacteria, and particulates ≥0.3 µm."
      },
      {
        "part": "Work area",
        "function": "Smooth stainless steel bench where aseptic media pouring, petri dish manipulation, and plant tissue culture are performed.",
        "name": "Work area",
        "desc": "Smooth stainless steel bench where aseptic media pouring, petri dish manipulation, and plant tissue culture are performed."
      },
      {
        "part": "UV lamp (inside)",
        "function": "Shortwave 254 nm germicidal ultraviolet-C lamp used to disinfect interior surfaces prior to commencing laboratory work.",
        "name": "UV lamp (inside)",
        "desc": "Shortwave 254 nm germicidal ultraviolet-C lamp used to disinfect interior surfaces prior to commencing laboratory work."
      },
      {
        "part": "Air grille",
        "function": "Pre-filter intake grill where ambient room air enters the blower assembly before primary HEPA filtration.",
        "name": "Air grille",
        "desc": "Pre-filter intake grill where ambient room air enters the blower assembly before primary HEPA filtration."
      }
    ],
    "applications": [
      "Preparation and pouring of sterile microbiological agar plates and nutrient broths",
      "Plant tissue culture micropropagation, callus induction, and explant inoculation",
      "Sterile assembly of medical devices and non-infectious analytical apparatus",
      "Preparation of sterile ophthalmic solutions and non-toxic buffer stocks",
      "Media dispensing and non-pathogenic fungal/bacterial sub-culturing"
    ],
    "sop": [
      "1. Confirm that no biohazardous, infectious, or toxic agents are to be handled in this clean bench.",
      "2. Turn off the germicidal UV lamp and turn on the blower fan 15 minutes before beginning work to establish laminar flow.",
      "3. Wipe the stainless steel bench thoroughly with 70% isopropanol or ethanol from back to front.",
      "4. Swab all equipment, bottles, and instruments with disinfectant before placing them into the cabinet.",
      "5. Organize workspace so that hands do not pass over open sterile containers ('never cross clean air pathways').",
      "6. Perform aseptic transfers at least 6 inches inside the work zone.",
      "7. Post-work, wipe the surface clean, turn off blower, lower cover, and illuminate UV lamp for 15-30 minutes if required."
    ],
    "precautions": [
      "WARNING: NEVER handle biohazardous pathogens, viral cultures, primate cells, or volatile hazardous chemicals in a laminar clean bench; exhaust air blows directly into your face.",
      "Never leave the germicidal UV lamp turned on while working; UV-C radiation causes skin burns and acute photokeratitis (welder's flash) in minutes.",
      "Avoid rapid hand gestures and excessive clutter that create turbulence and draw ambient dirty air into the clean zone."
    ],
    "maintenance": [
      "Monthly: Inspect and wash or replace pre-filters located at the air intake to prevent premature loading of the HEPA filter.",
      "Quarterly: Measure UV-C lamp irradiance at 254 nm using an optical radiometer; replace bulbs when output drops below 70%.",
      "Annual: Certified anemometer testing of face velocity (0.36 to 0.54 m/s) and HEPA smoke pattern / particle count testing."
    ],
    "vivaQuestions": [
      {
        "question": "Why is a laminar flow hood considered unsafe for culturing pathogenic bacteria or human cell lines?",
        "answer": "A laminar flow hood is designed solely for product protection. It directs HEPA-filtered air outward across the bench directly towards the user.",
        "q": "Why is a laminar flow hood considered unsafe for culturing pathogenic bacteria or human cell lines?",
        "a": "A laminar flow hood is designed solely for product protection. It directs HEPA-filtered air outward across the bench directly towards the user."
      },
      {
        "question": "What is the difference between horizontal laminar flow and vertical laminar flow hoods?",
        "answer": "In horizontal laminar flow, HEPA-filtered air originates from the back wall and moves horizontally forward across the work surface towards the user. In vertical laminar flow, the HEPA filter is located at the top and air moves downward towards the work surface before exiting out the front opening..",
        "q": "What is the difference between horizontal laminar flow and vertical laminar flow hoods?",
        "a": "In horizontal laminar flow, HEPA-filtered air originates from the back wall and moves horizontally forward across the work surface towards the user. In vertical laminar flow, the HEPA filter is located at the top and air moves downward towards the work surface before exiting out the front opening.."
      },
      {
        "question": "What is meant by 'laminar' flow?",
        "answer": "Laminar flow refers to air moving in straight, parallel streamlines at uniform velocity without turbulence or eddy currents, preventing contaminated room air from infiltrating the sterile stream.",
        "q": "What is meant by 'laminar' flow?",
        "a": "Laminar flow refers to air moving in straight, parallel streamlines at uniform velocity without turbulence or eddy currents, preventing contaminated room air from infiltrating the sterile stream."
      },
      {
        "question": "How long should the UV lamp be turned on prior to working?",
        "answer": "Typically 15 to 30 minutes before starting work. Note that UV only disinfects surfaces directly exposed to line-of-sight radiation and does not replace chemical wipedown with 70% ethanol.",
        "q": "How long should the UV lamp be turned on prior to working?",
        "a": "Typically 15 to 30 minutes before starting work. Note that UV only disinfects surfaces directly exposed to line-of-sight radiation and does not replace chemical wipedown with 70% ethanol."
      },
      {
        "question": "What ISO cleanroom class does a working laminar flow clean bench provide?",
        "answer": "It provides an ISO Class 5 environment (equivalent to US Federal Standard 209E Class 100), containing no more than 3,520 particles of size ≥0.5 µm per cubic meter of air.",
        "q": "What ISO cleanroom class does a working laminar flow clean bench provide?",
        "a": "It provides an ISO Class 5 environment (equivalent to US Federal Standard 209E Class 100), containing no more than 3,520 particles of size ≥0.5 µm per cubic meter of air."
      }
    ],
    "description": "Aseptic product-protection hood providing particulate-free, sterile laminar airflow for non-hazardous materials, media prep, and plant tissue culture.",
    "parts": [
      {
        "part": "Control panel",
        "function": "Interface for operating the blower fan motor, fluorescent illumination light, and timing the germicidal UV disinfection cycle.",
        "name": "Control panel",
        "desc": "Interface for operating the blower fan motor, fluorescent illumination light, and timing the germicidal UV disinfection cycle."
      },
      {
        "part": "HEPA filter (inside)",
        "function": "High-efficiency particulate filter that purifies incoming air, removing 99.97% of airborne spores, bacteria, and particulates ≥0.3 µm.",
        "name": "HEPA filter (inside)",
        "desc": "High-efficiency particulate filter that purifies incoming air, removing 99.97% of airborne spores, bacteria, and particulates ≥0.3 µm."
      },
      {
        "part": "Work area",
        "function": "Smooth stainless steel bench where aseptic media pouring, petri dish manipulation, and plant tissue culture are performed.",
        "name": "Work area",
        "desc": "Smooth stainless steel bench where aseptic media pouring, petri dish manipulation, and plant tissue culture are performed."
      },
      {
        "part": "UV lamp (inside)",
        "function": "Shortwave 254 nm germicidal ultraviolet-C lamp used to disinfect interior surfaces prior to commencing laboratory work.",
        "name": "UV lamp (inside)",
        "desc": "Shortwave 254 nm germicidal ultraviolet-C lamp used to disinfect interior surfaces prior to commencing laboratory work."
      },
      {
        "part": "Air grille",
        "function": "Pre-filter intake grill where ambient room air enters the blower assembly before primary HEPA filtration.",
        "name": "Air grille",
        "desc": "Pre-filter intake grill where ambient room air enters the blower assembly before primary HEPA filtration."
      }
    ],
    "safety": [
      "WARNING: NEVER handle biohazardous pathogens, viral cultures, primate cells, or volatile hazardous chemicals in a laminar clean bench; exhaust air blows directly into your face.",
      "Never leave the germicidal UV lamp turned on while working; UV-C radiation causes skin burns and acute photokeratitis (welder's flash) in minutes.",
      "Avoid rapid hand gestures and excessive clutter that create turbulence and draw ambient dirty air into the clean zone."
    ],
    "technique": "Preparation and pouring of sterile microbiological agar plates and nutrient broths"
  },
  {
    "id": "co2-incubator",
    "number": 11,
    "name": "CO2 Incubator",
    "category": "Incubation & Culture",
    "icon": "🧫",
    "image": "assets/equipment/co2_incubator.png",
    "shortDesc": "Specialized cell culture chamber providing a strictly controlled in vitro environment simulating physiological conditions (37°C, 5% CO2, 95% humidity).",
    "principle": "Replicates in vivo physiological conditions for mammalian cells. Maintains precise temperature (37.0°C ± 0.1°C) using air-jacket or water-jacket heating. An infrared (IR) or thermal conductivity (TC) sensor monitors CO2 gas, controlling a solenoid valve that injects pure CO2 to maintain 5.0% CO2. This equilibrates with sodium bicarbonate in the cell culture medium (CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3⁻) to buffer physiological pH at 7.2-7.4. A water pan provides 90-95% relative humidity to prevent culture evaporation.",
    "labeledParts": [
      {
        "part": "Control panel (temperature, CO2, humidity)",
        "function": "Digital microprocessor regulating temperature setpoint (37°C), CO2 concentration (5.0%), high-temp decontamination cycles, and alarm thresholds.",
        "name": "Control panel (temperature, CO2, humidity)",
        "desc": "Digital microprocessor regulating temperature setpoint (37°C), CO2 concentration (5.0%), high-temp decontamination cycles, and alarm thresholds."
      },
      {
        "part": "HEPA filter (inside)",
        "function": "Internal recirculation HEPA filter that continuously cleans the inner atmosphere to maintain ISO Class 5 air quality within 5 minutes of door closure.",
        "name": "HEPA filter (inside)",
        "desc": "Internal recirculation HEPA filter that continuously cleans the inner atmosphere to maintain ISO Class 5 air quality within 5 minutes of door closure."
      },
      {
        "part": "Shelves",
        "function": "Electropolished stainless steel or copper perforated shelves providing uniform heat transfer and accommodating culture flasks and multi-well plates.",
        "name": "Shelves",
        "desc": "Electropolished stainless steel or copper perforated shelves providing uniform heat transfer and accommodating culture flasks and multi-well plates."
      },
      {
        "part": "Inner door (glass)",
        "function": "Gas-tight tempered glass door allowing inspection of cultures without disrupting internal CO2, temperature, and humidity levels.",
        "name": "Inner door (glass)",
        "desc": "Gas-tight tempered glass door allowing inspection of cultures without disrupting internal CO2, temperature, and humidity levels."
      },
      {
        "part": "Outer door",
        "function": "Heated insulated steel door with magnetic gasket that prevents condensation on the inner glass door and seals the incubator cavity.",
        "name": "Outer door",
        "desc": "Heated insulated steel door with magnetic gasket that prevents condensation on the inner glass door and seals the incubator cavity."
      }
    ],
    "applications": [
      "Propagation of primary human and rodent cell cultures (fibroblasts, epithelial cells)",
      "Stem cell culture (embryonic stem cells, induced pluripotent stem cells / iPSCs)",
      "Cancer cell line maintenance (HeLa, MCF-7, HEK293, CHO cells)",
      "In vitro fertilization (IVF) embryo culture and organoid development",
      "Monoclonal antibody production using hybridoma culture"
    ],
    "sop": [
      "1. Ensure the gas supply cylinder (medical-grade 99.5% CO2) has sufficient tank pressure (>500 psi) and regulator pressure is set to 15 psi (1 bar).",
      "2. Fill the humidity water reservoir pan with autoclaved sterile ultra-pure water containing a trace antimicrobial agent (e.g., copper sulfate or sterile water disinfectant).",
      "3. Verify sensor readings on the front panel: Temperature (37.0°C), CO2 (5.0%), and Humidity (>90%).",
      "4. Open outer door, inspect flasks through the inner glass door, and minimize the duration the inner glass door remains open (<15 seconds).",
      "5. Place culture flasks (with vented 0.2 µm filter caps) onto perforated shelves, allowing spacing for air circulation.",
      "6. Close inner glass door tightly, then close outer heated door.",
      "7. Record daily temperature and CO2 values in the equipment logbook."
    ],
    "precautions": [
      "Always use culture flasks with vented 0.22 µm hydrophobic filter caps (or loosen solid caps by 1/4 turn) to allow CO2 gas exchange for pH buffering.",
      "Never leave the inner glass door open longer than necessary; rapid CO2 drops trigger long recovery times and stress cells.",
      "Change humidity pan water every 1-2 weeks to prevent fungal contamination (Aspergillus, Penicillium) which thrives in warm humid chambers."
    ],
    "maintenance": [
      "Bi-weekly: Empty, clean, and autoclave the humidity pan; refill with fresh sterile deionized water.",
      "Monthly: Validate CO2 calibration using an external calibrated Fyrite analyzer or handheld IR sensor.",
      "Semi-annual / Annual: Perform high-temperature decontamination cycle (160°C dry heat or 90°C moist heat decontamination cycle built into modern units)."
    ],
    "vivaQuestions": [
      {
        "question": "Why is 5% CO2 required for mammalian cell culture?",
        "answer": "Standard mammalian cell culture media (like DMEM and RPMI-1640) use a sodium bicarbonate (NaHCO3) buffering system. The 5% gaseous CO2 dissolves into the media, establishing equilibrium: CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3⁻.",
        "q": "Why is 5% CO2 required for mammalian cell culture?",
        "a": "Standard mammalian cell culture media (like DMEM and RPMI-1640) use a sodium bicarbonate (NaHCO3) buffering system. The 5% gaseous CO2 dissolves into the media, establishing equilibrium: CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3⁻."
      },
      {
        "question": "Why must the humidity inside a CO2 incubator be maintained above 90-95%?",
        "answer": "At 37°C without high relative humidity, water would evaporate rapidly from culture media in multi-well plates and flasks. This would concentrate salts, amino acids, and nutrients, causing hyperosmotic shock and cell death.",
        "q": "Why must the humidity inside a CO2 incubator be maintained above 90-95%?",
        "a": "At 37°C without high relative humidity, water would evaporate rapidly from culture media in multi-well plates and flasks. This would concentrate salts, amino acids, and nutrients, causing hyperosmotic shock and cell death."
      },
      {
        "question": "What is the difference between an IR sensor and a Thermal Conductivity (TC) sensor for measuring CO2?",
        "answer": "A Thermal Conductivity (TC) sensor measures CO2 based on the thermal resistance of air, but its accuracy is heavily distorted by fluctuations in humidity and temperature whenever the door opens. An Infrared (IR) sensor measures CO2 by optical absorbance at 4.26 µm, providing rapid, accurate, and humidity-independent readings..",
        "q": "What is the difference between an IR sensor and a Thermal Conductivity (TC) sensor for measuring CO2?",
        "a": "A Thermal Conductivity (TC) sensor measures CO2 based on the thermal resistance of air, but its accuracy is heavily distorted by fluctuations in humidity and temperature whenever the door opens. An Infrared (IR) sensor measures CO2 by optical absorbance at 4.26 µm, providing rapid, accurate, and humidity-independent readings.."
      },
      {
        "question": "Why are incubator shelves perforated?",
        "answer": "Perforations allow uninhibited vertical and horizontal convective circulation of warm, humidified, CO2-rich air, ensuring identical temperature and gas concentrations across all shelves.",
        "q": "Why are incubator shelves perforated?",
        "a": "Perforations allow uninhibited vertical and horizontal convective circulation of warm, humidified, CO2-rich air, ensuring identical temperature and gas concentrations across all shelves."
      },
      {
        "question": "What is Phenol Red and how does it signal pH changes in culture media?",
        "answer": "Phenol red is a pH indicator dye included in culture media. At normal physiological pH (7.2-7.4), it is reddish-orange.",
        "q": "What is Phenol Red and how does it signal pH changes in culture media?",
        "a": "Phenol red is a pH indicator dye included in culture media. At normal physiological pH (7.2-7.4), it is reddish-orange."
      }
    ],
    "description": "Specialized cell culture chamber providing a strictly controlled in vitro environment simulating physiological conditions (37°C, 5% CO2, 95% humidity).",
    "parts": [
      {
        "part": "Control panel (temperature, CO2, humidity)",
        "function": "Digital microprocessor regulating temperature setpoint (37°C), CO2 concentration (5.0%), high-temp decontamination cycles, and alarm thresholds.",
        "name": "Control panel (temperature, CO2, humidity)",
        "desc": "Digital microprocessor regulating temperature setpoint (37°C), CO2 concentration (5.0%), high-temp decontamination cycles, and alarm thresholds."
      },
      {
        "part": "HEPA filter (inside)",
        "function": "Internal recirculation HEPA filter that continuously cleans the inner atmosphere to maintain ISO Class 5 air quality within 5 minutes of door closure.",
        "name": "HEPA filter (inside)",
        "desc": "Internal recirculation HEPA filter that continuously cleans the inner atmosphere to maintain ISO Class 5 air quality within 5 minutes of door closure."
      },
      {
        "part": "Shelves",
        "function": "Electropolished stainless steel or copper perforated shelves providing uniform heat transfer and accommodating culture flasks and multi-well plates.",
        "name": "Shelves",
        "desc": "Electropolished stainless steel or copper perforated shelves providing uniform heat transfer and accommodating culture flasks and multi-well plates."
      },
      {
        "part": "Inner door (glass)",
        "function": "Gas-tight tempered glass door allowing inspection of cultures without disrupting internal CO2, temperature, and humidity levels.",
        "name": "Inner door (glass)",
        "desc": "Gas-tight tempered glass door allowing inspection of cultures without disrupting internal CO2, temperature, and humidity levels."
      },
      {
        "part": "Outer door",
        "function": "Heated insulated steel door with magnetic gasket that prevents condensation on the inner glass door and seals the incubator cavity.",
        "name": "Outer door",
        "desc": "Heated insulated steel door with magnetic gasket that prevents condensation on the inner glass door and seals the incubator cavity."
      }
    ],
    "safety": [
      "Always use culture flasks with vented 0.22 µm hydrophobic filter caps (or loosen solid caps by 1/4 turn) to allow CO2 gas exchange for pH buffering.",
      "Never leave the inner glass door open longer than necessary; rapid CO2 drops trigger long recovery times and stress cells.",
      "Change humidity pan water every 1-2 weeks to prevent fungal contamination (Aspergillus, Penicillium) which thrives in warm humid chambers."
    ],
    "technique": "Propagation of primary human and rodent cell cultures (fibroblasts, epithelial cells)"
  },
  {
    "id": "spectrophotometer",
    "number": 12,
    "name": "Spectrophotometer (UV-Vis)",
    "category": "Spectroscopy & Photometry",
    "icon": "🌈",
    "image": "assets/equipment/spectrophotometer.png",
    "shortDesc": "Quantitative analytical instrument measuring the intensity of light absorbed or transmitted by chemical and biological samples across UV and visible spectra (190–1100 nm).",
    "principle": "Operates on the Beer-Lambert Law: Absorbance A = ε · c · l, where A is absorbance, ε is molar absorptivity (L·mol⁻¹·cm⁻¹), c is sample concentration (mol/L), and l is optical pathlength (usually 1 cm). Light emitted by deuterium (UV, 190-380 nm) and tungsten-halogen (visible, 380-1100 nm) lamps passes through a monochromator (diffraction grating) to isolate a specific analytical wavelength. The beam passes through the sample cuvette, and unabsorbed light strikes a photodiode or photomultiplier detector.",
    "labeledParts": [
      {
        "part": "Sample compartment",
        "function": "Light-tight chamber housing the cuvette holder (accommodating standard 1 cm quartz, glass, or plastic cuvettes) in the optical beam path.",
        "name": "Sample compartment",
        "desc": "Light-tight chamber housing the cuvette holder (accommodating standard 1 cm quartz, glass, or plastic cuvettes) in the optical beam path."
      },
      {
        "part": "Dual light source lamps",
        "function": "Deuterium arc lamp supplying continuous ultraviolet spectrum (190–380 nm) and Tungsten-halogen lamp supplying visible to near-infrared spectrum (380–1100 nm).",
        "name": "Dual light source lamps",
        "desc": "Deuterium arc lamp supplying continuous ultraviolet spectrum (190–380 nm) and Tungsten-halogen lamp supplying visible to near-infrared spectrum (380–1100 nm)."
      },
      {
        "part": "Monochromator & diffraction grating",
        "function": "High-resolution holographic concave grating and optical entrance/exit slits that disperse white light into component wavelengths and select a narrow bandpass (1–2 nm).",
        "name": "Monochromator & diffraction grating",
        "desc": "High-resolution holographic concave grating and optical entrance/exit slits that disperse white light into component wavelengths and select a narrow bandpass (1–2 nm)."
      },
      {
        "part": "Standard 1 cm optical cuvette holder",
        "function": "Precision-aligned compartment holding 10 mm pathlength quartz or optical glass cuvettes directly in the focal beam path.",
        "name": "Standard 1 cm optical cuvette holder",
        "desc": "Precision-aligned compartment holding 10 mm pathlength quartz or optical glass cuvettes directly in the focal beam path."
      },
      {
        "part": "Photodiode / PMT detector",
        "function": "High-sensitivity silicon photodetector converting transmitted photon flux into an electric current proportional to light intensity (I vs I₀).",
        "name": "Photodiode / PMT detector",
        "desc": "High-sensitivity silicon photodetector converting transmitted photon flux into an electric current proportional to light intensity (I vs I₀)."
      },
      {
        "part": "Display screen",
        "function": "Digital screen showing real-time absorbance, transmittance percentage (%T), wavelength selection, kinetic curves, and photometric concentration values.",
        "name": "Display screen",
        "desc": "Digital screen showing real-time absorbance, transmittance percentage (%T), wavelength selection, kinetic curves, and photometric concentration values."
      },
      {
        "part": "Control panel",
        "function": "Keypad interface used to zero the instrument ('blank' calibration), set target wavelengths, run full spectral scans, and configure quantitative factor modes.",
        "name": "Control panel",
        "desc": "Keypad interface used to zero the instrument ('blank' calibration), set target wavelengths, run full spectral scans, and configure quantitative factor modes."
      }
    ],
    "applications": [
      "Quantifying nucleic acids (DNA/RNA absorbance at 260 nm) and assessing purity (A260/A280)",
      "Estimating protein concentration via Bradford, BCA, Lowry, or direct A280 assays",
      "Measuring bacterial growth curves and cell density via Optical Density at 600 nm (OD600)",
      "Enzyme kinetics assays (monitoring substrate depletion or product formation over time)",
      "Quantifying chlorophyll, carotenoids, and biochemical secondary metabolites"
    ],
    "sop": [
      "1. Switch on the spectrophotometer and allow lamps to warm up for 15-20 minutes for stable lamp output.",
      "2. Select the analytical wavelength (e.g. 260 nm for DNA, 595 nm for Bradford, 600 nm for bacterial OD).",
      "3. Select appropriate cuvettes: Quartz cuvettes for UV (<340 nm); optical glass or polystyrene plastic cuvettes for visible (>340 nm).",
      "4. Fill a clean cuvette with the reference blank solution (buffer/water used to dissolve sample); wipe optical faces with lint-free lens paper.",
      "5. Insert blank into the sample holder matching the beam direction, close lid, and press 'Zero / Blank' to set Absorbance to 0.000.",
      "6. Remove blank, insert sample cuvette oriented identically, close compartment lid, and record absorbance reading.",
      "7. Rinse cuvettes thoroughly with deionized water between consecutive samples."
    ],
    "precautions": [
      "Never use standard plastic or glass cuvettes below 340 nm; glass and standard plastics absorb UV light strongly, causing 100% false absorbance. Always use quartz cuvettes for UV measurements.",
      "Always wipe the two transparent optical faces of the cuvette with lens tissue; finger smudges and liquid droplets cause light scattering.",
      "Avoid air bubbles in the cuvette; micro-bubbles reflect light and cause erratic absorbance readings."
    ],
    "maintenance": [
      "Daily: Thoroughly clean quartz cuvettes with pure water, 70% ethanol, or mild acid bath (never abrasive scrubbers).",
      "Monthly: Verify wavelength accuracy using standard holmium oxide glass filter or calibrated optical standards.",
      "Annual: Check deuterium and tungsten lamp hours and replace when intensity drops or noise increases."
    ],
    "vivaQuestions": [
      {
        "question": "State the Beer-Lambert Law and define all terms.?",
        "answer": "A = ε · c · l, where A is Absorbance (dimensionless), ε is the molar extinction coefficient (L·mol⁻¹·cm⁻¹), c is the molar concentration of the analyte (mol/L), and l is the optical pathlength through the cuvette (typically 1.0 cm).",
        "q": "State the Beer-Lambert Law and define all terms.?",
        "a": "A = ε · c · l, where A is Absorbance (dimensionless), ε is the molar extinction coefficient (L·mol⁻¹·cm⁻¹), c is the molar concentration of the analyte (mol/L), and l is the optical pathlength through the cuvette (typically 1.0 cm)."
      },
      {
        "question": "Why must quartz cuvettes be used for measuring DNA at 260 nm instead of glass or polystyrene?",
        "answer": "Glass and standard polystyrene plastics absorb ultraviolet radiation strongly below 340 nm. Quartz (fused silica) is transparent down to ~190 nm, allowing UV light to pass through unobstructed to measure nucleic acids at 260 nm.",
        "q": "Why must quartz cuvettes be used for measuring DNA at 260 nm instead of glass or polystyrene?",
        "a": "Glass and standard polystyrene plastics absorb ultraviolet radiation strongly below 340 nm. Quartz (fused silica) is transparent down to ~190 nm, allowing UV light to pass through unobstructed to measure nucleic acids at 260 nm."
      },
      {
        "question": "What does an A260/A280 ratio indicate for DNA and RNA samples?",
        "answer": "The A260/A280 ratio indicates nucleic acid purity against protein contamination. Pure double-stranded DNA has an A260/A280 ratio of ~1.8; pure RNA has a ratio of ~2.0.",
        "q": "What does an A260/A280 ratio indicate for DNA and RNA samples?",
        "a": "The A260/A280 ratio indicates nucleic acid purity against protein contamination. Pure double-stranded DNA has an A260/A280 ratio of ~1.8; pure RNA has a ratio of ~2.0."
      },
      {
        "question": "What is the difference between Absorbance and Optical Density (OD)?",
        "answer": "Absorbance refers to light absorbed by electronic transitions in chemical molecules. Optical Density (such as OD600 in bacterial cultures) measures light scattering: bacterial cells do not absorb 600 nm light, but rather scatter it out of the optical detector's path..",
        "q": "What is the difference between Absorbance and Optical Density (OD)?",
        "a": "Absorbance refers to light absorbed by electronic transitions in chemical molecules. Optical Density (such as OD600 in bacterial cultures) measures light scattering: bacterial cells do not absorb 600 nm light, but rather scatter it out of the optical detector's path.."
      },
      {
        "question": "What are the two standard light sources inside a UV-Vis spectrophotometer?",
        "answer": "A Deuterium arc lamp, which emits a continuous spectrum in the ultraviolet range (190 nm to 380 nm); and a Tungsten-Halogen lamp, which provides continuous illumination across the visible and near-infrared range (380 nm to 1100 nm).",
        "q": "What are the two standard light sources inside a UV-Vis spectrophotometer?",
        "a": "A Deuterium arc lamp, which emits a continuous spectrum in the ultraviolet range (190 nm to 380 nm); and a Tungsten-Halogen lamp, which provides continuous illumination across the visible and near-infrared range (380 nm to 1100 nm)."
      }
    ],
    "description": "Quantitative analytical instrument measuring the intensity of light absorbed or transmitted by chemical and biological samples across UV and visible spectra (190–1100 nm).",
    "parts": [
      {
        "part": "Sample compartment",
        "function": "Light-tight chamber housing the cuvette holder (accommodating standard 1 cm quartz, glass, or plastic cuvettes) in the optical beam path.",
        "name": "Sample compartment",
        "desc": "Light-tight chamber housing the cuvette holder (accommodating standard 1 cm quartz, glass, or plastic cuvettes) in the optical beam path."
      },
      {
        "part": "Dual light source lamps",
        "function": "Deuterium arc lamp supplying continuous ultraviolet spectrum (190–380 nm) and Tungsten-halogen lamp supplying visible to near-infrared spectrum (380–1100 nm).",
        "name": "Dual light source lamps",
        "desc": "Deuterium arc lamp supplying continuous ultraviolet spectrum (190–380 nm) and Tungsten-halogen lamp supplying visible to near-infrared spectrum (380–1100 nm)."
      },
      {
        "part": "Monochromator & diffraction grating",
        "function": "High-resolution holographic concave grating and optical entrance/exit slits that disperse white light into component wavelengths and select a narrow bandpass (1–2 nm).",
        "name": "Monochromator & diffraction grating",
        "desc": "High-resolution holographic concave grating and optical entrance/exit slits that disperse white light into component wavelengths and select a narrow bandpass (1–2 nm)."
      },
      {
        "part": "Standard 1 cm optical cuvette holder",
        "function": "Precision-aligned compartment holding 10 mm pathlength quartz or optical glass cuvettes directly in the focal beam path.",
        "name": "Standard 1 cm optical cuvette holder",
        "desc": "Precision-aligned compartment holding 10 mm pathlength quartz or optical glass cuvettes directly in the focal beam path."
      },
      {
        "part": "Photodiode / PMT detector",
        "function": "High-sensitivity silicon photodetector converting transmitted photon flux into an electric current proportional to light intensity (I vs I₀).",
        "name": "Photodiode / PMT detector",
        "desc": "High-sensitivity silicon photodetector converting transmitted photon flux into an electric current proportional to light intensity (I vs I₀)."
      },
      {
        "part": "Display screen",
        "function": "Digital screen showing real-time absorbance, transmittance percentage (%T), wavelength selection, kinetic curves, and photometric concentration values.",
        "name": "Display screen",
        "desc": "Digital screen showing real-time absorbance, transmittance percentage (%T), wavelength selection, kinetic curves, and photometric concentration values."
      },
      {
        "part": "Control panel",
        "function": "Keypad interface used to zero the instrument ('blank' calibration), set target wavelengths, run full spectral scans, and configure quantitative factor modes.",
        "name": "Control panel",
        "desc": "Keypad interface used to zero the instrument ('blank' calibration), set target wavelengths, run full spectral scans, and configure quantitative factor modes."
      }
    ],
    "safety": [
      "Never use standard plastic or glass cuvettes below 340 nm; glass and standard plastics absorb UV light strongly, causing 100% false absorbance. Always use quartz cuvettes for UV measurements.",
      "Always wipe the two transparent optical faces of the cuvette with lens tissue; finger smudges and liquid droplets cause light scattering.",
      "Avoid air bubbles in the cuvette; micro-bubbles reflect light and cause erratic absorbance readings."
    ],
    "technique": "Quantifying nucleic acids (DNA/RNA absorbance at 260 nm) and assessing purity (A260/A280)"
  },
  {
    "id": "nanodrop",
    "number": 13,
    "name": "NanoDrop (Microvolume Spectrophotometer)",
    "category": "Spectroscopy & Photometry",
    "icon": "💧",
    "image": "assets/equipment/nanodrop.png",
    "shortDesc": "Microvolume UV-Vis spectrophotometer utilizing surface tension to measure nucleic acid and protein concentrations using only 1–2 µL of sample without cuvettes.",
    "principle": "Uses surface tension to hold a micro-droplet (0.5–2.0 µL) between two optical fiber pedestals. When the upper arm is lowered, the sample forms an liquid column bridging the gap. Light from a pulsed xenon flash lamp is transmitted through the sample via optical fibers. The instrument automatically modulates the physical pathlength between 1.0 mm and 0.05 mm (virtual 10-fold and 200-fold dilution), enabling accurate measurement across vast dynamic concentration ranges (2 ng/µL to 15,000 ng/µL dsDNA) without manual sample dilution.",
    "labeledParts": [
      {
        "part": "Pedestal (sample spot)",
        "function": "Precision polished stainless steel optical pedestal housing internal receiving optical fiber where the 1-2 µL micro-droplet is pipetted.",
        "name": "Pedestal (sample spot)",
        "desc": "Precision polished stainless steel optical pedestal housing internal receiving optical fiber where the 1-2 µL micro-droplet is pipetted."
      },
      {
        "part": "Arm",
        "function": "Movable upper arm housing the transmitting optical fiber; lowers into position to pull the liquid droplet into a precise optical column.",
        "name": "Arm",
        "desc": "Movable upper arm housing the transmitting optical fiber; lowers into position to pull the liquid droplet into a precise optical column."
      },
      {
        "part": "Pulsed xenon flash lamp",
        "function": "High-energy broad-spectrum (190–840 nm) flash lamp with microsecond pulse intervals, requiring zero warm-up time and lasting over 1 billion flashes.",
        "name": "Pulsed xenon flash lamp",
        "desc": "High-energy broad-spectrum (190–840 nm) flash lamp with microsecond pulse intervals, requiring zero warm-up time and lasting over 1 billion flashes."
      },
      {
        "part": "Optical fiber transmission cables",
        "function": "Quartz fiber optic cables directing pulsed light from the upper arm through the micro-column to the linear CCD array spectrometer.",
        "name": "Optical fiber transmission cables",
        "desc": "Quartz fiber optic cables directing pulsed light from the upper arm through the micro-column to the linear CCD array spectrometer."
      },
      {
        "part": "Linear stepper motor actuator",
        "function": "Precision actuator modulating the vertical gap between pedestals from 1.0 mm down to 0.05 mm, providing automatic pathlength modulation for high-concentration samples.",
        "name": "Linear stepper motor actuator",
        "desc": "Precision actuator modulating the vertical gap between pedestals from 1.0 mm down to 0.05 mm, providing automatic pathlength modulation for high-concentration samples."
      },
      {
        "part": "Display screen (concentration & purity)",
        "function": "Integrated touch screen showing spectral absorption curves, calculated sample concentration (ng/µL), A260/A280 ratio, and A260/A230 ratio.",
        "name": "Display screen (concentration & purity)",
        "desc": "Integrated touch screen showing spectral absorption curves, calculated sample concentration (ng/µL), A260/A280 ratio, and A260/A230 ratio."
      }
    ],
    "applications": [
      "Rapid quantification of isolated plasmid DNA, genomic DNA, and total RNA",
      "Quality control before downstream Next-Generation Sequencing (NGS) and microarray",
      "Purity assessment of PCR purification products and cDNA synthesis",
      "Direct A280 protein quantification and labeled microarray probe fluorophore incorporation",
      "Microvolume analysis of precious clinical, forensic, or low-yield biopsy samples"
    ],
    "sop": [
      "1. Clean optical pedestals (upper and lower) with a dry lint-free laboratory wipe (Kimwipe).",
      "2. Select the analysis module on the touch screen (e.g. 'dsDNA', 'RNA', or 'Protein A280').",
      "3. Pipette 1.0–2.0 µL of blank buffer (the exact buffer/water the nucleic acid is dissolved in) onto the lower pedestal.",
      "4. Lower the arm gently, verify droplet bridge formation, and tap 'Blank' on the screen.",
      "5. Raise the arm and wipe both pedestals dry with a clean Kimwipe.",
      "6. Pipette 1.0–2.0 µL of nucleic acid sample onto the pedestal, lower the arm, and tap 'Measure'.",
      "7. Record concentration (ng/µL), A260/A280 ratio, A260/A230 ratio, and inspect spectral curve for contaminants.",
      "8. Wipe pedestals thoroughly with a dry Kimwipe between samples; perform final wipe with deionized water at session end."
    ],
    "precautions": [
      "Always pipet carefully to avoid micro-bubbles on the pedestal; bubbles break the liquid column and cause massive measurement errors.",
      "Never allow dried DNA, RNA, or protein to crystallize on optical pedestals; unconditioned pedestals lose surface tension hydrophobicity.",
      "Always use the exact buffer used to elute the sample for the blank (e.g. 10 mM Tris-HCl or TE buffer); blanking with water for TE-eluted samples distorts A260/A280 ratios."
    ],
    "maintenance": [
      "Daily: Clean with deionized water on a Kimwipe at the end of the day; never use aggressive organic solvents like acetone.",
      "Weekly: Perform pedestal conditioning using specialized conditioning compound (PR-1) if sample droplet fails to bead up symmetrically.",
      "Annual: Calibration check using calibrated calibration fluid (CF-1) to verify optical pathlength accuracy."
    ],
    "vivaQuestions": [
      {
        "question": "How does NanoDrop measure high-concentration DNA samples without manual dilution?",
        "answer": "NanoDrop utilizes automatic pathlength modulation. By dynamically adjusting the distance between the two optical pedestals from 1.0 mm down to 0.05 mm (a 20-fold reduction in pathlength), it decreases effective absorbance according to Beer's Law (A = ε·c·l), allowing direct measurement of up to 15,000 ng/µL dsDNA..",
        "q": "How does NanoDrop measure high-concentration DNA samples without manual dilution?",
        "a": "NanoDrop utilizes automatic pathlength modulation. By dynamically adjusting the distance between the two optical pedestals from 1.0 mm down to 0.05 mm (a 20-fold reduction in pathlength), it decreases effective absorbance according to Beer's Law (A = ε·c·l), allowing direct measurement of up to 15,000 ng/µL dsDNA.."
      },
      {
        "question": "What does an abnormal A260/A230 ratio indicate?",
        "answer": "A low A260/A230 ratio (<1.8) indicates contamination by organic compounds, chaotropic salts, or solvents used in extraction, such as guanidine thiocyanate, phenol, TRIzol, glycogen, or EDTA, which absorb strongly near 230 nm.",
        "q": "What does an abnormal A260/A230 ratio indicate?",
        "a": "A low A260/A230 ratio (<1.8) indicates contamination by organic compounds, chaotropic salts, or solvents used in extraction, such as guanidine thiocyanate, phenol, TRIzol, glycogen, or EDTA, which absorb strongly near 230 nm."
      },
      {
        "question": "Why is NanoDrop preferable over traditional cuvette spectrophotometers for PCR and NGS workflows?",
        "answer": "NanoDrop requires only 1-2 µL of sample without dilution, conserving precious template, and completes measurements in under 5 seconds with zero cuvette washing steps.",
        "q": "Why is NanoDrop preferable over traditional cuvette spectrophotometers for PCR and NGS workflows?",
        "a": "NanoDrop requires only 1-2 µL of sample without dilution, conserving precious template, and completes measurements in under 5 seconds with zero cuvette washing steps."
      },
      {
        "question": "What is the extinction coefficient factor used by NanoDrop for dsDNA at 260 nm?",
        "answer": "An optical density of 1.0 at 260 nm (with a standard 10 mm pathlength) corresponds to approximately 50 µg/mL (50 ng/µL) of double-stranded DNA (40 ng/µL for single-stranded RNA, 33 ng/µL for single-stranded DNA).",
        "q": "What is the extinction coefficient factor used by NanoDrop for dsDNA at 260 nm?",
        "a": "An optical density of 1.0 at 260 nm (with a standard 10 mm pathlength) corresponds to approximately 50 µg/mL (50 ng/µL) of double-stranded DNA (40 ng/µL for single-stranded RNA, 33 ng/µL for single-stranded DNA)."
      },
      {
        "question": "Why should you never use Kimwipes with added lotions or abrasives to wipe the pedestal?",
        "answer": "Lotions deposit oily films that contaminate subsequent UV spectra, and abrasive materials scratch the optical quartz fiber tips, permanently degrading optical transmission.",
        "q": "Why should you never use Kimwipes with added lotions or abrasives to wipe the pedestal?",
        "a": "Lotions deposit oily films that contaminate subsequent UV spectra, and abrasive materials scratch the optical quartz fiber tips, permanently degrading optical transmission."
      }
    ],
    "description": "Microvolume UV-Vis spectrophotometer utilizing surface tension to measure nucleic acid and protein concentrations using only 1–2 µL of sample without cuvettes.",
    "parts": [
      {
        "part": "Pedestal (sample spot)",
        "function": "Precision polished stainless steel optical pedestal housing internal receiving optical fiber where the 1-2 µL micro-droplet is pipetted.",
        "name": "Pedestal (sample spot)",
        "desc": "Precision polished stainless steel optical pedestal housing internal receiving optical fiber where the 1-2 µL micro-droplet is pipetted."
      },
      {
        "part": "Arm",
        "function": "Movable upper arm housing the transmitting optical fiber; lowers into position to pull the liquid droplet into a precise optical column.",
        "name": "Arm",
        "desc": "Movable upper arm housing the transmitting optical fiber; lowers into position to pull the liquid droplet into a precise optical column."
      },
      {
        "part": "Pulsed xenon flash lamp",
        "function": "High-energy broad-spectrum (190–840 nm) flash lamp with microsecond pulse intervals, requiring zero warm-up time and lasting over 1 billion flashes.",
        "name": "Pulsed xenon flash lamp",
        "desc": "High-energy broad-spectrum (190–840 nm) flash lamp with microsecond pulse intervals, requiring zero warm-up time and lasting over 1 billion flashes."
      },
      {
        "part": "Optical fiber transmission cables",
        "function": "Quartz fiber optic cables directing pulsed light from the upper arm through the micro-column to the linear CCD array spectrometer.",
        "name": "Optical fiber transmission cables",
        "desc": "Quartz fiber optic cables directing pulsed light from the upper arm through the micro-column to the linear CCD array spectrometer."
      },
      {
        "part": "Linear stepper motor actuator",
        "function": "Precision actuator modulating the vertical gap between pedestals from 1.0 mm down to 0.05 mm, providing automatic pathlength modulation for high-concentration samples.",
        "name": "Linear stepper motor actuator",
        "desc": "Precision actuator modulating the vertical gap between pedestals from 1.0 mm down to 0.05 mm, providing automatic pathlength modulation for high-concentration samples."
      },
      {
        "part": "Display screen (concentration & purity)",
        "function": "Integrated touch screen showing spectral absorption curves, calculated sample concentration (ng/µL), A260/A280 ratio, and A260/A230 ratio.",
        "name": "Display screen (concentration & purity)",
        "desc": "Integrated touch screen showing spectral absorption curves, calculated sample concentration (ng/µL), A260/A280 ratio, and A260/A230 ratio."
      }
    ],
    "safety": [
      "Always pipet carefully to avoid micro-bubbles on the pedestal; bubbles break the liquid column and cause massive measurement errors.",
      "Never allow dried DNA, RNA, or protein to crystallize on optical pedestals; unconditioned pedestals lose surface tension hydrophobicity.",
      "Always use the exact buffer used to elute the sample for the blank (e.g. 10 mM Tris-HCl or TE buffer); blanking with water for TE-eluted samples distorts A260/A280 ratios."
    ],
    "technique": "Rapid quantification of isolated plasmid DNA, genomic DNA, and total RNA"
  },
  {
    "id": "ph-meter",
    "number": 14,
    "name": "pH Meter",
    "category": "Analytical & Measurement",
    "icon": "🧪",
    "image": "assets/equipment/ph_meter.png",
    "shortDesc": "Potentiometric analytical instrument measuring hydrogen ion activity (pH) in aqueous solutions and buffers with high precision.",
    "principle": "Operates on potentiometry governed by the Nernst Equation: E = E₀ - (2.303 RT / F) · pH. A combination glass electrode houses an internal reference electrode (Ag/AgCl in 3M KCl) and a pH-sensing glass bulb. When immersed in solution, hydrogen ions (H⁺) exchange across the hydrated gel layer of the thin glass membrane, creating a potential difference relative to the stable reference half-cell. The voltmeter converts this potential (~59.16 mV per pH unit change at 25°C) into a direct digital pH reading.",
    "labeledParts": [
      {
        "part": "Electrode holder",
        "function": "Articulated mechanical arm holding the sensitive glass electrode securely, allowing smooth vertical and horizontal positioning into beakers.",
        "name": "Electrode holder",
        "desc": "Articulated mechanical arm holding the sensitive glass electrode securely, allowing smooth vertical and horizontal positioning into beakers."
      },
      {
        "part": "pH electrode",
        "function": "Combination glass sensor containing the H⁺-selective glass bulb, reference junction (porous ceramic frit), and internal Ag/AgCl reference elements.",
        "name": "pH electrode",
        "desc": "Combination glass sensor containing the H⁺-selective glass bulb, reference junction (porous ceramic frit), and internal Ag/AgCl reference elements."
      },
      {
        "part": "Porous ceramic reference junction",
        "function": "Microscopic liquid junction allowing slow, controlled outflow of 3M KCl electrolyte to establish liquid electrical contact with the sample without contaminating it.",
        "name": "Porous ceramic reference junction",
        "desc": "Microscopic liquid junction allowing slow, controlled outflow of 3M KCl electrolyte to establish liquid electrical contact with the sample without contaminating it."
      },
      {
        "part": "Internal Ag/AgCl reference half-cell",
        "function": "Silver wire coated with silver chloride in saturated 3M KCl electrolyte, providing an invariant reference potential.",
        "name": "Internal Ag/AgCl reference half-cell",
        "desc": "Silver wire coated with silver chloride in saturated 3M KCl electrolyte, providing an invariant reference potential."
      },
      {
        "part": "Automatic Temperature Compensation (ATC) probe",
        "function": "Built-in or external platinum RTD/thermistor measuring sample temperature to automatically adjust the Nernst slope factor.",
        "name": "Automatic Temperature Compensation (ATC) probe",
        "desc": "Built-in or external platinum RTD/thermistor measuring sample temperature to automatically adjust the Nernst slope factor."
      },
      {
        "part": "Beaker with sample",
        "function": "Container holding the test buffer or culture medium solution undergoing pH adjustment with a magnetic stir bar.",
        "name": "Beaker with sample",
        "desc": "Container holding the test buffer or culture medium solution undergoing pH adjustment with a magnetic stir bar."
      },
      {
        "part": "Display screen",
        "function": "Digital LCD/LED interface indicating real-time pH value, millivolt potential (mV), solution temperature, and calibration slope status.",
        "name": "Display screen",
        "desc": "Digital LCD/LED interface indicating real-time pH value, millivolt potential (mV), solution temperature, and calibration slope status."
      }
    ],
    "applications": [
      "Formulating biological buffers (Tris-HCl, PBS, HEPES, TAE, TBE) at precise physiological pH",
      "Adjusting pH of bacterial, yeast, and mammalian cell culture growth media",
      "Monitoring pH shifts during microbial fermentation kinetics and bioprocesses",
      "Preparing protein extraction, lysis, and enzyme assay buffers",
      "Environmental water testing and biochemical quality control"
    ],
    "sop": [
      "1. Remove storage cap containing 3M KCl from the electrode; rinse electrode bulb thoroughly with deionized water from a wash bottle and blot dry with lint-free tissue (do not rub).",
      "2. Calibrate using standard buffers: Immerse electrode in pH 7.00 buffer, allow reading to stabilize, and press 'Calibrate'.",
      "3. Rinse electrode with deionized water; immerse into secondary buffer (pH 4.00 for acidic range, or pH 10.01 for alkaline range) and confirm slope is between 95% and 102%.",
      "4. Rinse electrode and immerse into sample beaker; ensure the glass bulb and porous reference junction are fully submerged.",
      "5. Gently stir sample with a magnetic stirrer; wait for the stability indicator symbol on the display before recording pH.",
      "6. Adjust pH as needed using drops of 1M HCl or 1M NaOH while monitoring in real time.",
      "7. Post-measurement, rinse thoroughly with deionized water and store electrode submerged in 3M KCl storage solution."
    ],
    "precautions": [
      "CRITICAL: Never allow the pH electrode bulb to dry out; dehydration destroys the hydrated gel layer on the glass bulb, rendering it permanently sluggish or non-functional.",
      "Never store pH electrodes in deionized or distilled water; pure water leaches electrolyte ions out of the reference junction.",
      "Never rub or wipe the glass bulb vigorously with tissues; rubbing creates electrostatic charges that cause erratic, drifting readings. Always gently blot."
    ],
    "maintenance": [
      "Daily: Store electrode bulb submerged in 3M KCl storage buffer.",
      "Weekly: Inspect internal reference electrolyte level; top up with 3M KCl filling solution if low.",
      "Monthly: Clean organic or protein deposits off electrode using 0.1M HCl / pepsin solution for 15 minutes, followed by thorough rinsing and 3M KCl soak."
    ],
    "vivaQuestions": [
      {
        "question": "Explain the working principle of a combination glass pH electrode.?",
        "answer": "A combination electrode integrates an indicator electrode and reference electrode into one body. The indicator glass bulb develops an electrical potential proportional to hydrogen ion activity across a hydrated silicate gel layer.",
        "q": "Explain the working principle of a combination glass pH electrode.?",
        "a": "A combination electrode integrates an indicator electrode and reference electrode into one body. The indicator glass bulb develops an electrical potential proportional to hydrogen ion activity across a hydrated silicate gel layer."
      },
      {
        "question": "Why must a pH meter be calibrated with at least two standard buffer solutions?",
        "answer": "Two-point calibration establishes both the zero point (offset, using pH 7.00 buffer) and the response slope (sensitivity in mV/pH, using pH 4.00 or 10.01 buffer) to account for electrode aging, junction fouling, and temperature variations.",
        "q": "Why must a pH meter be calibrated with at least two standard buffer solutions?",
        "a": "Two-point calibration establishes both the zero point (offset, using pH 7.00 buffer) and the response slope (sensitivity in mV/pH, using pH 4.00 or 10.01 buffer) to account for electrode aging, junction fouling, and temperature variations."
      },
      {
        "question": "Why is a pH electrode stored in 3M KCl instead of distilled water?",
        "answer": "The internal reference electrolyte is 3M KCl. Storing the electrode in distilled water creates an extreme osmotic gradient that leaches KCl out through the porous ceramic junction and alters reference potential.",
        "q": "Why is a pH electrode stored in 3M KCl instead of distilled water?",
        "a": "The internal reference electrolyte is 3M KCl. Storing the electrode in distilled water creates an extreme osmotic gradient that leaches KCl out through the porous ceramic junction and alters reference potential."
      },
      {
        "question": "How does temperature affect pH measurement?",
        "answer": "According to the Nernst equation, electrode slope is directly dependent on absolute temperature (T in Kelvin): slope = 2.303 RT/F. Modern pH meters use Automatic Temperature Compensation (ATC) with a built-in temperature probe to correct the slope calculation for sample temperature..",
        "q": "How does temperature affect pH measurement?",
        "a": "According to the Nernst equation, electrode slope is directly dependent on absolute temperature (T in Kelvin): slope = 2.303 RT/F. Modern pH meters use Automatic Temperature Compensation (ATC) with a built-in temperature probe to correct the slope calculation for sample temperature.."
      },
      {
        "question": "Why does Tris buffer exhibit significant temperature sensitivity?",
        "answer": "Tris buffer has a temperature coefficient (dpKa/dT) of approximately -0.028 pH units per °C. A Tris solution adjusted to pH 8.0 at 25°C will rise to pH ~8.4 at 4°C, making temperature recording critical when preparing biochemical buffers.",
        "q": "Why does Tris buffer exhibit significant temperature sensitivity?",
        "a": "Tris buffer has a temperature coefficient (dpKa/dT) of approximately -0.028 pH units per °C. A Tris solution adjusted to pH 8.0 at 25°C will rise to pH ~8.4 at 4°C, making temperature recording critical when preparing biochemical buffers."
      }
    ],
    "description": "Potentiometric analytical instrument measuring hydrogen ion activity (pH) in aqueous solutions and buffers with high precision.",
    "parts": [
      {
        "part": "Electrode holder",
        "function": "Articulated mechanical arm holding the sensitive glass electrode securely, allowing smooth vertical and horizontal positioning into beakers.",
        "name": "Electrode holder",
        "desc": "Articulated mechanical arm holding the sensitive glass electrode securely, allowing smooth vertical and horizontal positioning into beakers."
      },
      {
        "part": "pH electrode",
        "function": "Combination glass sensor containing the H⁺-selective glass bulb, reference junction (porous ceramic frit), and internal Ag/AgCl reference elements.",
        "name": "pH electrode",
        "desc": "Combination glass sensor containing the H⁺-selective glass bulb, reference junction (porous ceramic frit), and internal Ag/AgCl reference elements."
      },
      {
        "part": "Porous ceramic reference junction",
        "function": "Microscopic liquid junction allowing slow, controlled outflow of 3M KCl electrolyte to establish liquid electrical contact with the sample without contaminating it.",
        "name": "Porous ceramic reference junction",
        "desc": "Microscopic liquid junction allowing slow, controlled outflow of 3M KCl electrolyte to establish liquid electrical contact with the sample without contaminating it."
      },
      {
        "part": "Internal Ag/AgCl reference half-cell",
        "function": "Silver wire coated with silver chloride in saturated 3M KCl electrolyte, providing an invariant reference potential.",
        "name": "Internal Ag/AgCl reference half-cell",
        "desc": "Silver wire coated with silver chloride in saturated 3M KCl electrolyte, providing an invariant reference potential."
      },
      {
        "part": "Automatic Temperature Compensation (ATC) probe",
        "function": "Built-in or external platinum RTD/thermistor measuring sample temperature to automatically adjust the Nernst slope factor.",
        "name": "Automatic Temperature Compensation (ATC) probe",
        "desc": "Built-in or external platinum RTD/thermistor measuring sample temperature to automatically adjust the Nernst slope factor."
      },
      {
        "part": "Beaker with sample",
        "function": "Container holding the test buffer or culture medium solution undergoing pH adjustment with a magnetic stir bar.",
        "name": "Beaker with sample",
        "desc": "Container holding the test buffer or culture medium solution undergoing pH adjustment with a magnetic stir bar."
      },
      {
        "part": "Display screen",
        "function": "Digital LCD/LED interface indicating real-time pH value, millivolt potential (mV), solution temperature, and calibration slope status.",
        "name": "Display screen",
        "desc": "Digital LCD/LED interface indicating real-time pH value, millivolt potential (mV), solution temperature, and calibration slope status."
      }
    ],
    "safety": [
      "CRITICAL: Never allow the pH electrode bulb to dry out; dehydration destroys the hydrated gel layer on the glass bulb, rendering it permanently sluggish or non-functional.",
      "Never store pH electrodes in deionized or distilled water; pure water leaches electrolyte ions out of the reference junction.",
      "Never rub or wipe the glass bulb vigorously with tissues; rubbing creates electrostatic charges that cause erratic, drifting readings. Always gently blot."
    ],
    "technique": "Formulating biological buffers (Tris-HCl, PBS, HEPES, TAE, TBE) at precise physiological pH"
  },
  {
    "id": "analytical-balance",
    "number": 15,
    "name": "Analytical Balance",
    "category": "Analytical & Measurement",
    "icon": "⚖️",
    "image": "assets/equipment/analytical_balance.png",
    "shortDesc": "High-precision laboratory weighing instrument capable of measuring sub-milligram mass increments (0.1 mg / 0.0001 g) inside a draft shield enclosure.",
    "principle": "Operates on the Electromagnetic Force Restoration (EMFR) principle. When a mass is placed on the weighing pan, an optical position sensor detects infinitesimal displacement of the lever mechanism. An internal electromagnetic coil increases electric current in a permanent magnetic field to restore the pan precisely back to its equilibrium null position. The current required to restore equilibrium is directly proportional to the gravitational force of the sample mass and is converted into a calibrated digital readout.",
    "labeledParts": [
      {
        "part": "Draft shield (glass enclosure)",
        "function": "Enclosed glass sliding-door chamber preventing ambient air currents and thermal air drafts from disturbing the sensitive weighing pan.",
        "name": "Draft shield (glass enclosure)",
        "desc": "Enclosed glass sliding-door chamber preventing ambient air currents and thermal air drafts from disturbing the sensitive weighing pan."
      },
      {
        "part": "Weighing pan",
        "function": "Precision polished non-magnetic stainless steel plate where weighing boats or vessels rest during mass measurement.",
        "name": "Weighing pan",
        "desc": "Precision polished non-magnetic stainless steel plate where weighing boats or vessels rest during mass measurement."
      },
      {
        "part": "EMFR compensation coil & permanent magnet",
        "function": "Electromagnetic Force Restoration actuator generating counteracting Lorentz force to maintain balance lever exactly at zero null position.",
        "name": "EMFR compensation coil & permanent magnet",
        "desc": "Electromagnetic Force Restoration actuator generating counteracting Lorentz force to maintain balance lever exactly at zero null position."
      },
      {
        "part": "Optical position null detector",
        "function": "Infrared LED and slotted photodiode detecting sub-micrometer lever displacement when mass is placed on the pan.",
        "name": "Optical position null detector",
        "desc": "Infrared LED and slotted photodiode detecting sub-micrometer lever displacement when mass is placed on the pan."
      },
      {
        "part": "Internal motorized calibration weight",
        "function": "Certified Class E2 internal test weight deployed automatically by an internal motor for temperature-triggered self-calibration (isoCAL).",
        "name": "Internal motorized calibration weight",
        "desc": "Certified Class E2 internal test weight deployed automatically by an internal motor for temperature-triggered self-calibration (isoCAL)."
      },
      {
        "part": "Spirit level bubble & leveling feet",
        "function": "Rear-mounted circular bubble level and adjustable threaded feet used to level the balance relative to local gravity.",
        "name": "Spirit level bubble & leveling feet",
        "desc": "Rear-mounted circular bubble level and adjustable threaded feet used to level the balance relative to local gravity."
      },
      {
        "part": "Display screen",
        "function": "High-contrast digital readout showing real-time mass to four decimal places (e.g. 0.0000 g), stability indicator (circle/star), and weighing units.",
        "name": "Display screen",
        "desc": "High-contrast digital readout showing real-time mass to four decimal places (e.g. 0.0000 g), stability indicator (circle/star), and weighing units."
      },
      {
        "part": "Control buttons",
        "function": "Tactile interface for TARE (zeroing vessel mass), calibration routine, units selection, and menu configuration.",
        "name": "Control buttons",
        "desc": "Tactile interface for TARE (zeroing vessel mass), calibration routine, units selection, and menu configuration."
      }
    ],
    "applications": [
      "Accurate massing of fine chemicals, antibiotics, and vitamins for media preparation",
      "Gravimetric calibration of micropipettes (measuring 1-1000 µL water density)",
      "Preparing analytical reference standards, molar solutions, and buffer reagents",
      "Quantifying biomass dry weight in microbial growth kinetics experiments",
      "Measuring enzyme powder masses for specific activity assays"
    ],
    "sop": [
      "1. Verify that the balance is perfectly level by inspecting the spirit level bubble indicator at the rear; adjust leveling feet if bubble is not centered.",
      "2. Ensure the weighing pan and glass draft shield chamber are clean and free of powder residues.",
      "3. Close all glass draft doors and press the TARE / Zero button; verify display reads 0.0000 g.",
      "4. Open the draft door, place a clean weighing boat or weighing paper onto the center of the pan, and close the door.",
      "5. Press TARE to zero the vessel weight (display reads 0.0000 g with tare indicator active).",
      "6. Open door, use a clean micro-spatula to add the chemical reagent into the boat gradually, and close door.",
      "7. Wait for the stability symbol to illuminate before recording the mass to 4 decimal places.",
      "8. Carefully remove weighing boat, clean any spilled powder with a camel-hair brush, and close draft shield doors."
    ],
    "precautions": [
      "Never weigh chemicals directly on the stainless steel pan; always use a weighing boat, weighing funnel, or glass beaker.",
      "Always close all draft shield doors before recording the weight; room air currents disrupt sub-milligram measurements.",
      "Never weigh hot or cold objects; thermal convection currents cause buoyant updrafts and downdrafts that produce false readings."
    ],
    "maintenance": [
      "Daily: Clean weighing pan and chamber floor using a soft analytical brush; wipe with 70% ethanol if necessary.",
      "Monthly: Perform internal or external calibration using certified Class E2 or F1 calibration test weights.",
      "Environmental: Keep balance on a heavy granite vibration-isolation table away from air conditioning vents and direct sunlight."
    ],
    "vivaQuestions": [
      {
        "question": "Explain the Electromagnetic Force Restoration (EMFR) principle.?",
        "answer": "Instead of measuring displacement like a spring scale, an analytical balance uses EMFR. When mass is applied, a position sensor detects displacement, and an electromagnetic coil increases electrical current in a magnetic field to generate an opposing force that restores the lever to zero position.",
        "q": "Explain the Electromagnetic Force Restoration (EMFR) principle.?",
        "a": "Instead of measuring displacement like a spring scale, an analytical balance uses EMFR. When mass is applied, a position sensor detects displacement, and an electromagnetic coil increases electrical current in a magnetic field to generate an opposing force that restores the lever to zero position."
      },
      {
        "question": "What is the Tare function on an analytical balance?",
        "answer": "Taring resets the balance display to 0.0000 g with a container (weighing boat, flask) on the pan, subtracting the container's mass so that subsequent readings reflect only the net mass of the added reagent.",
        "q": "What is the Tare function on an analytical balance?",
        "a": "Taring resets the balance display to 0.0000 g with a container (weighing boat, flask) on the pan, subtracting the container's mass so that subsequent readings reflect only the net mass of the added reagent."
      },
      {
        "question": "Why must draft shield doors be closed during weighing?",
        "answer": "An analytical balance measures down to 0.1 mg (0.0001 g). Ambient air currents from air conditioning or personnel movements generate aerodynamic forces on the pan far larger than 0.1 mg, causing unstable, drifting readings.",
        "q": "Why must draft shield doors be closed during weighing?",
        "a": "An analytical balance measures down to 0.1 mg (0.0001 g). Ambient air currents from air conditioning or personnel movements generate aerodynamic forces on the pan far larger than 0.1 mg, causing unstable, drifting readings."
      },
      {
        "question": "Why should you never weigh samples fresh from an autoclave or oven without cooling?",
        "answer": "Hot samples heat the surrounding air inside the draft shield, creating rising thermal convection currents that push upward against the pan (buoyancy effect), causing the balance to display a falsely low and continuously drifting mass.",
        "q": "Why should you never weigh samples fresh from an autoclave or oven without cooling?",
        "a": "Hot samples heat the surrounding air inside the draft shield, creating rising thermal convection currents that push upward against the pan (buoyancy effect), causing the balance to display a falsely low and continuously drifting mass."
      },
      {
        "question": "Why is an analytical balance placed on a heavy stone or granite balance table?",
        "answer": "Granite balance tables provide immense structural inertia that dampens high- and low-frequency floor vibrations caused by foot traffic, centrifuges, and nearby equipment, ensuring stable readings.",
        "q": "Why is an analytical balance placed on a heavy stone or granite balance table?",
        "a": "Granite balance tables provide immense structural inertia that dampens high- and low-frequency floor vibrations caused by foot traffic, centrifuges, and nearby equipment, ensuring stable readings."
      }
    ],
    "description": "High-precision laboratory weighing instrument capable of measuring sub-milligram mass increments (0.1 mg / 0.0001 g) inside a draft shield enclosure.",
    "parts": [
      {
        "part": "Draft shield (glass enclosure)",
        "function": "Enclosed glass sliding-door chamber preventing ambient air currents and thermal air drafts from disturbing the sensitive weighing pan.",
        "name": "Draft shield (glass enclosure)",
        "desc": "Enclosed glass sliding-door chamber preventing ambient air currents and thermal air drafts from disturbing the sensitive weighing pan."
      },
      {
        "part": "Weighing pan",
        "function": "Precision polished non-magnetic stainless steel plate where weighing boats or vessels rest during mass measurement.",
        "name": "Weighing pan",
        "desc": "Precision polished non-magnetic stainless steel plate where weighing boats or vessels rest during mass measurement."
      },
      {
        "part": "EMFR compensation coil & permanent magnet",
        "function": "Electromagnetic Force Restoration actuator generating counteracting Lorentz force to maintain balance lever exactly at zero null position.",
        "name": "EMFR compensation coil & permanent magnet",
        "desc": "Electromagnetic Force Restoration actuator generating counteracting Lorentz force to maintain balance lever exactly at zero null position."
      },
      {
        "part": "Optical position null detector",
        "function": "Infrared LED and slotted photodiode detecting sub-micrometer lever displacement when mass is placed on the pan.",
        "name": "Optical position null detector",
        "desc": "Infrared LED and slotted photodiode detecting sub-micrometer lever displacement when mass is placed on the pan."
      },
      {
        "part": "Internal motorized calibration weight",
        "function": "Certified Class E2 internal test weight deployed automatically by an internal motor for temperature-triggered self-calibration (isoCAL).",
        "name": "Internal motorized calibration weight",
        "desc": "Certified Class E2 internal test weight deployed automatically by an internal motor for temperature-triggered self-calibration (isoCAL)."
      },
      {
        "part": "Spirit level bubble & leveling feet",
        "function": "Rear-mounted circular bubble level and adjustable threaded feet used to level the balance relative to local gravity.",
        "name": "Spirit level bubble & leveling feet",
        "desc": "Rear-mounted circular bubble level and adjustable threaded feet used to level the balance relative to local gravity."
      },
      {
        "part": "Display screen",
        "function": "High-contrast digital readout showing real-time mass to four decimal places (e.g. 0.0000 g), stability indicator (circle/star), and weighing units.",
        "name": "Display screen",
        "desc": "High-contrast digital readout showing real-time mass to four decimal places (e.g. 0.0000 g), stability indicator (circle/star), and weighing units."
      },
      {
        "part": "Control buttons",
        "function": "Tactile interface for TARE (zeroing vessel mass), calibration routine, units selection, and menu configuration.",
        "name": "Control buttons",
        "desc": "Tactile interface for TARE (zeroing vessel mass), calibration routine, units selection, and menu configuration."
      }
    ],
    "safety": [
      "Never weigh chemicals directly on the stainless steel pan; always use a weighing boat, weighing funnel, or glass beaker.",
      "Always close all draft shield doors before recording the weight; room air currents disrupt sub-milligram measurements.",
      "Never weigh hot or cold objects; thermal convection currents cause buoyant updrafts and downdrafts that produce false readings."
    ],
    "technique": "Accurate massing of fine chemicals, antibiotics, and vitamins for media preparation"
  },
  {
    "id": "elisa-reader",
    "number": 16,
    "name": "ELISA Reader (Microplate Reader)",
    "category": "Spectroscopy & Photometry",
    "icon": "📑",
    "image": "assets/equipment/elisa_reader.png",
    "shortDesc": "Multi-well spectrophotometric plate reader designed to rapidly quantify optical density across 96-well microtiter plates in enzyme immunoassays.",
    "principle": "Measures light absorbance in 96-well microtiter plates through vertical beam photometry. A light source (tungsten-halogen lamp or xenon flash) emits light directed through narrow interference filters (standard 405, 450, 492, 630 nm). Light passes vertically through each well containing chromogenic enzyme reaction products (such as TMB reacted with horseradish peroxidase / HRP in ELISA). Photodiode detectors measure transmitted light intensity, computing Optical Density (OD) for all 96 wells in seconds.",
    "labeledParts": [
      {
        "part": "Microplate tray",
        "function": "Motorized transport carriage that extends to receive 96-well or 384-well microplates and indexes them precisely beneath the optical reading channels.",
        "name": "Microplate tray",
        "desc": "Motorized transport carriage that extends to receive 96-well or 384-well microplates and indexes them precisely beneath the optical reading channels."
      },
      {
        "part": "Light source engine",
        "function": "Long-life tungsten-halogen or high-energy xenon flash lamp providing uniform illumination across all optical channels.",
        "name": "Light source engine",
        "desc": "Long-life tungsten-halogen or high-energy xenon flash lamp providing uniform illumination across all optical channels."
      },
      {
        "part": "Interference filter wheel",
        "function": "Motorized wheel containing narrow bandpass filters (standard 405, 450, 492, and 630 nm) for chromophore measurement and background subtraction.",
        "name": "Interference filter wheel",
        "desc": "Motorized wheel containing narrow bandpass filters (standard 405, 450, 492, and 630 nm) for chromophore measurement and background subtraction."
      },
      {
        "part": "8-channel / 12-channel photodiode array",
        "function": "Bank of silicon photodiodes measuring transmitted light through entire microplate rows or columns simultaneously within seconds.",
        "name": "8-channel / 12-channel photodiode array",
        "desc": "Bank of silicon photodiodes measuring transmitted light through entire microplate rows or columns simultaneously within seconds."
      },
      {
        "part": "Orbital microplate shaker",
        "function": "Built-in motorized agitation platform providing variable-speed orbital mixing to ensure uniform chromogen color development prior to optical reading.",
        "name": "Orbital microplate shaker",
        "desc": "Built-in motorized agitation platform providing variable-speed orbital mixing to ensure uniform chromogen color development prior to optical reading."
      },
      {
        "part": "Display screen",
        "function": "Digital readout or PC-connected software monitor displaying plate layouts, kinetic absorbance curves, standard curves, and computed concentrations.",
        "name": "Display screen",
        "desc": "Digital readout or PC-connected software monitor displaying plate layouts, kinetic absorbance curves, standard curves, and computed concentrations."
      },
      {
        "part": "Control panel",
        "function": "Keypad interface to set wavelength filters, shake plates, open/close plate tray, and initiate automated reading cycles.",
        "name": "Control panel",
        "desc": "Keypad interface to set wavelength filters, shake plates, open/close plate tray, and initiate automated reading cycles."
      }
    ],
    "applications": [
      "Enzyme-Linked Immunosorbent Assays (ELISA) for antibody, antigen, and hormone detection",
      "Quantification of cytokines and growth factors in immunology and cancer research",
      "High-throughput protein quantification (BCA, Bradford microplate assays)",
      "Cell viability and cytotoxicity screening (MTT, XTT, and WST-1 assays)",
      "Endotoxin testing (Limulus Amebocyte Lysate / LAL chromogenic assays)"
    ],
    "sop": [
      "1. Power on the ELISA microplate reader and allow lamp warm-up (10-15 minutes).",
      "2. Select the analytical wavelength filter (e.g., 450 nm for TMB substrate stopped with sulfuric acid; 405 nm for ABTS/PNPP; 570/630 nm reference filter).",
      "3. Press 'Open/Close Tray' button on the control panel to extend the motorized microplate carriage.",
      "4. Place the completed 96-well microtiter plate onto the carriage, ensuring well A1 is aligned at the top-left corner.",
      "5. Configure plate layout in software: designate blank wells, standard curve dilutions, and unknown replicates.",
      "6. Enable 5-10 second orbital shaking if required to homogenize chromogenic solutions.",
      "7. Press 'Read' to scan the plate; export OD data and calculate unknown concentrations via 4-parameter logistic (4PL) regression curve."
    ],
    "precautions": [
      "Ensure bottom of the microplate is completely clean and dry before loading; wipe bottom with lens tissue to remove fingerprints and moisture drops.",
      "Always eliminate surface bubbles in wells before reading (e.g. using a dry syringe needle); bubbles act as lenses and cause severe false-high OD spikes.",
      "Read TMB reactions promptly (within 10-15 minutes) after stopping with 1M or 2M H2SO4; over-extended delay causes precipitation of the yellow diimine product."
    ],
    "maintenance": [
      "Daily: Wipe plate transport carriage with 70% ethanol to remove spilled buffer or chromogen salts.",
      "Monthly: Clean internal optical lenses and check optical alignment using a calibrated multi-wavelength verification test plate.",
      "Service: Verify filter wheel rotation and lamp output intensity annually."
    ],
    "vivaQuestions": [
      {
        "question": "Explain the basic principle of an Indirect ELISA vs a Sandwich ELISA.?",
        "answer": "In Indirect ELISA, antigen is immobilized directly onto the well; primary antibody binds the antigen, followed by an enzyme-conjugated secondary antibody for detection. In Sandwich ELISA, a capture antibody is coated onto the well, target antigen binds the capture antibody, and a detection antibody binds a second epitope on the antigen (forming a sandwich), providing vastly higher specificity and sensitivity..",
        "q": "Explain the basic principle of an Indirect ELISA vs a Sandwich ELISA.?",
        "a": "In Indirect ELISA, antigen is immobilized directly onto the well; primary antibody binds the antigen, followed by an enzyme-conjugated secondary antibody for detection. In Sandwich ELISA, a capture antibody is coated onto the well, target antigen binds the capture antibody, and a detection antibody binds a second epitope on the antigen (forming a sandwich), providing vastly higher specificity and sensitivity.."
      },
      {
        "question": "Why is 450 nm the standard detection wavelength for TMB-based ELISA assays?",
        "answer": "TMB (3,3',5,5'-tetramethylbenzidine) is oxidized by Horseradish Peroxidase (HRP) in the presence of H2O2 into a blue diamine product (absorbance ~650 nm). Adding sulfuric acid stops the enzymatic reaction, converting the product into a stable yellow diimine with peak absorbance at 450 nm..",
        "q": "Why is 450 nm the standard detection wavelength for TMB-based ELISA assays?",
        "a": "TMB (3,3',5,5'-tetramethylbenzidine) is oxidized by Horseradish Peroxidase (HRP) in the presence of H2O2 into a blue diamine product (absorbance ~650 nm). Adding sulfuric acid stops the enzymatic reaction, converting the product into a stable yellow diimine with peak absorbance at 450 nm.."
      },
      {
        "question": "Why is a dual-wavelength reading (e.g. 450 nm and 630 nm) used in ELISA readers?",
        "answer": "The 450 nm filter measures specific chromogenic product absorbance. The 630 nm reference filter measures non-specific background absorbance (plastic imperfections, scratches, dust).",
        "q": "Why is a dual-wavelength reading (e.g. 450 nm and 630 nm) used in ELISA readers?",
        "a": "The 450 nm filter measures specific chromogenic product absorbance. The 630 nm reference filter measures non-specific background absorbance (plastic imperfections, scratches, dust)."
      },
      {
        "question": "What curve-fitting model is most commonly used for ELISA standard curves?",
        "answer": "The Four-Parameter Logistic (4PL) regression model, which accommodates the sigmoidal (S-shaped) response curve typical of biological ligand-binding assays (spanning bottom baseline, slope, EC50, and top saturation plateau).",
        "q": "What curve-fitting model is most commonly used for ELISA standard curves?",
        "a": "The Four-Parameter Logistic (4PL) regression model, which accommodates the sigmoidal (S-shaped) response curve typical of biological ligand-binding assays (spanning bottom baseline, slope, EC50, and top saturation plateau)."
      },
      {
        "question": "Why is blocking (e.g. with BSA or non-fat milk) essential in microplate assays?",
        "answer": "Microplate polystyrene wells have high non-specific hydrophobic protein-binding capacity. Blocking coats all unbound polystyrene plastic sites, preventing antibodies from sticking non-specifically to the plate walls and preventing false-positive background signal..",
        "q": "Why is blocking (e.g. with BSA or non-fat milk) essential in microplate assays?",
        "a": "Microplate polystyrene wells have high non-specific hydrophobic protein-binding capacity. Blocking coats all unbound polystyrene plastic sites, preventing antibodies from sticking non-specifically to the plate walls and preventing false-positive background signal.."
      }
    ],
    "description": "Multi-well spectrophotometric plate reader designed to rapidly quantify optical density across 96-well microtiter plates in enzyme immunoassays.",
    "parts": [
      {
        "part": "Microplate tray",
        "function": "Motorized transport carriage that extends to receive 96-well or 384-well microplates and indexes them precisely beneath the optical reading channels.",
        "name": "Microplate tray",
        "desc": "Motorized transport carriage that extends to receive 96-well or 384-well microplates and indexes them precisely beneath the optical reading channels."
      },
      {
        "part": "Light source engine",
        "function": "Long-life tungsten-halogen or high-energy xenon flash lamp providing uniform illumination across all optical channels.",
        "name": "Light source engine",
        "desc": "Long-life tungsten-halogen or high-energy xenon flash lamp providing uniform illumination across all optical channels."
      },
      {
        "part": "Interference filter wheel",
        "function": "Motorized wheel containing narrow bandpass filters (standard 405, 450, 492, and 630 nm) for chromophore measurement and background subtraction.",
        "name": "Interference filter wheel",
        "desc": "Motorized wheel containing narrow bandpass filters (standard 405, 450, 492, and 630 nm) for chromophore measurement and background subtraction."
      },
      {
        "part": "8-channel / 12-channel photodiode array",
        "function": "Bank of silicon photodiodes measuring transmitted light through entire microplate rows or columns simultaneously within seconds.",
        "name": "8-channel / 12-channel photodiode array",
        "desc": "Bank of silicon photodiodes measuring transmitted light through entire microplate rows or columns simultaneously within seconds."
      },
      {
        "part": "Orbital microplate shaker",
        "function": "Built-in motorized agitation platform providing variable-speed orbital mixing to ensure uniform chromogen color development prior to optical reading.",
        "name": "Orbital microplate shaker",
        "desc": "Built-in motorized agitation platform providing variable-speed orbital mixing to ensure uniform chromogen color development prior to optical reading."
      },
      {
        "part": "Display screen",
        "function": "Digital readout or PC-connected software monitor displaying plate layouts, kinetic absorbance curves, standard curves, and computed concentrations.",
        "name": "Display screen",
        "desc": "Digital readout or PC-connected software monitor displaying plate layouts, kinetic absorbance curves, standard curves, and computed concentrations."
      },
      {
        "part": "Control panel",
        "function": "Keypad interface to set wavelength filters, shake plates, open/close plate tray, and initiate automated reading cycles.",
        "name": "Control panel",
        "desc": "Keypad interface to set wavelength filters, shake plates, open/close plate tray, and initiate automated reading cycles."
      }
    ],
    "safety": [
      "Ensure bottom of the microplate is completely clean and dry before loading; wipe bottom with lens tissue to remove fingerprints and moisture drops.",
      "Always eliminate surface bubbles in wells before reading (e.g. using a dry syringe needle); bubbles act as lenses and cause severe false-high OD spikes.",
      "Read TMB reactions promptly (within 10-15 minutes) after stopping with 1M or 2M H2SO4; over-extended delay causes precipitation of the yellow diimine product."
    ],
    "technique": "Enzyme-Linked Immunosorbent Assays (ELISA) for antibody, antigen, and hormone detection"
  },
  {
    "id": "flow-cytometer",
    "number": 17,
    "name": "Flow Cytometer",
    "category": "Analytical & Measurement",
    "icon": "🔬",
    "image": "assets/equipment/flow_cytometer.png",
    "shortDesc": "Laser-based analytical biophysical instrument for high-throughput single-cell multiparametric analysis of size, internal complexity, and fluorescent biomarkers.",
    "principle": "Utilizes hydrodynamic focusing to align cells in single file within a laminar sheath fluid stream. The hydrodynamically focused stream intersects focused laser beams (e.g., 488 nm blue, 633 nm red). Light scattered at low angles forward (Forward Scatter / FSC) reflects cell size/volume. Light scattered at 90° orthogonally (Side Scatter / SSC) reflects internal granular complexity and nuclear structure. Fluorophore-conjugated antibodies bound to cell markers are excited by laser light and emit fluorescence collected by optical filters and photomultiplier tubes (PMTs).",
    "labeledParts": [
      {
        "part": "Fluidics system (sheath fluid)",
        "function": "Pressurized fluid reservoir delivering isotonic sheath fluid to create laminar hydrodynamic focusing around the sample core stream.",
        "name": "Fluidics system (sheath fluid)",
        "desc": "Pressurized fluid reservoir delivering isotonic sheath fluid to create laminar hydrodynamic focusing around the sample core stream."
      },
      {
        "part": "Sample injection port",
        "function": "Aspiration probe that draws cell suspensions from FACS tubes into the flow cell.",
        "name": "Sample injection port",
        "desc": "Aspiration probe that draws cell suspensions from FACS tubes into the flow cell."
      },
      {
        "part": "Laser (inside)",
        "function": "Solid-state lasers (e.g., 488 nm, 405 nm, 640 nm) focused on the interrogation point to excite fluorophores and generate scatter signals.",
        "name": "Laser (inside)",
        "desc": "Solid-state lasers (e.g., 488 nm, 405 nm, 640 nm) focused on the interrogation point to excite fluorophores and generate scatter signals."
      },
      {
        "part": "Detector (inside)",
        "function": "Photodiodes and Photomultiplier Tubes (PMTs) with dichroic mirrors and bandpass optical filters that convert optical scatter and fluorescence into electronic voltage pulses.",
        "name": "Detector (inside)",
        "desc": "Photodiodes and Photomultiplier Tubes (PMTs) with dichroic mirrors and bandpass optical filters that convert optical scatter and fluorescence into electronic voltage pulses."
      },
      {
        "part": "Waste container",
        "function": "Biohazard reservoir holding spent sheath fluid and analyzed cell suspensions, treated with sodium hypochlorite (bleach).",
        "name": "Waste container",
        "desc": "Biohazard reservoir holding spent sheath fluid and analyzed cell suspensions, treated with sodium hypochlorite (bleach)."
      }
    ],
    "applications": [
      "Immunophenotyping of peripheral blood leukocytes (CD4+/CD8+ T-cell ratios in immunology)",
      "Cell cycle analysis (propidium iodide DNA content quantification in G0/G1, S, and G2/M phases)",
      "Apoptosis detection (Annexin V / Propidium Iodide dual-staining assays)",
      "Fluorescence-Activated Cell Sorting (FACS) for isolating pure cell sub-populations",
      "Intracellular cytokine staining and phospho-protein signaling cascade analysis"
    ],
    "sop": [
      "1. Check fluid levels: replenish sheath fluid reservoir with 1x PBS or commercial sheath; empty waste container and add 10% volume of concentrated bleach.",
      "2. Turn on flow cytometer, launch acquisition software, and allow lasers to warm up and stabilize for 20-30 minutes.",
      "3. Run automated fluidics startup (prime system, de-gas, and perform laser delay/optical alignment check with calibration beads).",
      "4. Prepare single-cell suspensions: filter samples through 40-70 µm nylon mesh to remove aggregates and clumps.",
      "5. Load unstained control and single-color compensation control tubes to adjust PMT voltages and compute fluorescence spillover compensation matrix.",
      "6. Load stained test samples; set acquisition gates (FSC vs SSC to gate single viable cells) and acquire 10,000–50,000 events per tube.",
      "7. Post-acquisition, run cleaning protocol: 5 min 10% bleach, 5 min cleaning detergent, and 5 min deionized water; shut down."
    ],
    "precautions": [
      "Always filter cell suspensions through a cell strainer (40 µm) before loading; cell aggregates or tissue clumps will instantly clog the delicate flow cell nozzle.",
      "Never allow sheath fluid to run empty during acquisition; introducing air bubbles into the flow cell requires extensive de-bubble priming cycles.",
      "Always include single-stain compensation controls when performing multi-color panels to correct for spectral overlap."
    ],
    "maintenance": [
      "Daily: Run shutdown de-contamination cycle (bleach followed by DI water).",
      "Weekly: Perform deep clean with optical decontamination detergent to prevent protein build-up in sample line.",
      "Monthly: Run laser alignment and sensitivity tracking beads (CS&T beads) to verify Levey-Jennings quality control metrics."
    ],
    "vivaQuestions": [
      {
        "question": "Explain what Forward Scatter (FSC) and Side Scatter (SSC) represent in flow cytometry.?",
        "answer": "Forward Scatter (FSC) is light scattered at narrow angles (<10°) in the forward direction and is proportional to the cell's surface area or cross-sectional size. Side Scatter (SSC) is light scattered at 90° angles to the laser beam and is proportional to internal granularity, cytoplasmic structure, and nuclear complexity (e.g., granulocytes have high SSC; lymphocytes have low SSC)..",
        "q": "Explain what Forward Scatter (FSC) and Side Scatter (SSC) represent in flow cytometry.?",
        "a": "Forward Scatter (FSC) is light scattered at narrow angles (<10°) in the forward direction and is proportional to the cell's surface area or cross-sectional size. Side Scatter (SSC) is light scattered at 90° angles to the laser beam and is proportional to internal granularity, cytoplasmic structure, and nuclear complexity (e.g., granulocytes have high SSC; lymphocytes have low SSC).."
      },
      {
        "question": "What is hydrodynamic focusing?",
        "answer": "Hydrodynamic focusing is a fluidics phenomenon where a sample core stream is injected into a faster-moving concentric outer sheath fluid stream within a tapered nozzle. Under laminar flow conditions, fluid drag forces narrow the sample stream into a single-file line of cells passing individually through the laser beam..",
        "q": "What is hydrodynamic focusing?",
        "a": "Hydrodynamic focusing is a fluidics phenomenon where a sample core stream is injected into a faster-moving concentric outer sheath fluid stream within a tapered nozzle. Under laminar flow conditions, fluid drag forces narrow the sample stream into a single-file line of cells passing individually through the laser beam.."
      },
      {
        "question": "What is fluorescence compensation and why is it necessary?",
        "answer": "Fluorescence compensation is the mathematical correction applied in multi-color flow cytometry to subtract spectral overlap. Fluorophore emission spectra are broad and often bleed into optical filters designated for adjacent fluorophores (e.g., FITC emits into the PE channel).",
        "q": "What is fluorescence compensation and why is it necessary?",
        "a": "Fluorescence compensation is the mathematical correction applied in multi-color flow cytometry to subtract spectral overlap. Fluorophore emission spectra are broad and often bleed into optical filters designated for adjacent fluorophores (e.g., FITC emits into the PE channel)."
      },
      {
        "question": "How does flow cytometry differentiate between apoptotic and necrotic cells using Annexin V / Propidium Iodide (PI)?",
        "answer": "In early apoptosis, phosphatidylserine flips from the inner to outer leaflet of the plasma membrane, binding Annexin V-FITC while membrane integrity remains intact (Annexin V+ / PI-). In late apoptosis or necrosis, the membrane becomes permeable, admitting PI to stain DNA (Annexin V+ / PI+).",
        "q": "How does flow cytometry differentiate between apoptotic and necrotic cells using Annexin V / Propidium Iodide (PI)?",
        "a": "In early apoptosis, phosphatidylserine flips from the inner to outer leaflet of the plasma membrane, binding Annexin V-FITC while membrane integrity remains intact (Annexin V+ / PI-). In late apoptosis or necrosis, the membrane becomes permeable, admitting PI to stain DNA (Annexin V+ / PI+)."
      },
      {
        "question": "What is the difference between an analytical flow cytometer and a FACS cell sorter?",
        "answer": "An analytical flow cytometer analyzes single cells and sends them to waste. A Fluorescence-Activated Cell Sorter (FACS) breaks the fluid stream into charged droplets containing single cells, applies an electrostatic deflection field based on fluorescence criteria, and sorts desired target populations into collection tubes with high purity..",
        "q": "What is the difference between an analytical flow cytometer and a FACS cell sorter?",
        "a": "An analytical flow cytometer analyzes single cells and sends them to waste. A Fluorescence-Activated Cell Sorter (FACS) breaks the fluid stream into charged droplets containing single cells, applies an electrostatic deflection field based on fluorescence criteria, and sorts desired target populations into collection tubes with high purity.."
      }
    ],
    "description": "Laser-based analytical biophysical instrument for high-throughput single-cell multiparametric analysis of size, internal complexity, and fluorescent biomarkers.",
    "parts": [
      {
        "part": "Fluidics system (sheath fluid)",
        "function": "Pressurized fluid reservoir delivering isotonic sheath fluid to create laminar hydrodynamic focusing around the sample core stream.",
        "name": "Fluidics system (sheath fluid)",
        "desc": "Pressurized fluid reservoir delivering isotonic sheath fluid to create laminar hydrodynamic focusing around the sample core stream."
      },
      {
        "part": "Sample injection port",
        "function": "Aspiration probe that draws cell suspensions from FACS tubes into the flow cell.",
        "name": "Sample injection port",
        "desc": "Aspiration probe that draws cell suspensions from FACS tubes into the flow cell."
      },
      {
        "part": "Laser (inside)",
        "function": "Solid-state lasers (e.g., 488 nm, 405 nm, 640 nm) focused on the interrogation point to excite fluorophores and generate scatter signals.",
        "name": "Laser (inside)",
        "desc": "Solid-state lasers (e.g., 488 nm, 405 nm, 640 nm) focused on the interrogation point to excite fluorophores and generate scatter signals."
      },
      {
        "part": "Detector (inside)",
        "function": "Photodiodes and Photomultiplier Tubes (PMTs) with dichroic mirrors and bandpass optical filters that convert optical scatter and fluorescence into electronic voltage pulses.",
        "name": "Detector (inside)",
        "desc": "Photodiodes and Photomultiplier Tubes (PMTs) with dichroic mirrors and bandpass optical filters that convert optical scatter and fluorescence into electronic voltage pulses."
      },
      {
        "part": "Waste container",
        "function": "Biohazard reservoir holding spent sheath fluid and analyzed cell suspensions, treated with sodium hypochlorite (bleach).",
        "name": "Waste container",
        "desc": "Biohazard reservoir holding spent sheath fluid and analyzed cell suspensions, treated with sodium hypochlorite (bleach)."
      }
    ],
    "safety": [
      "Always filter cell suspensions through a cell strainer (40 µm) before loading; cell aggregates or tissue clumps will instantly clog the delicate flow cell nozzle.",
      "Never allow sheath fluid to run empty during acquisition; introducing air bubbles into the flow cell requires extensive de-bubble priming cycles.",
      "Always include single-stain compensation controls when performing multi-color panels to correct for spectral overlap."
    ],
    "technique": "Immunophenotyping of peripheral blood leukocytes (CD4+/CD8+ T-cell ratios in immunology)"
  },
  {
    "id": "hplc-system",
    "number": 18,
    "name": "HPLC System",
    "category": "Chromatography",
    "icon": "🧪",
    "image": "assets/equipment/hplc_system.png",
    "shortDesc": "High-Performance Liquid Chromatography system for separating, identifying, and quantifying individual chemical and biological compounds under high pressures.",
    "principle": "High-pressure liquid chromatography separates mixtures based on differential partitioning between a liquid mobile phase and a solid stationary phase packed inside a steel column. A high-pressure reciprocating pump forces degassed mobile phase at high pressure (up to 400-600 bar / 6000 psi) through a chromatographic column packed with microscopic porous silica particles (3-5 µm, typically bonded with C18 hydrocarbon chains in Reversed-Phase HPLC). Analytes partition according to polarity, hydrophobicity, and charge; separated analytes elute sequentially and are quantified by a downstream UV/Vis or diode-array detector.",
    "labeledParts": [
      {
        "part": "Solvent bottles (mobile phase)",
        "function": "Reservoirs holding HPLC-grade solvents (e.g., water, acetonitrile, methanol, buffer) with inlet sinker filters.",
        "name": "Solvent bottles (mobile phase)",
        "desc": "Reservoirs holding HPLC-grade solvents (e.g., water, acetonitrile, methanol, buffer) with inlet sinker filters."
      },
      {
        "part": "Degasser",
        "function": "Vacuum degassing chamber that removes dissolved air (O2, N2) from the mobile phase to prevent bubble formation in pump heads and baseline detector noise.",
        "name": "Degasser",
        "desc": "Vacuum degassing chamber that removes dissolved air (O2, N2) from the mobile phase to prevent bubble formation in pump heads and baseline detector noise."
      },
      {
        "part": "Pump",
        "function": "High-pressure dual-piston reciprocating pump delivering pulse-free, ultra-precise solvent flow rates (typically 0.1 to 5.0 mL/min) up to 400-600 bar.",
        "name": "Pump",
        "desc": "High-pressure dual-piston reciprocating pump delivering pulse-free, ultra-precise solvent flow rates (typically 0.1 to 5.0 mL/min) up to 400-600 bar."
      },
      {
        "part": "Autosampler",
        "function": "Automated robotic carousel with needle syringe mechanism that precisely injects programmed sample volumes (1-100 µL) into the high-pressure mobile phase stream.",
        "name": "Autosampler",
        "desc": "Automated robotic carousel with needle syringe mechanism that precisely injects programmed sample volumes (1-100 µL) into the high-pressure mobile phase stream."
      },
      {
        "part": "Column oven (inside)",
        "function": "Thermostated Peltier compartment maintaining stable column temperatures (typically 25°C to 60°C) to optimize retention reproducibility and reduce solvent viscosity.",
        "name": "Column oven (inside)",
        "desc": "Thermostated Peltier compartment maintaining stable column temperatures (typically 25°C to 60°C) to optimize retention reproducibility and reduce solvent viscosity."
      },
      {
        "part": "Detector (UV/Vis, etc.)",
        "function": "Flow-cell photometric or Photodiode Array (PDA) detector that measures analyte absorbance across time, generating chromatographic peaks.",
        "name": "Detector (UV/Vis, etc.)",
        "desc": "Flow-cell photometric or Photodiode Array (PDA) detector that measures analyte absorbance across time, generating chromatographic peaks."
      },
      {
        "part": "Column",
        "function": "Precision stainless steel column packed with bonded micro-particulate stationary phase (e.g., C18, C8, ion-exchange, size-exclusion) where molecular separation occurs.",
        "name": "Column",
        "desc": "Precision stainless steel column packed with bonded micro-particulate stationary phase (e.g., C18, C8, ion-exchange, size-exclusion) where molecular separation occurs."
      }
    ],
    "applications": [
      "Purification and quantification of pharmaceutical drugs and active pharmaceutical ingredients (APIs)",
      "Analysis of amino acids, peptides, and monoclonal antibody charge variants",
      "Food and environmental testing (detecting pesticide residues, aflatoxins, food preservatives)",
      "Pharmacokinetic profiling and drug metabolite monitoring in serum",
      "Separation and isolation of plant secondary metabolites (alkaloids, flavonoids)"
    ],
    "sop": [
      "1. Prepare HPLC-grade solvents, filter through 0.22 µm nylon/PTFE membrane filters, and sonicate for 15 minutes to degas.",
      "2. Prime all pump lines with mobile phase and verify that the inline vacuum degasser is running.",
      "3. Install the appropriate column (e.g. C18 Reversed-Phase 150 x 4.6 mm, 5 µm), checking flow direction arrow.",
      "4. Purge the system at low flow rate (0.2 mL/min) and gradually ramp to operating flow rate (e.g. 1.0 mL/min); monitor system backpressure.",
      "5. Equilibrate column with starting mobile phase conditions for 20-30 minutes until baseline on detector is completely flat and stable.",
      "6. Load sample vials into the autosampler tray; ensure samples are filtered through 0.22 µm syringe filters and free of particulates.",
      "7. Create sequence in chromatography data software, select wavelength (e.g., 254 nm or 280 nm), set gradient or isocratic elution, and start sequence.",
      "8. Post-analysis, flush column with 80-90% organic solvent (acetonitrile/water) to wash off hydrophobic residues; store column in pure acetonitrile or methanol."
    ],
    "precautions": [
      "CRITICAL: Always filter all mobile phases and sample solutions through 0.22 µm filters; particulates will instantly clog the column inlet frit and destroy the column.",
      "Never allow high-pressure pumps to run dry or pump buffer solutions without thorough water flushes; salt crystals precipitate and destroy pump piston seals.",
      "Never exceed maximum column pressure rating (typically 400 bar for standard HPLC, higher for UHPLC)."
    ],
    "maintenance": [
      "Daily: Flush salt-containing buffers out of system with 10% methanol in water, followed by 100% organic solvent.",
      "Monthly: Replace inline solvent inlet sinker frits and purge valve PTFE frits.",
      "Annual: Replace pump plunger seals, check autosampler needle calibration, and perform detector holmium oxide wavelength verification."
    ],
    "vivaQuestions": [
      {
        "question": "Explain the difference between Reversed-Phase HPLC (RP-HPLC) and Normal-Phase HPLC (NP-HPLC).?",
        "answer": "In Normal-Phase HPLC, the stationary phase is polar (silica) and the mobile phase is non-polar (hexane); non-polar compounds elute first. In Reversed-Phase HPLC (the most common mode), the stationary phase is non-polar (C18 octadecylsilane bonded silica) and the mobile phase is polar (water/acetonitrile); polar compounds elute first, while hydrophobic compounds are retained longer..",
        "q": "Explain the difference between Reversed-Phase HPLC (RP-HPLC) and Normal-Phase HPLC (NP-HPLC).?",
        "a": "In Normal-Phase HPLC, the stationary phase is polar (silica) and the mobile phase is non-polar (hexane); non-polar compounds elute first. In Reversed-Phase HPLC (the most common mode), the stationary phase is non-polar (C18 octadecylsilane bonded silica) and the mobile phase is polar (water/acetonitrile); polar compounds elute first, while hydrophobic compounds are retained longer.."
      },
      {
        "question": "What is the difference between Isocratic elution and Gradient elution?",
        "answer": "In Isocratic elution, the mobile phase composition remains constant throughout the run. In Gradient elution, the proportion of organic solvent (strong solvent, e.g.",
        "q": "What is the difference between Isocratic elution and Gradient elution?",
        "a": "In Isocratic elution, the mobile phase composition remains constant throughout the run. In Gradient elution, the proportion of organic solvent (strong solvent, e.g."
      },
      {
        "question": "What is Retention Time (Rt) in chromatography?",
        "answer": "Retention Time (Rt) is the time elapsed between sample injection and the appearance of the peak maximum at the detector. Under controlled temperature, flow rate, and mobile phase conditions, Rt is a characteristic qualitative fingerprint used to identify specific compounds..",
        "q": "What is Retention Time (Rt) in chromatography?",
        "a": "Retention Time (Rt) is the time elapsed between sample injection and the appearance of the peak maximum at the detector. Under controlled temperature, flow rate, and mobile phase conditions, Rt is a characteristic qualitative fingerprint used to identify specific compounds.."
      },
      {
        "question": "Why is a vacuum degasser an essential component of modern HPLC systems?",
        "answer": "Dissolved air (oxygen and nitrogen) forms microscopic bubbles under pressure fluctuations inside pump heads and detector flow-cells. Bubbles disrupt pump check valves (causing pressure spikes and flow rate drop) and create artificial spikes/noise on the UV detector baseline..",
        "q": "Why is a vacuum degasser an essential component of modern HPLC systems?",
        "a": "Dissolved air (oxygen and nitrogen) forms microscopic bubbles under pressure fluctuations inside pump heads and detector flow-cells. Bubbles disrupt pump check valves (causing pressure spikes and flow rate drop) and create artificial spikes/noise on the UV detector baseline.."
      },
      {
        "question": "What is the difference between HPLC and UHPLC (Ultra-High-Performance Liquid Chromatography)?",
        "answer": "HPLC uses columns packed with 3-5 µm particles and operates up to 400 bar (6,000 psi). UHPLC uses sub-2 µm particles (1.7 µm) and operates at pressures up to 1,200-1,500 bar (18,000 psi), providing dramatically higher chromatographic resolution, narrower peaks, and 5-10 fold faster separation times..",
        "q": "What is the difference between HPLC and UHPLC (Ultra-High-Performance Liquid Chromatography)?",
        "a": "HPLC uses columns packed with 3-5 µm particles and operates up to 400 bar (6,000 psi). UHPLC uses sub-2 µm particles (1.7 µm) and operates at pressures up to 1,200-1,500 bar (18,000 psi), providing dramatically higher chromatographic resolution, narrower peaks, and 5-10 fold faster separation times.."
      }
    ],
    "description": "High-Performance Liquid Chromatography system for separating, identifying, and quantifying individual chemical and biological compounds under high pressures.",
    "parts": [
      {
        "part": "Solvent bottles (mobile phase)",
        "function": "Reservoirs holding HPLC-grade solvents (e.g., water, acetonitrile, methanol, buffer) with inlet sinker filters.",
        "name": "Solvent bottles (mobile phase)",
        "desc": "Reservoirs holding HPLC-grade solvents (e.g., water, acetonitrile, methanol, buffer) with inlet sinker filters."
      },
      {
        "part": "Degasser",
        "function": "Vacuum degassing chamber that removes dissolved air (O2, N2) from the mobile phase to prevent bubble formation in pump heads and baseline detector noise.",
        "name": "Degasser",
        "desc": "Vacuum degassing chamber that removes dissolved air (O2, N2) from the mobile phase to prevent bubble formation in pump heads and baseline detector noise."
      },
      {
        "part": "Pump",
        "function": "High-pressure dual-piston reciprocating pump delivering pulse-free, ultra-precise solvent flow rates (typically 0.1 to 5.0 mL/min) up to 400-600 bar.",
        "name": "Pump",
        "desc": "High-pressure dual-piston reciprocating pump delivering pulse-free, ultra-precise solvent flow rates (typically 0.1 to 5.0 mL/min) up to 400-600 bar."
      },
      {
        "part": "Autosampler",
        "function": "Automated robotic carousel with needle syringe mechanism that precisely injects programmed sample volumes (1-100 µL) into the high-pressure mobile phase stream.",
        "name": "Autosampler",
        "desc": "Automated robotic carousel with needle syringe mechanism that precisely injects programmed sample volumes (1-100 µL) into the high-pressure mobile phase stream."
      },
      {
        "part": "Column oven (inside)",
        "function": "Thermostated Peltier compartment maintaining stable column temperatures (typically 25°C to 60°C) to optimize retention reproducibility and reduce solvent viscosity.",
        "name": "Column oven (inside)",
        "desc": "Thermostated Peltier compartment maintaining stable column temperatures (typically 25°C to 60°C) to optimize retention reproducibility and reduce solvent viscosity."
      },
      {
        "part": "Detector (UV/Vis, etc.)",
        "function": "Flow-cell photometric or Photodiode Array (PDA) detector that measures analyte absorbance across time, generating chromatographic peaks.",
        "name": "Detector (UV/Vis, etc.)",
        "desc": "Flow-cell photometric or Photodiode Array (PDA) detector that measures analyte absorbance across time, generating chromatographic peaks."
      },
      {
        "part": "Column",
        "function": "Precision stainless steel column packed with bonded micro-particulate stationary phase (e.g., C18, C8, ion-exchange, size-exclusion) where molecular separation occurs.",
        "name": "Column",
        "desc": "Precision stainless steel column packed with bonded micro-particulate stationary phase (e.g., C18, C8, ion-exchange, size-exclusion) where molecular separation occurs."
      }
    ],
    "safety": [
      "CRITICAL: Always filter all mobile phases and sample solutions through 0.22 µm filters; particulates will instantly clog the column inlet frit and destroy the column.",
      "Never allow high-pressure pumps to run dry or pump buffer solutions without thorough water flushes; salt crystals precipitate and destroy pump piston seals.",
      "Never exceed maximum column pressure rating (typically 400 bar for standard HPLC, higher for UHPLC)."
    ],
    "technique": "Purification and quantification of pharmaceutical drugs and active pharmaceutical ingredients (APIs)"
  },
  {
    "id": "bioreactor-fermenter",
    "number": 19,
    "name": "Bioreactor / Fermenter",
    "category": "Bioprocessing & Mixing",
    "icon": "🏭",
    "image": "assets/equipment/bioreactor_fermenter.png",
    "shortDesc": "Vessel engineered to cultivate microorganisms, mammalian, or plant cells under strictly controlled physical, chemical, and biological conditions for bioproduct synthesis.",
    "principle": "Provides an optimal, tightly regulated biological environment for mass cell propagation and secondary metabolite synthesis. A sterile glass or stainless steel vessel holds nutrient broth, inoculated with microbial or mammalian cells. The system controls and maintains optimal parameters through feedback loops: temperature via heating jacket/cooling finger; dissolved oxygen (DO) via sterile air sparging and impeller agitation; and pH via automatic peristaltic addition of acid (HCl) and base (NaOH).",
    "labeledParts": [
      {
        "part": "Motor",
        "function": "Top-mounted electric drive motor that rotates the central impeller shaft at variable speeds (50 to 1200 RPM) to ensure mass transfer and gas dispersion.",
        "name": "Motor",
        "desc": "Top-mounted electric drive motor that rotates the central impeller shaft at variable speeds (50 to 1200 RPM) to ensure mass transfer and gas dispersion."
      },
      {
        "part": "pH probe",
        "function": "Autoclavable glass electrode monitoring culture broth pH continuously for feedback-controlled peristaltic pump acid/base neutralization.",
        "name": "pH probe",
        "desc": "Autoclavable glass electrode monitoring culture broth pH continuously for feedback-controlled peristaltic pump acid/base neutralization."
      },
      {
        "part": "DO probe (dissolved oxygen)",
        "function": "Optical or polarographic sensor measuring percent dissolved oxygen saturation in the liquid medium.",
        "name": "DO probe (dissolved oxygen)",
        "desc": "Optical or polarographic sensor measuring percent dissolved oxygen saturation in the liquid medium."
      },
      {
        "part": "Temperature probe",
        "function": "Pt100 resistance temperature detector (RTD) monitoring vessel temperature and regulating heating jackets or cooling water coils.",
        "name": "Temperature probe",
        "desc": "Pt100 resistance temperature detector (RTD) monitoring vessel temperature and regulating heating jackets or cooling water coils."
      },
      {
        "part": "Air sparger",
        "function": "Perforated pipe or porous sinter at the vessel base that introduces sterile filtered air or oxygen micro-bubbles into the liquid culture.",
        "name": "Air sparger",
        "desc": "Perforated pipe or porous sinter at the vessel base that introduces sterile filtered air or oxygen micro-bubbles into the liquid culture."
      },
      {
        "part": "Sampling port",
        "function": "Sterile steam-sterilizable septum valve allowing withdrawal of culture samples during fermentation without risking vessel contamination.",
        "name": "Sampling port",
        "desc": "Sterile steam-sterilizable septum valve allowing withdrawal of culture samples during fermentation without risking vessel contamination."
      },
      {
        "part": "Control panel (pH, DO, temp, agitation)",
        "function": "Microprocessor control unit with digital displays and PID algorithms managing closed-loop feedback controls for all process parameters.",
        "name": "Control panel (pH, DO, temp, agitation)",
        "desc": "Microprocessor control unit with digital displays and PID algorithms managing closed-loop feedback controls for all process parameters."
      },
      {
        "part": "Impellers (inside)",
        "function": "Rushton turbine or marine impellers mounted on the central shaft that break sparged air bubbles into fine droplets and promote liquid homogenization.",
        "name": "Impellers (inside)",
        "desc": "Rushton turbine or marine impellers mounted on the central shaft that break sparged air bubbles into fine droplets and promote liquid homogenization."
      },
      {
        "part": "Media inlet",
        "function": "Sterile port for introducing fresh sterile media, fed-batch nutrient feeds, or initial inoculum.",
        "name": "Media inlet",
        "desc": "Sterile port for introducing fresh sterile media, fed-batch nutrient feeds, or initial inoculum."
      }
    ],
    "applications": [
      "Industrial fermentation of antibiotics (penicillin, streptomycin) and organic acids (citric acid)",
      "Production of recombinant therapeutic proteins and monoclonal antibodies using CHO cells",
      "Biofuel synthesis (bioethanol, butanol) and microbial biomass generation",
      "Production of industrial enzymes (amylases, proteases, lipases) and vaccines",
      "Scale-up kinetic studies and fed-batch fermentation optimization"
    ],
    "sop": [
      "1. Assemble bioreactor vessel with probes (calibrate pH probe in buffers, check DO probe electrolyte and membrane).",
      "2. Fill vessel with culture medium (leaving 20-30% headspace for foaming) and install all condenser and exhaust filter connections.",
      "3. Autoclave the entire assembled glass vessel at 121°C for 20-30 minutes (or run automated Clean-In-Place / Steam-In-Place for steel reactors).",
      "4. Mount vessel on base unit, connect motor drive, water cooling lines, pH/DO cables, and exhaust condenser.",
      "5. Allow vessel to cool to operating temperature (e.g. 37°C), connect sterile air supply line through 0.2 µm PTFE filter, and calibrate DO probe to 100% saturation.",
      "6. Inoculate with log-phase seed culture via the sterile inoculation septum using a syringe or peristaltic transfer under aseptic flame.",
      "7. Activate automatic cascade control (pH, DO cascade to agitation/sparging, antifoam addition) and record growth parameters.",
      "8. Harvest culture at optimal titer, clean vessel with detergent, and rinse thoroughly."
    ],
    "precautions": [
      "Always verify that exhaust gas filters remain dry during fermentation; condensation blocks exhaust filters, causing dangerous vessel pressure build-up and blowing seals.",
      "Never run impellers without liquid in the vessel; running dry damages the mechanical seal and bearings.",
      "Ensure proper antifoam probe settings; foam carryover into exhaust filters causes immediate filter wetting and microbial contamination."
    ],
    "maintenance": [
      "Post-run: Clean vessel interior thoroughly to remove bio-film and cell debris using 0.1M NaOH followed by water rinses.",
      "Peristaltic pump tubing: Inspect and replace silicone tubing periodically to prevent rupture during automated feeding.",
      "Probes: Re-polarize and replace membranes on DO probes every 3-6 months; store pH probe in 3M KCl when not in use."
    ],
    "vivaQuestions": [
      {
        "question": "Explain the difference between Batch, Fed-Batch, and Continuous fermentation.?",
        "answer": "In Batch culture, all nutrients are added at the start, cells grow through lag, log, stationary, and decline phases, and nothing is added or removed until harvest. In Fed-Batch, nutrients (glucose, amino acids) are incrementally added during fermentation without removing broth, prolonging the log phase and achieving high cell densities.",
        "q": "Explain the difference between Batch, Fed-Batch, and Continuous fermentation.?",
        "a": "In Batch culture, all nutrients are added at the start, cells grow through lag, log, stationary, and decline phases, and nothing is added or removed until harvest. In Fed-Batch, nutrients (glucose, amino acids) are incrementally added during fermentation without removing broth, prolonging the log phase and achieving high cell densities."
      },
      {
        "question": "What is KLa and why is it critical in bioreactor design?",
        "answer": "KLa is the volumetric oxygen transfer coefficient (hr⁻¹), measuring the rate of mass transfer of dissolved oxygen from gas bubbles into liquid culture medium. Because oxygen has low solubility in water (~7-8 mg/L at 37°C), a high KLa (achieved via rapid impeller agitation and sparging) is vital to satisfy the oxygen uptake rate (OUR) of aerobic microbes..",
        "q": "What is KLa and why is it critical in bioreactor design?",
        "a": "KLa is the volumetric oxygen transfer coefficient (hr⁻¹), measuring the rate of mass transfer of dissolved oxygen from gas bubbles into liquid culture medium. Because oxygen has low solubility in water (~7-8 mg/L at 37°C), a high KLa (achieved via rapid impeller agitation and sparging) is vital to satisfy the oxygen uptake rate (OUR) of aerobic microbes.."
      },
      {
        "question": "What is the function of baffles in a stirred-tank bioreactor?",
        "answer": "Baffles are vertical metal plates installed along the inside wall of the vessel. They break up the central liquid vortex created by high-speed impeller rotation, converting rotational flow into turbulent vertical mixing and enhancing gas-liquid dispersion and oxygen transfer..",
        "q": "What is the function of baffles in a stirred-tank bioreactor?",
        "a": "Baffles are vertical metal plates installed along the inside wall of the vessel. They break up the central liquid vortex created by high-speed impeller rotation, converting rotational flow into turbulent vertical mixing and enhancing gas-liquid dispersion and oxygen transfer.."
      },
      {
        "question": "Why are Rushton turbines preferred for bacteria and marine impellers for mammalian cells?",
        "answer": "Rushton turbines provide high shear stress and intense gas dispersion, ideal for robust cell-walled bacteria and yeast. Marine impellers provide gentle axial flow with low shear stress, protecting fragile, shear-sensitive mammalian cells that lack cell walls..",
        "q": "Why are Rushton turbines preferred for bacteria and marine impellers for mammalian cells?",
        "a": "Rushton turbines provide high shear stress and intense gas dispersion, ideal for robust cell-walled bacteria and yeast. Marine impellers provide gentle axial flow with low shear stress, protecting fragile, shear-sensitive mammalian cells that lack cell walls.."
      },
      {
        "question": "How does an antifoam control system work?",
        "answer": "A conductivity sensor probe is suspended at a set height above the liquid. When foam rises and touches the probe tip, it completes an electrical circuit, triggering a peristaltic pump to dispense a droplet of chemical antifoam (e.g.",
        "q": "How does an antifoam control system work?",
        "a": "A conductivity sensor probe is suspended at a set height above the liquid. When foam rises and touches the probe tip, it completes an electrical circuit, triggering a peristaltic pump to dispense a droplet of chemical antifoam (e.g."
      }
    ],
    "description": "Vessel engineered to cultivate microorganisms, mammalian, or plant cells under strictly controlled physical, chemical, and biological conditions for bioproduct synthesis.",
    "parts": [
      {
        "part": "Motor",
        "function": "Top-mounted electric drive motor that rotates the central impeller shaft at variable speeds (50 to 1200 RPM) to ensure mass transfer and gas dispersion.",
        "name": "Motor",
        "desc": "Top-mounted electric drive motor that rotates the central impeller shaft at variable speeds (50 to 1200 RPM) to ensure mass transfer and gas dispersion."
      },
      {
        "part": "pH probe",
        "function": "Autoclavable glass electrode monitoring culture broth pH continuously for feedback-controlled peristaltic pump acid/base neutralization.",
        "name": "pH probe",
        "desc": "Autoclavable glass electrode monitoring culture broth pH continuously for feedback-controlled peristaltic pump acid/base neutralization."
      },
      {
        "part": "DO probe (dissolved oxygen)",
        "function": "Optical or polarographic sensor measuring percent dissolved oxygen saturation in the liquid medium.",
        "name": "DO probe (dissolved oxygen)",
        "desc": "Optical or polarographic sensor measuring percent dissolved oxygen saturation in the liquid medium."
      },
      {
        "part": "Temperature probe",
        "function": "Pt100 resistance temperature detector (RTD) monitoring vessel temperature and regulating heating jackets or cooling water coils.",
        "name": "Temperature probe",
        "desc": "Pt100 resistance temperature detector (RTD) monitoring vessel temperature and regulating heating jackets or cooling water coils."
      },
      {
        "part": "Air sparger",
        "function": "Perforated pipe or porous sinter at the vessel base that introduces sterile filtered air or oxygen micro-bubbles into the liquid culture.",
        "name": "Air sparger",
        "desc": "Perforated pipe or porous sinter at the vessel base that introduces sterile filtered air or oxygen micro-bubbles into the liquid culture."
      },
      {
        "part": "Sampling port",
        "function": "Sterile steam-sterilizable septum valve allowing withdrawal of culture samples during fermentation without risking vessel contamination.",
        "name": "Sampling port",
        "desc": "Sterile steam-sterilizable septum valve allowing withdrawal of culture samples during fermentation without risking vessel contamination."
      },
      {
        "part": "Control panel (pH, DO, temp, agitation)",
        "function": "Microprocessor control unit with digital displays and PID algorithms managing closed-loop feedback controls for all process parameters.",
        "name": "Control panel (pH, DO, temp, agitation)",
        "desc": "Microprocessor control unit with digital displays and PID algorithms managing closed-loop feedback controls for all process parameters."
      },
      {
        "part": "Impellers (inside)",
        "function": "Rushton turbine or marine impellers mounted on the central shaft that break sparged air bubbles into fine droplets and promote liquid homogenization.",
        "name": "Impellers (inside)",
        "desc": "Rushton turbine or marine impellers mounted on the central shaft that break sparged air bubbles into fine droplets and promote liquid homogenization."
      },
      {
        "part": "Media inlet",
        "function": "Sterile port for introducing fresh sterile media, fed-batch nutrient feeds, or initial inoculum.",
        "name": "Media inlet",
        "desc": "Sterile port for introducing fresh sterile media, fed-batch nutrient feeds, or initial inoculum."
      }
    ],
    "safety": [
      "Always verify that exhaust gas filters remain dry during fermentation; condensation blocks exhaust filters, causing dangerous vessel pressure build-up and blowing seals.",
      "Never run impellers without liquid in the vessel; running dry damages the mechanical seal and bearings.",
      "Ensure proper antifoam probe settings; foam carryover into exhaust filters causes immediate filter wetting and microbial contamination."
    ],
    "technique": "Industrial fermentation of antibiotics (penicillin, streptomycin) and organic acids (citric acid)"
  },
  {
    "id": "water-bath",
    "number": 20,
    "name": "Water Bath",
    "category": "Thermal & Drying",
    "icon": "🌊",
    "image": "assets/equipment/water_bath.png",
    "shortDesc": "Laboratory constant-temperature water reservoir used for gentle incubation, restriction enzyme digests, heat shock transformation, and thawing reagents.",
    "principle": "Utilizes thermodynamic heat conduction through an aqueous medium. Electric immersion heating elements at the base warm distilled water, while a micro-processor-controlled thermistor regulates heating cycles to maintain uniform target temperatures (ambient to 99.9°C) with precision (±0.1°C to ±0.2°C). Water's high specific heat capacity provides stable, uniform thermal equilibration far superior to dry air incubators.",
    "labeledParts": [
      {
        "part": "Lid",
        "function": "Gabled stainless steel or polycarbonate cover that retains heat, prevents evaporative loss, and diverts condensation droplets to the sides away from sample tube caps.",
        "name": "Lid",
        "desc": "Gabled stainless steel or polycarbonate cover that retains heat, prevents evaporative loss, and diverts condensation droplets to the sides away from sample tube caps."
      },
      {
        "part": "Water bath chamber",
        "function": "Deep-drawn seamless stainless steel tank accommodating test tube racks, floating microcentrifuge tube rafts, and flask clamps.",
        "name": "Water bath chamber",
        "desc": "Deep-drawn seamless stainless steel tank accommodating test tube racks, floating microcentrifuge tube rafts, and flask clamps."
      },
      {
        "part": "Electric immersion heating element",
        "function": "Corrosion-resistant stainless steel/Incoloy tubular electric element positioned beneath the diffuser plate for even convective heating.",
        "name": "Electric immersion heating element",
        "desc": "Corrosion-resistant stainless steel/Incoloy tubular electric element positioned beneath the diffuser plate for even convective heating."
      },
      {
        "part": "Temperature sensor (Pt100 RTD)",
        "function": "High-precision platinum resistance temperature probe providing continuous feedback to the digital PID controller for ±0.1°C thermal stability.",
        "name": "Temperature sensor (Pt100 RTD)",
        "desc": "High-precision platinum resistance temperature probe providing continuous feedback to the digital PID controller for ±0.1°C thermal stability."
      },
      {
        "part": "Over-temperature safety thermostat",
        "function": "Independent electro-mechanical cut-off thermostat that disconnects power if chamber water evaporates, preventing element burnout or fire.",
        "name": "Over-temperature safety thermostat",
        "desc": "Independent electro-mechanical cut-off thermostat that disconnects power if chamber water evaporates, preventing element burnout or fire."
      },
      {
        "part": "Perforated diffuser base plate",
        "function": "Removable stainless steel false bottom protecting heating elements and supporting sample racks above the heat source.",
        "name": "Perforated diffuser base plate",
        "desc": "Removable stainless steel false bottom protecting heating elements and supporting sample racks above the heat source."
      },
      {
        "part": "Control panel (temperature, time)",
        "function": "Digital display and tactile pushbuttons for setting target temperature setpoint (°C) and timer alerts.",
        "name": "Control panel (temperature, time)",
        "desc": "Digital display and tactile pushbuttons for setting target temperature setpoint (°C) and timer alerts."
      }
    ],
    "applications": [
      "Heat-shock bacterial transformation (competent E. coli cells at 42°C for 45-90 seconds)",
      "Restriction endonuclease enzyme digest incubations (37°C)",
      "Thawing cryopreserved cell stocks (rapid 37°C water bath immersion)",
      "Inactivation of heat-labile serum complement (56°C for 30 minutes)",
      "Melting and equilibrating molten agar media before pouring plates (45-50°C)"
    ],
    "sop": [
      "1. Check water level in the stainless steel bath chamber; ensure water covers the minimum fill line above the heating element.",
      "2. Always fill with distilled or deionized water (never tap water) to prevent mineral scale build-up.",
      "3. Close gabled lid, switch on the power button, and set desired temperature on the digital control panel.",
      "4. Allow water bath to reach target temperature and stabilize (confirming with an external calibrated thermometer).",
      "5. Place microcentrifuge tubes in floating foam rafts or test tubes in submerged racks; ensure tube caps remain dry above water line.",
      "6. Incubate for designated duration with the gabled lid closed.",
      "7. Retrieve samples, wipe tube exteriors with a clean wipe, turn off water bath, and keep lid closed to reduce evaporation."
    ],
    "precautions": [
      "Never turn on the water bath when dry; heating elements will burn out rapidly without liquid immersion.",
      "Never use tap water; dissolved calcium and magnesium salts form insoluble scale that insulates heaters and ruins temperature accuracy.",
      "Ensure tube caps are tightly sealed so bath water does not enter tubes and contaminate molecular reactions."
    ],
    "maintenance": [
      "Weekly: Drain bath water completely, wipe interior with 70% ethanol, and refill with fresh distilled water.",
      "Preventive: Add a few drops of commercial non-volatile algaecide/bactericide to prevent microbial growth in warm water.",
      "Monthly: Inspect heating coils and temperature sensors for scale build-up; descale with mild citric acid solution if needed."
    ],
    "vivaQuestions": [
      {
        "question": "Why is water bath incubation used for heat-shock transformation of E. coli instead of an air incubator?",
        "answer": "Water has a thermal conductivity approximately 24 times higher than air. A water bath transfers heat almost instantaneously to the microcentrifuge tube wall, creating the rapid, sharp thermal shock (42°C for 45-90 seconds) necessary to open transient pores in the bacterial outer membrane without killing the cells..",
        "q": "Why is water bath incubation used for heat-shock transformation of E. coli instead of an air incubator?",
        "a": "Water has a thermal conductivity approximately 24 times higher than air. A water bath transfers heat almost instantaneously to the microcentrifuge tube wall, creating the rapid, sharp thermal shock (42°C for 45-90 seconds) necessary to open transient pores in the bacterial outer membrane without killing the cells.."
      },
      {
        "question": "Why should a gabled (pitched) lid be used on a water bath rather than a flat lid?",
        "answer": "A gabled lid has angled sides that cause condensing steam to slide down the interior walls back into the bath. A flat lid would allow condensation droplets to gather on the ceiling and drip directly onto sample tube caps, introducing contamination.",
        "q": "Why should a gabled (pitched) lid be used on a water bath rather than a flat lid?",
        "a": "A gabled lid has angled sides that cause condensing steam to slide down the interior walls back into the bath. A flat lid would allow condensation droplets to gather on the ceiling and drip directly onto sample tube caps, introducing contamination."
      },
      {
        "question": "Why is distilled or deionized water mandatory for water baths?",
        "answer": "Tap water contains dissolved mineral carbonates (calcium, magnesium). At elevated temperatures, these minerals precipitate as hard scale on heating elements and temperature sensors, insulating heaters, causing local overheating, and degrading temperature regulation..",
        "q": "Why is distilled or deionized water mandatory for water baths?",
        "a": "Tap water contains dissolved mineral carbonates (calcium, magnesium). At elevated temperatures, these minerals precipitate as hard scale on heating elements and temperature sensors, insulating heaters, causing local overheating, and degrading temperature regulation.."
      },
      {
        "question": "What is a shaking water bath used for?",
        "answer": "A shaking water bath combines precise temperature control with horizontal orbital or reciprocal shaking, ideal for culturing bacterial broth, hybridization assays, and enzymatic digestion of biological tissues requiring constant agitation.",
        "q": "What is a shaking water bath used for?",
        "a": "A shaking water bath combines precise temperature control with horizontal orbital or reciprocal shaking, ideal for culturing bacterial broth, hybridization assays, and enzymatic digestion of biological tissues requiring constant agitation."
      },
      {
        "question": "Why is cryopreserved mammalian cell thawing performed in a 37°C water bath as rapidly as possible?",
        "answer": "Rapid thawing (under 1-2 minutes) minimizes ice recrystallization during the warming phase. Slow warming allows small ice crystals to fuse into larger, jagged crystals that puncture cell membranes and destroy viability.",
        "q": "Why is cryopreserved mammalian cell thawing performed in a 37°C water bath as rapidly as possible?",
        "a": "Rapid thawing (under 1-2 minutes) minimizes ice recrystallization during the warming phase. Slow warming allows small ice crystals to fuse into larger, jagged crystals that puncture cell membranes and destroy viability."
      }
    ],
    "description": "Laboratory constant-temperature water reservoir used for gentle incubation, restriction enzyme digests, heat shock transformation, and thawing reagents.",
    "parts": [
      {
        "part": "Lid",
        "function": "Gabled stainless steel or polycarbonate cover that retains heat, prevents evaporative loss, and diverts condensation droplets to the sides away from sample tube caps.",
        "name": "Lid",
        "desc": "Gabled stainless steel or polycarbonate cover that retains heat, prevents evaporative loss, and diverts condensation droplets to the sides away from sample tube caps."
      },
      {
        "part": "Water bath chamber",
        "function": "Deep-drawn seamless stainless steel tank accommodating test tube racks, floating microcentrifuge tube rafts, and flask clamps.",
        "name": "Water bath chamber",
        "desc": "Deep-drawn seamless stainless steel tank accommodating test tube racks, floating microcentrifuge tube rafts, and flask clamps."
      },
      {
        "part": "Electric immersion heating element",
        "function": "Corrosion-resistant stainless steel/Incoloy tubular electric element positioned beneath the diffuser plate for even convective heating.",
        "name": "Electric immersion heating element",
        "desc": "Corrosion-resistant stainless steel/Incoloy tubular electric element positioned beneath the diffuser plate for even convective heating."
      },
      {
        "part": "Temperature sensor (Pt100 RTD)",
        "function": "High-precision platinum resistance temperature probe providing continuous feedback to the digital PID controller for ±0.1°C thermal stability.",
        "name": "Temperature sensor (Pt100 RTD)",
        "desc": "High-precision platinum resistance temperature probe providing continuous feedback to the digital PID controller for ±0.1°C thermal stability."
      },
      {
        "part": "Over-temperature safety thermostat",
        "function": "Independent electro-mechanical cut-off thermostat that disconnects power if chamber water evaporates, preventing element burnout or fire.",
        "name": "Over-temperature safety thermostat",
        "desc": "Independent electro-mechanical cut-off thermostat that disconnects power if chamber water evaporates, preventing element burnout or fire."
      },
      {
        "part": "Perforated diffuser base plate",
        "function": "Removable stainless steel false bottom protecting heating elements and supporting sample racks above the heat source.",
        "name": "Perforated diffuser base plate",
        "desc": "Removable stainless steel false bottom protecting heating elements and supporting sample racks above the heat source."
      },
      {
        "part": "Control panel (temperature, time)",
        "function": "Digital display and tactile pushbuttons for setting target temperature setpoint (°C) and timer alerts.",
        "name": "Control panel (temperature, time)",
        "desc": "Digital display and tactile pushbuttons for setting target temperature setpoint (°C) and timer alerts."
      }
    ],
    "safety": [
      "Never turn on the water bath when dry; heating elements will burn out rapidly without liquid immersion.",
      "Never use tap water; dissolved calcium and magnesium salts form insoluble scale that insulates heaters and ruins temperature accuracy.",
      "Ensure tube caps are tightly sealed so bath water does not enter tubes and contaminate molecular reactions."
    ],
    "technique": "Heat-shock bacterial transformation (competent E. coli cells at 42°C for 45-90 seconds)"
  },
  {
    "id": "vortex-mixer",
    "number": 21,
    "name": "Vortex Mixer",
    "category": "Bioprocessing & Mixing",
    "icon": "🌀",
    "image": "assets/equipment/vortex_mixer.png",
    "shortDesc": "Compact benchtop mixing device creating an eccentric liquid vortex for rapid resuspension of pellets and homogenization of microliter solutions.",
    "principle": "Operates using an electric motor with an eccentric drive shaft. When activated, the motor imparts a rapid orbital oscillation (typically 200 to 3000 RPM) to a flexible rubber cup. When the base of a test tube or microcentrifuge tube is pressed into the cup, the motion is transmitted through the vessel walls to the liquid. This generates a high-velocity centrifugal vortex with a hollow core, rapidly mixing and homogenizing liquids or dislodging compact cell pellets.",
    "labeledParts": [
      {
        "part": "Rubber cup (for mixing)",
        "function": "Elastomeric rubber cup with cup-shaped indentation that accommodates microcentrifuge tubes, Falcon tubes, and vials during orbital mixing.",
        "name": "Rubber cup (for mixing)",
        "desc": "Elastomeric rubber cup with cup-shaped indentation that accommodates microcentrifuge tubes, Falcon tubes, and vials during orbital mixing."
      },
      {
        "part": "Speed control knob",
        "function": "Rotary rheostat or potentiometer controlling motor rotational speed from gentle swirling (low RPM) to vigorous vortexing (up to 3000 RPM).",
        "name": "Speed control knob",
        "desc": "Rotary rheostat or potentiometer controlling motor rotational speed from gentle swirling (low RPM) to vigorous vortexing (up to 3000 RPM)."
      },
      {
        "part": "Eccentric drive shaft & counterweight",
        "function": "Precision offset motor shaft and brass counterweight that convert motor rotation into high-velocity orbital oscillations (200–3000 RPM).",
        "name": "Eccentric drive shaft & counterweight",
        "desc": "Precision offset motor shaft and brass counterweight that convert motor rotation into high-velocity orbital oscillations (200–3000 RPM)."
      },
      {
        "part": "Dual-mode toggle switch",
        "function": "Three-position rocker switch allowing selection between Touch/Auto activation, Off, and continuous hands-free operation.",
        "name": "Dual-mode toggle switch",
        "desc": "Three-position rocker switch allowing selection between Touch/Auto activation, Off, and continuous hands-free operation."
      },
      {
        "part": "Heavy zinc base & suction-cup feet",
        "function": "Cast-metal weighted base fitted with four vibration-absorbing rubber suction feet to prevent bench-walking during high-speed vortexing.",
        "name": "Heavy zinc base & suction-cup feet",
        "desc": "Cast-metal weighted base fitted with four vibration-absorbing rubber suction feet to prevent bench-walking during high-speed vortexing."
      }
    ],
    "applications": [
      "Resuspending bacterial cell pellets in lysis buffers during plasmid DNA extraction",
      "Vigorous mixing of PCR reagents, primer solutions, and reagent master mixes",
      "Homogenizing cell culture suspensions and chemical assay mixtures",
      "Solubilizing lyophilized powders, reagents, and fluorescent dyes",
      "Mixing reagents in microplate enzyme assays and extraction protocols"
    ],
    "sop": [
      "1. Place the vortex mixer on a stable, level laboratory bench with rubber suction feet firmly seated.",
      "2. Select operating mode via the rocker switch: 'Touch / Auto' (activates when tube is pressed onto the cup) or 'Continuous / On'.",
      "3. Adjust speed knob to desired intensity (e.g. medium-low for delicate reagents; high for dense pellets).",
      "4. Ensure microcentrifuge tube cap is completely sealed to prevent liquid spraying.",
      "5. Hold the tube firmly between thumb and forefinger, place the tube bottom into the rubber cup, and press downward gently to activate vortexing.",
      "6. Vortex for 2-5 seconds until pellet is completely dispersed and solution is uniform.",
      "7. Release downward pressure to stop motor, and spin tube briefly in a microcentrifuge if liquid adheres to the cap."
    ],
    "precautions": [
      "CRITICAL: Never vortex high-molecular-weight genomic DNA or large enzyme protein solutions vigorously; hydrodynamic shear forces shear long DNA molecules and denature enzymes.",
      "Always verify that tube caps are firmly closed; high-speed vortexing can pop loose caps open, spraying biohazards or chemicals.",
      "Do not hold tubes loosely; high RPM can fling tubes out of fingers."
    ],
    "maintenance": [
      "Daily: Wipe rubber cup and exterior casing with 70% ethanol to remove chemical or biological spills.",
      "Monthly: Inspect rubber suction cup feet underneath unit to ensure non-slip bench grip.",
      "Replace the rubber cup head if the elastomer becomes cracked, torn, or brittle."
    ],
    "vivaQuestions": [
      {
        "question": "Why should high-molecular-weight genomic DNA never be vortexed?",
        "answer": "High-molecular-weight genomic DNA consists of massive, delicate double-stranded polymers. The intense hydrodynamic shear forces generated within a high-speed vortex will shear the long DNA strands into fragmented pieces, ruining long-read sequencing, southern blots, or genomic cloning..",
        "q": "Why should high-molecular-weight genomic DNA never be vortexed?",
        "a": "High-molecular-weight genomic DNA consists of massive, delicate double-stranded polymers. The intense hydrodynamic shear forces generated within a high-speed vortex will shear the long DNA strands into fragmented pieces, ruining long-read sequencing, southern blots, or genomic cloning.."
      },
      {
        "question": "What is the difference between 'Touch' mode and 'Continuous' mode on a vortex mixer?",
        "answer": "In 'Touch' mode, the motor runs only when the user applies downward physical pressure on the rubber cup with a tube, ideal for quick 2-3 second tube mixing. In 'Continuous' mode, the motor runs continuously, allowing hands-free mixing when paired with multi-tube foam attachments..",
        "q": "What is the difference between 'Touch' mode and 'Continuous' mode on a vortex mixer?",
        "a": "In 'Touch' mode, the motor runs only when the user applies downward physical pressure on the rubber cup with a tube, ideal for quick 2-3 second tube mixing. In 'Continuous' mode, the motor runs continuously, allowing hands-free mixing when paired with multi-tube foam attachments.."
      },
      {
        "question": "How does vortex mixing differ from magnetic stirring?",
        "answer": "A vortex mixer uses eccentric external orbital oscillation to create a vortex inside small, closed vessels (microfuge tubes, vials) without introducing internal stirring objects. A magnetic stirrer uses an external rotating magnet to drive an internal Teflon-coated magnetic stir bar inside larger open beakers or flasks..",
        "q": "How does vortex mixing differ from magnetic stirring?",
        "a": "A vortex mixer uses eccentric external orbital oscillation to create a vortex inside small, closed vessels (microfuge tubes, vials) without introducing internal stirring objects. A magnetic stirrer uses an external rotating magnet to drive an internal Teflon-coated magnetic stir bar inside larger open beakers or flasks.."
      },
      {
        "question": "Why are enzyme solutions gently inverted or flicked rather than vortexed?",
        "answer": "Vortexing introduces air bubbles and generates vigorous interfacial shear stresses that disrupt delicate tertiary and quaternary protein structures, denaturing enzymes and causing loss of catalytic activity.",
        "q": "Why are enzyme solutions gently inverted or flicked rather than vortexed?",
        "a": "Vortexing introduces air bubbles and generates vigorous interfacial shear stresses that disrupt delicate tertiary and quaternary protein structures, denaturing enzymes and causing loss of catalytic activity."
      },
      {
        "question": "Why do vortex mixers have heavy metal bases and suction-cup rubber feet?",
        "answer": "Because eccentric motor rotation at 3000 RPM generates significant vibrational torque. The heavy base and suction feet prevent the instrument from 'walking' across the laboratory bench and falling off.",
        "q": "Why do vortex mixers have heavy metal bases and suction-cup rubber feet?",
        "a": "Because eccentric motor rotation at 3000 RPM generates significant vibrational torque. The heavy base and suction feet prevent the instrument from 'walking' across the laboratory bench and falling off."
      }
    ],
    "description": "Compact benchtop mixing device creating an eccentric liquid vortex for rapid resuspension of pellets and homogenization of microliter solutions.",
    "parts": [
      {
        "part": "Rubber cup (for mixing)",
        "function": "Elastomeric rubber cup with cup-shaped indentation that accommodates microcentrifuge tubes, Falcon tubes, and vials during orbital mixing.",
        "name": "Rubber cup (for mixing)",
        "desc": "Elastomeric rubber cup with cup-shaped indentation that accommodates microcentrifuge tubes, Falcon tubes, and vials during orbital mixing."
      },
      {
        "part": "Speed control knob",
        "function": "Rotary rheostat or potentiometer controlling motor rotational speed from gentle swirling (low RPM) to vigorous vortexing (up to 3000 RPM).",
        "name": "Speed control knob",
        "desc": "Rotary rheostat or potentiometer controlling motor rotational speed from gentle swirling (low RPM) to vigorous vortexing (up to 3000 RPM)."
      },
      {
        "part": "Eccentric drive shaft & counterweight",
        "function": "Precision offset motor shaft and brass counterweight that convert motor rotation into high-velocity orbital oscillations (200–3000 RPM).",
        "name": "Eccentric drive shaft & counterweight",
        "desc": "Precision offset motor shaft and brass counterweight that convert motor rotation into high-velocity orbital oscillations (200–3000 RPM)."
      },
      {
        "part": "Dual-mode toggle switch",
        "function": "Three-position rocker switch allowing selection between Touch/Auto activation, Off, and continuous hands-free operation.",
        "name": "Dual-mode toggle switch",
        "desc": "Three-position rocker switch allowing selection between Touch/Auto activation, Off, and continuous hands-free operation."
      },
      {
        "part": "Heavy zinc base & suction-cup feet",
        "function": "Cast-metal weighted base fitted with four vibration-absorbing rubber suction feet to prevent bench-walking during high-speed vortexing.",
        "name": "Heavy zinc base & suction-cup feet",
        "desc": "Cast-metal weighted base fitted with four vibration-absorbing rubber suction feet to prevent bench-walking during high-speed vortexing."
      }
    ],
    "safety": [
      "CRITICAL: Never vortex high-molecular-weight genomic DNA or large enzyme protein solutions vigorously; hydrodynamic shear forces shear long DNA molecules and denature enzymes.",
      "Always verify that tube caps are firmly closed; high-speed vortexing can pop loose caps open, spraying biohazards or chemicals.",
      "Do not hold tubes loosely; high RPM can fling tubes out of fingers."
    ],
    "technique": "Resuspending bacterial cell pellets in lysis buffers during plasmid DNA extraction"
  },
  {
    "id": "hot-air-oven",
    "number": 22,
    "name": "Hot-Air Oven",
    "category": "Thermal & Drying",
    "icon": "🔥",
    "image": "assets/equipment/hot_air_oven.png",
    "shortDesc": "Dry heat sterilization instrument operating at high temperatures (160°C–180°C) for sterilizing heat-stable glassware, metal instruments, and anhydrous powders.",
    "principle": "Operates on dry heat sterilization via thermal oxidation and protein denaturation. Electrical heating elements warm air inside an insulated double-walled chamber. A motorized fan provides forced air convection to distribute heat uniformly across all shelves. At high temperatures (typically 160°C for 2 hours, or 170°C for 1 hour, or 180°C for 30 minutes), dry heat oxidizes cellular components, burns organic matter, and inactivates resilient bacterial endospores (e.g., Clostridium tetani, Bacillus atrophaeus) without moisture.",
    "labeledParts": [
      {
        "part": "Control panel (temperature, time)",
        "function": "Digital PID temperature controller regulating heater output, temperature setpoint, run timer, and overheat safety shutoff.",
        "name": "Control panel (temperature, time)",
        "desc": "Digital PID temperature controller regulating heater output, temperature setpoint, run timer, and overheat safety shutoff."
      },
      {
        "part": "Door",
        "function": "Heavy double-walled insulated door fitted with high-temperature silicone/asbestos-free fiberglass gasket and secure mechanical latch.",
        "name": "Door",
        "desc": "Heavy double-walled insulated door fitted with high-temperature silicone/asbestos-free fiberglass gasket and secure mechanical latch."
      },
      {
        "part": "Shelves (inside)",
        "function": "Perforated stainless steel wire racks that allow unobstructed convective air circulation around wrapped glassware and metal tool packs.",
        "name": "Shelves (inside)",
        "desc": "Perforated stainless steel wire racks that allow unobstructed convective air circulation around wrapped glassware and metal tool packs."
      },
      {
        "part": "Forced convection circulation fan",
        "function": "Motorized blower fan creating continuous laminar airflow through perforated side plenums to eliminate cold spots and temperature stratification.",
        "name": "Forced convection circulation fan",
        "desc": "Motorized blower fan creating continuous laminar airflow through perforated side plenums to eliminate cold spots and temperature stratification."
      },
      {
        "part": "Sheathed tubular heating elements",
        "function": "High-grade nickel-chromium electric heating coils enclosed in stainless steel jackets along the chamber plenum walls.",
        "name": "Sheathed tubular heating elements",
        "desc": "High-grade nickel-chromium electric heating coils enclosed in stainless steel jackets along the chamber plenum walls."
      },
      {
        "part": "High-temperature door gasket",
        "function": "Resilient silicone or fiberglass gasket maintaining an airtight thermal seal around the door perimeter up to 250°C.",
        "name": "High-temperature door gasket",
        "desc": "Resilient silicone or fiberglass gasket maintaining an airtight thermal seal around the door perimeter up to 250°C."
      },
      {
        "part": "Ventilation damper / exhaust port",
        "function": "Adjustable slide damper allowing escape of evaporated moisture and volatile vapors during glassware drying cycles.",
        "name": "Ventilation damper / exhaust port",
        "desc": "Adjustable slide damper allowing escape of evaporated moisture and volatile vapors during glassware drying cycles."
      }
    ],
    "applications": [
      "Dry heat sterilization of laboratory glassware (petri dishes, pipettes, beakers, Erlenmeyer flasks)",
      "Sterilization of surgical instruments, metal scalpels, forceps, and stainless steel tools",
      "Sterilization of anhydrous materials (mineral oil, paraffin, glycerol, talcum powders) that water steam cannot penetrate",
      "Depyrogenation of glassware at 250°C to destroy bacterial endotoxins/pyrogens",
      "Drying and dehydration of laboratory equipment and heat-stable chemical precipitates"
    ],
    "sop": [
      "1. Clean and thoroughly dry all glassware; wrap items individually in kraft paper or aluminum foil, or place in metal canisters.",
      "2. Load items onto wire shelves with spacing between packages to permit forced air circulation; never overload.",
      "3. Close oven door firmly, latch securely, and turn on the main power switch.",
      "4. Set temperature controller to target sterilization parameter: 160°C for 120 min, or 170°C for 60 min, or 180°C for 30 min.",
      "5. Start the timer ONLY once the chamber has reached the target setpoint temperature.",
      "6. Following cycle completion, turn off heating elements and allow the oven to cool down naturally.",
      "7. CRITICAL: Never open door until internal temperature drops below 60°C to prevent thermal glass shock and explosions.",
      "8. Remove sterilized packages using thermal protective gloves."
    ],
    "precautions": [
      "CRITICAL: Never open the oven door while temperatures exceed 60-70°C; sudden inrush of cold ambient air will shatter hot glassware and cause severe thermal burns.",
      "Never place culture media, aqueous liquids, plasticware, or rubber stoppers in a hot-air oven; liquids will boil dry and explode, and plastics will melt into toxic fumes.",
      "Ensure all paper wrapping remains below 180°C to avoid charring or spontaneous combustion."
    ],
    "maintenance": [
      "Monthly: Inspect door silicone gasket for hardening, cracking, or heat deformation.",
      "Quarterly: Validate temperature uniformity across all shelves using multi-channel thermal dataloggers.",
      "Semi-annual: Validate dry heat sterilization efficacy using Bacillus atrophaeus (formerly B. subtilis var. niger) biological spore strips."
    ],
    "vivaQuestions": [
      {
        "question": "Why does dry heat sterilization require higher temperatures and longer exposure times than autoclaving?",
        "answer": "Dry heat kills by slow oxidative destruction of cellular components, whereas moist heat (autoclave) kills by rapid protein coagulation and denaturation. Dry air has poor thermal conductivity and low heat capacity compared to saturated steam, requiring 160°C for 2 hours compared to 121°C for 15 minutes in an autoclave..",
        "q": "Why does dry heat sterilization require higher temperatures and longer exposure times than autoclaving?",
        "a": "Dry heat kills by slow oxidative destruction of cellular components, whereas moist heat (autoclave) kills by rapid protein coagulation and denaturation. Dry air has poor thermal conductivity and low heat capacity compared to saturated steam, requiring 160°C for 2 hours compared to 121°C for 15 minutes in an autoclave.."
      },
      {
        "question": "Why can mineral oils and anhydrous powders be sterilized in a hot air oven but not in an autoclave?",
        "answer": "Steam cannot penetrate anhydrous substances such as mineral oils, waxes, and dry powders. Because moist heat requires steam contact for sterilization, autoclaving fails.",
        "q": "Why can mineral oils and anhydrous powders be sterilized in a hot air oven but not in an autoclave?",
        "a": "Steam cannot penetrate anhydrous substances such as mineral oils, waxes, and dry powders. Because moist heat requires steam contact for sterilization, autoclaving fails."
      },
      {
        "question": "What biological indicator is used to validate hot-air oven sterilization?",
        "answer": "Endospores of Bacillus atrophaeus (formerly Bacillus subtilis var. niger) are used because of their exceptional resistance to dry heat. Spore strips are processed, incubated in broth at 35°C, and inspected for absence of microbial growth.",
        "q": "What biological indicator is used to validate hot-air oven sterilization?",
        "a": "Endospores of Bacillus atrophaeus (formerly Bacillus subtilis var. niger) are used because of their exceptional resistance to dry heat. Spore strips are processed, incubated in broth at 35°C, and inspected for absence of microbial growth."
      },
      {
        "question": "What is depyrogenation and what oven conditions are required?",
        "answer": "Depyrogenation is the destruction of pyrogens (bacterial endotoxins / lipopolysaccharides). Endotoxins are exceptionally heat-stable and survive standard autoclaving (121°C) and standard dry heat (160°C).",
        "q": "What is depyrogenation and what oven conditions are required?",
        "a": "Depyrogenation is the destruction of pyrogens (bacterial endotoxins / lipopolysaccharides). Endotoxins are exceptionally heat-stable and survive standard autoclaving (121°C) and standard dry heat (160°C)."
      },
      {
        "question": "Why must glassware cool below 60°C before opening the hot-air oven door?",
        "answer": "Opening the door at high temperatures exposes hot glassware to cold ambient air, causing severe thermal shock (uneven contraction) that causes thick glass beakers, bottles, and flasks to violently crack or shatter.",
        "q": "Why must glassware cool below 60°C before opening the hot-air oven door?",
        "a": "Opening the door at high temperatures exposes hot glassware to cold ambient air, causing severe thermal shock (uneven contraction) that causes thick glass beakers, bottles, and flasks to violently crack or shatter."
      }
    ],
    "description": "Dry heat sterilization instrument operating at high temperatures (160°C–180°C) for sterilizing heat-stable glassware, metal instruments, and anhydrous powders.",
    "parts": [
      {
        "part": "Control panel (temperature, time)",
        "function": "Digital PID temperature controller regulating heater output, temperature setpoint, run timer, and overheat safety shutoff.",
        "name": "Control panel (temperature, time)",
        "desc": "Digital PID temperature controller regulating heater output, temperature setpoint, run timer, and overheat safety shutoff."
      },
      {
        "part": "Door",
        "function": "Heavy double-walled insulated door fitted with high-temperature silicone/asbestos-free fiberglass gasket and secure mechanical latch.",
        "name": "Door",
        "desc": "Heavy double-walled insulated door fitted with high-temperature silicone/asbestos-free fiberglass gasket and secure mechanical latch."
      },
      {
        "part": "Shelves (inside)",
        "function": "Perforated stainless steel wire racks that allow unobstructed convective air circulation around wrapped glassware and metal tool packs.",
        "name": "Shelves (inside)",
        "desc": "Perforated stainless steel wire racks that allow unobstructed convective air circulation around wrapped glassware and metal tool packs."
      },
      {
        "part": "Forced convection circulation fan",
        "function": "Motorized blower fan creating continuous laminar airflow through perforated side plenums to eliminate cold spots and temperature stratification.",
        "name": "Forced convection circulation fan",
        "desc": "Motorized blower fan creating continuous laminar airflow through perforated side plenums to eliminate cold spots and temperature stratification."
      },
      {
        "part": "Sheathed tubular heating elements",
        "function": "High-grade nickel-chromium electric heating coils enclosed in stainless steel jackets along the chamber plenum walls.",
        "name": "Sheathed tubular heating elements",
        "desc": "High-grade nickel-chromium electric heating coils enclosed in stainless steel jackets along the chamber plenum walls."
      },
      {
        "part": "High-temperature door gasket",
        "function": "Resilient silicone or fiberglass gasket maintaining an airtight thermal seal around the door perimeter up to 250°C.",
        "name": "High-temperature door gasket",
        "desc": "Resilient silicone or fiberglass gasket maintaining an airtight thermal seal around the door perimeter up to 250°C."
      },
      {
        "part": "Ventilation damper / exhaust port",
        "function": "Adjustable slide damper allowing escape of evaporated moisture and volatile vapors during glassware drying cycles.",
        "name": "Ventilation damper / exhaust port",
        "desc": "Adjustable slide damper allowing escape of evaporated moisture and volatile vapors during glassware drying cycles."
      }
    ],
    "safety": [
      "CRITICAL: Never open the oven door while temperatures exceed 60-70°C; sudden inrush of cold ambient air will shatter hot glassware and cause severe thermal burns.",
      "Never place culture media, aqueous liquids, plasticware, or rubber stoppers in a hot-air oven; liquids will boil dry and explode, and plastics will melt into toxic fumes.",
      "Ensure all paper wrapping remains below 180°C to avoid charring or spontaneous combustion."
    ],
    "technique": "Dry heat sterilization of laboratory glassware (petri dishes, pipettes, beakers, Erlenmeyer flasks)"
  },
  {
    "id": "confocal-microscope",
    "number": 23,
    "name": "Confocal Laser Scanning Microscope",
    "category": "Microscopy & Imaging",
    "icon": "🔬",
    "image": "assets/equipment/confocal_microscope.png",
    "shortDesc": "High-resolution fluorescence imaging system utilizing laser excitation and a spatial pinhole aperture to eliminate out-of-focus blur and capture 3D optical sections.",
    "principle": "Operates on point-by-point laser illumination and spatial filtering. A coherent laser beam reflects off a dichroic mirror and is scanned across a single focal plane in the fluorophore-labeled specimen. Emitted fluorescence passes back through the objective and dichroic mirror toward a confocal pinhole placed at the conjugate focal plane, blocking out-of-focus light from above and below the focal plane before reaching the photomultiplier tube (PMT) detector.",
    "labeledParts": [
      {
        "part": "Laser Light Sources",
        "function": "Coherent multi-wavelength lasers (e.g., 405 nm, 488 nm, 561 nm, 633 nm) for selective excitation of specific fluorophores such as DAPI, GFP, and Alexa dyes."
      },
      {
        "part": "Galvanometer Scan Mirrors",
        "function": "High-speed X-Y oscillating mirrors that raster-scan the focused laser spot across the specimen plane."
      },
      {
        "part": "Dichroic Beam Splitter",
        "function": "Reflects shorter-wavelength excitation laser light onto the specimen while transmitting longer-wavelength Stokes-shifted fluorescence to the detector."
      },
      {
        "part": "Confocal Pinhole Aperture",
        "function": "Adjustable spatial filter (set around 1 Airy Unit) at the conjugate image plane that rejects out-of-focus fluorescence, enabling sharp optical sectioning."
      },
      {
        "part": "Photomultiplier Tube (PMT) / HyD Detector",
        "function": "Ultra-sensitive photon detector converting optical signals from each scanned pixel into digital intensity values for 3D Z-stack reconstruction."
      },
      {
        "part": "Motorized Z-Stage",
        "function": "Precision piezoelectric or stepper stage that steps the sample vertically in sub-micron increments to acquire 3D Z-stacks."
      }
    ],
    "applications": [
      "3D Z-stack reconstruction of subcellular organelles, cytoskeleton, and organoids",
      "Co-localization analysis of dual- or triple-labeled proteins in fixed and live cells",
      "FRAP (Fluorescence Recovery After Photobleaching) for measuring membrane protein lateral mobility",
      "FRET (Forster Resonance Energy Transfer) imaging of nanometer-scale protein-protein interactions",
      "Optical sectioning of thick tissues and microbial biofilms without physical microtome slicing"
    ],
    "sop": [
      "1. Power on the microscope controller, laser units, and imaging workstation; allow gas/diode lasers to stabilize.",
      "2. Mount the coverslip-bottom dish or glass slide with anti-fade mounting medium and select a high-NA oil/water immersion objective.",
      "3. Locate the region of interest using widefield epifluorescence before switching to laser scanning mode.",
      "4. Select excitation laser lines, emission filter windows, and set the confocal pinhole to 1.0 Airy Unit (AU).",
      "5. Adjust laser power (lowest possible to prevent photobleaching) and detector gain/offset to avoid pixel saturation.",
      "6. Define top and bottom Z-limits and step size, acquire the Z-stack or time-lapse series, save lossless raw files (.czi/.lif), and clean immersion oil."
    ],
    "precautions": [
      "Never look directly into laser beams or open interlock-protected scan heads while lasers are active.",
      "Minimize laser power and dwell time during live-cell imaging to prevent phototoxicity and irreversible fluorophore photobleaching.",
      "Always match coverslip thickness (#1.5 = 0.17 mm) to objective correction collar settings to avoid spherical aberration."
    ],
    "maintenance": [
      "After use: Clean immersion oil gently from objective front lenses using lens tissue and manufacturer-approved cleaner.",
      "Weekly: Check laser power output stability and stage calibration.",
      "Annually: Schedule professional optical alignment and pinhole/galvo calibration."
    ],
    "vivaQuestions": [
      {
        "question": "How does a confocal microscope achieve superior axial resolution and optical sectioning compared to widefield fluorescence?",
        "answer": "A confocal pinhole positioned at the conjugate focal plane physically blocks out-of-focus light emitted above and below the focal plane, allowing only light from the exact focal spot to reach the detector."
      },
      {
        "question": "What does setting the pinhole to 1 Airy Unit (1 AU) represent?",
        "answer": "1 Airy Unit equals the diameter of the central Airy disk diffraction pattern at the pinhole plane, providing the optimal balance between maximum axial resolution (optical sectioning) and signal-to-noise ratio."
      },
      {
        "question": "What is the difference between FRAP and FRET in confocal microscopy?",
        "answer": "FRAP bleaches fluorophores in a small ROI and tracks fluorescence recovery to measure lateral diffusion and mobile fraction, whereas FRET measures non-radiative energy transfer between donor and acceptor fluorophores separated by 1-10 nm."
      },
      {
        "question": "Why should you use the lowest effective laser power when imaging live cells?",
        "answer": "Excessive excitation light generates reactive oxygen species (phototoxicity) that damage live cells and causes rapid irreversible photobleaching of fluorophores."
      },
      {
        "question": "Why are #1.5 coverslips (0.17 mm) standard for high-NA confocal objectives?",
        "answer": "High numerical aperture objectives are optically corrected for light passing through exactly 0.17 mm of borosilicate glass; thicker or thinner coverslips introduce spherical aberration and loss of Z-resolution."
      }
    ]
  },
  {
    "id": "mass-spectrometer",
    "number": 24,
    "name": "Mass Spectrometer (MALDI-TOF & LC-MS/MS)",
    "category": "Analytical & Measurement",
    "icon": "⚛️",
    "image": "assets/equipment/mass_spectrometer.png",
    "shortDesc": "High-precision analytical instrument that ionizes biomolecules and separates gas-phase ions by mass-to-charge ratio (m/z) for proteomics, metabolomics, and sequencing.",
    "principle": "Converts analytes into gas-phase ions via soft ionization (MALDI laser desorption from a crystalline matrix, or Electrospray Ionization [ESI] from liquid LC eluent). Ions are accelerated by an electric field into a high-vacuum mass analyzer (such as a Time-of-Flight [TOF] drift tube, Quadrupole, or Orbitrap), where lighter m/z ions travel faster or oscillate at distinct frequencies, generating a high-resolution m/z spectrum and MS/MS fragmentation ladder.",
    "labeledParts": [
      {
        "part": "Ionization Source (MALDI / ESI)",
        "function": "Converts solid matrix-co-crystallized samples (MALDI) or liquid chromatographic effluents (ESI) into intact gas-phase molecular ions without excessive fragmentation."
      },
      {
        "part": "High-Vacuum Turbo Pump System",
        "function": "Maintains ultra-high vacuum (10^-6 to 10^-9 torr) inside the analyzer so ions travel without colliding with air molecules."
      },
      {
        "part": "Mass Analyzer (TOF / Quadrupole / Orbitrap)",
        "function": "Separates ions strictly according to their mass-to-charge ratio (m/z) using flight-time differences or radio-frequency electric fields."
      },
      {
        "part": "Collision Cell (CID / HCD)",
        "function": "Fragments selected precursor peptide ions with inert gas (N2 or Ar) in MS/MS mode to generate b- and y-ion ladders for de novo sequencing."
      },
      {
        "part": "Ion Detector (MCP / Electron Multiplier)",
        "function": "Amplifies arriving ion impacts into electrical currents proportional to ion abundance at each m/z."
      }
    ],
    "applications": [
      "Peptide mass fingerprinting (PMF) and bottom-up shotgun proteomics via tryptic digestion",
      "De novo peptide sequencing and mapping of post-translational modifications (phosphorylation, glycosylation, acetylation)",
      "Intact protein molecular weight verification and monoclonal antibody quality control",
      "Rapid clinical microbiology species identification (MALDI Biotyper)",
      "Targeted metabolomics, drug pharmacokinetics, and lipidomics profiling"
    ],
    "sop": [
      "1. Verify high-vacuum gauges and calibration standards (e.g., bradykinin, angiotensin, or BSA digest) are within mass accuracy tolerance (< 5 ppm).",
      "2. For MALDI-TOF: Desalt tryptic peptides (C18 ZipTip), co-crystallize 1 uL sample with 1 uL CHCA/sinapinic acid matrix on the target plate, and air-dry.",
      "3. For LC-ESI-MS/MS: Degas LC-MS grade mobile phases (water/acetonitrile with 0.1% formic acid) and inject sample into the nano-LC column.",
      "4. Select polarity (positive/negative ion mode), m/z scan range, and MS/MS collision energy parameters.",
      "5. Acquire spectra and search raw MS/MS files against UniProt/NCBI protein databases using Mascot, MaxQuant, or Sequest."
    ],
    "precautions": [
      "Never introduce non-volatile salts (e.g., NaCl, phosphate buffers, SDS, or PEG) directly into ESI-MS; they suppress ionization and contaminate the source.",
      "Use only LC-MS grade solvents and ultra-clean glassware free of detergents or plasticizers.",
      "Never vent the vacuum chamber abruptly while turbo pumps are spinning at full speed."
    ],
    "maintenance": [
      "Daily: Run mass calibration check and clean the ESI spray cone/sample plate.",
      "Weekly: Inspect roughing pump oil level and replace inline solvent filters.",
      "Periodically: Clean ion optics/quadrupole rods and bake out source components per service schedule."
    ],
    "vivaQuestions": [
      {
        "question": "In MALDI-TOF mass spectrometry, why do smaller m/z ions reach the detector before larger m/z ions?",
        "answer": "All ions receive the same kinetic energy (zV = 0.5*m*v^2) in the acceleration region, so velocity v is inversely proportional to sqrt(m/z); lighter ions fly faster down the field-free drift tube."
      },
      {
        "question": "What is the role of the chemical matrix (e.g., CHCA or DHB) in MALDI?",
        "answer": "The matrix co-crystallizes with the analyte, absorbs UV laser energy to desorb intact biomolecules into the gas phase, and transfers protons to ionize the sample without thermal degradation."
      },
      {
        "question": "How do b-ions and y-ions arise in tandem mass spectrometry (MS/MS)?",
        "answer": "During Collision-Induced Dissociation (CID), peptides fragment predominantly along the amide C-N peptide bonds; N-terminal fragments are designated b-ions and C-terminal fragments are designated y-ions."
      },
      {
        "question": "Why must SDS and non-volatile salts be removed prior to ESI-MS?",
        "answer": "Non-volatile salts and ionic detergents like SDS cause severe ion suppression, adduct peak formation, and fouling of the ESI capillary and ion optics."
      },
      {
        "question": "What is the difference between MALDI and ESI regarding charge states of proteins?",
        "answer": "MALDI predominantly produces singly charged ions ([M+H]+), whereas ESI produces multiply charged ion envelopes ([M+nH]^n+), allowing large proteins to fall within standard m/z analyzer ranges."
      }
    ]
  },
  {
    "id": "fplc-system",
    "number": 25,
    "name": "FPLC System (Fast Protein Liquid Chromatography)",
    "category": "Chromatography",
    "icon": "🧪",
    "image": "assets/equipment/fplc_system.png",
    "shortDesc": "Biocompatible medium-pressure liquid chromatography system optimized for purifying native, biologically active proteins, antibodies, and nucleic acids using aqueous buffers.",
    "principle": "Uses inert, metal-free biocompatible flow paths (PEEK/titanium) and gentle operating pressures (< 5 MPa) to pump aqueous buffer gradients through porous resin columns. Proteins separate by specific affinity (His-tag Ni-NTA, Protein A), net surface charge (Ion-Exchange), hydrophobicity (HIC), or hydrodynamic molecular size (Size-Exclusion / Gel Filtration) while monitored inline by UV280 and conductivity sensors.",
    "labeledParts": [
      {
        "part": "Binary Gradient System Pumps (A & B)",
        "function": "Delivers precise, pulse-free flow rates and linear or step elution gradients (e.g., increasing imidazole or NaCl concentration)."
      },
      {
        "part": "Sample Injection Valve & Loop",
        "function": "Loads clarified lysate or protein sample into a fixed-volume loop and injects it smoothly onto the column head without introducing air."
      },
      {
        "part": "Chromatography Column (Affinity / IEX / SEC)",
        "function": "Packed stationary phase resin (agarose/sepharose beads) that selectively binds or resolves target proteins while preserving native folding."
      },
      {
        "part": "UV (280 nm) & Conductivity Monitors",
        "function": "Tracks eluting protein peaks in real time (A280) alongside salt/buffer gradient conductivity (mS/cm) and pH."
      },
      {
        "part": "Automated Fraction Collector",
        "function": "Collects eluent into numbered tubes or 96-well plates triggered by peak detection or fixed volume."
      }
    ],
    "applications": [
      "Affinity capture of His6-tagged recombinant proteins (Ni-NTA IMAC) and GST-tagged fusions",
      "Monoclonal antibody purification using Protein A / Protein G affinity columns",
      "High-resolution Ion-Exchange Chromatography (IEX) exploiting protein pI differences",
      "Size-Exclusion Chromatography (SEC) for aggregate removal, oligomer sizing, and buffer exchange",
      "Multi-step automated protein purification workflows (Capture -> Intermediate -> Polishing)"
    ],
    "sop": [
      "1. Filter (0.22 um) and degas all aqueous buffers (binding buffer, elution buffer, Milli-Q water, 20% ethanol).",
      "2. Purge pumps A and B to remove all air bubbles before connecting the chromatography column.",
      "3. Connect the column drop-to-drop while flowing slowly to avoid trapping air at the top frit; respect column max pressure limits.",
      "4. Equilibrate the column with 3-5 column volumes (CV) of binding buffer until UV280 and conductivity baselines flatten.",
      "5. Inject clarified, 0.22 um-filtered protein sample, wash unbound proteins, and run the elution gradient while collecting fractions.",
      "6. Verify eluted peak fractions by SDS-PAGE, then wash the column with water and store in 20% ethanol."
    ],
    "precautions": [
      "NEVER exceed the maximum backpressure rating of soft agarose/sepharose columns (commonly 0.3 to 0.5 MPa for glass/SEC columns) or the resin bed will crush.",
      "Always filter samples through 0.22 um or 0.45 um membranes before injection to prevent frit clogging.",
      "Never leave high-salt buffers or protein solutions sitting inside pumps/columns; flush thoroughly to prevent salt crystallization and microbial growth."
    ],
    "maintenance": [
      "After each run: Flush lines and columns with filtered water and store in 20% ethanol.",
      "Weekly: Inspect pump seals and check valves for salt build-up.",
      "Periodically: Clean-in-place (CIP) fouled columns with 0.5 M NaOH per resin guidelines and recalibrate UV lamp."
    ],
    "vivaQuestions": [
      {
        "question": "How does FPLC differ from analytical HPLC?",
        "answer": "FPLC uses biocompatible metal-free flow paths, aqueous non-denaturing buffers, and lower pressures (< 5 MPa) to preserve native 3D protein structure and enzymatic activity, whereas HPLC uses high pressure (up to 40-100 MPa) and often denaturing organic solvents."
      },
      {
        "question": "For a protein with pI = 5.5 in a pH 7.5 buffer, which ion-exchange resin should you choose?",
        "answer": "At pH 7.5 (above its pI of 5.5), the protein carries a net negative charge and will bind to a positively charged anion-exchange resin (e.g., Q-Sepharose or DEAE)."
      },
      {
        "question": "How does imidazole elute a His6-tagged protein from a Ni-NTA column?",
        "answer": "Imidazole has the same ring structure as the histidine side chain; at high concentration (250-500 mM), it competes with the His6-tag for coordination sites on immobilized Ni2+, displacing the bound protein."
      },
      {
        "question": "In Size-Exclusion Chromatography (SEC), do larger or smaller proteins elute first?",
        "answer": "Larger proteins elute FIRST (near the void volume V0) because they are excluded from entering the porous bead interior, whereas smaller proteins explore the pore volume and travel a longer, slower path."
      },
      {
        "question": "Why is 'drop-to-drop' connection essential when attaching a column to an FPLC?",
        "answer": "Connecting while buffer drips from both the tubing and column inlet prevents air bubbles from entering the resin bed, which would cause channeling, pressure spikes, and poor peak resolution."
      }
    ]
  },
  {
    "id": "ngs-sequencer",
    "number": 26,
    "name": "Next-Generation Sequencer (NGS)",
    "category": "Molecular Amplification",
    "icon": "🧬",
    "image": "assets/equipment/ngs_sequencer.png",
    "shortDesc": "High-throughput sequencing instrument performing massively parallel Sequencing-by-Synthesis (Illumina) or real-time single-molecule long-read sequencing (Nanopore/PacBio).",
    "principle": "Reads millions to billions of DNA/cDNA fragments simultaneously. In Illumina SBS, adapter-ligated libraries undergo bridge amplification into clonal clusters on a flow cell, followed by cyclic incorporation of reversible fluorescent dye-terminators imaged per cycle. In Oxford Nanopore sequencing, a motor protein ratchets single native DNA/RNA strands through protein nanopores while measuring characteristic k-mer ionic current disruptions in real time.",
    "labeledParts": [
      {
        "part": "Flow Cell / Nanopore Sensor Array",
        "function": "Microfluidic glass slide with lawn-bound oligos for clonal cluster generation (Illumina) or polymer membrane housing thousands of protein nanopores (ONT)."
      },
      {
        "part": "Fluidics & Reagent Cartridge Bay",
        "function": "Automated micro-pumps delivering dNTPs, DNA polymerase, cleavage buffers, and wash solutions across reaction cycles."
      },
      {
        "part": "Optical CMOS/TIRF Camera or ASIC Current Chip",
        "function": "Captures multi-channel fluorescence images per base cycle (SBS) or picoampere ionic current traces (Nanopore)."
      },
      {
        "part": "Thermal Control Stage",
        "function": "Maintains precise reaction temperature inside the flow cell during bridge amplification and sequencing chemistry."
      },
      {
        "part": "Onboard Basecaller & Compute Unit",
        "function": "Converts raw optical intensities or electrical squiggles into nucleotide sequences with Phred quality scores (FASTQ format)."
      }
    ],
    "applications": [
      "Whole-genome sequencing (WGS) and de novo genome assembly",
      "Bulk RNA-seq and single-cell transcriptomics (scRNA-seq) differential expression",
      "16S rRNA amplicon and shotgun metagenomics of complex microbiomes",
      "ChIP-seq and ATAC-seq epigenomic chromatin accessibility profiling",
      "Clinical oncology variant panels, liquid biopsy ctDNA, and viral outbreak surveillance"
    ],
    "sop": [
      "1. Quantify prepared sequencing library using Qubit fluorometry and verify fragment size distribution on a Bioanalyzer/TapeStation (not NanoDrop alone).",
      "2. Normalize and pool barcoded libraries at equimolar ratios; denature/dilute to target loading concentration (e.g., 10 pM or 1-50 fmol) and spike in PhiX control if required.",
      "3. Thaw reagent cartridge completely, invert gently to mix, and load library into the sample reservoir.",
      "4. Clean and inspect the flow cell, insert cartridge and flow cell into the instrument, and configure read length (e.g., 2 x 150 bp paired-end) and index cycles.",
      "5. Start the run, monitor Cluster Density / %Q30 / pore occupancy metrics, and export demultiplexed FASTQ files for QC (FastQC) and alignment."
    ],
    "precautions": [
      "Never overload the flow cell; over-clustering causes overlapping signals and steep drops in Q30 base quality.",
      "Handle flow cells strictly by the plastic housing; fingerprints or dust on the glass surface ruin optical imaging.",
      "Always include unique dual indexes (UDIs) when multiplexing to prevent index-hopping cross-contamination."
    ],
    "maintenance": [
      "After each run: Execute the automated post-run instrument wash (Tween/bleach/water maintenance wash) to prevent fluidics salt clogging.",
      "Weekly: Perform optical focus and fluidics leak checks if idle.",
      "Store unopened reagent cartridges and flow cells strictly at their specified -20 C or +4 C temperatures."
    ],
    "vivaQuestions": [
      {
        "question": "Why must NGS libraries be quantified with Qubit (fluorometry) and Bioanalyzer rather than NanoDrop before loading?",
        "answer": "NanoDrop cannot distinguish intact adapter-ligated dsDNA from free nucleotides, primers, or RNA, whereas Qubit specifically measures dsDNA concentration and Bioanalyzer gives exact fragment length (bp) needed to calculate molarity (nM)."
      },
      {
        "question": "What does a Phred quality score of Q30 indicate?",
        "answer": "Q = -10 * log10(P_error). A Q30 score means a base-call error probability of 1 in 1,000 (99.9% base-call accuracy)."
      },
      {
        "question": "What is the purpose of reversible terminators in Illumina Sequencing-by-Synthesis?",
        "answer": "A blocked 3-prime-OH group ensures only ONE fluorescently labeled nucleotide is incorporated per cycle; after imaging, both the fluorophore and 3-prime blocker are chemically cleaved so the next cycle can proceed."
      },
      {
        "question": "How does Oxford Nanopore sequencing detect DNA methylation (5mC) directly without bisulfite treatment?",
        "answer": "Native unamplified DNA passes directly through the nanopore; methylated cytosines alter the ionic current signature slightly compared to unmodified C, which trained neural-network basecallers detect directly."
      },
      {
        "question": "Why is PhiX control library often spiked into low-diversity amplicon runs (like 16S rRNA)?",
        "answer": "Low-diversity libraries have identical bases at early cycles, causing camera color-calibration failure; spiking in balanced-base PhiX (5-20%) provides nucleotide diversity for accurate cluster registration and base calling."
      }
    ]
  },
  {
    "id": "western-blot-apparatus",
    "number": 27,
    "name": "Western Blot Electrotransfer Apparatus",
    "category": "Electrophoresis",
    "icon": "🧪",
    "image": "assets/equipment/western_blot_apparatus.png",
    "shortDesc": "Electroblotting tank and cassette system used to transfer size-separated proteins from an SDS-PAGE gel onto a solid PVDF or nitrocellulose membrane for antibody immunodetection.",
    "principle": "Applies an electric field perpendicular to the SDS-PAGE gel plane inside a chilled transfer buffer (Tris-glycine with methanol). Negatively charged SDS-coated polypeptides migrate out of the polyacrylamide matrix toward the positive anode (+) and bind tightly via hydrophobic and electrostatic interactions to the adjacent nitrocellulose or methanol-activated PVDF membrane.",
    "labeledParts": [
      {
        "part": "Transfer Cassette (Black/Clear Hinged Frame)",
        "function": "Clamps the sponge-filter paper-gel-membrane sandwich tightly together to ensure uniform contact without air gaps."
      },
      {
        "part": "PVDF or Nitrocellulose Membrane",
        "function": "Microporous solid support (0.2 or 0.45 um pore size) that immobilizes transferred proteins on its surface for antibody probing."
      },
      {
        "part": "Platinum Wire Electrodes (Cathode - / Anode +)",
        "function": "Generates a uniform vertical electric field driving anionic SDS-protein complexes from cathode (-) gel side toward anode (+) membrane side."
      },
      {
        "part": "Cooling Ice Pack / Heat Exchanger",
        "function": "Absorbs Joule heating generated during high-current wet transfer to prevent buffer overheating, gel warping, and protein precipitation."
      },
      {
        "part": "Foam Fiber Pads & Whatman Filter Paper",
        "function": "Maintains gentle compression and uniform buffer ion conductivity across the entire gel surface."
      }
    ],
    "applications": [
      "Confirming expression and molecular weight of specific target proteins in cell/tissue lysates",
      "Detecting post-translational modifications (e.g., phospho-AKT, cleaved caspase-3, ubiquitination)",
      "Validating gene knockdown (siRNA/shRNA) or CRISPR-Cas9 protein knockout efficiency",
      "Co-immunoprecipitation (Co-IP) verification of protein-protein binding partners",
      "Diagnostic confirmatory testing for viral antigens and autoantibodies"
    ],
    "sop": [
      "1. If using PVDF membrane, pre-wet it in 100% methanol for 30-60 seconds, rinse in water, and equilibrate in cold transfer buffer (nitrocellulose equilibrates directly in buffer).",
      "2. Pre-soak sponges, filter paper, and the completed SDS-PAGE gel in cold Towbin transfer buffer (25 mM Tris, 192 mM glycine, 20% methanol).",
      "3. Assemble the sandwich underwater in a tray from cathode (black) to anode (clear/red): Sponge -> Filter Paper -> Gel -> Membrane -> Filter Paper -> Sponge.",
      "4. Roll a glass tube gently over the sandwich to expel every air bubble before locking the cassette.",
      "5. Insert cassette with black side facing the black cathode (-) and clear side facing the red anode (+), add ice pack and stir bar, and run (e.g., 100 V for 60-90 min at 4 C).",
      "6. Verify transfer efficiency using Ponceau S reversible staining and pre-stained ladder before blocking (5% non-fat milk or BSA)."
    ],
    "precautions": [
      "CRITICAL: Always orient the gel toward the black cathode (-) and membrane toward the red anode (+); reversing polarity drives proteins into the buffer instead of the membrane.",
      "Never allow a PVDF membrane to dry out before transfer or antibody incubation, or it becomes hydrophobic and blocks antibody binding.",
      "Handle membranes only with clean blunt forceps at the corners; bare fingers leave keratin smears that cause high background."
    ],
    "maintenance": [
      "After each run: Rinse cassettes, sponges, and tank thoroughly with deionized water (never use harsh soap on sponges) and air-dry.",
      "Inspect platinum wire electrodes regularly for breaks or salt corrosion.",
      "Prepare fresh chilled transfer buffer for optimal pH and conductivity; avoid reusing old heated buffer."
    ],
    "vivaQuestions": [
      {
        "question": "Why must the gel face the cathode (-) and the membrane face the anode (+) during Western blot transfer?",
        "answer": "SDS coats proteins with negative charges, so they migrate toward the positively charged anode (+); placing the membrane on the anode side captures them as they exit the gel."
      },
      {
        "question": "What are the two roles of methanol (20%) in Towbin transfer buffer?",
        "answer": "Methanol strips SDS away from proteins so they can bind hydrophobically to the membrane, and prevents the polyacrylamide gel from swelling during transfer (note: high-MW proteins >150 kDa transfer better with lower methanol + 0.02% SDS)."
      },
      {
        "question": "Why is BSA preferred over 5% non-fat dry milk as a blocking buffer when probing with phospho-specific antibodies?",
        "answer": "Non-fat dry milk contains casein (a phosphoprotein) and endogenous phosphatases that can cross-react with phospho-antibodies or dephosphorylate target bands, causing high background or lost signal."
      },
      {
        "question": "Why must PVDF membranes be pre-activated in 100% methanol before use, whereas nitrocellulose does not?",
        "answer": "PVDF is strongly hydrophobic and repels aqueous buffers; methanol wets the pores so aqueous transfer buffer can penetrate and allow protein binding."
      },
      {
        "question": "What does an empty white spot on a blot after transfer usually indicate?",
        "answer": "A trapped air bubble between the gel and membrane blocked ionic current and protein migration locally at that spot."
      }
    ]
  },
  {
    "id": "lyophilizer",
    "number": 28,
    "name": "Lyophilizer (Freeze Dryer)",
    "category": "Thermal & Drying",
    "icon": "❄️",
    "image": "assets/equipment/lyophilizer.png",
    "shortDesc": "Sublimation-based dehydration instrument that preserves heat-labile proteins, vaccines, enzymes, and microbial cultures by removing frozen water directly under deep vacuum.",
    "principle": "Operates below the triple point of water (0.01 C, 6.11 mbar). Samples are first frozen solid (-40 to -80 C) and then placed under deep vacuum (< 0.1 mbar), causing ice to sublimate directly from solid to vapor without passing through a damaging liquid phase. Water vapor travels to an ultra-cold condenser coil (-50 to -85 C) where it refreezes, leaving a stable, porous dry cake.",
    "labeledParts": [
      {
        "part": "Sample Manifold / Heated Shelf Chamber",
        "function": "Holds frozen flasks or vials under vacuum and supplies controlled gentle heat of sublimation during primary and secondary drying."
      },
      {
        "part": "Refrigerated Condenser Coil (-50 to -85 C)",
        "function": "Acts as a cryogenic cold trap capturing sublimated water vapor as ice before it can enter and ruin the vacuum pump."
      },
      {
        "part": "Two-Stage Rotary Vane Vacuum Pump",
        "function": "Evacuates air from the system down to < 0.1 mbar (100 mTorr) to drive rapid ice sublimation."
      },
      {
        "part": "Pirani Vacuum & Temperature Sensors",
        "function": "Continuously monitors chamber pressure (mbar/mTorr) and condenser temperature to verify drying endpoints."
      },
      {
        "part": "Rubber Manifold Valves & Drain Port",
        "function": "Allows individual flasks to be attached/vented under vacuum and drains melted condenser ice after defrosting."
      }
    ],
    "applications": [
      "Long-term room-temperature stabilization of enzymes, antibodies, mRNA-LNPs, and vaccines",
      "Preservation of bacterial and fungal reference strains (e.g., ATCC/MTCC culture stocks) with lyoprotectants",
      "Concentration of dilute protein, peptide, and polysaccharide extracts without thermal denaturation",
      "Preparation of porous biomaterial scaffolds (collagen/chitosan) for tissue engineering",
      "Moisture removal from food, probiotic, and pharmaceutical formulations"
    ],
    "sop": [
      "1. Pre-cool the lyophilizer condenser until it reaches -50 C (or -80 C for organic/high-salt samples) before turning on the vacuum pump.",
      "2. Pre-freeze liquid samples completely at -80 C (shell-freezing tilted flasks maximizes surface area; never fill flasks > 1/3 full).",
      "3. Turn on the vacuum pump and wait until system pressure drops below 0.1-0.2 mbar.",
      "4. Attach frozen sample flasks to rubber manifold valves (or place vials on pre-cooled shelves) and open the valve slowly.",
      "5. Allow primary drying (ice sublimation) and secondary drying (bound water desorption) to complete until flasks reach ambient temperature with no cold spots.",
      "6. Slowly vent the flask valve before disconnecting, shut down vacuum before condenser, and defrost/drain the condenser."
    ],
    "precautions": [
      "CRITICAL: Never start lyophilization with liquid (unfrozen) samples; vacuum will cause violent bumping/boiling ('melt-back') and contaminate the condenser.",
      "Never load volatile organic solvents (acetonitrile, TFA, methanol) unless using a solvent-resistant trap, as vapors destroy standard pump oil and seals.",
      "Always release vacuum at the valve BEFORE pulling a flask off the manifold to prevent glass implosion."
    ],
    "maintenance": [
      "After every run: Defrost the condenser, drain meltwater, and wipe chamber seals clean.",
      "Monthly: Check vacuum pump oil color; cloudy/milky oil indicates water contamination and must be replaced immediately.",
      "Periodically: Inspect rubber manifold valves and door O-rings for cracks and apply minimal vacuum grease if specified."
    ],
    "vivaQuestions": [
      {
        "question": "Why must samples be frozen solid below the triple point of water before applying vacuum in a lyophilizer?",
        "answer": "Below the triple point (6.11 mbar, 0.01 C), water transitions directly from solid ice to vapor (sublimation) without melting into liquid, preserving native 3D protein structure and porous cake morphology."
      },
      {
        "question": "Why do we add trehalose, sucrose, or skim milk (lyoprotectants) before freeze-drying bacteria or proteins?",
        "answer": "Non-reducing disaccharides like trehalose replace water hydrogen bonds around proteins and lipid bilayers (water replacement hypothesis) and form a protective glassy matrix preventing aggregation during drying."
      },
      {
        "question": "What is the purpose of the -50 C to -85 C condenser inside a freeze dryer?",
        "answer": "It provides a colder vapor-pressure sink than the sample so sublimated water vapor freezes onto the coils instead of entering and emulsifying the vacuum pump oil."
      },
      {
        "question": "What is the difference between primary drying and secondary drying?",
        "answer": "Primary drying sublimates free frozen bulk ice at low temperature and pressure; secondary drying raises shelf temperature slightly under deep vacuum to desorb unfrozen bound water molecules."
      },
      {
        "question": "Why should sample flasks be shell-frozen on a slant at -80 C and filled to less than one-third capacity?",
        "answer": "Shell-freezing creates a thin frozen layer with high surface area and short vapor escape paths, speeding sublimation and preventing glass cracking from ice expansion."
      }
    ]
  },
  {
    "id": "sonicator",
    "number": 29,
    "name": "Ultrasonic Cell Disruptor (Sonicator)",
    "category": "Bioprocessing & Mixing",
    "icon": "🔊",
    "image": "assets/equipment/sonicator.png",
    "shortDesc": "High-frequency (20 kHz) ultrasonic probe instrument that disrupts bacterial/mammalian cells, shears genomic DNA/chromatin, and prepares nanoemulsions via acoustic cavitation.",
    "principle": "Converts electrical line power into 20 kHz mechanical vibrations via a piezoelectric transducer coupled to a tapered titanium horn (probe). Rapid longitudinal oscillation of the probe tip generates alternating high- and low-pressure waves in the liquid sample, forming microscopic vacuum bubbles that violently collapse (acoustic cavitation), producing intense localized shear forces that rupture cell membranes and shear DNA.",
    "labeledParts": [
      {
        "part": "Ultrasonic Generator (20 kHz Power Supply)",
        "function": "Converts AC mains power into a high-frequency 20 kHz electrical signal with programmable amplitude (%) and pulse on/off duty cycle."
      },
      {
        "part": "Piezoelectric Converter (Transducer)",
        "function": "Contains PZT ceramic discs that expand and contract at 20 kHz, converting electrical oscillations into mechanical vibration."
      },
      {
        "part": "Titanium Horn / Microtip Probe",
        "function": "Amplifies longitudinal vibration amplitude and transmits acoustic energy directly into the liquid sample."
      },
      {
        "part": "Acoustic Sound-Proof Enclosure",
        "function": "Insulated cabinet that dampens high-decibel ultrasonic noise to protect operator hearing."
      },
      {
        "part": "Ice-Water Cooling Bath",
        "function": "Surrounds the sample tube during pulsed sonication to dissipate heat and prevent protein denaturation."
      }
    ],
    "applications": [
      "Mechanical lysis of E. coli, yeast, and mammalian cells for recombinant protein extraction",
      "Chromatin shearing (200-500 bp fragments) for ChIP-seq and ChIP-qPCR assays",
      "Genomic DNA fragmentation prior to NGS library preparation",
      "Preparation of liposomes, nanoparticles, and oil-in-water emulsions",
      "Degassing HPLC buffers and resuspending stubborn bacterial pellets"
    ],
    "sop": [
      "1. Inspect the titanium probe tip for pitting or erosion and select the matching microtip (for < 10 mL) or standard horn (for larger volumes).",
      "2. Place the sample tube firmly in an ice-water slush bath; submerge the probe tip halfway into the liquid without touching tube walls or bottom.",
      "3. Close the acoustic enclosure door and wear ear protection.",
      "4. Program pulsed mode (e.g., 10 s ON / 20 s OFF, 30-40% amplitude) to prevent overheating and foaming.",
      "5. Run until lysate turns translucent (for E. coli lysis) or reaches target cycle count (for ChIP chromatin shearing), then centrifuge to clarify.",
      "6. Wipe the probe with 70% ethanol and deionized water after use."
    ],
    "precautions": [
      "CRITICAL: Never run the probe in air ('dry firing') or let the vibrating tip touch the glass/plastic tube wall — this cracks tubes and permanently damages the transducer.",
      "Always wear hearing protection when operating outside a closed sound enclosure.",
      "Avoid frothing/foaming (caused by probe tip too close to the liquid surface); foaming denatures proteins and ruins cavitation efficiency."
    ],
    "maintenance": [
      "After each sample: Sonicate briefly in water/70% ethanol and wipe dry to prevent cross-contamination.",
      "Monthly: Inspect microtip surface for cavitation pitting; pitted tips reduce energy transfer and must be resurfaced or replaced.",
      "Keep horn threads clean and tightened with the manufacturer wrench."
    ],
    "vivaQuestions": [
      {
        "question": "What physical phenomenon actually breaks open cells during sonication?",
        "answer": "Acoustic cavitation — the rapid formation and violent implosion of microscopic vapor bubbles during alternating pressure cycles creates intense localized hydrodynamic shear forces that rupture cell walls and membranes."
      },
      {
        "question": "Why must sonication be performed in short ON/OFF pulses on an ice-water bath?",
        "answer": "Cavitation releases substantial heat; without pulsed cooling intervals on ice, sample temperature rapidly exceeds 40-50 C, denaturing target proteins and causing aggregation."
      },
      {
        "question": "Why is sonication preferred over enzymatic lysis alone for ChIP-seq?",
        "answer": "Fixed crosslinked chromatin is sheared mechanically by sonication into random, unbiased 200-500 bp fragments suitable for immunoprecipitation and sequencing."
      },
      {
        "question": "What happens if the sonicator probe tip touches the wall of a polypropylene microcentrifuge tube?",
        "answer": "High-frequency vibration against plastic melts or punctures the tube wall, leaking biohazardous lysate and damping acoustic power."
      },
      {
        "question": "Why does foaming ruin a protein sonication prep?",
        "answer": "Air bubbles trapped at the air-water interface expose hydrophobic protein cores, causing surface denaturation, and cushion cavitation waves so cells fail to lyse."
      }
    ]
  },
  {
    "id": "electroporator",
    "number": 30,
    "name": "Electroporator (High-Voltage Pulse)",
    "category": "Molecular Amplification",
    "icon": "⚡",
    "image": "assets/equipment/electroporator.png",
    "shortDesc": "High-voltage capacitive-discharge instrument that delivers millisecond electrical pulses to create transient membrane nanopores for high-efficiency DNA, RNA, and CRISPR RNP transformation.",
    "principle": "Discharges a charged capacitor bank across a low-conductivity cell suspension inside a narrow-gap aluminum-electrode cuvette (1 mm, 2 mm, or 4 mm gap). When the transmembrane voltage exceeds a critical threshold (~0.5-1.0 V), transient hydrophilic nanopores open in the lipid bilayer, allowing negatively charged plasmid DNA or Cas9 ribonucleoproteins (RNPs) to enter via electrophoresis before the membrane reseals.",
    "labeledParts": [
      {
        "part": "High-Voltage Capacitor Bank & Pulse Controller",
        "function": "Charges and discharges exponential-decay or square-wave pulses (100 V to 3,000 V) with defined capacitance (uF) and resistance (ohm)."
      },
      {
        "part": "Safety ShockPod / Cuvette Chamber",
        "function": "Insulated interlock chamber holding the cuvette during high-voltage pulse delivery to protect the user from electrical shock."
      },
      {
        "part": "Electroporation Cuvette (1 mm / 2 mm / 4 mm gap)",
        "function": "Sterile plastic cuvette with parallel aluminum plate electrodes separated by a calibrated gap defining electric field strength (E = V / d)."
      },
      {
        "part": "Time Constant (tau = RC) Readout",
        "function": "Displays actual pulse duration in milliseconds (ideally ~4-5 ms for E. coli); sharp drops or 'Arc' warnings indicate excess salt in sample."
      }
    ],
    "applications": [
      "Ultra-high-efficiency E. coli transformation (10^9-10^10 CFU/ug) for cDNA and CRISPR libraries",
      "Transformation of Gram-positive bacteria, Agrobacterium, and yeast (Pichia / Saccharomyces)",
      "Electroporation/nucleofection of mammalian primary cells, stem cells, and T cells (CAR-T engineering)",
      "Delivery of pre-assembled CRISPR-Cas9 ribonucleoprotein (RNP) complexes for DNA-free genome editing",
      "Introduction of siRNA or mRNA into hard-to-transfect suspension cell lines"
    ],
    "sop": [
      "1. Prepare electrocompetent cells washed thoroughly in ice-cold 10% glycerol or pure water to remove all ionic salts.",
      "2. Pre-chill sterile 1 mm (for bacteria) or 2 mm/4 mm (for yeast/mammalian cells) cuvettes on ice; keep plasmid DNA in low-salt TE/water (< 1-2 uL).",
      "3. Mix chilled electrocompetent cells with DNA gently (no air bubbles) and transfer to the bottom between the cuvette electrodes.",
      "4. Wipe condensation dry from the outer aluminum sides of the cuvette, place in the ShockPod, and close the lid.",
      "5. Select preset program (e.g., 1.8 kV for 1 mm E. coli cuvette; 25 uF, 200 ohm), press Pulse, and verify time constant tau (~4.5-5.0 ms) with no arcing.",
      "6. IMMEDIATELY add 1 mL pre-warmed SOC recovery medium (within seconds), transfer to a tube, and incubate at 37 C for 60 min before plating."
    ],
    "precautions": [
      "CRITICAL: Never electroporate samples containing high salt (NaCl, Mg2+, or ligation buffer); high conductivity causes electrical arcing ('bang'), killing cells and damaging the cuvette.",
      "Always wipe moisture/ice off the outside of the cuvette before pulsing to prevent external short-circuiting.",
      "Never open the ShockPod lid while charging or pulsing; outputs reach up to 2,500-3,000 V."
    ],
    "maintenance": [
      "After each session: Inspect the ShockPod brass/gold contact pins and wipe any spilled medium with 70% ethanol and let dry completely.",
      "Use sterile single-use cuvettes for sensitive mammalian/CRISPR work to avoid cross-contamination and aluminum oxide build-up.",
      "Periodically verify pulse calibration with a dummy load resistor per lab safety guidelines."
    ],
    "vivaQuestions": [
      {
        "question": "What causes 'arcing' during bacterial electroporation, and how do you prevent it?",
        "answer": "Arcing occurs when residual salts/ions in the cell suspension or DNA ligation mix make conductivity too high, causing a spark discharge. Prevent it by washing cells thoroughly in ice-cold 10% glycerol/water and desalting/diluting DNA before pulsing."
      },
      {
        "question": "For a 1 mm gap cuvette pulsed at 1.8 kV, what is the applied electric field strength?",
        "answer": "Electric field strength E = Voltage / distance = 1,800 V / 0.1 cm = 18,000 V/cm (18 kV/cm)."
      },
      {
        "question": "Why must SOC recovery medium be added within seconds after the electrical pulse?",
        "answer": "Cells suffer severe membrane stress and osmotic vulnerability immediately after pore formation; rapid addition of warm nutrient-rich SOC medium supports membrane resealing and dramatically increases survival and transformation efficiency."
      },
      {
        "question": "Why are square-wave pulses typically preferred for mammalian cells while exponential-decay pulses are used for E. coli?",
        "answer": "Bacteria require high field strength (~15-18 kV/cm) with short exponential decay (~4-5 ms) to cross their cell wall, whereas fragile mammalian cells survive much better with lower-voltage, precisely timed square-wave pulses."
      },
      {
        "question": "What does a very short time constant (e.g., tau = 1.2 ms instead of 4.8 ms) indicate?",
        "answer": "Since tau = R * C, an abnormally short time constant indicates low sample resistance (R) due to excessive salt contamination or a short-circuited cuvette."
      }
    ]
  }
];

window.BIOBUDDY_EQUIPMENT_MAP = {};
window.BIOBUDDY_EQUIPMENT.forEach(function(item) {
  // Normalize legacy and convenience aliases by direct reference
  item.description = item.shortDesc;
  item.parts = item.labeledParts;
  item.safety = item.precautions;
  item.technique = item.category;

  if (item.labeledParts && Array.isArray(item.labeledParts)) {
    item.labeledParts.forEach(function(p) {
      p.name = p.name || p.part;
      p.part = p.part || p.name;
      p.desc = p.desc || p.function;
      p.function = p.function || p.desc;
    });
  }

  if (item.vivaQuestions && Array.isArray(item.vivaQuestions)) {
    item.vivaQuestions.forEach(function(v) {
      v.q = v.q || v.question;
      v.question = v.question || v.q;
      v.a = v.a || v.answer;
      v.answer = v.answer || v.a;
    });
  }

  window.BIOBUDDY_EQUIPMENT_MAP[item.id] = item;
});
