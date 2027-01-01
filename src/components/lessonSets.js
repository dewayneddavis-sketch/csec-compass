// ---------------------------------------------------------------------------
// Per-lesson interactive sets for subjects where multiple lessons share the
// same experiment.type. Each key is a LESSON id (from modules.json) and maps
// to content matched to that lesson's topic, so lessons that share a type
// (e.g. biology has several 'simulation' lessons) still show distinct labs.
//
// Resolution order in DragDropLabel: lessonSets[subject][lessonId]  →
// subjectTypeSets[subject][experimentType] → subjectSets[subject].
// A lesson deliberately omitted here falls back to its subject-level set in
// subjectSets (used when that set already matches the lesson's topic exactly).
// ---------------------------------------------------------------------------

export const lessonSets = {
  // ------------------------------------------------------------------ BIOLOGY
  biology: {
    // Cell Structure — its own set (Slice 0B, 2026-11-17). It used to be omitted on
    // purpose and fall back to the subject-level deck in DragDropLabel
    // (subjectSets.biology), which is why a lesson that forgot its own set rendered
    // this diagram, looked plausible, and recorded a lab completion. Same diagram,
    // keyed to the lesson; the subject-level deck stays for the subject-page lab,
    // which has no lessonId.
    "cell-structure": {
      title: "Label the Animal Cell",
      subtitle: "Drag each label to its correct position on the diagram.",
      kind: "diagram",
      labels: [
        { id: "mitochondria", label: "Mitochondria" },
        { id: "nucleus", label: "Nucleus" },
        { id: "cell-membrane", label: "Cell Membrane" },
        { id: "cytoplasm", label: "Cytoplasm" },
        { id: "ribosomes", label: "Ribosomes" },
      ],
      targetZones: [
        { id: "mitochondria", label: "Mitochondria", x: 27, y: 55, w: 22, h: 18 },
        { id: "nucleus", label: "Nucleus", x: 38, y: 35, w: 18, h: 18 },
        { id: "cell-membrane", label: "Cell Membrane", x: 10, y: 15, w: 28, h: 12 },
        { id: "cytoplasm", label: "Cytoplasm", x: 28, y: 72, w: 24, h: 16 },
        { id: "ribosomes", label: "Ribosomes", x: 57, y: 28, w: 22, h: 14 },
      ],
    },
    // Diffusion & Osmosis — match each transport process to its description.
    "osmosis-diffusion": {
      title: "Transport in and out of Cells",
      subtitle: "Drag each process to its correct description.",
      kind: "match",
      pairs: [
        { id: "b1", target: "Particles spread from a high to a low concentration", label: "Diffusion" },
        { id: "b2", target: "Water moves across a partially permeable membrane", label: "Osmosis" },
        { id: "b3", target: "Uses energy to move particles against the gradient", label: "Active transport" },
        { id: "b4", target: "A solution with a lower solute concentration", label: "Hypotonic" },
        { id: "b5", target: "A solution with a higher solute concentration", label: "Hypertonic" },
      ],
    },
    // Cell Specialisation and Levels of Organisation — its own set (Biology Slice 1,
    // 2026-11-17), matched to the lesson's topic: the five levels of organisation in
    // order, from one cell to the whole organism. The lesson sits last in module 1.
    "bio-cell-levels-of-organisation": {
      title: "Levels of Organisation",
      subtitle: "Arrange the five levels from the smallest unit to the whole organism.",
      kind: "order",
      items: [
        { id: "lo1", label: "Cell: one muscle cell", order: 1 },
        { id: "lo2", label: "Tissue: muscle tissue, a group of similar cells", order: 2 },
        { id: "lo3", label: "Organ: the stomach, several tissues working together", order: 3 },
        { id: "lo4", label: "Organ system: the digestive system", order: 4 },
        { id: "lo5", label: "Organism: the whole human being", order: 5 },
      ],
    },
    // Photosynthesis — sort inputs vs products.
    photosynthesis: {
      title: "Photosynthesis Inputs and Products",
      subtitle: "Sort each substance into Input (needed) or Product (made).",
      kind: "sort",
      categories: [
        { id: "in", label: "Inputs" },
        { id: "out", label: "Products" },
      ],
      items: [
        { id: "p1", label: "Carbon dioxide", category: "in" },
        { id: "p2", label: "Water", category: "in" },
        { id: "p3", label: "Light energy", category: "in" },
        { id: "p4", label: "Glucose", category: "out" },
        { id: "p5", label: "Oxygen", category: "out" },
      ],
    },
    // Circulatory System — order the path of blood through the heart.
    "circulatory-system": {
      title: "Pathway of Blood Through the Heart",
      subtitle: "Arrange the route blood takes in the correct order.",
      kind: "order",
      items: [
        { id: "c1", label: "Deoxygenated blood enters the right atrium via the vena cava", order: 1 },
        { id: "c2", label: "Blood moves into the right ventricle", order: 2 },
        { id: "c3", label: "Pumped to the lungs via the pulmonary artery", order: 3 },
        { id: "c4", label: "Oxygenated blood returns via the pulmonary vein", order: 4 },
        { id: "c5", label: "Blood enters the left atrium", order: 5 },
        { id: "c6", label: "Pumped out to the body through the aorta", order: 6 },
      ],
    },
    // Respiration — match respiration type to its equation/description.
    respiration: {
      title: "Aerobic or Anaerobic?",
      subtitle: "Match each statement to the correct type of respiration.",
      kind: "match",
      pairs: [
        { id: "r1", target: "Glucose + oxygen → carbon dioxide + water + energy", label: "Aerobic respiration" },
        { id: "r2", target: "Occurs with oxygen and releases the most energy", label: "Aerobic respiration" },
        { id: "r3", target: "Glucose → lactic acid + a little energy (in muscles)", label: "Anaerobic respiration" },
        { id: "r4", target: "Glucose → ethanol + carbon dioxide + energy (in yeast)", label: "Anaerobic respiration" },
        { id: "r5", target: "Occurs without oxygen and releases little energy", label: "Anaerobic respiration" },
      ],
    },
    // Excretion & Homeostasis — match organ to its role.
    "excretion-homeostasis": {
      title: "Organs and Their Roles",
      subtitle: "Match each organ to its excretory or homeostatic role.",
      kind: "match",
      pairs: [
        { id: "e1", target: "Remove urea and excess water as urine", label: "Kidneys" },
        { id: "e2", target: "Remove carbon dioxide from the blood", label: "Lungs" },
        { id: "e3", target: "Remove water, salts and heat through sweat", label: "Skin" },
        { id: "e4", target: "Converts excess amino acids into urea", label: "Liver" },
        { id: "e5", target: "Controls body temperature and blood sugar", label: "Hormones (endocrine)" },
      ],
    },
    // Food Chains & Webs — order the food chain.
    "food-chains": {
      title: "Build the Food Chain",
      subtitle: "Arrange the organisms in the correct energy-flow order.",
      kind: "order",
      items: [
        { id: "fc1", label: "Grass (producer)", order: 1 },
        { id: "fc2", label: "Grasshopper (primary consumer)", order: 2 },
        { id: "fc3", label: "Frog (secondary consumer)", order: 3 },
        { id: "fc4", label: "Snake (tertiary consumer)", order: 4 },
        { id: "fc5", label: "Hawk (apex consumer)", order: 5 },
      ],
    },
    // Human Impact — match activity to its environmental effect.
    "human-impact": {
      title: "Human Activities and Their Effects",
      subtitle: "Match each human activity to its environmental effect.",
      kind: "match",
      pairs: [
        { id: "h1", target: "Increased atmospheric CO₂ and global warming", label: "Burning fossil fuels" },
        { id: "h2", target: "Loss of habitats and a smaller carbon sink", label: "Deforestation" },
        { id: "h3", target: "Decline in fish populations", label: "Overfishing" },
        { id: "h4", target: "Harms non-target species", label: "Using pesticides" },
        { id: "h5", target: "Water pollution and eutrophication", label: "Dumping untreated sewage" },
      ],
    },
    // DNA & Inheritance — match genotype to its meaning.
    "dna-inheritance": {
      title: "Genotypes and Phenotypes",
      subtitle: "Match each genotype to what it describes.",
      kind: "match",
      pairs: [
        { id: "d1", target: "Homozygous dominant — shows the dominant trait", label: "BB" },
        { id: "d2", target: "Heterozygous — shows the dominant trait", label: "Bb" },
        { id: "d3", target: "Homozygous recessive — shows the recessive trait", label: "bb" },
        { id: "d4", target: "The physical appearance of an organism", label: "Phenotype" },
        { id: "d5", target: "The genetic make-up of an organism", label: "Genotype" },
      ],
    },
    // Natural Selection & Evolution — match concept to definition.
    "selection-evolution": {
      title: "Evolution and Natural Selection",
      subtitle: "Match each concept to its definition.",
      kind: "match",
      pairs: [
        { id: "s1", target: "Best-adapted organisms survive and reproduce", label: "Natural selection" },
        { id: "s2", target: "Differences between individuals of the same species", label: "Variation" },
        { id: "s3", target: "A sudden random change in DNA creating new variation", label: "Mutation" },
        { id: "s4", target: "A characteristic that helps an organism survive", label: "Adaptation" },
        { id: "s5", target: "The formation of a new species over time", label: "Speciation" },
      ],
    },
    // ---- coverage-gap lessons (task 33b20aee, owner ruling 2026-10-08) ----
    // Nutrition & Digestion - match each enzyme or nutrient to its job.
    "nutrition-and-digestion": {
      title: "Enzymes and Nutrients",
      subtitle: "Drag each enzyme or nutrient to what it does.",
      kind: "match",
      pairs: [
        { id: "nd1", target: "Digests starch, starting in the mouth", label: "Amylase" },
        { id: "nd2", target: "Digests proteins into amino acids", label: "Protease" },
        { id: "nd3", target: "Digests fats into fatty acids and glycerol", label: "Lipase" },
        { id: "nd4", target: "Emulsifies fats; made by the liver and stored in the gall bladder", label: "Bile" },
        { id: "nd5", target: "Prevents scurvy", label: "Vitamin C" },
        { id: "nd6", target: "Needed to make haemoglobin, so a shortage causes anaemia", label: "Iron" },
        { id: "nd7", target: "Adds bulk to the food, so it prevents constipation", label: "Dietary fibre" },
      ],
    },
    // Transport and Growth in Plants - match each tissue or process to its description.
    "transport-and-growth-in-plants": {
      title: "Transport in Plants",
      subtitle: "Drag each plant tissue or process to its description.",
      kind: "match",
      pairs: [
        { id: "tp1", target: "Carries water and minerals up from the roots", label: "Xylem" },
        { id: "tp2", target: "Carries dissolved food such as sucrose and amino acids", label: "Phloem" },
        { id: "tp3", target: "Long and narrow, giving a large surface area for absorbing water", label: "Root hair cell" },
        { id: "tp4", target: "Loss of water vapour from the leaves through the stomata", label: "Transpiration" },
        { id: "tp5", target: "Plant hormone that controls the direction of growth", label: "Auxin" },
      ],
    },
    // Breathing and Gas Exchange - match each part to its function.
    "breathing-and-gas-exchange": {
      title: "Parts of the Breathing System",
      subtitle: "Drag each part of the breathing system to its function.",
      kind: "match",
      pairs: [
        { id: "bg1", target: "Thin-walled air sacs where gas exchange happens", label: "Alveoli" },
        { id: "bg2", target: "Closes over the trachea when you swallow", label: "Epiglottis" },
        { id: "bg3", target: "Muscle that flattens when you inhale", label: "Diaphragm" },
        { id: "bg4", target: "The windpipe, carrying air to the two bronchi", label: "Trachea" },
        { id: "bg5", target: "Fine airways branching from the bronchi", label: "Bronchioles" },
      ],
    },
    // Nervous System and Sense Organs - match each part to its role.
    "nervous-system-and-sense-organs": {
      title: "Nervous System and the Eye",
      subtitle: "Drag each part to its correct role.",
      kind: "match",
      pairs: [
        { id: "ns1", target: "The basic unit of the nervous system; carries impulses", label: "Neuron" },
        { id: "ns2", target: "Controls balance and coordination", label: "Cerebellum" },
        { id: "ns3", target: "Controls automatic processes such as heart rate and breathing", label: "Medulla" },
        { id: "ns4", target: "A rapid, automatic protective response to a stimulus", label: "Reflex action" },
        { id: "ns5", target: "Controls how much light enters the eye", label: "Iris" },
        { id: "ns6", target: "Receptors in the retina that detect colour", label: "Cones" },
        { id: "ns7", target: "Hormone that produces the 'fight or flight' response", label: "Adrenaline" },
      ],
    },
    // Disease and Pathogens - sort each disease into the correct group.
    "disease-and-pathogens": {
      title: "Communicable or Non-communicable?",
      subtitle: "Sort each disease into the correct group.",
      kind: "sort",
      categories: [
        { id: "comm", label: "Communicable" },
        { id: "non", label: "Non-communicable" },
      ],
      items: [
        { id: "dp1", label: "Influenza (flu) - a virus", category: "comm" },
        { id: "dp2", label: "Cholera - a bacterium spread by contaminated water", category: "comm" },
        { id: "dp3", label: "Malaria - Plasmodium, spread by the Anopheles mosquito", category: "comm" },
        { id: "dp4", label: "Dengue fever - a virus spread by Aedes aegypti", category: "comm" },
        { id: "dp5", label: "Heart disease", category: "non" },
        { id: "dp6", label: "Diabetes", category: "non" },
        { id: "dp7", label: "Asthma", category: "non" },
      ],
    },
    // Body Defences and Immunity - match each defence to what it does.
    "body-defences-and-immunity": {
      title: "Body Defences",
      subtitle: "Drag each defence to what it does.",
      kind: "match",
      pairs: [
        { id: "bi1", target: "A tough physical barrier that keeps pathogens out", label: "Skin" },
        { id: "bi2", target: "Engulfs and digests pathogens", label: "Phagocyte" },
        { id: "bi3", target: "Produces antibodies against a specific antigen", label: "Lymphocyte" },
        { id: "bi4", target: "Gives immunity without causing the disease", label: "Vaccination" },
        { id: "bi5", target: "Works on bacteria but not on viruses", label: "Antibiotic" },
      ],
    },
    // Reproduction and Development - match each part or process to its description.
    "reproduction-and-development": {
      title: "Reproduction and Development",
      subtitle: "Drag each part or process to its description.",
      kind: "match",
      pairs: [
        { id: "rd1", target: "Produce sperm", label: "Testes" },
        { id: "rd2", target: "Release eggs", label: "Ovaries" },
        { id: "rd3", target: "Where the foetus develops", label: "Uterus" },
        { id: "rd4", target: "Exchanges oxygen, nutrients and waste between mother and foetus", label: "Placenta" },
        { id: "rd5", target: "Carries the male gamete in a flowering plant", label: "Pollen grain" },
        { id: "rd6", target: "Asexual reproduction: one parent, identical offspring", label: "Budding in yeast" },
      ],
    },
    // Living Things and Classification - order the classification groups.
    "classification-of-living-things": {
      title: "Order the Classification Groups",
      subtitle: "Arrange the groups from largest (Kingdom) to smallest (Species).",
      kind: "order",
      items: [
        { id: "cl1", label: "Kingdom", order: 1 },
        { id: "cl2", label: "Phylum", order: 2 },
        { id: "cl3", label: "Class", order: 3 },
        { id: "cl4", label: "Order", order: 4 },
        { id: "cl5", label: "Family", order: 5 },
        { id: "cl6", label: "Genus", order: 6 },
        { id: "cl7", label: "Species", order: 7 },
      ],
    },
    // Leaf Structure (Slice 2a) — order the layers of the leaf cross-section, upper surface down.
    "bio-nut-leaf-structure": {
      title: "Leaf Cross-Section",
      subtitle: "Arrange the layers of a leaf from the upper surface down to the lower surface.",
      kind: "order",
      items: [
        { id: "lf1", label: "Cuticle: a thin waxy waterproof layer", order: 1 },
        { id: "lf2", label: "Upper epidermis: one transparent cell thick, no chloroplasts", order: 2 },
        { id: "lf3", label: "Palisade mesophyll: tall, closely packed cells full of chloroplasts", order: 3 },
        { id: "lf4", label: "Spongy mesophyll: rounded cells with large air spaces between them, with vascular bundles running through them", order: 4 },
        { id: "lf6", label: "Lower epidermis: stomata, each surrounded by two guard cells", order: 5 },
      ],
    },
    // Food Tests (Slice 2a) — match each test to the food group and the positive result.
    "bio-nut-food-tests": {
      title: "Food Tests",
      subtitle: "Match each food test to the food group it identifies and the result that shows a positive.",
      kind: "match",
      pairs: [
        { id: "ft1", target: "Reducing sugar: blue to brick-red on heating in a water bath", label: "Benedict's test" },
        { id: "ft2", target: "Starch: yellow-brown to blue-black", label: "Iodine solution" },
        { id: "ft3", target: "Protein: blue to purple or violet", label: "Biuret test" },
        { id: "ft4", target: "Fat: a cloudy white emulsion with ethanol and water", label: "Emulsion test" },
        { id: "ft5", target: "Stays negative, proving the reagent does not change colour by itself", label: "Control (water instead of food)" },
      ],
    },
    // Effects of Smoking (Slice 3) — match each harmful substance or condition to its effect.
    "bio-resp-effects-of-smoking": {
      title: "What Smoking Does",
      subtitle: "Drag each harmful substance or condition to the effect it has on the body.",
      kind: "match",
      pairs: [
        { id: "sm1", target: "Settles on the airways and alveoli, paralyses and destroys the cilia, and contains carcinogens", label: "Tar" },
        { id: "sm2", target: "The addictive drug that speeds up the heart rate and raises blood pressure", label: "Nicotine" },
        { id: "sm3", target: "Binds to haemoglobin in place of oxygen, so the blood carries less oxygen", label: "Carbon monoxide" },
        { id: "sm4", target: "The walls between the alveoli break down, permanently reducing the surface area for gas exchange", label: "Emphysema" },
        { id: "sm5", target: "Inflamed airways and collected mucus cause a persistent cough and frequent chest infections", label: "Bronchitis" },
        { id: "sm6", target: "The tiny hairs that sweep mucus out of the airways, destroyed by tar", label: "Cilia" },
      ],
    },
    // Ecological Study Methods (Slice 4) — match each method or measurement to what it is.
    "bio-eco-study-methods": {
      title: "Ecological Study Methods",
      subtitle: "Match each sampling method or measurement to what it is.",
      kind: "match",
      pairs: [
        { id: "ec1", target: "A square frame of known area thrown at random; count the organisms inside it to work out density and percentage frequency", label: "Quadrat" },
        { id: "ec2", target: "A tape laid in a straight line across the habitat with the organisms recorded along it, used where conditions change", label: "Transect" },
        { id: "ec3", target: "Catch, mark harmlessly, release, allow mixing, then recapture; estimate the population with the Lincoln index", label: "Capture-recapture" },
        { id: "ec4", target: "Use a random number table or a random number generator against a grid, so every position has an equal chance of being chosen", label: "Random sampling" },
        { id: "ec5", target: "The number of individuals of a species per square metre", label: "Density" },
        { id: "ec6", target: "The percentage of the quadrats in which the species occurs at all", label: "Percentage frequency" },
      ],
    },
    // Special Relationships (Slice 4) — match each relationship to its definition and example.
    "bio-eco-special-relationships": {
      title: "Relationships Between Organisms",
      subtitle: "Match each relationship to its definition and its named example.",
      kind: "match",
      pairs: [
        { id: "sr1", target: "Both species benefit: Rhizobium in the root nodules of a legume gets sugars and the plant gets nitrogen compounds", label: "Mutualism" },
        { id: "sr2", target: "One benefits and the other is neither helped nor harmed: a remora rides with a shark and eats the scraps of its meal", label: "Commensalism" },
        { id: "sr3", target: "One benefits and the host is harmed: a tapeworm absorbs food from the gut it lives in", label: "Parasitism" },
        { id: "sr4", target: "Both need the same limited resource and both are harmed: two maize plants compete for the same nitrate", label: "Competition" },
        { id: "sr5", target: "A feeding relationship, not a symbiosis: one animal kills and eats another", label: "Predation" },
      ],
    },
    // Monohybrid Crosses (Slice 5) — match each genotype and cross result to what it tells you.
    "bio-gen-monohybrid-crosses": {
      title: "Monohybrid Crosses",
      subtitle: "Match each genotype and each cross result to what it means.",
      kind: "match",
      pairs: [
        { id: "mh1", target: "Homozygous dominant: both alleles are the dominant one, so it shows the dominant phenotype", label: "BB" },
        { id: "mh2", target: "Heterozygous: it shows the dominant phenotype but carries the recessive allele and can pass it on", label: "Bb" },
        { id: "mh3", target: "Homozygous recessive: the only genotype that shows the recessive phenotype", label: "bb" },
        { id: "mh4", target: "The genotype ratio from the cross Bb \u00d7 Bb", label: "1 BB : 2 Bb : 1 bb" },
        { id: "mh5", target: "The phenotype ratio from the cross Bb \u00d7 Bb", label: "3 dominant : 1 recessive" },
        { id: "mh6", target: "The result of the test cross BB \u00d7 bb: four boxes, all of them heterozygous", label: "All the offspring show the dominant phenotype" },
        { id: "mh7", target: "The result of the test cross Bb \u00d7 bb: 2 Bb : 2 bb", label: "Half the offspring show the recessive phenotype" },
      ],
    },
    // Genetic Engineering (Slice 5) — match each tool to the job it does.
    "bio-gen-genetic-engineering": {
      title: "Genetic Engineering",
      subtitle: "Match each tool of genetic engineering to the job it does.",
      kind: "match",
      pairs: [
        { id: "ge1", target: "Cuts DNA at a specific base sequence, leaving matching sticky ends", label: "Restriction enzyme" },
        { id: "ge2", target: "Joins the cut ends, sealing the gene into the plasmid", label: "Ligase" },
        { id: "ge3", target: "The carrier that takes the gene into the host cell", label: "Vector" },
        { id: "ge4", target: "A small ring of bacterial DNA used as the vector", label: "Plasmid" },
        { id: "ge5", target: "The cell that receives the gene and makes the protein, usually E. coli", label: "Host cell" },
        { id: "ge6", target: "DNA made by joining a gene from one organism into the DNA of another", label: "Recombinant DNA" },
      ],
    },
    // Movement and Support (Slice 6) — match each part to the job it does and each muscle to the movement it makes.
    "bio-coord-movement-and-support": {
      title: "Movement and Support",
      subtitle: "Match each part to the job it does, and each muscle to the movement it makes.",
      kind: "match",
      pairs: [
        { id: "ms1", target: "Joins bone to bone and holds the joint together", label: "Ligament" },
        { id: "ms2", target: "Joins muscle to bone and carries the pull of the muscle", label: "Tendon" },
        { id: "ms3", target: "Contracts and shortens to flex, bending the elbow", label: "Biceps" },
        { id: "ms4", target: "Contracts and shortens to extend, straightening the elbow", label: "Triceps" },
        { id: "ms5", target: "Movement in one plane only, as at the elbow and the knee", label: "Hinge joint" },
        { id: "ms6", target: "Movement in all planes, as at the shoulder and the hip", label: "Ball-and-socket joint" },
      ],
    },
    // Drug Abuse (Slice 7) — match each drug class, each effect of addiction and each harm to what it is.
    "bio-hlth-drug-abuse": {
      title: "Drug Abuse and Its Effects",
      subtitle: "Match each drug class, each effect of addiction and each harm to what it is.",
      kind: "match",
      pairs: [
        { id: "da1", target: "Slows the nervous system: alcohol, heroin and the solvents and glues that are inhaled", label: "Depressant" },
        { id: "da2", target: "Speeds the nervous system up: nicotine in tobacco, cocaine and caffeine", label: "Stimulant" },
        { id: "da3", target: "Distorts what the user sees, hears and feels: LSD, and cannabis at a high dose", label: "Hallucinogen" },
        { id: "da4", target: "The user needs more of the drug for the same effect, because the brain responds less to the same amount", label: "Tolerance" },
        { id: "da5", target: "Shaking, sweating, sickness and craving when a dependent user stops the drug", label: "Withdrawal" },
        { id: "da6", target: "HIV and hepatitis B passing from one user to the next", label: "Shared needles" },
      ],
    },
    // Seed Structure and Germination (Slice 8) — the four named parts, the conditions, and what the cotyledons do.
    "bio-rep-seed-and-germination": {
      title: "Seed Structure and Germination",
      subtitle: "Match each part of the bean seed, and each condition, to what it does.",
      kind: "match",
      pairs: [
        { id: "sg1", target: "The tough outer seed coat that protects the seed", label: "Testa" },
        { id: "sg2", target: "Stores the food the seedling lives on; a bean has two", label: "Cotyledon" },
        { id: "sg3", target: "The young root: the first part out of the seed, growing downwards", label: "Radicle" },
        { id: "sg4", target: "The young shoot, which grows up into the stem and the first leaves", label: "Plumule" },
        { id: "sg5", target: "Water, oxygen and a suitable temperature", label: "The conditions for germination" },
        { id: "sg6", target: "They feed the seedling until its first leaves open and photosynthesise", label: "What the cotyledons do" },
      ],
    },
    // Birth Control and STIs (Slice 8) — six methods, each paired to how it works.
    "bio-rep-birth-control-and-stis": {
      title: "Birth Control and STIs",
      subtitle: "Match each method of birth control to how it works.",
      kind: "match",
      pairs: [
        { id: "bc1", target: "No intercourse, so no pregnancy and no STI — the only method that is certain", label: "Abstinence" },
        { id: "bc2", target: "Blocks the sperm from meeting the egg, and is the only contraceptive that also reduces STI transmission", label: "Condom (barrier)" },
        { id: "bc3", target: "Hormones taken daily that prevent ovulation, with no STI protection", label: "Hormonal pill" },
        { id: "bc4", target: "A small device fitted in the uterus that stops a fertilised egg settling in the lining", label: "IUD (coil)" },
        { id: "bc5", target: "A permanent operation: the sperm ducts or the oviducts are cut and tied", label: "Sterilisation" },
        { id: "bc6", target: "Avoiding intercourse on the fertile days around ovulation — hard to predict, so the least reliable", label: "Rhythm (natural) method" },
      ],
    },
  },

  // --------------------------------------------------- INFORMATION TECHNOLOGY
  "information-technology": {
    // Hardware & Software — sort items as hardware or software.
    "it-l1-1": {
      title: "Hardware or Software?",
      subtitle: "Sort each item into Hardware (physical) or Software (programs).",
      kind: "sort",
      categories: [
        { id: "hw", label: "Hardware" },
        { id: "sw", label: "Software" },
      ],
      items: [
        { id: "i1", label: "CPU", category: "hw" },
        { id: "i2", label: "RAM", category: "hw" },
        { id: "i3", label: "Monitor", category: "hw" },
        { id: "i4", label: "Operating system", category: "sw" },
        { id: "i5", label: "Word processor", category: "sw" },
        { id: "i6", label: "Web browser", category: "sw" },
      ],
    },
    // Data Representation — match binary / number systems.
    "it-l1-2": {
      title: "Binary and Number Systems",
      subtitle: "Match each value or system to its meaning.",
      kind: "match",
      pairs: [
        { id: "dr1", target: "13 (in denary)", label: "1101₂" },
        { id: "dr2", target: "10 (in denary)", label: "1010₂" },
        { id: "dr3", target: "Base 2", label: "Binary" },
        { id: "dr4", target: "Base 10", label: "Denary" },
        { id: "dr5", target: "Base 16", label: "Hexadecimal" },
        { id: "dr6", target: "8 bits", label: "1 byte" },
      ],
    },
    // Algorithms & Flowcharts — match flowchart symbol to purpose.
    "it-l2-1": {
      title: "Flowchart Symbols",
      subtitle: "Match each flowchart symbol to its purpose.",
      kind: "match",
      pairs: [
        { id: "al1", target: "Start / End (terminator)", label: "Oval" },
        { id: "al2", target: "A process or calculation", label: "Rectangle" },
        { id: "al3", target: "A decision (yes / no)", label: "Diamond" },
        { id: "al4", target: "Input or output of data", label: "Parallelogram" },
        { id: "al5", target: "Shows the direction of flow", label: "Arrow" },
      ],
    },
    // Programming Constructs — match construct to its example.
    "it-l2-2": {
      title: "Programming Constructs",
      subtitle: "Match each programming construct to its example.",
      kind: "match",
      pairs: [
        { id: "pc1", target: "Lines of code that run one after another", label: "Sequence" },
        { id: "pc2", target: "Choosing a path — IF ... THEN ... ELSE", label: "Selection" },
        { id: "pc3", target: "Repeating code — WHILE loop / FOR loop", label: "Iteration" },
        { id: "pc4", target: "A named location that stores a value", label: "Variable" },
        { id: "pc5", target: "The remainder left after division", label: "Modulus" },
      ],
    },
    // Database Design — match term to definition.
    "it-l3-1": {
      title: "Database Terms",
      subtitle: "Match each database term to its definition.",
      kind: "match",
      pairs: [
        { id: "db1", target: "A unique identifier for each record", label: "Primary key" },
        { id: "db2", target: "A field that links two tables together", label: "Foreign key" },
        { id: "db3", target: "A single column in a table", label: "Field" },
        { id: "db4", target: "A single row of data in a table", label: "Record" },
        { id: "db5", target: "Defines what a field can store (text, number, date)", label: "Data type" },
      ],
    },
    // Queries & Reports — match SQL clause to its function.
    "it-l3-2": {
      title: "Writing Queries",
      subtitle: "Match each SQL clause to what it does.",
      kind: "match",
      pairs: [
        { id: "q1", target: "Chooses which fields to display", label: "SELECT" },
        { id: "q2", target: "Specifies which table to query", label: "FROM" },
        { id: "q3", target: "Filters records by a condition", label: "WHERE" },
        { id: "q4", target: "Sorts the results", label: "ORDER BY" },
        { id: "q5", target: "Gathers records by a field", label: "GROUP BY" },
      ],
    },
    // Network Topologies — match topology to description.
    "it-l4-1": {
      title: "Network Topologies",
      subtitle: "Match each network topology to its description.",
      kind: "match",
      pairs: [
        { id: "nt1", target: "All devices connect to a central switch or hub", label: "Star" },
        { id: "nt2", target: "All devices share a single backbone cable", label: "Bus" },
        { id: "nt3", target: "Devices are connected in a closed loop", label: "Ring" },
        { id: "nt4", target: "Each device connects to several others", label: "Mesh" },
        { id: "nt5", target: "A network covering a single site or building", label: "LAN" },
      ],
    },
    // Internet Security & Ethics — sort safe vs unsafe practices.
    "it-l4-2": {
      title: "Staying Safe Online",
      subtitle: "Sort each practice into Safe or Unsafe.",
      kind: "sort",
      categories: [
        { id: "safe", label: "Safe practice" },
        { id: "unsafe", label: "Unsafe practice" },
      ],
      items: [
        { id: "is1", label: "Using strong, unique passwords", category: "safe" },
        { id: "is2", label: "Enabling two-factor authentication", category: "safe" },
        { id: "is3", label: "Keeping software up to date", category: "safe" },
        { id: "is4", label: "Clicking unknown links in emails", category: "unsafe" },
        { id: "is5", label: "Sharing passwords with others", category: "unsafe" },
        { id: "is6", label: "Downloading from untrusted sites", category: "unsafe" },
      ],
    },
    // HTML Fundamentals — match tag to purpose.
    "it-l5-1": {
      title: "HTML Tags",
      subtitle: "Match each HTML tag to what it is used for.",
      kind: "match",
      pairs: [
        { id: "ht1", target: "The root element of the document", label: "<html>" },
        { id: "ht2", target: "Holds meta information and the title", label: "<head>" },
        { id: "ht3", target: "Contains the main visible content", label: "<body>" },
        { id: "ht4", target: "The main heading of a page", label: "<h1>" },
        { id: "ht5", target: "Inserts a hyperlink", label: "<a>" },
        { id: "ht6", target: "Inserts an image", label: "<img>" },
      ],
    },
    // Styling & Interactivity — match CSS property to its effect.
    "it-l5-2": {
      title: "CSS Properties",
      subtitle: "Match each CSS property to what it controls.",
      kind: "match",
      pairs: [
        { id: "cs1", target: "The colour of the text", label: "color" },
        { id: "cs2", target: "The background colour of an element", label: "background-color" },
        { id: "cs3", target: "The size of the text", label: "font-size" },
        { id: "cs4", target: "Space INSIDE an element's border", label: "padding" },
        { id: "cs5", target: "Space OUTSIDE an element's border", label: "margin" },
        { id: "cs6", target: "The outline around an element", label: "border" },
      ],
    },
    // Advanced Word Processing — match feature to purpose.
    "it-l6-1": {
      title: "Word Processing Tools",
      subtitle: "Match each feature to its purpose.",
      kind: "match",
      pairs: [
        { id: "wp1", target: "Combines a template with a data source to make letters", label: "Mail merge" },
        { id: "wp2", target: "Records edits made by reviewers", label: "Track changes" },
        { id: "wp3", target: "Reusable text and paragraph formatting", label: "Styles" },
        { id: "wp4", target: "Searches for text and swaps it with new text", label: "Find & Replace" },
        { id: "wp5", target: "Repeated text at the top or bottom of pages", label: "Headers / Footers" },
      ],
    },
    // Spreadsheets — match function to purpose.
    "it-l6-2": {
      title: "Spreadsheet Functions",
      subtitle: "Match each spreadsheet function to what it does.",
      kind: "match",
      pairs: [
        { id: "ss1", target: "Adds up the values in a range", label: "=SUM(A1:A10)" },
        { id: "ss2", target: "Finds the mean of a range", label: "=AVERAGE(A1:A10)" },
        { id: "ss3", target: "Finds the largest value in a range", label: "=MAX(A1:A10)" },
        { id: "ss4", target: "Returns one value if true and another if false", label: "=IF(...)" },
        { id: "ss5", target: "Counts the numeric cells in a range", label: "=COUNT(A1:A10)" },
      ],
    },
    // Information Technology Concept — Match each element of an IT system to what it does.
    "fund-information-technology-concept": {
      title: "Elements of an IT System",
      subtitle: "Match each element of an IT system to what it does.",
      kind: "match",
      pairs: [
        { id: "ic1", target: "The physical equipment you can touch", label: "Hardware" },
        { id: "ic2", target: "The programs that tell the hardware what to do", label: "Software" },
        { id: "ic3", target: "Raw facts that have not yet been processed", label: "Data" },
        { id: "ic4", target: "Data processed into something meaningful", label: "Information" },
        { id: "ic5", target: "The users who operate and manage the system", label: "People" },
        { id: "ic6", target: "The written rules and steps for using the system", label: "Procedures" },
      ],
    },
    // Computer System Types — Sort each example into the computer system type it belongs to.
    "fund-computer-system-types": {
      title: "Sort the Computer System Types",
      subtitle: "Sort each example into the computer system type it belongs to.",
      kind: "sort",
      categories: [
        { id: "super", label: "Supercomputer" },
        { id: "main", label: "Mainframe" },
        { id: "micro", label: "Microcomputer" },
      ],
      items: [
        { id: "cs1", label: "Weather forecasting model", category: "super" },
        { id: "cs2", label: "Climate simulation for research", category: "super" },
        { id: "cs3", label: "National census processing", category: "main" },
        { id: "cs4", label: "Bank transaction processing", category: "main" },
        { id: "cs5", label: "Laptop for school work", category: "micro" },
        { id: "cs6", label: "Smartphone in your pocket", category: "micro" },
      ],
    },
    // Cloud and Local Storage — Match each storage idea to what it means.
    "fund-cloud-and-local-storage": {
      title: "Cloud or Local?",
      subtitle: "Match each storage idea to what it means.",
      kind: "match",
      pairs: [
        { id: "cl1", target: "Files kept on the drive inside your own computer", label: "Local storage" },
        { id: "cl2", target: "Files kept on a provider's servers and reached over the internet", label: "Cloud storage" },
        { id: "cl3", target: "Keeping the same file the same on every device", label: "Synchronisation" },
        { id: "cl4", target: "A second copy you can restore if the first is lost", label: "Backup" },
        { id: "cl5", target: "The internet speed that cloud files depend on", label: "Bandwidth" },
        { id: "cl6", target: "Scrambling files so only the right person can read them", label: "Encryption" },
      ],
    },
    // User Interface Types — Sort each action into the interface type it belongs to.
    "fund-user-interface-types": {
      title: "Sort the Interface Types",
      subtitle: "Sort each action into the interface type it belongs to.",
      kind: "sort",
      categories: [
        { id: "gui", label: "Graphical (GUI)" },
        { id: "cli", label: "Command line (CLI)" },
        { id: "menu", label: "Menu-driven" },
      ],
      items: [
        { id: "ui1", label: "Clicking icons on a desktop", category: "gui" },
        { id: "ui2", label: "Dragging a window to a new place", category: "gui" },
        { id: "ui3", label: "Typing dir to list the files", category: "cli" },
        { id: "ui4", label: "Typing a command that contains a path", category: "cli" },
        { id: "ui5", label: "Choosing an option at an ATM", category: "menu" },
        { id: "ui6", label: "Pressing 1 for a balance", category: "menu" },
      ],
    },
    // System Suitability and Specification — Match each part of a specification to what it does.
    "fund-system-suitability-and-specification": {
      title: "Specification or Suitability?",
      subtitle: "Match each part of a specification to what it does.",
      kind: "match",
      pairs: [
        { id: "sp1", target: "The chip that carries out the instructions, speed in GHz", label: "Processor" },
        { id: "sp2", target: "Working space for open programs, measured in GB", label: "Memory (RAM)" },
        { id: "sp3", target: "Where files stay when the power is off, SSD or HDD", label: "Storage" },
        { id: "sp4", target: "The part that draws images for video editing", label: "Graphics card" },
        { id: "sp5", target: "A socket for connecting a device, such as USB", label: "Ports" },
        { id: "sp6", target: "The list of parts and their sizes", label: "Specification" },
      ],
    },
    // Basic Hardware Troubleshooting — Arrange the troubleshooting steps in the correct order.
    "fund-basic-hardware-troubleshooting": {
      title: "The Order of Checks",
      subtitle: "Arrange the troubleshooting steps in the correct order.",
      kind: "order",
      items: [
        { id: "tb1", label: "Check the power supply and the switch", order: 1 },
        { id: "tb2", label: "Check that the cables are firmly connected", order: 2 },
        { id: "tb3", label: "Listen for the start-up beep and watch the screen", order: 3 },
        { id: "tb4", label: "Test with a known working part", order: 4 },
        { id: "tb5", label: "Record what you found and what fixed it", order: 5 },
      ],
    },
    // Data and Information Distinction — Match each term to what it means.
    "fund-data-and-information-distinction": {
      title: "Data or Information?",
      subtitle: "Match each term to what it means.",
      kind: "match",
      pairs: [
        { id: "di1", target: "Raw facts, such as a list of marks", label: "Data" },
        { id: "di2", target: "The class average worked out from those marks", label: "Information" },
        { id: "di3", target: "Correct and free from errors", label: "Accurate" },
        { id: "di4", target: "Available when it is needed", label: "Timely" },
        { id: "di5", target: "Directly related to the decision being made", label: "Relevant" },
        { id: "di6", target: "Carries everything the decision needs", label: "Complete" },
      ],
    },
    // Online Information Reliability — Sort each source into more reliable or less reliable, and say why.
    "fund-online-information-reliability": {
      title: "Sort the Sources",
      subtitle: "Sort each source into more reliable or less reliable, and say why.",
      kind: "sort",
      categories: [
        { id: "yes", label: "More reliable" },
        { id: "no", label: "Less reliable" },
      ],
      items: [
        { id: "or1", label: "A government statistics page", category: "yes" },
        { id: "or2", label: "A school site that lists its references", category: "yes" },
        { id: "or3", label: "A news report that names its sources", category: "yes" },
        { id: "or4", label: "An unsigned blog post with no author", category: "no" },
        { id: "or5", label: "A social media rumour", category: "no" },
        { id: "or6", label: "A page with no date and no sources", category: "no" },
      ],
    },
    // File Organisation — Match each term to what it means.
    "fund-file-organisation": {
      title: "File Organisation Terms",
      subtitle: "Match each term to what it means.",
      kind: "match",
      pairs: [
        { id: "fo1", target: "A single document, image or program saved with a name", label: "File" },
        { id: "fo2", target: "A container that groups related files", label: "Folder" },
        { id: "fo3", target: "The part of the name after the dot that shows the file type", label: "Extension" },
        { id: "fo4", target: "The full address of a file, from the drive to the file", label: "Path" },
        { id: "fo5", target: "The top level of a drive, where the tree starts", label: "Root directory" },
        { id: "fo6", target: "A second copy kept in case the first is lost", label: "Backup" },
      ],
    },

    // ---- Slice B: S4 office tools (word processing, web design, spreadsheets) ----------
    // Document Protection Features — match each protection setting to what it does.
    "wp-document-protection-features": {
      title: "Which Protection Does What",
      subtitle: "Match each protection setting to what it actually does.",
      kind: "match",
      pairs: [
        { id: "dp1", target: "The document cannot be opened without the correct password", label: "Password to open" },
        { id: "dp2", target: "The file opens read-only and edits are only discouraged", label: "Mark as Final" },
        { id: "dp3", target: "Only comments or only tracked changes may be added", label: "Restrict editing" },
        { id: "dp4", target: "The reader is asked, not forced, to open a copy", label: "Read-only recommended" },
        { id: "dp5", target: "The file opens, but saving an edit needs the password", label: "Password to modify" },
      ],
    },
    // Fillable Electronic Forms — match each form control to what it holds.
    "wp-fillable-electronic-forms": {
      title: "Controls on a Membership Form",
      subtitle: "Match each content control to what it holds.",
      kind: "match",
      pairs: [
        { id: "fe1", target: "A single line of typed text, such as a name", label: "Text content control" },
        { id: "fe2", target: "A tick for yes or no, such as Returning member", label: "Check box" },
        { id: "fe3", target: "One choice from a fixed list, such as a parish", label: "Drop-down list" },
        { id: "fe4", target: "A calendar date, such as a date of birth", label: "Date picker" },
        { id: "fe5", target: "Grey guidance that disappears when the field is typed in", label: "Placeholder text" },
      ],
    },
    // Website Structure and Organisation — match each part of a site to what it is.
    "web-website-structure-and-organisation": {
      title: "Site Structure and Navigation",
      subtitle: "Match each part of a website to what it does.",
      kind: "match",
      pairs: [
        { id: "ws1", target: "The home page the web server sends first", label: "index.html" },
        { id: "ws2", target: "A diagram of every page and how they link", label: "Site map" },
        { id: "ws3", target: "The same set of links on every page", label: "Navigation menu" },
        { id: "ws4", target: "Site name and main navigation at the top of every page", label: "Header" },
        { id: "ws5", target: "Contact details, copyright and secondary links at the bottom", label: "Footer" },
        { id: "ws6", target: "A trail showing where the current page sits", label: "Breadcrumb" },
      ],
    },
    // Website Evaluation and Publishing — match each publishing term to what it means.
    "web-website-evaluation-and-publishing": {
      title: "Score It, Then Publish It",
      subtitle: "Match each evaluation or publishing term to what it means.",
      kind: "match",
      pairs: [
        { id: "wp1", target: "The server that stores the site and sends its pages", label: "Web host" },
        { id: "wp2", target: "The address a visitor types", label: "Domain name" },
        { id: "wp3", target: "Copying the site's files from your computer to the host", label: "FTP upload" },
        { id: "wp4", target: "The file the server sends when a visitor asks for the folder", label: "index.html" },
        { id: "wp5", target: "A hyperlink pointing at a page or file that is not there", label: "Broken link" },
        { id: "wp6", target: "How recently the page was updated", label: "Currency" },
      ],
    },
    // Column and Row Manipulation — match each edit to its consequence.
    "sheet-column-and-row-manipulation": {
      title: "What an Edit Does to a Formula",
      subtitle: "Match each edit to what happens to the data and the formulas.",
      kind: "match",
      pairs: [
        { id: "cr1", target: "The rows below move down and a SUM range spanning them grows", label: "Insert a row above row 5" },
        { id: "cr2", target: "The data is removed and a formula that pointed at it shows #REF!", label: "Delete column C" },
        { id: "cr3", target: "The whole label shows and no data changes", label: "Widen column B" },
        { id: "cr4", target: "A long label shows on several lines inside one cell", label: "Wrap text" },
        { id: "cr5", target: "The row is still there and still calculated, only not shown", label: "Hide rows 8 to 20" },
      ],
    },
    // Worksheet Management — match each workbook term to what it means.
    "sheet-worksheet-management": {
      title: "Tabs, References and Printing",
      subtitle: "Match each workbook term to what it means.",
      kind: "match",
      pairs: [
        { id: "wm1", target: "The whole file holding one or more worksheets", label: "Workbook" },
        { id: "wm2", target: "The label at the bottom naming one sheet", label: "Worksheet tab" },
        { id: "wm3", target: "A formula reading cell B4 on the sheet named Jan", label: "=Jan!B4" },
        { id: "wm4", target: "Two or more tabs selected so one typing appears on all", label: "Grouped sheets" },
        { id: "wm5", target: "Rows repeated at the top of every printed page", label: "Print titles" },
      ],
    },
    // Mobile Communication Importance — match each mobile network term to what it means.
    "net-mobile-communication-importance": {
      title: "Cells, Handovers and Coverage",
      subtitle: "Match each mobile network term to what it means.",
      kind: "match",
      pairs: [
        { id: "mc1", target: "The area served by one base station", label: "Cell" },
        { id: "mc2", target: "The mast and equipment that serve one cell", label: "Base station" },
        { id: "mc3", target: "Passing a call from one cell to the next as the user moves", label: "Handover" },
        { id: "mc4", target: "The area where the signal is strong enough to use", label: "Coverage" },
        { id: "mc5", target: "Sending and receiving a payment from a phone", label: "Mobile money" },
        { id: "mc6", target: "The monthly allowance of data a subscriber buys", label: "Data plan" },
      ],
    },
    // Web Technologies — match each web technology to the job it does.
    "net-web-technologies": {
      title: "Four Layers, One Request",
      subtitle: "Match each web technology to the job it does.",
      kind: "match",
      pairs: [
        { id: "wt1", target: "Gives the page its structure and its text", label: "HTML" },
        { id: "wt2", target: "Decides how that structure looks", label: "CSS" },
        { id: "wt3", target: "Makes the page respond to what the user does", label: "JavaScript" },
        { id: "wt4", target: "The rules for asking for a page and sending it back", label: "HTTP" },
        { id: "wt5", target: "The same protocol carried inside an encrypted connection", label: "HTTPS" },
        { id: "wt6", target: "Names the protocol, the domain and the path to the file", label: "URL" },
        { id: "wt7", target: "Answers a request with a status code and a page", label: "Web server" },
      ],
    },
    // ICT and Employment — sort each job by what ICT did to it.
    "imp-ict-and-employment": {
      title: "Created, Displaced or Changed",
      subtitle: "Sort each job by what ICT did to it.",
      kind: "sort",
      categories: [
        { id: "created", label: "Created by ICT" },
        { id: "displaced", label: "Displaced by ICT" },
        { id: "transformed", label: "Changed by ICT" },
      ],
      items: [
        { id: "je1", label: "Web developer", category: "created" },
        { id: "je2", label: "Help-desk officer", category: "created" },
        { id: "je3", label: "Database administrator", category: "created" },
        { id: "je4", label: "Typist", category: "displaced" },
        { id: "je5", label: "Switchboard operator", category: "displaced" },
        { id: "je6", label: "Filing clerk", category: "displaced" },
        { id: "je7", label: "Cashier", category: "transformed" },
        { id: "je8", label: "Teacher", category: "transformed" },
        { id: "je9", label: "Farmer", category: "transformed" },
      ],
    },
    // Computer-Related Professions — match each profession to the task it owns.
    "imp-computer-related-professions": {
      title: "Who Owns Which Decision",
      subtitle: "Match each computer-related profession to the task it owns.",
      kind: "match",
      pairs: [
        { id: "cp1", target: "Studies how the business works and writes the requirements", label: "Systems analyst" },
        { id: "cp2", target: "Turns the design into working software and tests it", label: "Programmer" },
        { id: "cp3", target: "Designs the tables and controls who may read which records", label: "Database administrator" },
        { id: "cp4", target: "Runs the cabling, switches and access points and watches the traffic", label: "Network administrator" },
        { id: "cp5", target: "First person a user contacts, who diagnoses, fixes or escalates", label: "Help-desk officer" },
        { id: "cp6", target: "Watches for intrusion and responds when something has gone wrong", label: "Cybersecurity officer" },
        { id: "cp7", target: "Sets the budget and the policy and chooses the projects", label: "IT manager" },
      ],
    },
    // Societal and Economic Impact of ICT — sort each impact into its column.
    "imp-societal-and-economic-impact": {
      title: "Social or Economic?",
      subtitle: "Sort each impact of ICT into the social column or the economic column.",
      kind: "sort",
      categories: [
        { id: "social", label: "Social impact" },
        { id: "economic", label: "Economic impact" },
      ],
      items: [
        { id: "se1", label: "Video calls that hold families together", category: "social" },
        { id: "se2", label: "False information spreading at speed", category: "social" },
        { id: "se3", label: "Cyberbullying", category: "social" },
        { id: "se4", label: "A loss of privacy", category: "social" },
        { id: "se5", label: "Teleworking for a company abroad", category: "economic" },
        { id: "se6", label: "Lower cost of reaching a customer", category: "economic" },
        { id: "se7", label: "Cheaper government services", category: "economic" },
        { id: "se8", label: "Electricity and a connection that holds", category: "economic" },
      ],
    },
    // ---- Slice D: S8 program implementation (3 impl- lessons, appended to it-mod-2) -----
    // Programming Language Overview — sort each language and translator into its level.
    "impl-programming-language-overview": {
      title: "Machine, Assembly or High-Level?",
      subtitle: "Sort each language and translator into its level.",
      kind: "sort",
      categories: [
        { id: "machine", label: "Machine code" },
        { id: "assembly", label: "Assembly language" },
        { id: "high", label: "High-level language" },
      ],
      items: [
        { id: "pl1", label: "Binary instructions the processor runs directly", category: "machine" },
        { id: "pl2", label: "An assembler turns it into machine code", category: "assembly" },
        { id: "pl3", label: "MOV and ADD, one step per machine instruction", category: "assembly" },
        { id: "pl4", label: "Python, Pascal and Java", category: "high" },
        { id: "pl5", label: "A compiler translates the whole program before it runs", category: "high" },
        { id: "pl6", label: "Readable words that a person can maintain", category: "high" },
      ],
    },
    // Variables, Constants, and Data Types — match each value to the type that holds it.
    "impl-variables-constants-and-data-types": {
      title: "Declare It",
      subtitle: "Match each value a program must store to the data type that holds it.",
      kind: "match",
      pairs: [
        { id: "vt1", target: "Integer", label: "The number of students in a class" },
        { id: "vt2", target: "Real", label: "The price of a textbook, with cents" },
        { id: "vt3", target: "String", label: "A student's full name" },
        { id: "vt4", target: "Boolean", label: "Whether the fee has been paid" },
        { id: "vt5", target: "Constant", label: "The rate of VAT, fixed for the whole program" },
      ],
    },
    // Program Documentation — sort each piece of documentation into its manual.
    "impl-program-documentation": {
      title: "Internal or External?",
      subtitle: "Sort each piece of documentation into the manual it belongs to.",
      kind: "sort",
      categories: [
        { id: "internal", label: "Internal documentation" },
        { id: "external", label: "External documentation" },
      ],
      items: [
        { id: "dc1", label: "A comment above the loop saying what it counts", category: "internal" },
        { id: "dc2", label: "A name like totalMark that says what it holds", category: "internal" },
        { id: "dc3", label: "A header block naming the author and the date", category: "internal" },
        { id: "dc4", label: "A flowchart kept with the design notes", category: "external" },
        { id: "dc5", label: "A user manual showing how to add a student", category: "external" },
        { id: "dc6", label: "A technical manual listing every field and its type", category: "external" },
      ],
    },
  },

  // ------------------------------------------------- PRINCIPLES OF ACCOUNTS
  // (accounting-equation → BalanceScale builder; statement-financial-position
  //  → subjectSets POA asset/liability/equity sort, both omitted here.)
  "principles-of-accounts": {
    // Accounting Concepts — match principle to its meaning.
    "accounting-concepts": {
      title: "Accounting Concepts",
      subtitle: "Match each principle to its meaning.",
      kind: "match",
      pairs: [
        { id: "ac1", target: "The business will continue operating in the future", label: "Going concern" },
        { id: "ac2", target: "Use the same accounting method year after year", label: "Consistency" },
        { id: "ac3", target: "Do not overstate assets or profits", label: "Prudence" },
        { id: "ac4", target: "Record income and expenses in the period they occur", label: "Matching" },
        { id: "ac5", target: "Business finances are separate from the owner's", label: "Business entity" },
      ],
    },
    // Double-entry Bookkeeping — match transaction to the ledger entries.
    "double-entry-system": {
      title: "Double-entry Bookkeeping",
      subtitle: "Match each transaction to the correct ledger entries.",
      kind: "match",
      pairs: [
        { id: "de1", target: "Debit Rent; Credit Cash", label: "Paid rent by cash" },
        { id: "de2", target: "Debit Cash; Credit Sales", label: "Received cash from a customer" },
        { id: "de3", target: "Debit Purchases; Credit Payables", label: "Bought goods on credit" },
        { id: "de4", target: "Debit Payables; Credit Bank", label: "Paid a supplier by cheque" },
        { id: "de5", target: "Debit Bank; Credit Capital", label: "Owner introduced capital" },
      ],
    },
    // Balancing the Ledger — order the balancing steps.
    "balancing-ledger": {
      title: "Balance the Ledger Account",
      subtitle: "Arrange the balancing steps in the correct order.",
      kind: "order",
      items: [
        { id: "bl1", label: "Total the debit side and the credit side", order: 1 },
        { id: "bl2", label: "Find the difference (balance) between the two sides", order: 2 },
        { id: "bl3", label: "Enter the smaller figure on the smaller side to balance", order: 3 },
        { id: "bl4", label: "Record the balance on the larger side", order: 4 },
        { id: "bl5", label: "Carry the balance down to the next period", order: 5 },
      ],
    },
    // Journals & Daybooks — match transaction to its daybook.
    "journals-daybooks": {
      title: "Which Daybook?",
      subtitle: "Match each transaction to the correct journal or daybook.",
      kind: "match",
      pairs: [
        { id: "jd1", target: "Sales journal", label: "Credit sales" },
        { id: "jd2", target: "Purchases journal", label: "Credit purchases" },
        { id: "jd3", target: "Returns outwards journal", label: "Goods returned to a supplier" },
        { id: "jd4", target: "Cash book", label: "Payment made in cash" },
        { id: "jd5", target: "Cash book", label: "Cheque received from a customer" },
      ],
    },
    // The Cash Book — sort cash vs bank transactions.
    "cash-book": {
      title: "Cash or Bank Column?",
      subtitle: "Sort each transaction into the Cash or Bank column.",
      kind: "sort",
      categories: [
        { id: "cash", label: "Cash column" },
        { id: "bank", label: "Bank column" },
      ],
      items: [
        { id: "cb1", label: "Receipts of coins and notes", category: "cash" },
        { id: "cb2", label: "Payments made in cash", category: "cash" },
        { id: "cb3", label: "Cheques received", category: "bank" },
        { id: "cb4", label: "Payments made by cheque", category: "bank" },
        { id: "cb5", label: "Direct deposits into the bank", category: "bank" },
      ],
    },
    // Preparing a Trial Balance — sort debit vs credit balances.
    "preparing-trial-balance": {
      title: "Debit or Credit Balance?",
      subtitle: "Sort each account into its normal trial-balance side.",
      kind: "sort",
      categories: [
        { id: "dr", label: "Debit balance" },
        { id: "cr", label: "Credit balance" },
      ],
      items: [
        { id: "tb1", label: "Cash at bank", category: "dr" },
        { id: "tb2", label: "Accounts receivable", category: "dr" },
        { id: "tb3", label: "Purchases", category: "dr" },
        { id: "tb4", label: "Drawings", category: "dr" },
        { id: "tb5", label: "Sales", category: "cr" },
        { id: "tb6", label: "Accounts payable (creditors)", category: "cr" },
        { id: "tb7", label: "Capital", category: "cr" },
        { id: "tb8", label: "Bank loan", category: "cr" },
      ],
    },
    // Types of Accounting Errors — match error to its type.
    "accounting-errors": {
      title: "Detect the Error",
      subtitle: "Match each error scenario to its type.",
      kind: "match",
      pairs: [
        { id: "ae1", target: "A transaction was completely left out of the books", label: "Error of omission" },
        { id: "ae2", target: "The right amount was entered in the wrong person's account", label: "Error of commission" },
        { id: "ae3", target: "An amount was entered in the wrong class of account", label: "Error of principle" },
        { id: "ae4", target: "Figures were recorded in the wrong order (e.g. 56 for 65)", label: "Transposition error" },
        { id: "ae5", target: "Two equal errors that offset one another", label: "Compensating error" },
      ],
    },
    // The Income Statement — sort income vs expenses.
    "income-statement": {
      title: "Income Statement Items",
      subtitle: "Sort each item into Income or Expense.",
      kind: "sort",
      categories: [
        { id: "inc", label: "Income" },
        { id: "exp", label: "Expense" },
      ],
      items: [
        { id: "is1", label: "Sales", category: "inc" },
        { id: "is2", label: "Rent received", category: "inc" },
        { id: "is3", label: "Discount received", category: "inc" },
        { id: "is4", label: "Cost of sales", category: "exp" },
        { id: "is5", label: "Wages", category: "exp" },
        { id: "is6", label: "Rent paid", category: "exp" },
        { id: "is7", label: "Office expenses", category: "exp" },
      ],
    },
    // Accruals & Prepayments — match adjustment to treatment.
    "accruals-prepayments": {
      title: "Accruals and Prepayments",
      subtitle: "Match each adjustment to its accounting treatment.",
      kind: "match",
      pairs: [
        { id: "ap1", target: "Expense owed but not yet paid — add to expenses", label: "Accrued expense" },
        { id: "ap2", target: "Expense already paid for a future period — deduct", label: "Prepaid expense" },
        { id: "ap3", target: "Income earned but not yet received", label: "Accrued income" },
        { id: "ap4", target: "Income received but not yet earned — a liability", label: "Income received in advance" },
      ],
    },
    // Depreciation — match method to its calculation.
    "depreciation-assets": {
      title: "Methods of Depreciation",
      subtitle: "Match each depreciation method to its calculation.",
      kind: "match",
      pairs: [
        { id: "dp1", target: "Cost − Residual value ÷ Useful life (equal each year)", label: "Straight-line method" },
        { id: "dp2", target: "A fixed % of the decreasing book value each year", label: "Reducing-balance method" },
        { id: "dp3", target: "Allocating an asset's cost over its useful life", label: "Depreciation" },
        { id: "dp4", target: "Cost − Accumulated depreciation", label: "Book value" },
        { id: "dp5", target: "The expected value of an asset at the end of its life", label: "Residual value" },
      ],
    },

    // ---- syllabus-gap lessons (S1 users/ethics + software, S7 control,
    //      S8 partnerships, S9 organisations and clubs, S10 manufacturing and
    //      inventory, S11 payroll and the business plan) ---------------------
    "users-and-ethics": {
      title: "Users of Accounting Information",
      subtitle: "Match each user to what they look for in the accounts.",
      kind: "match",
      pairs: [
        { id: "ue1", target: "Wants to know whether the business is profitable and able to pay its bills", label: "Manager or owner" },
        { id: "ue2", target: "Wants to know whether a loan will be repaid with interest", label: "Bank or lender" },
        { id: "ue3", target: "Uses the figures to assess taxes and to measure the economy", label: "Government or tax authority" },
        { id: "ue4", target: "Wants to know whether wages can rise and jobs are secure", label: "Employee or trade union" },
        { id: "ue5", target: "Wants to know whether the business will keep buying from them and paying on time", label: "Supplier" },
      ],
    },
    "accounting-software": {
      title: "Inside an Accounting Package",
      subtitle: "Match each module or control to the job it does.",
      kind: "match",
      pairs: [
        { id: "as1", target: "Records the money owed by customers and prints their statements", label: "Sales (debtors) ledger" },
        { id: "as2", target: "Records the money the business owes to its suppliers", label: "Purchases (creditors) ledger" },
        { id: "as3", target: "Holds the remaining accounts, the trial balance and the financial statements", label: "General (nominal) ledger" },
        { id: "as4", target: "Calculates gross pay, the deductions and each pay slip", label: "Payroll module" },
        { id: "as5", target: "Keeps a record of every entry so that nothing can be changed unnoticed", label: "Audit trail" },
      ],
    },
    "bank-reconciliation": {
      title: "Prepare a Bank Reconciliation",
      subtitle: "Arrange the steps in the correct order.",
      kind: "order",
      items: [
        { id: "br1", label: "Compare the bank column of the cash book with the bank statement and tick the items that appear in both", order: 1 },
        { id: "br2", label: "Enter in the cash book the items shown only on the statement (bank charges, standing orders, direct credits, dishonoured cheques)", order: 2 },
        { id: "br3", label: "Balance the cash book to find the corrected bank balance", order: 3 },
        { id: "br4", label: "Add the lodgements not yet credited and deduct the cheques not yet presented", order: 4 },
        { id: "br5", label: "Agree the result with the balance shown on the bank statement", order: 5 },
      ],
    },
    "business-organisations": {
      title: "Which Form of Organisation?",
      subtitle: "Sort each statement into the organisation it describes.",
      kind: "sort",
      categories: [
        { id: "st", label: "Sole trader" },
        { id: "pa", label: "Partnership" },
        { id: "lc", label: "Limited company" },
        { id: "co", label: "Co-operative" },
      ],
      items: [
        { id: "bo1", label: "The simplest and cheapest form of business to set up", category: "st" },
        { id: "bo2", label: "One owner keeps all the profit and carries unlimited liability", category: "st" },
        { id: "bo3", label: "Capital is contributed by the owners and profit is shared in an agreed ratio", category: "pa" },
        { id: "bo4", label: "Each owner is an agent of the firm, so one can bind the others", category: "pa" },
        { id: "bo5", label: "A separate legal entity whose owners have limited liability", category: "lc" },
        { id: "bo6", label: "Raises capital by issuing shares and may borrow by debentures", category: "lc" },
        { id: "bo7", label: "Open membership with one member, one vote", category: "co" },
        { id: "bo8", label: "Shares any surplus among the members who use its services", category: "co" },
      ],
    },
    "partnership-accounts": {
      title: "Partnership Accounts",
      subtitle: "Match each partnership term to its meaning.",
      kind: "match",
      pairs: [
        { id: "pt1", target: "Starts with net profit, adds interest on drawings and deducts interest on capital and salaries", label: "Appropriation account" },
        { id: "pt2", target: "Collects a partner's salary, interest, share of profit and drawings", label: "Current account" },
        { id: "pt3", target: "The ratio in which the residual profit is shared, for example 3:2", label: "Profit-sharing ratio" },
        { id: "pt4", target: "Paid when a new partner buys a share of the reputation and assets already built up", label: "Goodwill" },
        { id: "pt5", target: "Changes only when capital is introduced or permanently withdrawn", label: "Capital account (fixed capital method)" },
      ],
    },
    "non-profit-clubs": {
      title: "Club and Society Accounts",
      subtitle: "Match each item to what it describes in a club's accounts.",
      kind: "match",
      pairs: [
        { id: "np1", target: "The club's equivalent of capital - the fund built up over the years", label: "Accumulated fund" },
        { id: "np2", target: "A summary of the cash book, including capital receipts and payments", label: "Receipts and payments account" },
        { id: "np3", target: "Prepared on the accruals basis, showing the surplus or deficit for the year", label: "Income and expenditure account" },
        { id: "np4", target: "A subscription received this year for next year", label: "Subscriptions in advance (a liability)" },
        { id: "np5", target: "A subscription owed by a member for this year", label: "Subscriptions in arrears (a current asset)" },
      ],
    },
    "manufacturing-accounts": {
      title: "Prime Cost or Factory Overhead?",
      subtitle: "Sort each cost into the part of the manufacturing account it belongs to.",
      kind: "sort",
      categories: [
        { id: "prime", label: "Direct cost (prime cost)" },
        { id: "over", label: "Factory overhead (indirect)" },
      ],
      items: [
        { id: "mf1", label: "Raw materials used in production", category: "prime" },
        { id: "mf2", label: "Wages of machine operators paid per unit made", category: "prime" },
        { id: "mf3", label: "Royalty paid on each unit produced", category: "prime" },
        { id: "mf4", label: "Carriage inwards on raw materials", category: "prime" },
        { id: "mf5", label: "Factory rent and rates", category: "over" },
        { id: "mf6", label: "Depreciation of factory machinery", category: "over" },
        { id: "mf7", label: "Factory power and water", category: "over" },
        { id: "mf8", label: "Salary of the factory supervisor", category: "over" },
      ],
    },
    "inventory-valuation": {
      title: "Inventory Methods",
      subtitle: "Match each inventory method or control to its description.",
      kind: "match",
      pairs: [
        { id: "iv1", target: "Assumes that the oldest goods are sold first", label: "First in, first out (FIFO)" },
        { id: "iv2", target: "Assumes that the newest goods are sold first", label: "Last in, first out (LIFO)" },
        { id: "iv3", target: "Recalculates a new average cost after every receipt", label: "Weighted average cost (AVCO)" },
        { id: "iv4", target: "Selling price less any further costs of finishing and selling", label: "Net realisable value" },
        { id: "iv5", target: "The quantity at which a new order must be placed", label: "Reorder level" },
      ],
    },
    "payroll-and-deductions": {
      title: "Statutory or Voluntary Deduction?",
      subtitle: "Sort each deduction into statutory (required by law) or voluntary.",
      kind: "sort",
      categories: [
        { id: "stat", label: "Statutory deduction" },
        { id: "vol", label: "Voluntary deduction" },
      ],
      items: [
        { id: "pr1", label: "PAYE income tax", category: "stat" },
        { id: "pr2", label: "NIS contribution", category: "stat" },
        { id: "pr3", label: "NHT contribution", category: "stat" },
        { id: "pr4", label: "Education Tax", category: "stat" },
        { id: "pr5", label: "Pension contribution agreed with the employer", category: "vol" },
        { id: "pr6", label: "Trade union dues", category: "vol" },
        { id: "pr7", label: "Credit union savings", category: "vol" },
        { id: "pr8", label: "Loan repayment to the staff credit union", category: "vol" },
      ],
    },
    "business-plans": {
      title: "Build a Cash Flow Projection",
      subtitle: "Arrange the steps of a month's cash flow in the correct order.",
      kind: "order",
      items: [
        { id: "bp1", label: "Record the opening bank balance for the month", order: 1 },
        { id: "bp2", label: "List every receipt: cash sales, collections from debtors, loans, capital introduced", order: 2 },
        { id: "bp3", label: "List every payment: purchases, wages, rent, utilities, loan repayments", order: 3 },
        { id: "bp4", label: "Calculate the net cash flow (total receipts less total payments)", order: 4 },
        { id: "bp5", label: "Work out the closing balance (opening balance plus net cash flow)", order: 5 },
        { id: "bp6", label: "Carry the closing balance forward as next month's opening balance", order: 6 },
      ],
    },

  },
  // ------------------------------------------------------------- SOCIAL STUDIES
  "social-studies": {
    "elec-political-party-election-preparation": {
      title: "Election Countdown",
      subtitle: "Put the steps of a party's election preparation in order.",
      kind: "order",
      items: [
        { id: "pp1", label: "Write the manifesto - the party's programme of promises", order: 1 },
        { id: "pp2", label: "Select and ratify the candidate for each constituency", order: 2 },
        { id: "pp3", label: "Organise the campaign: campaign manager, canvassing, meetings, advertising", order: 3 },
        { id: "pp4", label: "Record and disclose how the campaign was financed", order: 4 },
        { id: "pp5", label: "Nomination day - the candidate is formally put forward", order: 5 },
      ],
    },
    "elec-factors-influencing-election-outcomes": {
      title: "What Decides the Result?",
      subtitle: "Match each factor to how it works on the voters.",
      kind: "match",
      pairs: [
        { id: "fo1", target: "The policy voters trust most on the issue they care about now", label: "The issues" },
        { id: "fo2", target: "How the leader and candidate are seen - competence, honesty, manner", label: "Personality and reputation" },
        { id: "fo3", target: "Support handed down in a family or community, election after election", label: "Party loyalty" },
        { id: "fo4", target: "Deciding which questions are asked and how scandals are reported", label: "The media" },
        { id: "fo5", target: "How many of a party's own supporters actually go out and vote", label: "Turnout" },
        { id: "fo6", target: "How constituency lines are drawn, turning vote shares into seats", label: "Boundaries" },
      ],
    },
    "elec-voter-participation": {
      title: "Who Can Vote?",
      subtitle: "Sort each person into eligible to vote in Jamaica or not eligible.",
      kind: "sort",
      categories: [ { id: "yes", label: "Eligible to vote" }, { id: "no", label: "Not eligible to vote" } ],
      items: [
        { id: "vp1", label: "A registered citizen who is 18 years old today", category: "yes" },
        { id: "vp2", label: "A citizen of 34 whose name is on the voters' list", category: "yes" },
        { id: "vp3", label: "A citizen of 25 who has never registered", category: "no" },
        { id: "vp4", label: "A young person of 17, below the voting age of 18", category: "no" },
        { id: "vp5", label: "A registered citizen who decided not to vote", category: "yes" },
      ],
    },
    "elec-interpreting-election-data": {
      title: "Read the Results",
      subtitle: "Match each election figure to what it tells you.",
      kind: "match",
      pairs: [
        { id: "ed1", target: "The percentage of registered voters who actually voted", label: "Turnout" },
        { id: "ed2", target: "The change in a party's support, in percentage points, since the last election", label: "Swing" },
        { id: "ed3", target: "The number of votes by which the winner beat the runner-up", label: "Majority" },
        { id: "ed4", target: "A seat that changes hands easily, where a small swing can decide it", label: "Marginal seat" },
        { id: "ed5", target: "Winning the most seats without winning most of the votes cast", label: "Seats are not votes" },
      ],
    },
    "gov-citizens-government-and-the-constitution": {
      title: "Right or Responsibility?",
      subtitle: "Match each statement to the fundamental right or the citizen's duty it belongs to.",
      kind: "match",
      pairs: [
        { id: "cc1", target: "Fundamental right - the right to life, liberty and security of the person", label: "Protection from inhuman treatment and forced labour" },
        { id: "cc2", target: "Fundamental right - freedom of expression and of the press", label: "To say and publish what you think" },
        { id: "cc3", target: "Fundamental right - freedom of peaceful assembly and association", label: "To meet and march peacefully, and to join a union or party" },
        { id: "cc4", target: "Fundamental right - the right to a fair trial", label: "To be presumed innocent and heard by a court" },
        { id: "cc5", target: "Citizen's responsibility - obey the law and pay taxes", label: "To obey the law and pay your taxes" },
        { id: "cc6", target: "Citizen's responsibility - take part in public affairs", label: "To vote and take an informed interest in government" },
      ],
    },
    "gov-essentials-of-good-governance": {
      title: "Which Principle?",
      subtitle: "Sort each example of government behaviour into the principle of good governance it shows.",
      kind: "sort",
      categories: [ { id: "part", label: "Participation" }, { id: "law", label: "Rule of law" }, { id: "trans", label: "Transparency" }, { id: "acct", label: "Accountability" }, { id: "equity", label: "Equity and inclusiveness" } ],
      items: [
        { id: "gg1", label: "People take part in the decisions that affect them", category: "part" },
        { id: "gg2", label: "A minister is questioned in Parliament about money spent by the ministry", category: "acct" },
        { id: "gg3", label: "The cost of a government contract is published for anyone to read", category: "trans" },
        { id: "gg4", label: "Every person is subject to the law, and laws are applied equally and fairly", category: "law" },
        { id: "gg5", label: "All citizens have access to public services, whatever their parish or income", category: "equity" },
        { id: "gg6", label: "A citizen asks for a public document and receives it within the time the law allows", category: "trans" },
      ],
    },
    "ss-l1-1": {
      title: "Family Types",
      subtitle: "Match each family type to its structure.",
      kind: "match",
      pairs: [
        { id: "s1", target: "Parents and their children living together", label: "Nuclear family" },
        { id: "s2", target: "Parents, children, grandparents and other relatives", label: "Extended family" },
        { id: "s3", target: "One parent raising their child or children", label: "Single-parent family" },
        { id: "s4", target: "A remarried parent with children from a previous union", label: "Reconstituted family" },
      ],
    },
    "ss-l1-2": {
      title: "Roles and Responsibilities",
      subtitle: "Match each responsibility to the family role.",
      kind: "match",
      pairs: [
        { id: "s2a", target: "Providing financial support for the family", label: "Provider" },
        { id: "s2b", target: "Caring for and nurturing young children", label: "Nurturer" },
        { id: "s2c", target: "Teaching values and social norms", label: "Socializer" },
        { id: "s2d", target: "Maintaining the family home and household", label: "Homemaker" },
      ],
    },
    "ss-l2-1": {
      title: "Primary or Secondary Group?",
      subtitle: "Sort each group into Primary or Secondary.",
      kind: "sort",
      categories: [ { id: "pri", label: "Primary group" }, { id: "sec", label: "Secondary group" } ],
      items: [
        { id: "g1", label: "Immediate family", category: "pri" },
        { id: "g2", label: "Close childhood friends", category: "pri" },
        { id: "g3", label: "A school club", category: "sec" },
        { id: "g4", label: "A political party", category: "sec" },
        { id: "g5", label: "Work colleagues", category: "sec" },
      ],
    },
    "ss-l2-2": {
      title: "Social Institutions",
      subtitle: "Match each social need to the institution that meets it.",
      kind: "match",
      pairs: [
        { id: "si1", target: "Socializing children and providing care", label: "Family" },
        { id: "si2", target: "Providing education and knowledge", label: "Education" },
        { id: "si3", target: "Maintaining law and order", label: "Government/Legal" },
        { id: "si4", target: "Guiding moral and spiritual beliefs", label: "Religion" },
        { id: "si5", target: "Producing and distributing goods and services", label: "Economy" },
      ],
    },
    "ss-l3-1": {
      title: "Systems of Government",
      subtitle: "Match each system of government to its feature.",
      kind: "match",
      pairs: [
        { id: "gov1", target: "Citizens elect representatives to govern on their behalf", label: "Democracy" },
        { id: "gov2", target: "A monarch (king/queen) holds power, often inherited", label: "Monarchy" },
        { id: "gov3", target: "A single ruler or small group holds absolute power", label: "Dictatorship" },
        { id: "gov4", target: "The state controls most aspects of life", label: "Totalitarianism" },
      ],
    },
    "ss-l3-2": {
      title: "Branches of Government",
      subtitle: "Match each branch to its main function.",
      kind: "match",
      pairs: [
        { id: "br1", target: "Makes and passes laws", label: "Legislature" },
        { id: "br2", target: "Carries out and enforces the laws", label: "Executive" },
        { id: "br3", target: "Interprets laws and settles disputes", label: "Judiciary" },
      ],
    },
    "ss-l4-1": {
      title: "CARICOM Objectives",
      subtitle: "Match each CARICOM objective to its description.",
      kind: "match",
      pairs: [
        { id: "c1", target: "Strengthening cooperation among Caribbean states", label: "Regional integration" },
        { id: "c2", target: "Free movement of goods and services among members", label: "Trade and markets" },
        { id: "c3", target: "Improving the standard of living of the people", label: "Economic development" },
        { id: "c4", target: "Coordination of foreign policy among members", label: "Foreign policy coordination" },
      ],
    },
    "ss-l4-2": {
      title: "Caribbean Integration",
      subtitle: "Sort each statement into a Benefit or a Challenge.",
      kind: "sort",
      categories: [ { id: "ben", label: "Benefit" }, { id: "chal", label: "Challenge" } ],
      items: [
        { id: "iv1", label: "Larger combined market for goods", category: "ben" },
        { id: "iv2", label: "Bargaining power as a united region", category: "ben" },
        { id: "iv3", label: "Free movement of labour between members", category: "ben" },
        { id: "iv4", label: "Loss of some national sovereignty", category: "chal" },
        { id: "iv5", label: "Uneven economic size of member states", category: "chal" },
      ],
    },
    "ss-l5-1": {
      title: "Population Terms",
      subtitle: "Match each population term to its definition.",
      kind: "match",
      pairs: [
        { id: "pop1", target: "Number of births per 1000 people per year", label: "Birth rate" },
        { id: "pop2", target: "Number of deaths per 1000 people per year", label: "Death rate" },
        { id: "pop3", target: "Movement of people into or out of an area", label: "Migration" },
        { id: "pop4", target: "Difference between birth rate and death rate", label: "Natural increase" },
      ],
    },
    "ss-l5-2": {
      title: "Push and Pull Factors",
      subtitle: "Sort each factor into Push or Pull for migration.",
      kind: "sort",
      categories: [ { id: "push", label: "Push factor" }, { id: "pull", label: "Pull factor" } ],
      items: [
        { id: "m1", label: "Unemployment at home", category: "push" },
        { id: "m2", label: "Natural disasters", category: "push" },
        { id: "m3", label: "Political instability", category: "push" },
        { id: "m4", label: "Better job opportunities abroad", category: "pull" },
        { id: "m5", label: "Better education and healthcare", category: "pull" },
      ],
    },
    "ss-l6-1": {
      title: "Forms of Communication",
      subtitle: "Match each communication form to an example.",
      kind: "match",
      pairs: [
        { id: "com1", target: "Newspaper, letter, poster", label: "Written communication" },
        { id: "com2", target: "Phone call, face-to-face talk", label: "Verbal communication" },
        { id: "com3", target: "Facial expressions, body language", label: "Non-verbal communication" },
        { id: "com4", target: "Television, radio, internet", label: "Mass media" },
      ],
    },
    "ss-l6-2": {
      title: "Consumer Rights",
      subtitle: "Match each consumer right to its description.",
      kind: "match",
      pairs: [
        { id: "con1", target: "Products meet acceptable standards of quality and safety", label: "Right to safety" },
        { id: "con2", target: "Accurate information before purchase", label: "Right to information" },
        { id: "con3", target: "A choice among products and services", label: "Right to choose" },
        { id: "con4", target: "To be heard and make complaints", label: "Right to be heard" },
      ],
    },
  
    "fam-preparation-for-parenthood": {
      title: "Preparation for Parenthood",
      subtitle: "Match each part of preparation to what it secures for the child.",
      kind: "match",
      pairs: [
        { id: "pp1", target: "emotional, financial, social and health", label: "Readiness for Parenthood" },
        { id: "pp2", target: "advice from a health centre or doctor about whether and when to have a child", label: "Family Planning" },
        { id: "pp3", target: "early booking at a clinic", label: "Ante-natal Care" },
        { id: "pp4", target: "checks for mother and baby, breastfeeding support, immunisations", label: "Post-natal Care" },
        { id: "pp5", target: "the public health system's antenatal and postnatal clinics", label: "Support Services" },
      ],
    },
    "fam-effective-parenting": {
      title: "Effective Parenting",
      subtitle: "Match each style or practice to the way it shapes a child.",
      kind: "match",
      pairs: [
        { id: "ep1", target: "sets firm, explained limits and listens to the child", label: "Authoritative Parenting" },
        { id: "ep2", target: "demands obedience without explanation", label: "Authoritarian Parenting" },
        { id: "ep3", target: "sets few limits and few demands", label: "Permissive Parenting" },
        { id: "ep4", target: "the same rule is applied on Monday and on Saturday", label: "Consistency" },
        { id: "ep5", target: "explain the rule, warn before punishing, use natural consequences", label: "Positive Discipline" },
      ],
    },
    "fam-social-issues-affecting-families": {
      title: "Social Issues Affecting Families",
      subtitle: "Match each issue to the effect it has on the household.",
      kind: "match",
      pairs: [
        { id: "si1", target: "abuse between people who live together or are related", label: "Domestic Violence" },
        { id: "si2", target: "alcohol and drug misuse by a parent", label: "Substance Abuse" },
        { id: "si3", target: "interrupts a girl's education", label: "Teenage Pregnancy" },
        { id: "si4", target: "money arrives, but so do new responsibilities for the eldest child", label: "Migration and Absent Parents" },
        { id: "si5", target: "crowded housing, poor nutrition, early school leaving", label: "Poverty" },
      ],
    },
    "fam-laws-protecting-the-family": {
      title: "Laws Protecting the Family",
      subtitle: "Match each law to the protection it gives a family member.",
      kind: "match",
      pairs: [
        { id: "lp1", target: "apply to the court for a protection order", label: "Domestic Violence Act" },
        { id: "lp2", target: "an offence to ill-treat, neglect or abandon a child", label: "Child Care and Protection Act" },
        { id: "lp3", target: "money for a child's food, clothing, school and medical care", label: "Maintenance Act" },
        { id: "lp4", target: "the same rights as a child born inside it", label: "Status of Children Act" },
        { id: "lp5", target: "maintenance, custody, access and protection orders", label: "Family Court" },
      ],
    },
    "cult-caribbean-cultural-diversity": {
      title: "Caribbean Cultural Diversity",
      subtitle: "Match each idea about culture to what it means in the Caribbean.",
      kind: "match",
      pairs: [
        { id: "cd1", target: "the whole way of life of a people", label: "Culture" },
        { id: "cd2", target: "the group a person belongs to by ancestry and shared tradition", label: "Ethnicity" },
        { id: "cd3", target: "these traditions mixed to make something new that belongs to the region", label: "Creolisation" },
        { id: "cd4", target: "traditions that survived almost intact", label: "Cultural Retention" },
        { id: "cd5", target: "what a society chooses to keep and pass on", label: "Cultural Heritage" },
      ],
    },
    "soc-social-group-interaction": {
      title: "Social Group Interaction",
      subtitle: "Sort each example under the form of interaction it shows.",
      kind: "sort",
      categories: [ { id: "coop", label: "Cooperation" }, { id: "comp", label: "Competition" }, { id: "conf", label: "Conflict" }, { id: "accom", label: "Accommodation" }, ],
      items: [
        { id: "gi1", label: "working together for a goal neither could reach alone", category: "coop" },
        { id: "gi2", label: "two schools for the same trophy", category: "comp" },
        { id: "gi3", label: "competition that has broken its rules and turned to harming the other side", category: "conf" },
        { id: "gi4", label: "a truce, a compromise, mediation, or an agreement to differ", category: "accom" },
        { id: "gi5", label: "the settlement that follows", category: "accom" },
      ],
    },
},

  // ------------------------------------------------- HUMAN & SOCIAL BIOLOGY
  "human-social-biology": {
    "hsb-l1-1": {
      title: "The Skeletal and Muscular Systems",
      subtitle: "Match each structure to its function.",
      kind: "match",
      pairs: [
        { id: "h1", target: "Supports the body and protects organs", label: "Skeleton" },
        { id: "h2", target: "Allows movement by contracting and relaxing", label: "Muscles" },
        { id: "h3", target: "The point where two bones meet", label: "Joint" },
        { id: "h4", target: "Produces red blood cells", label: "Bone marrow" },
      ],
    },
    "hsb-l1-2": {
      title: "Heart and Lungs",
      subtitle: "Arrange the route of blood through the heart and lungs.",
      kind: "order",
      items: [
        { id: "he1", label: "Blood enters the right atrium", order: 1 },
        { id: "he2", label: "Blood moves to the right ventricle", order: 2 },
        { id: "he3", label: "Pumped to the lungs to pick up oxygen", order: 3 },
        { id: "he4", label: "Oxygenated blood returns to the left atrium", order: 4 },
        { id: "he5", label: "Pumped from the left ventricle to the body", order: 5 },
      ],
    },
    "hsb-l2-1": {
      title: "Cell Structure",
      subtitle: "Match each cell part to its function.",
      kind: "match",
      pairs: [
        { id: "c1", target: "Controls the cell and contains DNA", label: "Nucleus" },
        { id: "c2", target: "Releases energy through respiration", label: "Mitochondria" },
        { id: "c3", target: "Controls what enters and leaves the cell", label: "Cell membrane" },
        { id: "c4", target: "A jelly-like fluid filling the cell", label: "Cytoplasm" },
      ],
    },
    "hsb-l2-2": {
      title: "Cell Division",
      subtitle: "Arrange the stages of mitosis in order.",
      kind: "order",
      items: [
        { id: "cd1", label: "Chromosomes become visible and shorten", order: 1 },
        { id: "cd2", label: "Chromosomes line up along the centre of the cell", order: 2 },
        { id: "cd3", label: "Chromatids are pulled apart to opposite poles", order: 3 },
        { id: "cd4", label: "Two new nuclei form and the cell divides", order: 4 },
      ],
    },
    "hsb-l3-1": {
      title: "Nutrients",
      subtitle: "Match each nutrient to its function.",
      kind: "match",
      pairs: [
        { id: "n1", target: "Provides energy", label: "Carbohydrates" },
        { id: "n2", target: "Builds and repairs body tissue", label: "Protein" },
        { id: "n3", target: "Provides stored energy and insulation", label: "Fats" },
        { id: "n4", target: "Helps prevent disease and keeps the body healthy", label: "Vitamins and minerals" },
      ],
    },
    "hsb-l3-2": {
      title: "Digestion and Absorption",
      subtitle: "Match each part of the digestive system to its role.",
      kind: "match",
      pairs: [
        { id: "d1", target: "Breaks down food using acid and enzymes", label: "Stomach" },
        { id: "d2", target: "Where most nutrients are absorbed", label: "Small intestine" },
        { id: "d3", target: "Absorbs water from undigested food", label: "Large intestine" },
        { id: "d4", target: "Produces bile to help digest fats", label: "Liver" },
      ],
    },
    "hsb-l4-1": {
      title: "Communicable or Non-communicable?",
      subtitle: "Sort each disease into the correct group.",
      kind: "sort",
      categories: [ { id: "comm", label: "Communicable" }, { id: "non", label: "Non-communicable" } ],
      items: [
        { id: "dis1", label: "Influenza", category: "comm" },
        { id: "dis2", label: "Tuberculosis", category: "comm" },
        { id: "dis3", label: "Chickenpox", category: "comm" },
        { id: "dis4", label: "Diabetes", category: "non" },
        { id: "dis5", label: "Cancer", category: "non" },
      ],
    },
    "hsb-l4-2": {
      title: "Immunity and Vaccination",
      subtitle: "Match each immune component to its function.",
      kind: "match",
      pairs: [
        { id: "im1", target: "White blood cells that destroy pathogens", label: "Phagocytes" },
        { id: "im2", target: "Cells that produce antibodies", label: "Lymphocytes" },
        { id: "im3", target: "Proteins that target specific pathogens", label: "Antibodies" },
        { id: "im4", target: "Exposing the body to a harmless form of a pathogen", label: "Vaccination" },
      ],
    },
    "hsb-l5-1": {
      title: "Water Purification",
      subtitle: "Arrange the steps of water treatment in order.",
      kind: "order",
      items: [
        { id: "w1", label: "Sedimentation — heavy particles settle", order: 1 },
        { id: "w2", label: "Filtration through sand and gravel", order: 2 },
        { id: "w3", label: "Chlorination — adding chlorine to kill germs", order: 3 },
        { id: "w4", label: "Distribution of clean water to homes", order: 4 },
      ],
    },
    "hsb-l5-2": {
      title: "Waste Disposal",
      subtitle: "Sort each waste item into the correct disposal group.",
      kind: "sort",
      categories: [ { id: "rec", label: "Recyclable" }, { id: "bio", label: "Biodegradable" }, { id: "nb", label: "Non-biodegradable" } ],
      items: [
        { id: "wa1", label: "Glass bottles", category: "rec" },
        { id: "wa2", label: "Aluminium cans", category: "rec" },
        { id: "wa3", label: "Fruit peels", category: "bio" },
        { id: "wa4", label: "Paper and cardboard", category: "bio" },
        { id: "wa5", label: "Plastic bags", category: "nb" },
      ],
    },
    "hsb-l6-1": {
      title: "Effects of Substances",
      subtitle: "Match each substance to its effect on the body.",
      kind: "match",
      pairs: [
        { id: "sub1", target: "Damages the lungs and causes breathlessness", label: "Smoking tobacco" },
        { id: "sub2", target: "Slows the nervous system and impairs coordination", label: "Alcohol" },
        { id: "sub3", target: "Stimulants that increase heart rate", label: "Caffeine" },
        { id: "sub4", target: "Highly addictive drugs that damage health and finances", label: "Illegal drugs" },
      ],
    },
    "hsb-l6-2": {
      title: "Family Planning",
      subtitle: "Match each contraceptive method to its description.",
      kind: "match",
      pairs: [
        { id: "fp1", target: "A physical barrier that prevents sperm reaching the egg", label: "Condom" },
        { id: "fp2", target: "Hormonal pills taken daily", label: "Oral contraceptive" },
        { id: "fp3", target: "A long-term implant fitted in the uterus", label: "IUD" },
        { id: "fp4", target: "Surgical sterilization for men", label: "Vasectomy" },
      ],
    },
    "hsb-l1-3": {
      title: "Excretion",
      subtitle: "Match each organ of excretion to the waste it removes.",
      kind: "match",
      pairs: [
        { id: "ex1", target: "Carbon dioxide and water vapour", label: "Lungs" },
        { id: "ex2", target: "Urea, excess salts and excess water, as urine", label: "Kidneys" },
        { id: "ex3", target: "Water and salts lost as sweat", label: "Skin" },
        { id: "ex4", target: "Makes urea from excess amino acids", label: "Liver" },
      ],
    },
    "hsb-l1-4": {
      title: "The Eye and the Ear",
      subtitle: "Match each part of the eye or ear to its function.",
      kind: "match",
      pairs: [
        { id: "sy1", target: "Refracts light as it enters the eye", label: "Cornea" },
        { id: "sy2", target: "Controls how much light enters the pupil", label: "Iris" },
        { id: "sy3", target: "Focuses light onto the retina", label: "Lens" },
        { id: "sy4", target: "Contains the light-sensitive rods and cones", label: "Retina" },
        { id: "sy5", target: "Converts vibrations into nerve impulses", label: "Cochlea" },
      ],
    },
    "hsb-l1-5": {
      title: "The Endocrine System",
      subtitle: "Match each gland to the hormone it produces and its effect.",
      kind: "match",
      pairs: [
        { id: "en1", target: "Insulin, which lowers blood glucose", label: "Pancreas" },
        { id: "en2", target: "Thyroxine, which controls the metabolic rate", label: "Thyroid" },
        { id: "en3", target: "Growth hormone, which controls growth", label: "Pituitary" },
        { id: "en4", target: "Adrenaline, which prepares the body for action", label: "Adrenal glands" },
      ],
    },
    "hsb-l1-6": {
      title: "Aerobic or Anaerobic?",
      subtitle: "Sort each statement into the correct type of respiration.",
      kind: "sort",
      categories: [ { id: "aer", label: "Aerobic" }, { id: "ana", label: "Anaerobic" } ],
      items: [
        { id: "re1", label: "Uses oxygen", category: "aer" },
        { id: "re2", label: "Produces carbon dioxide and water", category: "aer" },
        { id: "re3", label: "Releases a large amount of energy", category: "aer" },
        { id: "re4", label: "Does not use oxygen", category: "ana" },
        { id: "re5", label: "Produces lactic acid in the muscles", category: "ana" },
        { id: "re6", label: "Releases only a small amount of energy", category: "ana" },
      ],
    },
    "hsb-l3-3": {
      title: "Teeth and Dental Health",
      subtitle: "Match each term to its description.",
      kind: "match",
      pairs: [
        { id: "te1", target: "The hard outer layer of a tooth", label: "Enamel" },
        { id: "te2", target: "The softer layer beneath the enamel", label: "Dentine" },
        { id: "te3", target: "A sticky film of bacteria and sugar on the teeth", label: "Plaque" },
        { id: "te4", target: "A mineral in toothpaste that hardens the enamel", label: "Fluoride" },
      ],
    },
    "hsb-l3-4": {
      title: "Micronutrients",
      subtitle: "Match each nutrient to the deficiency disease it prevents.",
      kind: "match",
      pairs: [
        { id: "mi1", target: "Night blindness", label: "Vitamin A" },
        { id: "mi2", target: "Scurvy", label: "Vitamin C" },
        { id: "mi3", target: "Rickets", label: "Vitamin D" },
        { id: "mi4", target: "Anaemia", label: "Iron" },
        { id: "mi5", target: "Goitre", label: "Iodine" },
      ],
    },
    "hsb-l6-3": {
      title: "Human Development",
      subtitle: "Arrange the stages from fertilisation to birth in order.",
      kind: "order",
      items: [
        { id: "hd1", label: "A sperm fuses with an egg in the fallopian tube (fertilisation)", order: 1 },
        { id: "hd2", label: "The zygote divides to form an embryo", order: 2 },
        { id: "hd3", label: "The embryo implants in the lining of the uterus", order: 3 },
        { id: "hd4", label: "The placenta forms and exchanges nutrients and wastes", order: 4 },
        { id: "hd5", label: "The baby is born", order: 5 },
      ],
    },
    "hsb-l7-1": {
      title: "Heredity Terms",
      subtitle: "Match each term about DNA, genes and chromosomes to its meaning.",
      kind: "match",
      pairs: [
        { id: "dn1", target: "The molecule that carries the genetic code, shaped like a twisted ladder", label: "DNA" },
        { id: "dn2", target: "A length of DNA that codes for one protein", label: "Gene" },
        { id: "dn3", target: "One of the different forms of the same gene", label: "Allele" },
        { id: "dn4", target: "A thread of DNA and protein that carries many genes", label: "Chromosome" },
        { id: "dn5", target: "A cell with two sets of chromosomes (46 in a human)", label: "Diploid cell" },
      ],
    },
    "hsb-l7-2": {
      title: "Genetic Diagram",
      subtitle: "Arrange the steps of a monohybrid cross in order.",
      kind: "order",
      items: [
        { id: "gd1", label: "Write the phenotype of each parent", order: 1 },
        { id: "gd2", label: "Write the genotype of each parent", order: 2 },
        { id: "gd3", label: "Work out the gametes each parent can produce", order: 3 },
        { id: "gd4", label: "Combine the gametes in a Punnett square", order: 4 },
        { id: "gd5", label: "Write the offspring genotypes and their ratio", order: 5 },
      ],
    },
    "hsb-l7-3": {
      title: "Sex-Linked Inheritance",
      subtitle: "Match each term to its meaning.",
      kind: "match",
      pairs: [
        { id: "sx1", target: "The 44 chromosomes that are the same in both sexes", label: "Autosomes" },
        { id: "sx2", target: "The pair of chromosomes that decides whether a person is female or male", label: "Sex chromosomes" },
        { id: "sx3", target: "A person who carries a recessive allele but does not show the condition", label: "Carrier" },
        { id: "sx4", target: "A condition in which the blood clots very slowly", label: "Haemophilia" },
      ],
    },
    "hsb-l7-4": {
      title: "Types of Variation",
      subtitle: "Sort each example as continuous or discontinuous variation.",
      kind: "sort",
      categories: [ { id: "con", label: "Continuous variation" }, { id: "dis", label: "Discontinuous variation" } ],
      items: [
        { id: "vr1", label: "Height of the students in a class", category: "con" },
        { id: "vr2", label: "Body mass of the students in a class", category: "con" },
        { id: "vr3", label: "Hand span of the students in a class", category: "con" },
        { id: "vr4", label: "Blood group of the students in a class", category: "dis" },
        { id: "vr5", label: "Natural eye colour of the students in a class", category: "dis" },
        { id: "vr6", label: "Ability to roll the tongue into a tube", category: "dis" },
      ],
    },
    "hsb-s1-1": {
      title: "Characteristics of Living Organisms",
      subtitle: "Match each characteristic to the life process it describes.",
      kind: "match",
      pairs: [
        { id: "lc1", target: "Releasing energy from food inside cells", label: "Respiration" },
        { id: "lc2", target: "Taking in the materials needed for energy and growth", label: "Nutrition" },
        { id: "lc3", target: "Removing the waste products of metabolism", label: "Excretion" },
        { id: "lc4", target: "Detecting and responding to changes around you", label: "Sensitivity" },
        { id: "lc5", target: "Producing new individuals of the same kind", label: "Reproduction" },
      ],
    },
    "hsb-s1-2": {
      title: "Unspecialised Cells and Microbes",
      subtitle: "Sort each example as an unspecialised cell or a microbe.",
      kind: "sort",
      categories: [ { id: "uns", label: "Unspecialised cell" }, { id: "mic", label: "Microbe" } ],
      items: [
        { id: "uc1", label: "A cell in bone marrow that can still divide and become several blood cell types", category: "uns" },
        { id: "uc2", label: "A cell in an early embryo that has not yet taken on a job", category: "uns" },
        { id: "uc3", label: "A dividing cell in the growing tip of a root", category: "uns" },
        { id: "uc4", label: "A bacterium", category: "mic" },
        { id: "uc5", label: "A virus", category: "mic" },
        { id: "uc6", label: "A yeast", category: "mic" },
        { id: "uc7", label: "An Amoeba", category: "mic" },
      ],
    },
    "hsb-s1-3": {
      title: "Passive and Active Transport",
      subtitle: "Sort each example as passive transport or active transport.",
      kind: "sort",
      categories: [ { id: "pas", label: "Passive transport" }, { id: "act", label: "Active transport" } ],
      items: [
        { id: "pt1", label: "Oxygen diffusing from the air sacs into the blood", category: "pas" },
        { id: "pt2", label: "Water entering a root hair cell by osmosis", category: "pas" },
        { id: "pt3", label: "Carbon dioxide diffusing out of a respiring cell", category: "pas" },
        { id: "pt4", label: "Mineral ions taken into a root hair cell against the concentration gradient", category: "act" },
        { id: "pt5", label: "Glucose absorbed from the small intestine into the blood", category: "act" },
        { id: "pt6", label: "Glucose reabsorbed from kidney filtrate back into the blood", category: "act" },
      ],
    },
    "hsb-s1-4": {
      title: "Osmosis and Diffusion Investigations",
      subtitle: "Arrange the steps of the potato osmosis investigation in order.",
      kind: "order",
      items: [
        { id: "os1", label: "Cut potato cylinders to the same length and diameter", order: 1 },
        { id: "os2", label: "Blot each cylinder dry and record its starting mass", order: 2 },
        { id: "os3", label: "Place one cylinder in distilled water and another in concentrated sugar solution", order: 3 },
        { id: "os4", label: "Leave them for the same set time, then blot and weigh each one again", order: 4 },
        { id: "os5", label: "Calculate the percentage change in mass and compare the cylinders", order: 5 },
      ],
    },
    "hsb-s1-5": {
      title: "Photosynthesis Process",
      subtitle: "Match each part of photosynthesis to its job.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "The green pigment that absorbs light energy", label: "Chlorophyll" },
        { id: "ph2", target: "The green parts of a leaf cell where the change takes place", label: "Chloroplasts" },
        { id: "ph3", target: "Taken in from the air through the stomata of the leaf", label: "Carbon dioxide" },
        { id: "ph4", target: "Taken up from the soil by the roots and carried to the leaf", label: "Water" },
        { id: "ph5", target: "The food the plant builds from the two raw materials", label: "Glucose" },
        { id: "ph6", target: "The gas set free into the air", label: "Oxygen" },
      ],
    },
    "hsb-s1-6": {
      title: "Starch Production Investigation",
      subtitle: "Arrange the steps of the starch test in order.",
      kind: "order",
      items: [
        { id: "st1", label: "Keep the potted plant in the dark for two days to destarch the leaves", order: 1 },
        { id: "st2", label: "Cover part of one leaf with foil and put the plant in bright light for several hours", order: 2 },
        { id: "st3", label: "Drop the picked leaf into boiling water to kill the tissue and soften it", order: 3 },
        { id: "st4", label: "Heat the leaf in alcohol in a hot water bath until the chlorophyll is removed", order: 4 },
        { id: "st5", label: "Wash the pale leaf in warm water, spread it on a white tile and add iodine solution", order: 5 },
        { id: "st6", label: "Read the result: blue-black where starch is present, brown-orange where it is absent", order: 6 },
      ],
    },
    "hsb-s1-7": {
      title: "Organism Dependence on Plants",
      subtitle: "Sort each example as the dependence of animals on plants or of plants on animals.",
      kind: "sort",
      categories: [ { id: "an", label: "Animals depend on plants" }, { id: "pl", label: "Plants depend on animals" } ],
      items: [
        { id: "dp1", label: "Food: eating leaves, fruits, seeds, roots and tubers", category: "an" },
        { id: "dp2", label: "Oxygen released into the air as green plants make their food", category: "an" },
        { id: "dp3", label: "Shelter, shade and nesting places in trees and hedges", category: "an" },
        { id: "dp4", label: "Medicines, timber, cotton and rubber obtained from plants", category: "an" },
        { id: "dp5", label: "Carbon dioxide breathed out by animals and used to make food", category: "pl" },
        { id: "dp6", label: "Pollination: insects, birds and bats carry pollen from flower to flower", category: "pl" },
        { id: "dp7", label: "Seed dispersal: animals carry fruits away or seeds cling to fur", category: "pl" },
        { id: "dp8", label: "Decay: decomposers return minerals from dead animals to the soil", category: "pl" },
      ],
    },
    "hsb-s1-8": {
      title: "Food Chains and Food Webs",
      subtitle: "Match each feeding term to its meaning.",
      kind: "match",
      pairs: [
        { id: "fc1", target: "An organism that makes its own food by photosynthesis", label: "Producer" },
        { id: "fc2", target: "A consumer that eats only plants", label: "Herbivore" },
        { id: "fc3", target: "A consumer that eats other animals", label: "Carnivore" },
        { id: "fc4", target: "A consumer that eats both plants and animals", label: "Omnivore" },
        { id: "fc5", target: "A diagram of all the feeding links in a habitat, with shared organisms joined together", label: "Food web" },
        { id: "fc6", target: "One line of organisms joined by arrows showing where the energy goes", label: "Food chain" },
      ],
    },
    "hsb-s1-9": {
      title: "Constructing Food Chains and Webs",
      subtitle: "Arrange the steps for building a food web from a list of what eats what.",
      kind: "order",
      items: [
        { id: "cw1", label: "Start with a named producer from the habitat, such as the red mangrove leaves", order: 1 },
        { id: "cw2", label: "Draw an arrow from the producer to every organism on the list that eats it", order: 2 },
        { id: "cw3", label: "Follow each organism to whatever eats it, keeping every arrow pointing the way the energy passes", order: 3 },
        { id: "cw4", label: "Draw the chains together as one food web wherever they share an organism", order: 4 },
        { id: "cw5", label: "Check that every chain starts with a producer and count the routes through the web", order: 5 },
      ],
    },
    "hsb-s1-10": {
      title: "Carbon Cycle and Global Warming",
      subtitle: "Sort each change as removing carbon dioxide from the air or returning it to the air.",
      kind: "sort",
      categories: [ { id: "rem", label: "Removes carbon dioxide from the air" }, { id: "ret", label: "Returns carbon dioxide to the air" } ],
      items: [
        { id: "cc1", label: "Photosynthesis in green plants", category: "rem" },
        { id: "cc2", label: "Carbon dioxide dissolving in the water of the sea", category: "rem" },
        { id: "cc3", label: "Respiration of plants and animals", category: "ret" },
        { id: "cc4", label: "Decomposition of dead remains by bacteria and fungi", category: "ret" },
        { id: "cc5", label: "Burning coal, crude oil and natural gas", category: "ret" },
        { id: "cc6", label: "Burning wood", category: "ret" },
      ],
    },
    "hsb-s2-1": {
      title: "Nutritional Data Representation",
      subtitle: "Match each term for reading a food label to what it tells you.",
      kind: "match",
      pairs: [
        { id: "nd1", target: "The column that gives the same quantity of every food, so two foods can be compared fairly", label: "Per 100 g" },
        { id: "nd2", target: "The column that gives the amount a person actually eats", label: "Per serving" },
        { id: "nd3", target: "The energy unit on the label; one gram of fat releases about 38 of these", label: "Kilojoules" },
        { id: "nd4", target: "A chart of bars whose heights show the amount of each nutrient", label: "Bar chart" },
        { id: "nd5", target: "A chart in which 360 degrees is shared out in proportion to the amounts", label: "Pie chart" },
        { id: "nd6", target: "The panel on the packet listing energy, protein, carbohydrate, fat, fibre and sodium", label: "Nutritional information" },
      ],
    },
    "hsb-s2-2": {
      title: "Respiratory Health and Data Analysis",
      subtitle: "Sort each factor as damaging the respiratory system or protecting it.",
      kind: "sort",
      categories: [ { id: "dmg", label: "Damages the respiratory system" }, { id: "pro", label: "Protects the respiratory system" } ],
      items: [
        { id: "rh1", label: "Tar settling on the lining of the airways", category: "dmg" },
        { id: "rh2", label: "Carbon monoxide binding to haemoglobin", category: "dmg" },
        { id: "rh3", label: "Dust and smoke from open fires", category: "dmg" },
        { id: "rh4", label: "Not smoking and avoiding second-hand smoke", category: "pro" },
        { id: "rh5", label: "Keeping the air clean", category: "pro" },
        { id: "rh6", label: "Keeping away from the things that trigger an asthma attack", category: "pro" },
      ],
    },
    "hsb-s2-3": {
      title: "Blood Groups and Clotting",
      subtitle: "Arrange the steps of clotting in order, from a damaged vessel to a sealed wound.",
      kind: "order",
      items: [
        { id: "bc1", label: "A blood vessel is damaged and the platelets gather at the wound", order: 1 },
        { id: "bc2", label: "The platelets release thromboplastin (thrombokinase)", order: 2 },
        { id: "bc3", label: "With calcium, thromboplastin converts prothrombin into thrombin", order: 3 },
        { id: "bc4", label: "Thrombin converts soluble fibrinogen into insoluble fibrin threads", order: 4 },
        { id: "bc5", label: "Fibrin threads trap red blood cells and form a clot that seals the wound", order: 5 },
      ],
    },
    "hsb-s2-4": {
      title: "Heart Diseases and Lymphatic System",
      subtitle: "Match each term for heart disease or the lymphatic system to what it means.",
      kind: "match",
      pairs: [
        { id: "hd1", target: "The arteries that run over the surface of the heart and supply the heart muscle with blood", label: "Coronary arteries" },
        { id: "hd2", target: "Chest pain that comes on when the heart muscle cannot get enough oxygen during exertion", label: "Angina" },
        { id: "hd3", target: "What happens when a coronary artery is completely blocked and part of the heart muscle dies", label: "Heart attack" },
        { id: "hd4", target: "The fluid that has drained from the tissues into lymph vessels", label: "Lymph" },
        { id: "hd5", target: "Small swellings along the lymph vessels that filter the lymph and contain lymphocytes", label: "Lymph nodes" },
        { id: "hd6", target: "The lymph vessels inside the villi that carry fats from the small intestine back to the blood", label: "Lacteals" },
      ],
    },
    "hsb-s2-5": {
      title: "Skeletal System Adverse Factors",
      subtitle: "Sort each item as harming the skeletal system or keeping it healthy.",
      kind: "sort",
      categories: [ { id: "harm", label: "Harms the skeletal system" }, { id: "keep", label: "Keeps the skeleton healthy" } ],
      items: [
        { id: "sf1", label: "A diet short of calcium and vitamin D", category: "harm" },
        { id: "sf2", label: "A lack of weight-bearing exercise", category: "harm" },
        { id: "sf3", label: "Poor posture and carrying heavy loads", category: "harm" },
        { id: "sf4", label: "Eating enough calcium and vitamin D", category: "keep" },
        { id: "sf5", label: "Regular weight-bearing exercise", category: "keep" },
        { id: "sf6", label: "Good posture and safety in sport", category: "keep" },
      ],
    },
    "hsb-s2-6": {
      title: "Nervous System Fundamentals",
      subtitle: "Arrange the path of a nerve impulse in order, from the dendrites of one neurone to the next.",
      kind: "order",
      items: [
        { id: "nv1", label: "The dendrites receive the impulse and pass it to the cell body", order: 1 },
        { id: "nv2", label: "The impulse travels along the axon, insulated by the myelin sheath", order: 2 },
        { id: "nv3", label: "The end of the axon releases chemicals into the synapse", order: 3 },
        { id: "nv4", label: "The chemicals spread across the gap and are picked up by the dendrites of the next neurone", order: 4 },
        { id: "nv5", label: "A new impulse starts in the next neurone", order: 5 },
      ],
    },
    "hsb-s2-7": {
      title: "Reflex and Voluntary Actions",
      subtitle: "Arrange the steps of a reflex arc in order, from the stimulus to the response.",
      kind: "order",
      items: [
        { id: "rv1", label: "A receptor detects the stimulus and turns it into an impulse", order: 1 },
        { id: "rv2", label: "A sensory neurone carries the impulse to the spinal cord", order: 2 },
        { id: "rv3", label: "A relay neurone passes the impulse on inside the spinal cord", order: 3 },
        { id: "rv4", label: "A motor neurone carries the impulse out to the effector", order: 4 },
        { id: "rv5", label: "The effector (a muscle or a gland) responds", order: 5 },
      ],
    },
    "hsb-s2-8": {
      title: "Reproduction Types and Systems",
      subtitle: "Sort each example as asexual reproduction or sexual reproduction.",
      kind: "sort",
      categories: [ { id: "asex", label: "Asexual reproduction" }, { id: "sex", label: "Sexual reproduction" } ],
      items: [
        { id: "rt1", label: "Binary fission in Amoeba", category: "asex" },
        { id: "rt2", label: "Budding in Hydra", category: "asex" },
        { id: "rt3", label: "Spore formation in ferns", category: "asex" },
        { id: "rt4", label: "Cuttings and tubers in plants", category: "asex" },
        { id: "rt5", label: "Sperm and egg fusing at fertilisation", category: "sex" },
        { id: "rt6", label: "Two parents producing offspring that vary", category: "sex" },
        { id: "rt7", label: "A zygote formed from two gametes", category: "sex" },
        { id: "rt8", label: "Offspring that are clones of the parent", category: "asex" },
      ],
    },
    "hsb-s4-1": {
      title: "Respiratory Diseases",
      subtitle: "Sort each disease of the respiratory tract as bacterial, viral or not infectious.",
      kind: "sort",
      categories: [ { id: "bac", label: "Bacterial" }, { id: "vir", label: "Viral" }, { id: "non", label: "Not infectious" } ],
      items: [
        { id: "rd1", label: "Tuberculosis", category: "bac" },
        { id: "rd2", label: "Whooping cough", category: "bac" },
        { id: "rd3", label: "Common cold", category: "vir" },
        { id: "rd4", label: "Influenza", category: "vir" },
        { id: "rd5", label: "Asthma", category: "non" },
        { id: "rd6", label: "Emphysema", category: "non" },
      ],
    },
    "hsb-s4-2": {
      title: "Sexually Transmitted Infections",
      subtitle: "Match each infection to its main warning sign.",
      kind: "match",
      pairs: [
        { id: "sti1", target: "Discharge from the genitals and pain on passing urine", label: "Gonorrhoea" },
        { id: "sti2", target: "A painless sore that later becomes a rash", label: "Syphilis" },
        { id: "sti3", target: "Painful blisters that keep coming back", label: "Genital herpes" },
        { id: "sti4", target: "Often gives no warning signs at all", label: "Chlamydia" },
        { id: "sti5", target: "Weakens the body's defences", label: "HIV" },
        { id: "sti6", target: "A protozoan infection with a discharge and itching", label: "Trichomoniasis" },
      ],
    },
    "hsb-s4-3": {
      title: "STIs and Pregnancy",
      subtitle: "Arrange the steps of antenatal screening and treatment in order, from the first visit to a baby born without the infection.",
      kind: "order",
      items: [
        { id: "ap1", label: "The mother has a screening test at her first antenatal visit", order: 1 },
        { id: "ap2", label: "An infection is found", order: 2 },
        { id: "ap3", label: "She is treated with the right medicine", order: 3 },
        { id: "ap4", label: "The infection is cleared before the baby is born", order: 4 },
        { id: "ap5", label: "The baby is born without the infection", order: 5 },
      ],
    },
    "hsb-s4-4": {
      title: "Disease Impact on Population",
      subtitle: "Match each measure of a disease's impact on a population to what it means.",
      kind: "match",
      pairs: [
        { id: "dip1", target: "The deaths a disease causes", label: "Mortality" },
        { id: "dip2", target: "The illness a disease causes", label: "Morbidity" },
        { id: "dip3", target: "The average number of years a person is expected to live", label: "Life expectancy" },
        { id: "dip4", target: "A sudden rise in cases of a disease in one area", label: "Epidemic" },
        { id: "dip5", target: "The spread of a disease across many countries or the whole world", label: "Pandemic" },
        { id: "dip6", target: "The number of babies who die before their first birthday for every 1,000 born", label: "Infant mortality" },
      ],
    },
    "hsb-s4-5": {
      title: "Vector Control Methods",
      subtitle: "Sort each control measure by the group it belongs to.",
      kind: "sort",
      categories: [ { id: "env", label: "Remove breeding places" }, { id: "chem", label: "Chemical" }, { id: "bio", label: "Biological" } ],
      items: [
        { id: "vc1", label: "Drain or fill stagnant water", category: "env" },
        { id: "vc2", label: "Cover water containers", category: "env" },
        { id: "vc3", label: "Clear away refuse and cut back overgrown grass", category: "env" },
        { id: "vc4", label: "Spray insecticide on the walls of a house", category: "chem" },
        { id: "vc5", label: "Add larvicide to water", category: "chem" },
        { id: "vc6", label: "Place fish that eat mosquito larvae in a pond", category: "bio" },
      ],
    },
    "hsb-s4-6": {
      title: "Antibiotics and Antifungal Agents",
      subtitle: "Match each medicine or situation to what it does.",
      kind: "match",
      pairs: [
        { id: "afa1", target: "Kills bacteria or stops them multiplying", label: "Penicillin" },
        { id: "afa2", target: "Treats a fungal skin infection such as athlete's foot", label: "Clotrimazole" },
        { id: "afa3", target: "No effect, because colds are caused by viruses", label: "An antibiotic given for a cold" },
        { id: "afa4", target: "Bacteria become resistant and the medicine stops working", label: "Taking an antibiotic too often" },
        { id: "afa5", target: "Treated with an antifungal agent", label: "Athlete's foot" },
      ],
    },
    "hsb-s5-1": {
      title: "Pollution Control Methods",
      subtitle: "Sort each control measure by the group it belongs to.",
      kind: "sort",
      categories: [ { id: "src", label: "At source" }, { id: "trt", label: "Treat before release" }, { id: "law", label: "Laws and individual action" } ],
      items: [
        { id: "pcm1", label: "Use solar and wind power", category: "src" },
        { id: "pcm2", label: "Travel by public transport", category: "src" },
        { id: "pcm3", label: "Fit scrubbers in factory chimneys", category: "trt" },
        { id: "pcm4", label: "Fit catalytic converters on vehicles", category: "trt" },
        { id: "pcm5", label: "Laws that limit emissions", category: "law" },
        { id: "pcm6", label: "Plant trees to replace felled forest", category: "law" },
      ],
    },
    "hsb-s5-2": {
      title: "Domestic Water Purification",
      subtitle: "Match each purification method to what you do.",
      kind: "match",
      pairs: [
        { id: "dwp1", target: "Bring the water to a rolling boil and let it cool", label: "Boiling" },
        { id: "dwp2", target: "Add the correct amount of chlorine", label: "Chlorination" },
        { id: "dwp3", target: "Pour the water through a clean cloth or a ceramic filter", label: "Filtration" },
        { id: "dwp4", target: "Leave a clear bottle of water in strong sunlight for several hours", label: "Solar disinfection" },
        { id: "dwp5", target: "Keep the water in a clean covered container and pour it out", label: "Safe storage" },
      ],
    },
    "hsb-s5-3": {
      title: "Water Testing for Bacteria",
      subtitle: "Arrange the steps of the membrane filter test in order.",
      kind: "order",
      items: [
        { id: "wtb1", label: "Collect the sample in a sterile bottle", order: 1 },
        { id: "wtb2", label: "Pass 100 mL of the water through a sterile filter", order: 2 },
        { id: "wtb3", label: "Place the filter on a plate of nutrient agar", order: 3 },
        { id: "wtb4", label: "Incubate the plate at 35 to 37 degrees Celsius for 24 hours", order: 4 },
        { id: "wtb5", label: "Count the colonies", order: 5 },
      ],
    },
    "hsb-s5-4": {
      title: "Large-Scale Water Purification",
      subtitle: "Arrange the steps of a water treatment works in order.",
      kind: "order",
      items: [
        { id: "lsw1", label: "Screening removes sticks and debris", order: 1 },
        { id: "lsw2", label: "Coagulation - alum makes the particles clump together", order: 2 },
        { id: "lsw3", label: "Sedimentation - the clumps settle in settling tanks", order: 3 },
        { id: "lsw4", label: "Filtration through beds of sand and gravel", order: 4 },
        { id: "lsw5", label: "Disinfection - chlorine kills the germs", order: 5 },
        { id: "lsw6", label: "Storage and distribution in pipes to homes and businesses", order: 6 },
      ],
    },
    "hsb-s5-5": {
      title: "Domestic Refuse Disposal",
      subtitle: "Sort each item of household refuse into the right disposal group.",
      kind: "sort",
      categories: [ { id: "rec", label: "Recycle" }, { id: "comp", label: "Compost" }, { id: "disp", label: "Dispose of safely" } ],
      items: [
        { id: "drd1", label: "Glass jars and bottles", category: "rec" },
        { id: "drd2", label: "Aluminium cans", category: "rec" },
        { id: "drd3", label: "Banana skins and vegetable peelings", category: "comp" },
        { id: "drd4", label: "Grass cuttings and leaves", category: "comp" },
        { id: "drd5", label: "Disposable nappies", category: "disp" },
        { id: "drd6", label: "Broken ceramic plates", category: "disp" },
      ],
    },
    "hsb-s5-6": {
      title: "Landfills: Types and Operations",
      subtitle: "Match each landfill type and term to what it means.",
      kind: "match",
      pairs: [
        { id: "lto1", target: "Lined base, with waste spread and covered with soil each day", label: "Sanitary landfill" },
        { id: "lto2", target: "Uncovered heap with no liner and no control", label: "Open dump" },
        { id: "lto3", target: "Takes only rubble and construction waste", label: "Inert landfill" },
        { id: "lto4", target: "Liquid that drains from waste and must be collected", label: "Leachate" },
        { id: "lto5", target: "Gas produced as waste decomposes", label: "Methane" },
      ],
    },
    "hsb-s5-7": {
      title: "Impact of Solid Waste",
      subtitle: "Match each waste problem to what it leads to.",
      kind: "match",
      pairs: [
        { id: "isw1", target: "Streets flood after heavy rain", label: "Refuse dumped in drains" },
        { id: "isw2", target: "Breeding places for mosquitoes", label: "Rainwater in discarded tyres" },
        { id: "isw3", target: "Leptospirosis", label: "Rats around uncovered refuse" },
        { id: "isw4", target: "Harmful smoke and breathing problems", label: "Burning plastic" },
        { id: "isw5", target: "Contaminated wells", label: "Leachate seeping into groundwater" },
      ],
    },
    "hsb-s5-8": {
      title: "Controlling Solid Waste Volume",
      subtitle: "Sort each action into Reduce, Reuse or Recycle.",
      kind: "sort",
      categories: [ { id: "red", label: "Reduce" }, { id: "reu", label: "Reuse" }, { id: "rec", label: "Recycle" } ],
      items: [
        { id: "csw1", label: "Buy only what is needed", category: "red" },
        { id: "csw2", label: "Refuse single-use plastic bags and straws", category: "red" },
        { id: "csw3", label: "Choose products with less packaging", category: "red" },
        { id: "csw4", label: "Refill a water bottle", category: "reu" },
        { id: "csw5", label: "Donate old clothes", category: "reu" },
        { id: "csw6", label: "Send glass jars to be made into new jars", category: "rec" },
      ],
    },
    "hsb-s5-9": {
      title: "Impact of Environmental Issues on Humans",
      subtitle: "Match each environmental problem to the harm it does to people.",
      kind: "match",
      pairs: [
        { id: "eih1", target: "Asthma and other lung disease", label: "Air pollution" },
        { id: "eih2", target: "Cholera and typhoid", label: "Sewage in drinking water" },
        { id: "eih3", target: "Drowning and loss of homes", label: "Flooding after heavy rain" },
        { id: "eih4", target: "Crop failure and food shortage", label: "A long drought" },
        { id: "eih5", target: "Dead fish and lost fishing income", label: "An oil spill off the coast" },
      ],
    },
    "hsb-s5-10": {
      title: "Environmental Data Representation",
      subtitle: "Match each way of showing data to what it is used for.",
      kind: "match",
      pairs: [
        { id: "edr1", target: "Compare amounts in different categories", label: "Bar chart" },
        { id: "edr2", target: "Show a trend over time", label: "Line graph" },
        { id: "edr3", target: "Show the share of each part of a whole", label: "Pie chart" },
        { id: "edr4", target: "Show counts with repeated symbols", label: "Pictogram" },
        { id: "edr5", target: "Show whether two measurements are related", label: "Scatter graph" },
      ],
    },
  },

  // ---------------------------------------------------------------- SPANISH
  spanish: {
    "spa-l1-1": {
      title: "Greetings",
      subtitle: "Match each Spanish greeting to its English meaning.",
      kind: "match",
      pairs: [
        { id: "sp1", target: "Hello", label: "Hola" },
        { id: "sp2", target: "Good morning", label: "Buenos días" },
        { id: "sp3", target: "Good night", label: "Buenas noches" },
        { id: "sp4", target: "My name is...", label: "Me llamo..." },
      ],
    },
    "spa-l1-2": {
      title: "House and School Vocabulary",
      subtitle: "Match each Spanish word to its English meaning.",
      kind: "match",
      pairs: [
        { id: "spa1", target: "La casa", label: "House (the)" },
        { id: "spa2", target: "La escuela", label: "School (the)" },
        { id: "spa3", target: "La tienda", label: "Shop (the)" },
        { id: "spa4", target: "La comida", label: "Food (the)" },
      ],
    },
    "spa-l2-1": {
      title: "Articles and Gender",
      subtitle: "Sort each noun by the article it takes.",
      kind: "sort",
      categories: [ { id: "el", label: "el (masculine)" }, { id: "la", label: "la (feminine)" } ],
      items: [
        { id: "a1", label: "chico", category: "el" },
        { id: "a2", label: "libro", category: "el" },
        { id: "a3", label: "zapato", category: "el" },
        { id: "a4", label: "chica", category: "la" },
        { id: "a5", label: "casa", category: "la" },
      ],
    },
    "spa-l2-2": {
      title: "Verb Tenses",
      subtitle: "Match each verb form to its tense.",
      kind: "match",
      pairs: [
        { id: "vt1", target: "Present tense", label: "hablo (I speak)" },
        { id: "vt2", target: "Past tense", label: "hablé (I spoke)" },
        { id: "vt3", target: "Future tense", label: "hablaré (I will speak)" },
        { id: "vt4", target: "Present — he/she", label: "habla" },
      ],
    },
    "spa-l3-1": {
      title: "Build the Passage",
      subtitle: "Arrange these sentences into a logical passage.",
      kind: "order",
      items: [
        { id: "p1", label: "Me llamo María.", order: 1 },
        { id: "p2", label: "Soy de Trinidad.", order: 2 },
        { id: "p3", label: "Tengo dieciséis años.", order: 3 },
        { id: "p4", label: "Vivo en Puerto España.", order: 4 },
      ],
    },
    "spa-l3-2": {
      title: "Public Signs",
      subtitle: "Match each Spanish sign to its meaning.",
      kind: "match",
      pairs: [
        { id: "sg1", target: "Entrance", label: "Entrada" },
        { id: "sg2", target: "Exit", label: "Salida" },
        { id: "sg3", target: "Open", label: "Abierto" },
        { id: "sg4", target: "Closed", label: "Cerrado" },
      ],
    },
    "spa-l4-1": {
      title: "Build the Email",
      subtitle: "Arrange the phrases to build a short email.",
      kind: "order",
      items: [
        { id: "e1", label: "Querido amigo,", order: 1 },
        { id: "e2", label: "Espero que estés bien.", order: 2 },
        { id: "e3", label: "Te escribo para invitarte a mi fiesta.", order: 3 },
        { id: "e4", label: "Un abrazo,", order: 4 },
      ],
    },
    "spa-l4-2": {
      title: "Write a Narrative",
      subtitle: "Arrange the sentences to create a short narrative.",
      kind: "order",
      items: [
        { id: "n1", label: "Ayer fui al mercado.", order: 1 },
        { id: "n2", label: "Compré frutas y verduras.", order: 2 },
        { id: "n3", label: "Después volví a casa.", order: 3 },
        { id: "n4", label: "Hice una ensalada deliciosa.", order: 4 },
      ],
    },
    "spa-l5-1": {
      title: "Role-Play Phrases",
      subtitle: "Match each phrase to its role-play context.",
      kind: "match",
      pairs: [
        { id: "r1", target: "At the doctor's", label: "Me duele la cabeza." },
        { id: "r2", target: "In a shop", label: "¿Cuánto cuesta?" },
        { id: "r3", target: "At a restaurant", label: "La cuenta, por favor." },
        { id: "r4", target: "Asking directions", label: "¿Dónde está el banco?" },
      ],
    },
    "spa-l5-2": {
      title: "Pronunciation",
      subtitle: "Match each Spanish word to its sound.",
      kind: "match",
      pairs: [
        { id: "pr1", target: "/ˈxwese/", label: "jueves" },
        { id: "pr2", target: "/ˈβeɾðe/", label: "verde" },
        { id: "pr3", target: "/ˈkaʝe/", label: "calle" },
        { id: "pr4", target: "/ˈpex/", label: "peje" },
      ],
    },
    "spa-l6-1": {
      title: "Festivals",
      subtitle: "Match each festival to its description.",
      kind: "match",
      pairs: [
        { id: "f1", target: "Carnival — costumes and street parades", label: "Carnaval" },
        { id: "f2", target: "A colourful celebration of culture", label: "Fiesta" },
        { id: "f3", target: "Independence celebration", label: "Día de la Independencia" },
      ],
    },
    "spa-l6-2": {
      title: "Notable Figures",
      subtitle: "Match each figure to their contribution.",
      kind: "match",
      pairs: [
        { id: "nf1", target: "A famous novelist, author of Don Quixote", label: "Cervantes" },
        { id: "nf2", target: "A celebrated painter from Spain", label: "Picasso" },
        { id: "nf3", target: "A renowned Latin American singer", label: "Celia Cruz" },
      ],
    },
  },
  // ---------------------------------------------------------------- FRENCH
  // Per-lesson lab sets for all 18 French lessons (fre-l1-1 … fre-l6-3).
  // Every set uses the vocabulary and structures of THAT lesson's own
  // content in content/french/modules.json, so a French lesson's Play tab
  // can never fall through to another subject's deck.
  french: {
    "fre-l1-1": {
      title: "Family Members and Relationships",
      subtitle: "Drag each French family word onto its English meaning.",
      kind: "match",
      pairs: [
        { id: "p1", target: "father", label: "le père" },
        { id: "p2", target: "mother", label: "la mère" },
        { id: "p3", target: "brother", label: "le frère" },
        { id: "p4", target: "sister", label: "la sœur" },
        { id: "p5", target: "grandparents", label: "les grands-parents" },
        { id: "p6", target: "uncle", label: "l'oncle" },
        { id: "p7", target: "aunt", label: "la tante" },
        { id: "p8", target: "godfather", label: "mon parrain" },
      ],
    },
    "fre-l1-2": {
      title: "Describing People: Appearance and Character",
      subtitle: "Sort each adjective by what it describes.",
      kind: "sort",
      categories: [ { id: "appearance", label: "L'apparence physique" }, { id: "character", label: "Le caractère" } ],
      items: [
        { id: "i1", label: "grand", category: "appearance" },
        { id: "i2", label: "mince", category: "appearance" },
        { id: "i3", label: "brun", category: "appearance" },
        { id: "i4", label: "blond", category: "appearance" },
        { id: "i5", label: "drôle", category: "character" },
        { id: "i6", label: "gentil", category: "character" },
        { id: "i7", label: "paresseux", category: "character" },
        { id: "i8", label: "généreux", category: "character" },
        { id: "i9", label: "sérieux", category: "character" },
      ],
    },
    "fre-l1-3": {
      title: "My Home and Neighbourhood",
      subtitle: "Sort each word into rooms of the home and furniture.",
      kind: "sort",
      categories: [ { id: "room", label: "Une pièce de la maison" }, { id: "furniture", label: "Un meuble" } ],
      items: [
        { id: "i1", label: "la chambre", category: "room" },
        { id: "i2", label: "la cuisine", category: "room" },
        { id: "i3", label: "la salle de bains", category: "room" },
        { id: "i4", label: "le salon", category: "room" },
        { id: "i5", label: "le lit", category: "furniture" },
        { id: "i6", label: "l'armoire", category: "furniture" },
        { id: "i7", label: "le canapé", category: "furniture" },
        { id: "i8", label: "la chaise", category: "furniture" },
        { id: "i9", label: "le réfrigérateur", category: "furniture" },
      ],
    },
    "fre-l2-1": {
      title: "School Life, Subjects and Timetable",
      subtitle: "Drag each French time from the timetable onto the clock time it means.",
      kind: "match",
      pairs: [
        { id: "p1", target: "10.00", label: "dix heures" },
        { id: "p2", target: "10.15", label: "dix heures et quart" },
        { id: "p3", target: "10.30", label: "dix heures et demie" },
        { id: "p4", target: "14.00", label: "quatorze heures" },
        { id: "p5", target: "15.45", label: "quinze heures quarante-cinq" },
      ],
    },
    "fre-l2-2": {
      title: "Careers, Jobs and the World of Work",
      subtitle: "Sort each feminine job title by the ending it takes.",
      kind: "sort",
      categories: [ { id: "add-e", label: "Ajoute -e" }, { id: "euse", label: "Termine en -euse" }, { id: "iere", label: "Termine en -ière ou -trice" } ],
      items: [
        { id: "i1", label: "une professeure", category: "add-e" },
        { id: "i2", label: "une avocate", category: "add-e" },
        { id: "i3", label: "une ingénieure", category: "add-e" },
        { id: "i4", label: "une serveuse", category: "euse" },
        { id: "i5", label: "une vendeuse", category: "euse" },
        { id: "i6", label: "une infirmière", category: "iere" },
        { id: "i7", label: "une institutrice", category: "iere" },
      ],
    },
    "fre-l2-3": {
      title: "Future Plans and Ambitions",
      subtitle: "Drag each future form onto the infinitive it comes from.",
      kind: "match",
      pairs: [
        { id: "p1", target: "être", label: "je serai" },
        { id: "p2", target: "avoir", label: "j'aurai" },
        { id: "p3", target: "aller", label: "j'irai" },
        { id: "p4", target: "faire", label: "je ferai" },
        { id: "p5", target: "pouvoir", label: "je pourrai" },
        { id: "p6", target: "venir", label: "je viendrai" },
      ],
    },
    "fre-l3-1": {
      title: "Sports and Games",
      subtitle: "Sort each sport or game by the verb it takes.",
      kind: "sort",
      categories: [ { id: "jouer", label: "jouer à" }, { id: "faire", label: "faire de" } ],
      items: [
        { id: "i1", label: "le football", category: "jouer" },
        { id: "i2", label: "le cricket", category: "jouer" },
        { id: "i3", label: "le basket-ball", category: "jouer" },
        { id: "i4", label: "le tennis", category: "jouer" },
        { id: "i5", label: "la natation", category: "faire" },
        { id: "i6", label: "le cyclisme", category: "faire" },
        { id: "i7", label: "l'athlétisme", category: "faire" },
      ],
    },
    "fre-l3-2": {
      title: "Leisure Activities and Hobbies",
      subtitle: "Sort each verb by the auxiliary it takes in the perfect tense.",
      kind: "sort",
      categories: [ { id: "avoir", label: "Le passé composé avec avoir" }, { id: "etre", label: "Le passé composé avec être" } ],
      items: [
        { id: "i1", label: "regarder", category: "avoir" },
        { id: "i2", label: "jouer", category: "avoir" },
        { id: "i3", label: "écouter", category: "avoir" },
        { id: "i4", label: "lire", category: "avoir" },
        { id: "i5", label: "aller", category: "etre" },
        { id: "i6", label: "venir", category: "etre" },
        { id: "i7", label: "partir", category: "etre" },
        { id: "i8", label: "rester", category: "etre" },
      ],
    },
    "fre-l3-3": {
      title: "Healthy Living, Food and Exercise",
      subtitle: "Sort each food or drink by how often it should appear in your diet.",
      kind: "sort",
      categories: [ { id: "often", label: "À manger souvent" }, { id: "limit", label: "À limiter" } ],
      items: [
        { id: "i1", label: "les fruits", category: "often" },
        { id: "i2", label: "les légumes", category: "often" },
        { id: "i3", label: "le poisson", category: "often" },
        { id: "i4", label: "le riz", category: "often" },
        { id: "i5", label: "le pain", category: "often" },
        { id: "i6", label: "l'eau", category: "often" },
        { id: "i7", label: "les boissons sucrées", category: "limit" },
        { id: "i8", label: "trop de sucre", category: "limit" },
        { id: "i9", label: "des frites", category: "limit" },
      ],
    },
    "fre-l4-1": {
      title: "My Daily Routine and Telling the Time",
      subtitle: "Drag the sentences into the order the school day happens.",
      kind: "order",
      items: [
        { id: "o1", label: "D'abord je me lève à six heures et demie", order: 1 },
        { id: "o2", label: "Ensuite je prends mon petit déjeuner", order: 2 },
        { id: "o3", label: "Puis je vais au lycée en bus", order: 3 },
        { id: "o4", label: "L'après-midi je fais mes devoirs", order: 4 },
        { id: "o5", label: "et enfin je me couche vers dix heures", order: 5 },
      ],
    },
    "fre-l4-2": {
      title: "Household Chores and Helping at Home",
      subtitle: "Drag each chore onto what it means in English.",
      kind: "match",
      pairs: [
        { id: "p1", target: "to make the bed", label: "faire le lit" },
        { id: "p2", target: "to wash up", label: "faire la vaisselle" },
        { id: "p3", target: "to do the washing", label: "faire la lessive" },
        { id: "p4", target: "to vacuum", label: "passer l'aspirateur" },
        { id: "p5", target: "to tidy my room", label: "ranger ma chambre" },
        { id: "p6", target: "to take out the rubbish", label: "sortir les poubelles" },
        { id: "p7", target: "to lay the table", label: "mettre la table" },
        { id: "p8", target: "to cook dinner", label: "préparer le dîner" },
      ],
    },
    "fre-l4-3": {
      title: "Weekends, Holidays and Special Days",
      subtitle: "Sort each sentence by the tense it uses.",
      kind: "sort",
      categories: [ { id: "present", label: "Le présent" }, { id: "past", label: "Le passé (passé composé et imparfait)" } ],
      items: [
        { id: "i1", label: "je fais les courses", category: "present" },
        { id: "i2", label: "ma famille va à l'église", category: "present" },
        { id: "i3", label: "nous déjeunons ensemble", category: "present" },
        { id: "i4", label: "je suis allé(e) en Guadeloupe", category: "past" },
        { id: "i5", label: "nous avons pris l'avion", category: "past" },
        { id: "i6", label: "il faisait très beau", category: "past" },
        { id: "i7", label: "c'était magnifique", category: "past" },
      ],
    },
    "fre-l5-1": {
      title: "Shops, Prices and Quantities",
      subtitle: "Drag each French number onto the figure it means — mind the seventies and nineties.",
      kind: "match",
      pairs: [
        { id: "p1", target: "70", label: "soixante-dix" },
        { id: "p2", target: "71", label: "soixante et onze" },
        { id: "p3", target: "80", label: "quatre-vingts" },
        { id: "p4", target: "90", label: "quatre-vingt-dix" },
        { id: "p5", target: "91", label: "quatre-vingt-onze" },
      ],
    },
    "fre-l5-2": {
      title: "Clothes, Sizes and Colours",
      subtitle: "Sort each item by where you wear it.",
      kind: "sort",
      categories: [ { id: "body", label: "Sur le corps" }, { id: "feet", label: "Aux pieds" } ],
      items: [
        { id: "i1", label: "la chemise", category: "body" },
        { id: "i2", label: "la robe", category: "body" },
        { id: "i3", label: "la jupe", category: "body" },
        { id: "i4", label: "le pantalon", category: "body" },
        { id: "i5", label: "le maillot de bain", category: "body" },
        { id: "i6", label: "la casquette", category: "body" },
        { id: "i7", label: "les chaussures", category: "feet" },
        { id: "i8", label: "les sandales", category: "feet" },
      ],
    },
    "fre-l5-3": {
      title: "Food Shopping, Meals and the Market",
      subtitle: "Sort each word into meals, dishes and drinks.",
      kind: "sort",
      categories: [ { id: "meal", label: "Le repas" }, { id: "dish", label: "Le plat" }, { id: "drink", label: "La boisson" } ],
      items: [
        { id: "i1", label: "le petit déjeuner", category: "meal" },
        { id: "i2", label: "le déjeuner", category: "meal" },
        { id: "i3", label: "le goûter", category: "meal" },
        { id: "i4", label: "le dîner", category: "meal" },
        { id: "i5", label: "le poulet rôti", category: "dish" },
        { id: "i6", label: "le poisson frit", category: "dish" },
        { id: "i7", label: "le riz et les haricots", category: "dish" },
        { id: "i8", label: "le jus de fruits", category: "drink" },
        { id: "i9", label: "l'eau minérale", category: "drink" },
        { id: "i10", label: "la boisson gazeuse", category: "drink" },
      ],
    },
    "fre-l6-1": {
      title: "Transport and Making Travel Arrangements",
      subtitle: "Sort each means of transport by the preposition French uses (en or à).",
      kind: "sort",
      categories: [ { id: "en", label: "en + le moyen de transport" }, { id: "a", label: "à + le moyen de transport" } ],
      items: [
        { id: "i1", label: "bus", category: "en" },
        { id: "i2", label: "train", category: "en" },
        { id: "i3", label: "avion", category: "en" },
        { id: "i4", label: "voiture", category: "en" },
        { id: "i5", label: "bateau", category: "en" },
        { id: "i6", label: "vélo", category: "a" },
        { id: "i7", label: "moto", category: "a" },
      ],
    },
    "fre-l6-2": {
      title: "Holidays, Weather and Travelling Abroad",
      subtitle: "Drag the account of the holiday into the order the events happened.",
      kind: "order",
      items: [
        { id: "o1", label: "D'abord nous avons visité la ville", order: 1 },
        { id: "o2", label: "ensuite nous avons fait une excursion en bateau", order: 2 },
        { id: "o3", label: "le lendemain nous avons goûté la cuisine locale", order: 3 },
        { id: "o4", label: "finalement nous avons acheté des souvenirs", order: 4 },
      ],
    },
    "fre-l6-3": {
      title: "The Francophone World: Countries, Culture and Festivals",
      subtitle: "Sort each francophone country or region by where it is.",
      kind: "sort",
      categories: [ { id: "caribbean", label: "La Caraïbe" }, { id: "europe", label: "L'Europe" }, { id: "africa", label: "L'Afrique" }, { id: "north-america", label: "L'Amérique du Nord" } ],
      items: [
        { id: "i1", label: "la Guadeloupe", category: "caribbean" },
        { id: "i2", label: "la Martinique", category: "caribbean" },
        { id: "i3", label: "la Guyane", category: "caribbean" },
        { id: "i4", label: "Haïti", category: "caribbean" },
        { id: "i5", label: "la France", category: "europe" },
        { id: "i6", label: "la Belgique", category: "europe" },
        { id: "i7", label: "la Suisse", category: "europe" },
        { id: "i8", label: "le Sénégal", category: "africa" },
        { id: "i9", label: "la Côte d'Ivoire", category: "africa" },
        { id: "i10", label: "le Canada", category: "north-america" },
        { id: "i11", label: "le Québec", category: "north-america" },
      ],
    },
  },
  // ------------------------------------------------------------------ ENGLISH B
  "english-b": {
    // The Three Genres — match each kind of writing to its feature.
    "eb-l1-1": {
    title: "The Three Genres of Literature",
    subtitle: "Match each kind of writing to its key feature.",
    kind: "match",
    pairs: [
      { id: "g1", target: "Written in lines and stanzas, using imagery, rhythm and sound", label: "Poetry" },
      { id: "g2", target: "Written in sentences and paragraphs and told by a narrator", label: "Prose fiction" },
      { id: "g3", target: "Written to be performed, using dialogue and stage directions", label: "Drama" },
      { id: "g4", target: "Writing about real people, events and ideas", label: "Non-fiction prose" },
      { id: "g5", target: "A category of writing such as prose, poetry or drama", label: "Genre" },
    ],
    },
    // Literal or Inferential? — sort each question by the kind of reading it needs.
    "eb-l1-2": {
    title: "Literal or Inferential?",
    subtitle: "Sort each question into Literal (answered directly by the text) or Inferential (you must work it out).",
    kind: "sort",
    categories: [
      { id: "lit", label: "Literal" },
      { id: "inf", label: "Inferential" },
    ],
    items: [
      { id: "q1", label: "What colour was the gate?", category: "lit" },
      { id: "q2", label: "Where does the scene take place?", category: "lit" },
      { id: "q3", label: "How many brothers does the narrator have?", category: "lit" },
      { id: "q4", label: "How does the speaker feel about leaving?", category: "inf" },
      { id: "q5", label: "What is the writer's attitude to the crowd?", category: "inf" },
      { id: "q6", label: "Why does the character fall silent?", category: "inf" },
    ],
    },
    // Subject and Theme — match each subject to the theme it explores.
    "eb-l1-3": {
    title: "Subject and Theme",
    subtitle: "Match each subject to the theme it most naturally explores.",
    kind: "match",
    pairs: [
      { id: "t1", target: "A family rebuilding after a hurricane", label: "Resilience" },
      { id: "t2", target: "A boy leaving his village for the city", label: "Identity and belonging" },
      { id: "t3", target: "A community divided over a new road", label: "Conflict and change" },
      { id: "t4", target: "An old fisherman teaching his grandchild", label: "Tradition and inheritance" },
      { id: "t5", target: "The idea a text explores through its subject", label: "Theme" },
    ],
    },
    // Poetic Devices — match each quotation to the device it uses.
    "eb-l2-1": {
    title: "Poetic Devices",
    subtitle: "Match each quotation to the device it uses.",
    kind: "match",
    pairs: [
      { id: "d1", target: "Her voice was like gravel on a road", label: "Simile" },
      { id: "d2", target: "The classroom was a beehive", label: "Metaphor" },
      { id: "d3", target: "The mango tree stretched its arms across the yard", label: "Personification" },
      { id: "d4", target: "I have told you a million times", label: "Hyperbole" },
      { id: "d5", target: "A deafening silence", label: "Oxymoron" },
      { id: "d6", target: "crash, hiss, clatter", label: "Onomatopoeia" },
    ],
    },
    // Sound and Form — match each term to its definition.
    "eb-l2-2": {
    title: "Sound, Rhythm and Form",
    subtitle: "Match each term to its definition.",
    kind: "match",
    pairs: [
      { id: "s1", target: "A regular pattern of stressed and unstressed syllables", label: "Metre" },
      { id: "s2", target: "The pattern of end rhymes across a poem", label: "Rhyme scheme" },
      { id: "s3", target: "A sentence that runs past the end of a line", label: "Enjambment" },
      { id: "s4", target: "A line repeated at intervals, often at the end of stanzas", label: "Refrain" },
      { id: "s5", target: "A pause inside a line of poetry", label: "Caesura" },
      { id: "s6", target: "Poetry with no regular rhyme or metre", label: "Free verse" },
    ],
    },
    // Tone Words — match each tone word to what it describes.
    "eb-l2-3": {
    title: "Tone and Mood",
    subtitle: "Match each tone word or term to what it describes.",
    kind: "match",
    pairs: [
      { id: "tn1", target: "Admiring and deeply respectful", label: "Reverent" },
      { id: "tn2", target: "Longing for something or somewhere in the past", label: "Nostalgic" },
      { id: "tn3", target: "Calm and untroubled", label: "Serene" },
      { id: "tn4", target: "Bitter and resentful about a wrong", label: "Acrimonious" },
      { id: "tn5", target: "The speaker's attitude towards the subject", label: "Tone" },
      { id: "tn6", target: "The feeling the poem creates in the reader", label: "Mood" },
    ],
    },
    // Parts of a Play — sort each element into what it controls.
    "eb-l3-1": {
    title: "Elements of Drama",
    subtitle: "Sort each element by what it controls: Plot & Action, Character, or Staging.",
    kind: "sort",
    categories: [
      { id: "act", label: "Plot & Action" },
      { id: "char", label: "Character" },
      { id: "stage", label: "Staging" },
    ],
    items: [
      { id: "e1", label: "The exposition that introduces the situation", category: "act" },
      { id: "e2", label: "The climax, where tension is highest", category: "act" },
      { id: "e3", label: "A stage direction that the lamp is switched on", category: "stage" },
      { id: "e4", label: "The yard and verandah the play is set in", category: "stage" },
      { id: "e5", label: "A soliloquy that reveals the speaker's motive", category: "char" },
      { id: "e6", label: "Dialogue in which two sisters argue", category: "char" },
    ],
    },
    // Dramatic Techniques — match each technique to its effect.
    "eb-l3-2": {
    title: "Dramatic Techniques and Conflict",
    subtitle: "Match each technique to the effect it creates.",
    kind: "match",
    pairs: [
      { id: "dt1", target: "The audience knows what a character does not", label: "Dramatic irony" },
      { id: "dt2", target: "A brief remark the other characters cannot hear", label: "Aside" },
      { id: "dt3", target: "A long speech alone on stage, revealing private thoughts", label: "Soliloquy" },
      { id: "dt4", target: "Hints planted early about what will happen later", label: "Foreshadowing" },
      { id: "dt5", target: "Two contrasting scenes placed side by side", label: "Dramatic juxtaposition" },
      { id: "dt6", target: "A struggle between a character and her own conscience", label: "Internal conflict" },
    ],
    },
    // Character and Motive — match each action to the motive behind it.
    "eb-l3-3": {
    title: "Character, Motivation and Theme",
    subtitle: "Match each action to the motive that best explains it.",
    kind: "match",
    pairs: [
      { id: "m1", target: "She hides the letter from her brother", label: "Fear of the truth coming out" },
      { id: "m2", target: "He works two jobs and never complains", label: "Duty to family" },
      { id: "m3", target: "She refuses a scholarship to stay home", label: "Sacrifice for others" },
      { id: "m4", target: "He takes the blame for his friend's mistake", label: "Loyalty" },
      { id: "m5", target: "She pretends not to know him in the market", label: "Shame and social ambition" },
      { id: "m6", target: "He gives away the last of his money", label: "Generosity or guilt" },
    ],
    },
    // Plot Structure — arrange the stages of a story in order.
    "eb-l4-1": {
    title: "Plot, Conflict and Structure",
    subtitle: "Arrange the stages of a plot in the order they occur.",
    kind: "order",
    items: [
      { id: "ps1", label: "Exposition — setting, characters and situation established", order: 1 },
      { id: "ps2", label: "Complication — the balance is disturbed", order: 2 },
      { id: "ps3", label: "Rising action — conflict builds through events", order: 3 },
      { id: "ps4", label: "Climax — the moment of highest tension or decisive choice", order: 4 },
      { id: "ps5", label: "Falling action — the consequences unfold", order: 5 },
      { id: "ps6", label: "Resolution — the outcome settles, or is left open", order: 6 },
    ],
    },
    // Narrative Voice — match each narrator or method to its description.
    "eb-l4-2": {
    title: "Characterisation and Point of View",
    subtitle: "Match each narrator or method to its description.",
    kind: "match",
    pairs: [
      { id: "n1", target: "Uses 'I' and may be unreliable", label: "First-person narrator" },
      { id: "n2", target: "Knows the thoughts of every character", label: "Omniscient narrator" },
      { id: "n3", target: "Stays close to one character's thoughts", label: "Third-person limited narrator" },
      { id: "n4", target: "Reports only what can be seen and heard", label: "Objective narrator" },
      { id: "n5", target: "Shows what a character is like through her actions", label: "Indirect characterisation" },
      { id: "n6", target: "Tells the reader directly what a character is like", label: "Direct characterisation" },
    ],
    },
    // Setting and Symbol — match each term to its example.
    "eb-l4-3": {
    title: "Setting, Atmosphere and Symbolism",
    subtitle: "Match each term to its example or meaning.",
    kind: "match",
    pairs: [
      { id: "sy1", target: "A storm breaking during a family quarrel", label: "Pathetic fallacy" },
      { id: "sy2", target: "The feeling a place creates for the reader", label: "Atmosphere" },
      { id: "sy3", target: "A locked gate that stands for exclusion", label: "Symbol" },
      { id: "sy4", target: "The time and social world of a story", label: "Setting" },
      { id: "sy5", target: "Language that appeals to the five senses", label: "Imagery" },
      { id: "sy6", target: "The object or place a story keeps returning to", label: "Motif" },
    ],
    },
    // Building an Argument — arrange the moves of a non-fiction piece in order.
    "eb-l5-1": {
    title: "Purpose, Audience and Form",
    subtitle: "Arrange the moves of a persuasive article in the order that works best.",
    kind: "order",
    items: [
      { id: "ar1", label: "Open with an anecdote or a striking claim", order: 1 },
      { id: "ar2", label: "State the claim the writer wants accepted", order: 2 },
      { id: "ar3", label: "Support the claim with evidence and examples", order: 3 },
      { id: "ar4", label: "Answer the strongest counter-argument", order: 4 },
      { id: "ar5", label: "Close with an appeal or a recommendation", order: 5 },
    ],
    },
    // Appeals in Persuasion — sort each extract by the appeal it makes.
    "eb-l5-2": {
    title: "Persuasive and Emotive Language",
    subtitle: "Sort each extract by its main appeal: Reason (logos), Trust (ethos) or Emotion (pathos).",
    kind: "sort",
    categories: [
      { id: "logos", label: "Reason (logos)" },
      { id: "ethos", label: "Trust (ethos)" },
      { id: "pathos", label: "Emotion (pathos)" },
    ],
    items: [
      { id: "ap1", label: "A national survey of 2,000 households found a 12% rise in rent", category: "logos" },
      { id: "ap2", label: "Figures from the Ministry show the road carries 9,000 vehicles a day", category: "logos" },
      { id: "ap3", label: "As a nurse of twenty years, I have watched children leave in ambulances", category: "ethos" },
      { id: "ap4", label: "The Consumers' Association supports this proposal", category: "ethos" },
      { id: "ap5", label: "Picture a child walking four miles with an empty bucket", category: "pathos" },
      { id: "ap6", label: "Do we really want our children to breathe this air?", category: "pathos" },
    ],
    },
    // Critical Reading — sort each statement as fact, opinion or unverifiable claim.
    "eb-l5-3": {
    title: "Reading Non-Fiction Critically",
    subtitle: "Sort each statement: Fact (can be checked), Opinion (a judgement) or Unverifiable claim (source unnamed).",
    kind: "sort",
    categories: [
      { id: "fact", label: "Fact" },
      { id: "op", label: "Opinion" },
      { id: "uv", label: "Unverifiable claim" },
    ],
    items: [
      { id: "cs1", label: "Rainfall in the parish rose by 14% last year", category: "fact" },
      { id: "cs2", label: "The school has 640 students on roll", category: "fact" },
      { id: "cs3", label: "The council is the worst in the country", category: "op" },
      { id: "cs4", label: "The new market is badly designed", category: "op" },
      { id: "cs5", label: "Experts say the situation is getting worse", category: "uv" },
      { id: "cs6", label: "It is widely believed that the road will be repaired", category: "uv" },
    ],
    },
    // Planning an Essay — arrange the planning steps in order.
    "eb-l6-1": {
    title: "Planning and Structuring a Literature Essay",
    subtitle: "Arrange the steps of planning a literature essay in the order you should do them.",
    kind: "order",
    items: [
      { id: "pl1", label: "Unpack the question and identify its focus", order: 1 },
      { id: "pl2", label: "Decide the line of argument you will defend", order: 2 },
      { id: "pl3", label: "Select three or four moments that support it", order: 3 },
      { id: "pl4", label: "Write a topic sentence for each body paragraph", order: 4 },
      { id: "pl5", label: "Plan a conclusion that answers the question asked", order: 5 },
    ],
    },
    // Using Evidence — match each technique to what it means.
    "eb-l6-2": {
    title: "Using Quotations and Evidence",
    subtitle: "Match each technique to what it means in practice.",
    kind: "match",
    pairs: [
      { id: "ev1", target: "A few words of the text inside your own sentence", label: "Short embedded quotation" },
      { id: "ev2", target: "Restating a moment accurately when you cannot recall the words", label: "Paraphrase" },
      { id: "ev3", target: "Point, evidence, explanation", label: "PEE structure" },
      { id: "ev4", target: "Asking why the writer chose 'sea' rather than 'field'", label: "Word-level analysis" },
      { id: "ev5", target: "Copying out four lines and leaving them unexplained", label: "Block quotation (to avoid)" },
      { id: "ev6", target: "Using evidence that supports the point you have made", label: "Relevant evidence" },
    ],
    },
    // Command Words — match each command word to what the examiner wants.
    "eb-l6-3": {
    title: "Writing Under Examination Conditions",
    subtitle: "Match each command word to what it asks you to do.",
    kind: "match",
    pairs: [
      { id: "cw1", target: "Give a fact or a single brief point", label: "State" },
      { id: "cw2", target: "Give details about what something is like", label: "Describe" },
      { id: "cw3", target: "Give reasons for something", label: "Explain" },
      { id: "cw4", target: "Present both sides and reach a judgement", label: "Discuss" },
      { id: "cw5", target: "Show similarities and differences", label: "Compare" },
      { id: "cw6", target: "Judge against criteria and conclude", label: "Evaluate" },
    ],
    },
    // ------------------------------------------------------------------
    // PRESCRIBED TEXTS - the 2026 gap module. One topic-matched set per new
    // lesson; the 18 older lessons keep the sets they already had.
    // Twelfth Night - the main plot in order.
    "eb-l7-1": {
    title: "Twelfth Night: the Main Plot in Order",
    subtitle: "Drag the beats of Viola's story into the order Shakespeare gives them.",
    kind: "order",
    items: [
      { id: "o1", label: "Viola is shipwrecked in Illyria and believes her twin brother Sebastian has drowned", order: 1 },
      { id: "o2", label: "Viola disguises herself as the young man Cesario and enters Duke Orsino's service", order: 2 },
      { id: "o3", label: "Orsino sends Cesario to plead his love to the Countess Olivia", order: 3 },
      { id: "o4", label: "Olivia falls in love with the messenger instead of the Duke", order: 4 },
      { id: "o5", label: "Sir Toby, Maria and Feste trick Malvolio into believing that Olivia loves him", order: 5 },
      { id: "o6", label: "Sebastian arrives with Antonio and the twins are mistaken for one another", order: 6 },
      { id: "o7", label: "The twins are seen together, the confusion is resolved and the marriages are arranged", order: 7 },
    ],
    },
    // Reading a trickster play - match each part of the study map to the question it answers.
    "eb-l7-2": {
    title: "Reading a Trickster Play",
    subtitle: "Match each part of your study map to the question about the play it answers.",
    kind: "match",
    pairs: [
      { id: "tk1", target: "What actually happens, in what order, and who wins or loses each encounter?", label: "A one-line summary of every scene" },
      { id: "tk2", target: "Who is being tricked, who is doing the tricking, and why does the audience take sides?", label: "The characters and what each one wants" },
      { id: "tk3", target: "Where does the play get its dramatic irony, and how is the irony used for comedy?", label: "Moments the audience knows more about than a character does" },
      { id: "tk4", target: "How does the play draw on song, dance, storytelling and direct address?", label: "Uses of folk performance and stagecraft" },
      { id: "tk5", target: "Which evidence supports a claim about cleverness, survival or community?", label: "Twelve to fifteen short quotations under two or three themes" },
      { id: "tk6", target: "How do you turn knowledge of the play into an argument worth 25 marks?", label: "A written position on what the play finally says" },
    ],
    },
    // The poem fact file - match each part of the card to the planning question it answers.
    "eb-l7-3": {
    title: "The Poem Fact File",
    subtitle: "Match each part of a poem's fact file to the planning question it answers.",
    kind: "match",
    pairs: [
      { id: "pf1", target: "What is the poem about, and who wrote it?", label: "Title, poet and subject in one sentence" },
      { id: "pf2", target: "How is the poem shaped on the page, and what does that shape do?", label: "Form: stanzas, line lengths, rhyme" },
      { id: "pf3", target: "Whose experience is being reported, and how close to it does the speaker stand?", label: "Voice: who speaks and from how far" },
      { id: "pf4", target: "Which techniques carry the meaning, and what do they make the reader feel?", label: "Four or five devices, each with its effect" },
      { id: "pf5", target: "How does the feeling change, and where does the turn come?", label: "Tone and the places where it shifts" },
      { id: "pf6", target: "Which second poem can I pair with this one, and on what ground?", label: "Links to other poems on the same ground" },
    ],
    },
    // Which Section C question type? - sort Type A (single text) from Type B (comparative).
    "eb-l7-4": {
    title: "Which Section C Question Type?",
    subtitle: "Sort each question into Type A (a single novel) or Type B (two stories compared).",
    kind: "sort",
    categories: [
      { id: "type-a", label: "Type A - a single text" },
      { id: "type-b", label: "Type B - two texts compared" },
    ],
    items: [
      { id: "ct1", label: "How does the writer present Laetitia's relationship with her family?", category: "type-a" },
      { id: "ct2", label: "Compare the ways two stories explore the experience of leaving home.", category: "type-b" },
      { id: "ct3", label: "What does the novel show about the value of education for a girl in the Caribbean?", category: "type-a" },
      { id: "ct4", label: "How do two stories use a child's point of view to shape the reader's sympathy?", category: "type-b" },
      { id: "ct5", label: "Discuss the significance of the title of the novel.", category: "type-a" },
      { id: "ct6", label: "Compare how two stories present conflict between parents and children.", category: "type-b" },
    ],
    },
    // Animal Farm - match each character to the force it stands for.
    "eb-l7-5": {
    title: "Animal Farm: Characters and What They Stand For",
    subtitle: "Match each character to the force it represents in the allegory.",
    kind: "match",
    pairs: [
      { id: "af1", target: "The vision of a fairer world that outlives the thinker who inspires the revolt", label: "Old Major" },
      { id: "af2", target: "Power seized by force and kept by fear", label: "Napoleon" },
      { id: "af3", target: "The rival whose plans and bravery are erased from the record after he is driven out", label: "Snowball" },
      { id: "af4", target: "The persuasive voice that rewrites facts and figures until they are believed", label: "Squealer" },
      { id: "af5", target: "Loyal labour, worked past breaking point and then discarded", label: "Boxer" },
      { id: "af6", target: "The sceptic who understands what is happening and says nothing", label: "Benjamin" },
    ],
    },
    // Compare or summarise? - sort sentences by what they actually do.
    "eb-l7-6": {
    title: "Compare or Summarise?",
    subtitle: "Sort each sentence into one that compares two stories and one that summarises a single story.",
    kind: "sort",
    categories: [
      { id: "compares", label: "Compares two stories" },
      { id: "summarises", label: "Summarises one story" },
    ],
    items: [
      { id: "cs1", label: "Both writers use a child narrator, but only one lets us hear the child's own words.", category: "compares" },
      { id: "cs2", label: "The first story is about a boy who loses his dog.", category: "summarises" },
      { id: "cs3", label: "Whereas one story ends with a meal shared, the other ends with a door closed.", category: "compares" },
      { id: "cs4", label: "In the second story the family moves to the city and everything changes.", category: "summarises" },
      { id: "cs5", label: "Each writer uses one moment of decision to reveal what the character values most.", category: "compares" },
      { id: "cs6", label: "The second story has a surprise at the end.", category: "summarises" },
    ],
    },
    // Craft and Effect - match each choice a writer makes to what it does to the reader.
    "eb-l8-craft": {
    title: "Craft and Effect",
    subtitle: "Match each choice a writer makes to the effect it has on the reader.",
    kind: "match",
    pairs: [
      { id: "cr1", target: "A yard described as a sea rather than as a field", label: "The reader sees the place as vast and impossible to manage" },
      { id: "cr2", target: "Three short sentences in a row while the child runs", label: "The reader is hurried along at the character's own pace" },
      { id: "cr3", target: "A first-person narrator who admits she did not understand", label: "The reader works out the truth before the narrator does" },
      { id: "cr4", target: "The reason for a quarrel held back until the last page", label: "The reader waits, and re-reads earlier scenes in a new light" },
      { id: "cr5", target: "One long sentence that will not end in the middle of grief", label: "The reader feels a grief that cannot be got through quickly" },
      { id: "cr6", target: "Hard consonants repeated in a line about a storm", label: "The reader hears the storm as well as seeing it" },
    ],
    },
    // Describe, Analyse or Evaluate? - sort each sentence by the move it makes.
    "eb-l8-critical-evaluation": {
    title: "Describe, Analyse or Evaluate?",
    subtitle: "Sort each sentence from a literature answer by the move it makes.",
    kind: "sort",
    categories: [
      { id: "desc", label: "Description" },
      { id: "anal", label: "Analysis" },
      { id: "eval", label: "Evaluation" },
    ],
    items: [
      { id: "ce1", label: "The novel is set in a village in the hills.", category: "desc" },
      { id: "ce2", label: "The writer repeats the word 'stone' four times in the passage.", category: "desc" },
      { id: "ce3", label: "The repetition of 'stone' makes the house feel older than the people in it.", category: "anal" },
      { id: "ce4", label: "Short sentences hurry the reader through the quarrel at the speakers' pace.", category: "anal" },
      { id: "ce5", label: "The ending is unearned, because the change arrives without a cause the story has shown.", category: "eval" },
      { id: "ce6", label: "This is the strongest scene in the book: it earns its length.", category: "eval" },
    ],
    },
    // Context Clues - match each kind of context to the question it lets you answer.
    "eb-l8-context": {
    title: "Context Clues",
    subtitle: "Match each kind of context to the question about the text it lets you answer.",
    kind: "match",
    pairs: [
      { id: "cx1", target: "The history of the period the text was written in", label: "Why a scene assumes the reader already knows what the danger is" },
      { id: "cx2", target: "The work, food and money the characters deal with", label: "What the details of daily life say about the family's standing" },
      { id: "cx3", target: "The ideas about family and authority the first readers held", label: "Why a character's defiance would have been read differently then" },
      { id: "cx4", target: "The writer's own life", label: "A trap: explaining the text by the life instead of the words" },
      { id: "cx5", target: "The reader's own place and time", label: "Where your assumptions can get in the way of the text's" },
      { id: "cx6", target: "An experience every reader recognises, such as grief or leaving home", label: "Why a text from another country still lands on you" },
    ],
    },
  },
  // ------------------------------------------- CLOTHING, TEXTILE AND FASHION
  "clothing-textile-and-fashion": {
    // Natural Fibres — match each fibre to the description that fits it.
    "ctf-l1-1": {
      title: "Natural Fibres and their Properties",
      subtitle: "Drag each fibre to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "f1", target: "From the seed boll of a plant; absorbent, cool and strong when wet", label: "Cotton" },
        { id: "f2", target: "From the stalk of a plant; crisp, cool and creases easily", label: "Linen" },
        { id: "f3", target: "From the cocoon of a moth larva; smooth, lustrous and expensive", label: "Silk" },
        { id: "f4", target: "From the fleece of a sheep; warm, resilient and shrinks if washed badly", label: "Wool" },
        { id: "f5", target: "From the leaves of a plant; hard-wearing, used for rope and sacking", label: "Manila hemp" },
      ],
    },
    // Man-made fibres and fabric construction — match term to description.
    "ctf-l1-2": {
      title: "Man-made Fibres and Fabric Construction",
      subtitle: "Drag each term to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "m1", target: "A synthetic fibre made from petroleum; strong, quick-drying, used for sportswear", label: "Polyester" },
        { id: "m2", target: "A regenerated fibre made from wood pulp; soft, absorbent and drapes well", label: "Viscose (rayon)" },
        { id: "m3", target: "A synthetic fibre with high stretch and recovery; used in swimwear", label: "Spandex (elastane)" },
        { id: "m4", target: "Made by interlacing warp and weft threads on a loom; firm and does not stretch", label: "Woven fabric" },
        { id: "m5", target: "Made from interlocking loops of yarn; stretches and does not fray", label: "Knitted fabric" },
        { id: "m6", target: "Made by bonding fibres with heat or adhesive instead of weaving", label: "Non-woven fabric" },
      ],
    },
    // Care labels and laundering — match the care symbol to what it means.
    "ctf-l1-3": {
      title: "Reading a Care Label",
      subtitle: "Drag each instruction to the care symbol it belongs to.",
      kind: "match",
      pairs: [
        { id: "c1", target: "A washtub with the number 40 written inside it", label: "Machine wash at 40 °C" },
        { id: "c2", target: "A triangle with a cross through it", label: "Do not bleach" },
        { id: "c3", target: "A square with a circle inside it and one dot", label: "Tumble dry on low heat" },
        { id: "c4", target: "An iron containing one dot", label: "Iron on a cool setting" },
        { id: "c5", target: "A circle with a cross through it", label: "Do not dry clean" },
      ],
    },
    // Colouring and finishing: match each dye, resist method or finish to what it does.
    "ctf-l1-4": {
      title: "Dyeing, Printing and Finishing",
      subtitle: "Drag each dye, resist method or finish to what it does to the cloth.",
      kind: "match",
      pairs: [
        { id: "y1", target: "Bonds chemically with cotton and linen, so the colour holds best", label: "Reactive dye" },
        { id: "y2", target: "Oxidised to an insoluble pigment inside the fibre, so denim fades slowly", label: "Vat dye (indigo)" },
        { id: "y3", target: "Fixes a natural dye to the fibre and shifts its shade", label: "Mordant (alum or iron)" },
        { id: "y4", target: "Wax or ties keep the dye out so the covered parts stay pale", label: "Resist dyeing" },
        { id: "y5", target: "Makes cotton lustrous, stronger and more receptive to dye", label: "Mercerising" },
        { id: "y6", target: "A controlled shrinkage that stops cotton shrinking further in the wash", label: "Sanforising" },
      ],
    },
    // Tools and the sewing machine — match each tool or part to its job.
    "ctf-l2-1": {
      title: "Tools, Equipment and the Sewing Machine",
      subtitle: "Drag each tool or machine part to the job it does.",
      kind: "match",
      pairs: [
        { id: "t1", target: "Used to take body measurements accurately", label: "Tape measure" },
        { id: "t2", target: "Used to cut fabric and can be re-sharpened by a professional", label: "Dressmaker's shears" },
        { id: "t3", target: "Used to unpick a line of stitching without cutting the fabric", label: "Seam ripper" },
        { id: "t4", target: "Holds the fabric layers together temporarily before stitching", label: "Pins" },
        { id: "t5", target: "Carries the thread down through the fabric to form the stitch", label: "Machine needle" },
        { id: "t6", target: "Sets how long each machine stitch is", label: "Stitch length regulator" },
      ],
    },
    // Hand and machine stitches — sort each stitch by how it is made.
    "ctf-l2-2": {
      title: "Hand and Machine Stitches",
      subtitle: "Sort each stitch into Hand stitch or Machine stitch.",
      kind: "sort",
      categories: [
        { id: "hand", label: "Hand stitch" },
        { id: "mach", label: "Machine stitch" },
      ],
      items: [
        { id: "s1", label: "Running stitch", category: "hand" },
        { id: "s2", label: "Backstitch", category: "hand" },
        { id: "s3", label: "Blanket stitch", category: "hand" },
        { id: "s4", label: "Chain stitch used as embroidery", category: "hand" },
        { id: "s5", label: "Straight stitch", category: "mach" },
        { id: "s6", label: "Zigzag stitch", category: "mach" },
        { id: "s7", label: "Overlocking to neaten a raw edge", category: "mach" },
        { id: "s8", label: "Stay-stitching a curved neckline", category: "mach" },
      ],
    },
    // Taking measurements — match each body measurement to its description.
    "ctf-l2-3": {
      title: "Taking Body Measurements",
      subtitle: "Drag each measurement name to the description of how it is taken.",
      kind: "match",
      pairs: [
        { id: "b1", target: "Taken around the fullest part of the chest with the tape level all round", label: "Bust or chest" },
        { id: "b2", target: "Taken around the narrowest part of the torso, without pulling tight", label: "Waist" },
        { id: "b3", target: "Taken around the fullest part of the seat with the feet together", label: "Hip" },
        { id: "b4", target: "Taken from the nape of the neck down to the natural waistline", label: "Centre back length" },
        { id: "b5", target: "Taken from the shoulder tip to the wrist with the arm slightly bent", label: "Sleeve length" },
        { id: "b6", target: "Taken from the waist down to the hem level you want", label: "Skirt length" },
      ],
    },
    // Elements and principles of design — sort each into the right group.
    "ctf-l3-1": {
      title: "Elements and Principles of Design",
      subtitle: "Sort each term into Element of design or Principle of design.",
      kind: "sort",
      categories: [
        { id: "el", label: "Element" },
        { id: "pr", label: "Principle" },
      ],
      items: [
        { id: "e1", label: "Line", category: "el" },
        { id: "e2", label: "Shape", category: "el" },
        { id: "e3", label: "Colour", category: "el" },
        { id: "e4", label: "Texture", category: "el" },
        { id: "p1", label: "Balance", category: "pr" },
        { id: "p2", label: "Rhythm", category: "pr" },
        { id: "p3", label: "Proportion", category: "pr" },
        { id: "p4", label: "Emphasis", category: "pr" },
      ],
    },
    // Constructing a garment — put the order of work in sequence.
    "ctf-l3-2": {
      title: "Constructing a Garment in Order",
      subtitle: "Arrange the stages of making up a garment in the correct order.",
      kind: "order",
      items: [
        { id: "o1", label: "Take body measurements and choose the right pattern size", order: 1 },
        { id: "o2", label: "Prepare and cut out the paper pattern pieces", order: 2 },
        { id: "o3", label: "Lay, pin and cut out the fabric, following the grain line", order: 3 },
        { id: "o4", label: "Transfer all pattern markings — darts, notches and balance marks", order: 4 },
        { id: "o5", label: "Tack the pieces together and check the fit", order: 5 },
        { id: "o6", label: "Machine stitch the seams and press each one as you go", order: 6 },
        { id: "o7", label: "Insert the fastening — zip or buttonholes", order: 7 },
        { id: "o8", label: "Attach facings or waistband and neaten the raw edges", order: 8 },
        { id: "o9", label: "Work the hem and give the garment a final press", order: 9 },
      ],
    },
    // Decorative techniques — match each technique to its description.
    "ctf-l3-3": {
      title: "Decorative Techniques and Embellishment",
      subtitle: "Drag each technique to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "d1", target: "Shapes cut from fabric and stitched onto a background", label: "Appliqué" },
        { id: "d2", target: "Decorative stitching worked by hand or machine to form a pattern", label: "Embroidery" },
        { id: "d3", target: "Rows of gathered stitches held in place by decorative stitching, giving stretch", label: "Smocking" },
        { id: "d4", target: "Hot wax is applied to cloth before dyeing so the dye is resisted", label: "Batik" },
        { id: "d5", target: "Cloth is tied or bound tightly so dye cannot reach some areas", label: "Tie-dye" },
        { id: "d6", target: "Beads, sequins or shells sewn on as surface decoration", label: "Beadwork" },
      ],
    },
    // Consumer skills — match each document or term to its meaning.
    "ctf-l4-1": {
      title: "Smart Clothing Consumer",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "k1", target: "Proof of where and when you bought an item, needed for a complaint", label: "Receipt" },
        { id: "k2", target: "The maker's promise to repair or replace a faulty item within a set time", label: "Guarantee" },
        { id: "k3", target: "States the fibre content, washing instructions and country of origin", label: "Care and content label" },
        { id: "k4", target: "Judging a garment by how much wear you will get for the price paid", label: "Value for money" },
        { id: "k5", target: "Buying quickly without checking fit, quality or the returns policy", label: "Impulse buying" },
        { id: "k6", target: "The law that protects you when goods are faulty or not as described", label: "Consumer protection" },
      ],
    },
    // Textiles in the home — match each item to the fabric quality it needs.
    "ctf-l4-2": {
      title: "Textiles in the Home",
      subtitle: "Drag each item to the fabric quality it needs.",
      kind: "match",
      pairs: [
        { id: "h1", target: "Hangs at the window; needs a fabric that resists fading and can be lined", label: "Curtains" },
        { id: "h2", target: "Takes the hardest wear of all; needs a strong, closely woven fabric", label: "Upholstery" },
        { id: "h3", target: "Next to the skin every night; needs a soft, absorbent fabric that washes well", label: "Bed linen" },
        { id: "h4", target: "Used for drying dishes; needs a fabric that absorbs water and dries quickly", label: "Tea towels" },
        { id: "h5", target: "Covers for a seat; needs a zip or flap so it can be removed and laundered", label: "Cushions" },
        { id: "h6", target: "Protects the tabletop and decorates the room for meals", label: "Table linen" },
      ],
    },
    // The fashion industry — match each job to its duty.
    "ctf-l4-3": {
      title: "Jobs in the Fashion Industry",
      subtitle: "Drag each job title to the work it involves.",
      kind: "match",
      pairs: [
        { id: "j1", target: "Sketches designs and selects the colours, fabrics and trims for a range", label: "Fashion designer" },
        { id: "j2", target: "Turns a design into pattern pieces in the full range of sizes", label: "Pattern cutter" },
        { id: "j3", target: "Operates industrial machines to join the parts of a garment", label: "Machinist" },
        { id: "j4", target: "Chooses and buys stock for a store and negotiates prices with suppliers", label: "Buyer" },
        { id: "j5", target: "Plans quantities, delivery dates and promotes the range to shops", label: "Merchandiser" },
        { id: "j6", target: "Sells the finished garment face to face and advises the customer", label: "Retail sales assistant" },
      ],
    },
    // Workroom safety — sort each habit by whether it is safe.
    "ctf-l5-1": {
      title: "Safety in the Workroom",
      subtitle: "Sort each habit into Safe practice or Unsafe practice.",
      kind: "sort",
      categories: [
        { id: "ok", label: "Safe practice" },
        { id: "bad", label: "Unsafe practice" },
      ],
      items: [
        { id: "w1", label: "Storing pins in a pin cushion", category: "ok" },
        { id: "w2", label: "Switching the iron off and unplugging it after use", category: "ok" },
        { id: "w3", label: "Reporting a bent or broken machine needle at once", category: "ok" },
        { id: "w4", label: "Tying back long hair before using a machine", category: "ok" },
        { id: "w5", label: "Holding pins in your mouth", category: "bad" },
        { id: "w6", label: "Leaving a hot iron face down on the fabric", category: "bad" },
        { id: "w7", label: "Running and pushing in the workroom", category: "bad" },
        { id: "w8", label: "Using a machine with the needle guard removed", category: "bad" },
      ],
    },
    // Sustainable textiles — order the waste hierarchy.
    "ctf-l5-2": {
      title: "The Textile Waste Hierarchy",
      subtitle: "Arrange the choices from best for the planet down to the last resort.",
      kind: "order",
      items: [
        { id: "g1", label: "Reduce — buy less, choose good quality that will last", order: 1 },
        { id: "g2", label: "Reuse — pass garments on, swap or restyle them", order: 2 },
        { id: "g3", label: "Repair — mend, darn or alter a garment instead of replacing it", order: 3 },
        { id: "g4", label: "Recycle — cut down into patchwork or send to textile recycling", order: 4 },
        { id: "g5", label: "Dispose — throw away in the rubbish bin, the very last resort", order: 5 },
      ],
    },
    // Caribbean textiles and craft — match each tradition to its description.
    "ctf-l5-3": {
      title: "Caribbean Textiles and Craft Traditions",
      subtitle: "Drag each tradition to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "n1", target: "Bright checked cloth used for head ties and national dress", label: "Madras" },
        { id: "n2", target: "Wax-resist dyed cloth with fine crackle lines, worked across the region", label: "Batik" },
        { id: "n3", target: "Looping yarn with a hook to make doilies, bags and garments", label: "Crochet" },
        { id: "n4", target: "Plaiting dried straw or palm to make hats, mats and baskets", label: "Straw plaiting" },
        { id: "n5", target: "Cloth tied and bound before dyeing, used for T-shirts and home textiles", label: "Tie-dye" },
      ],
    },
  },
  // --------------------------------------------------------------------------
  "principles-of-business": {
    "pob-l1-1": {
      title: "Business Needs, Wants, Goods and Services",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Things people must have to survive, such as food, shelter and clothing", label: "Needs" },
        { id: "p2", target: "Things people would like to have but can live without", label: "Wants" },
        { id: "p3", target: "Tangible items that can be seen and touched, like a phone or a loaf of bread", label: "Goods" },
        { id: "p4", target: "Intangible activities done for a customer, like a haircut or a bus ride", label: "Services" },
        { id: "p5", target: "What remains when total costs are subtracted from total revenue", label: "Profit" },
        { id: "p6", target: "The person who takes the risk of setting up and running a business", label: "Entrepreneur" },
      ],
    },
    "pob-l1-2": {
      title: "Forms of Business Organizations",
      subtitle: "Drag each form of ownership to the feature that describes it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Owned by one person, who has unlimited liability and keeps all the profit", label: "Sole trader" },
        { id: "p2", target: "Owned by 2 to 20 people who share capital, work and profit under a deed", label: "Partnership" },
        { id: "p3", target: "A separate legal entity whose shareholders' liability is limited to their shares", label: "Private limited company" },
        { id: "p4", target: "An incorporated company whose shares are traded on the stock exchange", label: "Public limited company" },
        { id: "p5", target: "Owned and run by its members, who share any surplus as a dividend", label: "Co-operative" },
        { id: "p6", target: "Set up by government to provide a service such as water or public transport", label: "Public corporation" },
      ],
    },
    "pob-l1-3": {
      title: "Stakeholders: Internal or External?",
      subtitle: "Sort each group into Internal or External stakeholders.",
      kind: "sort",
      categories: [
        { id: "int", label: "Internal stakeholder" },
        { id: "ext", label: "External stakeholder" },
      ],
      items: [
        { id: "i1", label: "Owners and shareholders", category: "int" },
        { id: "i2", label: "Managers and supervisors", category: "int" },
        { id: "i3", label: "Employees of the firm", category: "int" },
        { id: "i4", label: "Customers who buy the product", category: "ext" },
        { id: "i5", label: "Suppliers of raw materials", category: "ext" },
        { id: "i6", label: "Banks and other lenders", category: "ext" },
        { id: "i7", label: "Government and its agencies", category: "ext" },
        { id: "i8", label: "The local community", category: "ext" },
      ],
    },
    "pob-l2-1": {
      title: "Sources of Finance",
      subtitle: "Drag each source of finance to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Money put in by the owner; it is not repaid and no interest is charged", label: "Owner's capital" },
        { id: "p2", target: "A sum borrowed for an agreed period and repaid with interest", label: "Bank loan" },
        { id: "p3", target: "An arrangement allowing the firm to buy goods now and pay the supplier later", label: "Trade credit" },
        { id: "p4", target: "Money raised by selling shares in a limited company", label: "Share issue" },
        { id: "p5", target: "Money obtained by selling equipment the business no longer needs", label: "Sale of fixed assets" },
        { id: "p6", target: "Paying for an asset in instalments while using it from the start", label: "Hire purchase" },
      ],
    },
    "pob-l2-2": {
      title: "Cash, Profit and Liquidity",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "A plan of the expected cash receipts and payments for a future period", label: "Cash budget" },
        { id: "p2", target: "The movement of money into and out of the business over a period", label: "Cash flow" },
        { id: "p3", target: "The amount left when total costs are taken from total revenue", label: "Profit" },
        { id: "p4", target: "How easily the business can pay its short-term debts as they fall due", label: "Liquidity" },
        { id: "p5", target: "The situation where a business cannot pay its debts when they are due", label: "Insolvency" },
        { id: "p6", target: "The funds provided by the owner and used to start and run the business", label: "Capital" },
      ],
    },
    "pob-l2-3": {
      title: "Insurable and Uninsurable Risks",
      subtitle: "Sort each risk into Insurable risk or Uninsurable risk.",
      kind: "sort",
      categories: [
        { id: "ins", label: "Insurable risk" },
        { id: "not", label: "Uninsurable risk" },
      ],
      items: [
        { id: "i1", label: "Fire damaging the stockroom", category: "ins" },
        { id: "i2", label: "Theft of a delivery van", category: "ins" },
        { id: "i3", label: "A customer slipping in the shop and suing the firm", category: "ins" },
        { id: "i4", label: "An employee injured by machinery at work", category: "ins" },
        { id: "i5", label: "Customers preferring a new competitor's product", category: "not" },
        { id: "i6", label: "A government policy that raises the taxes the firm pays", category: "not" },
        { id: "i7", label: "A sudden fall in demand during a recession", category: "not" },
        { id: "i8", label: "The owner's own bad pricing decision", category: "not" },
      ],
    },
    "pob-l3-1": {
      title: "Market Research and the Market",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Information gathered first-hand, for example by questionnaire or interview", label: "Primary data" },
        { id: "p2", target: "Facts and figures already collected by someone else, such as government reports", label: "Secondary data" },
        { id: "p3", target: "A small group of consumers questioned in depth about their views", label: "Focus group" },
        { id: "p4", target: "Dividing a market into groups by age, income or lifestyle", label: "Market segmentation" },
        { id: "p5", target: "The particular group of customers a business aims its product at", label: "Target market" },
        { id: "p6", target: "Systematically collecting and analysing information about customers and competitors", label: "Market research" },
      ],
    },
    "pob-l3-2": {
      title: "Pricing Strategies",
      subtitle: "Drag each pricing strategy to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Adding a standard mark-up to the cost of producing the item", label: "Cost-plus pricing" },
        { id: "p2", target: "Setting a low price when launching a product to win market share quickly", label: "Penetration pricing" },
        { id: "p3", target: "Setting a high launch price to earn the most from early buyers", label: "Skimming" },
        { id: "p4", target: "Setting a price close to the prices charged by rival firms", label: "Competitive pricing" },
        { id: "p5", target: "Setting a high price because the brand is well known and highly valued", label: "Premium pricing" },
        { id: "p6", target: "Charging different prices to different groups, such as children or students", label: "Discriminatory pricing" },
      ],
    },
    "pob-l3-3": {
      title: "Promotion and Distribution",
      subtitle: "Drag each term to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Paid messages in newspapers, radio or online that reach a mass audience", label: "Advertising" },
        { id: "p2", target: "A short-term offer such as two for one to boost sales quickly", label: "Sales promotion" },
        { id: "p3", target: "A one-to-one conversation with a customer in order to close a sale", label: "Personal selling" },
        { id: "p4", target: "Favourable news about the firm carried in the media free of charge", label: "Publicity" },
        { id: "p5", target: "The route a product takes from the producer to the final consumer", label: "Channel of distribution" },
        { id: "p6", target: "Selling straight to the consumer with no wholesaler or retailer in between", label: "Direct distribution" },
      ],
    },
    // Slice 10, Section 6 Marketing: one content-shaped lab per lesson built for an owner topic.
    // Each answer is the lesson's own content - the order the sales process runs in, the body that
    // actually does each consumer job, and the protection that fits the thing a business owns.
    "pob-s6-1": {
      title: "The Sales Process in Order",
      subtitle: "Arrange the stages of a sale in the order a salesperson works through them.",
      kind: "order",
      items: [
        { id: "o1", label: "Approach the customer and find out what they actually need", order: 1 },
        { id: "o2", label: "Present the benefits of the product and demonstrate it", order: 2 },
        { id: "o3", label: "Answer the customer's objections with evidence", order: 3 },
        { id: "o4", label: "Close the sale by asking for the decision", order: 4 },
        { id: "o5", label: "Follow up after the sale so the customer comes back", order: 5 },
      ],
    },
    "pob-s6-2": {
      title: "Who Do You Call?",
      subtitle: "Sort each job into the consumer organization that actually does it.",
      kind: "sort",
      categories: [
        { id: "cac", label: "Consumer Affairs Commission" },
        { id: "bsj", label: "Bureau of Standards Jamaica" },
        { id: "ftc", label: "Fair Trading Commission" },
      ],
      items: [
        { id: "i1", label: "Investigates a shopper's complaint against a trader and tries to settle it", category: "cac" },
        { id: "i2", label: "Tests and compares products and publishes the findings", category: "cac" },
        { id: "i3", label: "Runs consumer education on what the law requires of a seller", category: "cac" },
        { id: "i4", label: "Prepares the national standards for quality, safety and labelling", category: "bsj" },
        { id: "i5", label: "Certifies a product against a published standard and allows a standards mark", category: "bsj" },
        { id: "i6", label: "Rules on price fixing and resale price maintenance", category: "ftc" },
        { id: "i7", label: "Examines a merger that would reduce competition", category: "ftc" },
        { id: "i8", label: "Protects competition in the market rather than one unhappy buyer", category: "ftc" },
      ],
    },
    "pob-s6-3": {
      title: "Which Protection?",
      subtitle: "Drag each thing a business owns to the intellectual property right that protects it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "A song and its lyrics, once they are written or recorded", label: "Copyright" },
        { id: "p2", target: "The name and the logo a business trades under", label: "Trade mark" },
        { id: "p3", target: "A new pump that is new, involves an inventive step and can be used in industry", label: "Patent" },
        { id: "p4", target: "The shape and the pattern of a bottle, as distinct from the way it works", label: "Industrial design" },
        { id: "p5", target: "The office that examines the applications and keeps the registers", label: "Jamaica Intellectual Property Office" },
        { id: "p6", target: "Permission to record, publish or play a work in return for a fee", label: "Licence" },
      ],
    },
    "pob-l4-1": {
      title: "Economies and Diseconomies of Scale",
      subtitle: "Sort each situation into Economy of scale or Diseconomy of scale.",
      kind: "sort",
      categories: [
        { id: "eco", label: "Economy of scale" },
        { id: "dis", label: "Diseconomy of scale" },
      ],
      items: [
        { id: "i1", label: "Buying raw materials in bulk at a lower unit price", category: "eco" },
        { id: "i2", label: "Employing specialist managers and technicians", category: "eco" },
        { id: "i3", label: "Using automated machinery to raise output", category: "eco" },
        { id: "i4", label: "Borrowing at lower rates of interest as a large firm", category: "eco" },
        { id: "i5", label: "Poor communication in a very large organisation", category: "dis" },
        { id: "i6", label: "Low staff morale in a huge workforce", category: "dis" },
        { id: "i7", label: "Slow decision making because of many layers of management", category: "dis" },
        { id: "i8", label: "Higher supervision and co-ordination costs", category: "dis" },
      ],
    },
    "pob-l4-2": {
      title: "Stock Control and Purchasing",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "The stock level at which a new order must be placed with the supplier", label: "Re-order level" },
        { id: "p2", target: "The smallest quantity of stock that should ever be held as a buffer", label: "Minimum stock level" },
        { id: "p3", target: "The time between placing an order and receiving the goods", label: "Lead time" },
        { id: "p4", target: "Buying materials only as they are needed, so very little stock is held", label: "Just-in-time" },
        { id: "p5", target: "The document completed when a delivery is checked in", label: "Goods received note" },
        { id: "p6", target: "How many times in a period the average stock is used up and replaced", label: "Stock turnover" },
      ],
    },
    "pob-l4-3": {
      title: "Quality, Technology and Sustainable Operations",
      subtitle: "Drag each term to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Inspecting finished goods at the end of production to find faults", label: "Quality control" },
        { id: "p2", target: "Building quality into every stage so that mistakes are prevented", label: "Quality assurance" },
        { id: "p3", target: "An official mark showing a product meets a recognised standard", label: "Standards mark" },
        { id: "p4", target: "Using robots and computer-controlled machines in production", label: "Automation" },
        { id: "p5", target: "Processing waste material so that it can be used again", label: "Recycling" },
        { id: "p6", target: "Making goods in ways that do not harm the prospects of future generations", label: "Sustainable production" },
      ],
    },
    "pob-l5-1": {
      title: "The Recruitment Process in Order",
      subtitle: "Arrange the stages of recruiting a new worker in the correct order.",
      kind: "order",
      items: [
        { id: "o1", label: "Identify the vacancy and draw up a job description", order: 1 },
        { id: "o2", label: "Write a person specification listing the skills needed", order: 2 },
        { id: "o3", label: "Advertise the vacancy internally and externally", order: 3 },
        { id: "o4", label: "Receive applications and draw up a shortlist", order: 4 },
        { id: "o5", label: "Interview and select the best candidate", order: 5 },
        { id: "o6", label: "Check references, offer the contract and arrange induction", order: 6 },
      ],
    },
    "pob-l5-2": {
      title: "Leadership Styles and Communication",
      subtitle: "Drag each term to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "The manager makes all the decisions without consulting staff", label: "Autocratic leadership" },
        { id: "p2", target: "The manager consults the staff but keeps the final decision", label: "Democratic leadership" },
        { id: "p3", target: "Staff are left to make their own decisions with little supervision", label: "Laissez-faire leadership" },
        { id: "p4", target: "The manager treats staff like family and looks after their welfare", label: "Paternalistic leadership" },
        { id: "p5", target: "Messages passed from managers down to the workers", label: "Downward communication" },
        { id: "p6", target: "Messages passed from workers up to managers, as through a suggestion box", label: "Upward communication" },
      ],
    },
    "pob-l5-3": {
      title: "Industrial Relations and Labour Law",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "The written agreement setting out the terms and conditions of the job", label: "Contract of employment" },
        { id: "p2", target: "A group that negotiates pay and conditions on behalf of the workers", label: "Trade union" },
        { id: "p3", target: "The lowest hourly rate an employer is allowed by law to pay", label: "National minimum wage" },
        { id: "p4", target: "Money paid to a worker whose job no longer exists", label: "Redundancy pay" },
        { id: "p5", target: "A neutral third party settles a dispute between workers and management", label: "Arbitration" },
        { id: "p6", target: "Sacking a worker without a fair reason or proper procedure", label: "Unfair dismissal" },
      ],
    },
    // Slice 9, Section 2: one content-shaped lab per lesson built for an owner topic. Each answer
    // is the lesson's own content - the function an activity belongs to, the structure a feature
    // shows, what a chart can and cannot tell you, the behaviour that shows a characteristic, the
    // cause of a disagreement and the strategy that fits it.
    "pob-s2-1": {
      title: "Function Sorter",
      subtitle: "Sort each thing a manager does into the function of management it belongs to.",
      kind: "sort",
      categories: [
        { id: "plan", label: "Planning" },
        { id: "org", label: "Organising" },
        { id: "dir", label: "Directing" },
        { id: "ctl", label: "Controlling" },
      ],
      items: [
        { id: "i1", label: "Setting a sales target for the year ahead", category: "plan" },
        { id: "i2", label: "Writing the budget the departments will spend against", category: "plan" },
        { id: "i3", label: "Grouping the work into departments and giving each post its authority", category: "org" },
        { id: "i4", label: "Deciding how many people the stores section needs", category: "org" },
        { id: "i5", label: "A supervisor's morning briefing on the day's loading", category: "dir" },
        { id: "i6", label: "Coaching a new cashier through her first week", category: "dir" },
        { id: "i7", label: "Counting stock against the stock record and correcting the gap", category: "ctl" },
        { id: "i8", label: "Comparing spending with the budget at month end", category: "ctl" },
      ],
    },
    "pob-s2-2": {
      title: "Structure Sorter",
      subtitle: "Sort each feature of a business into the structure whose chart would show it.",
      kind: "sort",
      categories: [
        { id: "line", label: "Line structure" },
        { id: "func", label: "Functional structure" },
        { id: "matrix", label: "Matrix structure" },
        { id: "flat", label: "Flat structure" },
      ],
      items: [
        { id: "i1", label: "One chain from the owner to the newest worker, with no adviser beside it", category: "line" },
        { id: "i2", label: "Suits a small firm where the owner decides and everyone else carries out", category: "line" },
        { id: "i3", label: "Grouped by specialism, with marketing, finance, production and personnel each under its own head", category: "func" },
        { id: "i4", label: "Each head is expert in that field, at the risk of departments pulling apart", category: "func" },
        { id: "i5", label: "One engineer answers to a project leader and to a functional head at the same time", category: "matrix" },
        { id: "i6", label: "Gets specialist attention onto a project quickly, and produces two bosses", category: "matrix" },
        { id: "i7", label: "A wide span of control, with only two levels between the owner and the counter", category: "flat" },
        { id: "i8", label: "Short lines of communication, and one manager left with thirty people reporting", category: "flat" },
      ],
    },
    "pob-s2-3": {
      title: "Chart Reader",
      subtitle: "Sort each statement into what the chart shows and what it cannot show.",
      kind: "sort",
      categories: [
        { id: "shows", label: "The chart shows it" },
        { id: "cannot", label: "The chart cannot show it" },
      ],
      items: [
        { id: "i1", label: "Who reports to whom", category: "shows" },
        { id: "i2", label: "How many levels the business has", category: "shows" },
        { id: "i3", label: "How many people each manager supervises", category: "shows" },
        { id: "i4", label: "Which posts sit at the same level", category: "shows" },
        { id: "i5", label: "Who actually asks whom for help", category: "cannot" },
        { id: "i6", label: "How much authority a post carries in practice", category: "cannot" },
        { id: "i7", label: "Whether the person in the box is any good at the job", category: "cannot" },
        { id: "i8", label: "An order that passes through three departments and belongs to none of them", category: "cannot" },
      ],
    },
    "pob-s2-4": {
      title: "Characteristic Desk",
      subtitle: "Drag each characteristic to the workplace behaviour that shows it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Telling the customer about the overcharge the business made in its own favour", label: "Integrity" },
        { id: "p2", target: "Saying what the business is trying to become in words the newest recruit can repeat", label: "A clear direction" },
        { id: "p3", target: "Choosing with the information available and owning the result", label: "Decisiveness" },
        { id: "p4", target: "Finding out why a worker is late before judging them", label: "Empathy" },
        { id: "p5", target: "Carrying the team through a bad month without passing the fear down", label: "Resilience" },
        { id: "p6", target: "Treating two people in the same position in the same way", label: "Consistency" },
        { id: "p7", target: "Showing a worker how to do the task and letting them do it next time", label: "Coaching" },
        { id: "p8", target: "Naming the person who found the fault, in front of the whole staff", label: "Giving credit" },
      ],
    },
    "pob-s2-5": {
      title: "Cause Desk",
      subtitle: "Drag each workplace situation to the source of the disagreement it shows.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Two departments want the same delivery van on the same morning", label: "Scarce resources" },
        { id: "p2", target: "Sales promises delivery in a week while production plans for a month", label: "Conflicting goals" },
        { id: "p3", target: "A change of shift time was announced to one shift and not to the other", label: "Poor communication" },
        { id: "p4", target: "Two supervisors both believe the monthly stock count is theirs to do", label: "Unclear roles" },
        { id: "p5", target: "A promotion that the rest of the counter reads as favouritism", label: "Treatment that looks unfair" },
        { id: "p6", target: "Two workers who cannot work together whatever the task is", label: "Clash of personality" },
        { id: "p7", target: "A new stock system arrives and the older staff fear they will be replaced", label: "Change itself" },
      ],
    },
    "pob-s2-6": {
      title: "Choice Desk",
      subtitle: "Drag each workplace disagreement to the strategy that fits it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "A technician refuses to wear the protective equipment the law requires", label: "Competing" },
        { id: "p2", target: "Two departments must deliver one plan, and each holds information the other needs", label: "Collaborating" },
        { id: "p3", target: "Two workers argue over who takes the Saturday shift", label: "Compromising" },
        { id: "p4", target: "A supplier's small overcharge, with the next order already being negotiated", label: "Avoiding" },
        { id: "p5", target: "A new supervisor is unsure of a procedure that an experienced operator knows well", label: "Accommodating" },
      ],
    },
    "pob-l6-1": {
      title: "How Government Affects Business",
      subtitle: "Sort each action into Helps business or Controls business.",
      kind: "sort",
      categories: [
        { id: "help", label: "Helps business" },
        { id: "ctrl", label: "Controls business" },
      ],
      items: [
        { id: "i1", label: "Cutting taxes on small firms", category: "help" },
        { id: "i2", label: "Providing grants for staff training", category: "help" },
        { id: "i3", label: "Building and repairing roads and ports", category: "help" },
        { id: "i4", label: "Providing a stable legal system for contracts", category: "help" },
        { id: "i5", label: "Placing duties on imported goods", category: "ctrl" },
        { id: "i6", label: "Enforcing minimum wage and safety laws", category: "ctrl" },
        { id: "i7", label: "Requiring licences before trading", category: "ctrl" },
        { id: "i8", label: "Anti-monopoly legislation", category: "ctrl" },
      ],
    },
    "pob-l6-2": {
      title: "International Trade and Integration",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Goods and services sold to buyers in another country", label: "Exports" },
        { id: "p2", target: "Goods and services bought from another country", label: "Imports" },
        { id: "p3", target: "A tax placed on goods coming into a country", label: "Tariff" },
        { id: "p4", target: "A limit on the quantity of a good that may be imported", label: "Quota" },
        { id: "p5", target: "A group of countries such as CARICOM that trade freely among themselves", label: "Trading bloc" },
        { id: "p6", target: "The difference between the value of a country's exports and its imports", label: "Balance of trade" },
      ],
    },
    "pob-l6-3": {
      title: "Sections of a Business Plan",
      subtitle: "Drag each section to what it contains.",
      kind: "match",
      pairs: [
        { id: "p1", target: "The short opening section that summarises the whole plan", label: "Executive summary" },
        { id: "p2", target: "Describes the customers, the competitors and the size of the market", label: "Market analysis" },
        { id: "p3", target: "Sets out the product, its price, promotion and distribution", label: "Marketing plan" },
        { id: "p4", target: "Explains how the goods will be made or the service delivered, and by whom", label: "Operational plan" },
        { id: "p5", target: "Forecasts sales, costs, profit and cash flow and states the finance needed", label: "Financial plan" },
        { id: "p6", target: "Shows the skills of the people involved and the premises and equipment required", label: "Owners and resources" },
      ],
    },
    "pob-s7-1":     {
      "title": "Logistics Chain Sorter",
      "subtitle": "Sort each activity into the part of the chain it belongs to.",
      "kind": "sort",
      "categories": [
        {
          "id": "in",
          "label": "Inbound logistics"
        },
        {
          "id": "store",
          "label": "Storage and stock control"
        },
        {
          "id": "out",
          "label": "Outbound logistics"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "Buying peppers and escallion from farms in St Elizabeth",
          "category": "in"
        },
        {
          "id": "i2",
          "label": "Checking cartons against the order when the supplier's truck arrives",
          "category": "in"
        },
        {
          "id": "i3",
          "label": "Holding finished cases in the warehouse until they are ordered",
          "category": "store"
        },
        {
          "id": "i4",
          "label": "Recording on the stock card what came in and what went out",
          "category": "store"
        },
        {
          "id": "i5",
          "label": "Picking and packing a supermarket chain's order",
          "category": "out"
        },
        {
          "id": "i6",
          "label": "Delivering cases to branches in Montego Bay and Mandeville",
          "category": "out"
        }
      ]
    },
    "pob-s7-2":     {
      "title": "Channel Builder",
      "subtitle": "Arrange the links of the chain of distribution in the order a product travels them.",
      "kind": "order",
      "items": [
        {
          "id": "o1",
          "label": "The producer makes the goods",
          "order": 1
        },
        {
          "id": "o2",
          "label": "An agent or broker negotiates the sale without owning the goods",
          "order": 2
        },
        {
          "id": "o3",
          "label": "A wholesaler buys in bulk, breaks it and stores it",
          "order": 3
        },
        {
          "id": "o4",
          "label": "A retailer sells single units to the public",
          "order": 4
        },
        {
          "id": "o5",
          "label": "The final consumer uses the product",
          "order": 5
        }
      ]
    },
    "pob-s7-3":     {
      "title": "Mode Mixer",
      "subtitle": "Drag each transport term to the meaning that matches it.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "One operator takes a single contract for a journey that uses two or more modes of transport",
          "label": "Multimodal transport"
        },
        {
          "id": "p2",
          "target": "Goods stay in the same container while they are moved between modes, each carrier answering for its own leg",
          "label": "Intermodal transport"
        },
        {
          "id": "p3",
          "target": "Packing goods once into a standard steel box that is lifted from truck to ship to train",
          "label": "Containerisation"
        },
        {
          "id": "p4",
          "target": "Lifting a box off one ship and loading it onto another that serves a smaller island",
          "label": "Transhipment"
        },
        {
          "id": "p5",
          "target": "A vessel that carries boxes between a large hub port and smaller ports nearby",
          "label": "Feeder vessel"
        },
        {
          "id": "p6",
          "target": "The unit that measures a 20-foot container",
          "label": "TEU"
        }
      ]
    },
    "pob-s7-4":     {
      "title": "Document Desk",
      "subtitle": "Drag each transport document to the job it does.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "A receipt, evidence of the contract and a document of title that releases the goods",
          "label": "Bill of lading"
        },
        {
          "id": "p2",
          "target": "A sea carriage document that is a receipt and a contract but is not a document of title",
          "label": "Sea waybill"
        },
        {
          "id": "p3",
          "target": "The non-negotiable consignment note used for goods sent by plane",
          "label": "Air waybill"
        },
        {
          "id": "p4",
          "target": "States what is sold, the price, the currency and the terms of sale",
          "label": "Commercial invoice"
        },
        {
          "id": "p5",
          "target": "Shows what is inside each carton, with weights and measurements",
          "label": "Packing list"
        },
        {
          "id": "p6",
          "target": "Proves where the goods were made, which decides whether a CARICOM rate applies",
          "label": "Certificate of origin"
        },
        {
          "id": "p7",
          "target": "The importer's formal statement of what is being imported and of the duty and taxes claimed or payable on it",
          "label": "Customs declaration"
        }
      ]
    },
    "pob-s7-5":     {
      "title": "Delivery Promise",
      "subtitle": "Drag each transport quality to the effect it has on the marketing offer.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "The element of the marketing mix that transport makes real: the product is where the customer can buy it",
          "label": "Place"
        },
        {
          "id": "p2",
          "target": "The promised delivery date is kept, so the buyer can plan",
          "label": "Delivery reliability"
        },
        {
          "id": "p3",
          "target": "The time between the customer placing an order and receiving the goods",
          "label": "Order cycle time"
        },
        {
          "id": "p4",
          "target": "Why tomatoes sent to market must arrive before dawn and cannot wait for a better day",
          "label": "Perishability"
        },
        {
          "id": "p5",
          "target": "The carriage cost that becomes part of the price the customer pays",
          "label": "Freight cost"
        },
        {
          "id": "p6",
          "target": "How fast and how reliably a business chooses to deliver, for the price its market will pay",
          "label": "Service level"
        }
      ]
    },
    "pob-s7-6":     {
      "title": "Chain Balance",
      "subtitle": "Sort each statement: is it an advantage of a managed supply chain or a challenge it must survive?",
      "kind": "sort",
      "categories": [
        {
          "id": "adv",
          "label": "Advantage"
        },
        {
          "id": "chal",
          "label": "Challenge"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "Consolidating small orders into full loads lowers the cost of each case",
          "category": "adv"
        },
        {
          "id": "i2",
          "label": "Frequent, predictable deliveries mean less stock is held and more cash is free",
          "category": "adv"
        },
        {
          "id": "i3",
          "label": "Each link specialises in the job it does best",
          "category": "adv"
        },
        {
          "id": "i4",
          "label": "Relying on one supplier or one carrier, so a strike or a fire stops the line",
          "category": "chal"
        },
        {
          "id": "i5",
          "label": "The bullwhip effect, where a small rise in demand becomes a big swing in orders upstream",
          "category": "chal"
        },
        {
          "id": "i6",
          "label": "Hurricane season closing a port or blocking a road",
          "category": "chal"
        },
        {
          "id": "i7",
          "label": "Freight rates and surcharges moving with fuel prices and exchange rates",
          "category": "chal"
        },
        {
          "id": "i8",
          "label": "Infrequent shipping services to the smaller islands",
          "category": "chal"
        }
      ]
    },
    "pob-s7-7":     {
      "title": "Competitive Edge",
      "subtitle": "Drag each logistics strength to the way it makes a business harder to beat.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "What a product really costs once freight, insurance, duty, port charges and handling are added",
          "label": "Landed cost"
        },
        {
          "id": "p2",
          "target": "The share of ordered items actually supplied, so the customer finds the item in stock",
          "label": "Fill rate"
        },
        {
          "id": "p3",
          "target": "The share of deliveries made on the promised date, which builds loyalty",
          "label": "On-time delivery"
        },
        {
          "id": "p4",
          "target": "Being chosen because the service is better, not because the price is lower",
          "label": "Differentiation"
        },
        {
          "id": "p5",
          "target": "Supplying an urgent order or restocking a fast seller in days, faster than a rival can",
          "label": "Responsiveness"
        },
        {
          "id": "p6",
          "target": "The share of a market a business holds, which good delivery wins and poor delivery loses",
          "label": "Market share"
        }
      ]
    },
    "pob-s7-8":     {
      "title": "Trouble Spots",
      "subtitle": "Sort each distribution problem: is it a problem of the network, or of the product and the records?",
      "kind": "sort",
      "categories": [
        {
          "id": "net",
          "label": "Problem of the network"
        },
        {
          "id": "prod",
          "label": "Problem of the product or the records"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "Roads in poor condition that slow every vehicle",
          "category": "net"
        },
        {
          "id": "i2",
          "label": "Small order sizes that cost as much to deliver as a full van",
          "category": "net"
        },
        {
          "id": "i3",
          "label": "Port congestion and customs clearance taking days",
          "category": "net"
        },
        {
          "id": "i4",
          "label": "Storage charges on a container left waiting at the port",
          "category": "net"
        },
        {
          "id": "i5",
          "label": "Spoilage of perishables in tropical heat",
          "category": "prod"
        },
        {
          "id": "i6",
          "label": "Pilferage of goods of value in transit and in the warehouse",
          "category": "prod"
        },
        {
          "id": "i7",
          "label": "A stockout caused by stock records that do not match the shelf",
          "category": "prod"
        },
        {
          "id": "i8",
          "label": "Overstocking that ties up cash in goods that will not sell in time",
          "category": "prod"
        }
      ]
    },
    "pob-s7-9":     {
      "title": "Fix It",
      "subtitle": "Drag each distribution problem to the remedy that reduces it.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "Hold buffer stock of the few critical items with a long lead time",
          "label": "Stockouts"
        },
        {
          "id": "p2",
          "target": "Set a minimum order value and deliver a distant district on one fixed day",
          "label": "High cost per small drop"
        },
        {
          "id": "p3",
          "target": "Fill the empty return journey with returns or supplies collected on the way",
          "label": "Vehicles running home empty"
        },
        {
          "id": "p4",
          "target": "Use stronger packaging, pallets and insurance, and write liability into the carrier's contract",
          "label": "Goods damaged in transit"
        },
        {
          "id": "p5",
          "target": "Scan a barcode at goods-in and again at dispatch",
          "label": "Stock records that do not match the shelf"
        },
        {
          "id": "p6",
          "target": "Capture a signature and a time when the goods are handed over",
          "label": "Disputes about whether goods arrived"
        },
        {
          "id": "p7",
          "target": "Use a provider that already owns the vehicles, warehouses and tracking systems",
          "label": "No delivery fleet of its own"
        },
        {
          "id": "p8",
          "target": "Rank products and customers by what they contribute, and serve the rest more simply",
          "label": "Not knowing where the money goes"
        }
      ]
    },
    "pob-s7-10":     {
      "title": "Systems Desk",
      "subtitle": "Drag each logistics technology to the job it does in the chain.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "Records where every item is kept, directs the picker and keeps the stock count accurate",
          "label": "Warehouse management system"
        },
        {
          "id": "p2",
          "target": "Plans loads and routes and records the cost of each trip",
          "label": "Transport management system"
        },
        {
          "id": "p3",
          "target": "One database joining purchasing, stock, sales, production and accounts",
          "label": "Enterprise resource planning"
        },
        {
          "id": "p4",
          "target": "Sends orders, invoices and shipping notices from one business's system to another's without retyping",
          "label": "Electronic data interchange"
        },
        {
          "id": "p5",
          "target": "A printed code on every case, read by a scanner at goods-in and at dispatch",
          "label": "Barcode"
        },
        {
          "id": "p6",
          "target": "A tag that can be read without line of sight, so a whole pallet is checked at once",
          "label": "RFID"
        },
        {
          "id": "p7",
          "target": "Shows where each truck is and when it will actually arrive",
          "label": "GPS tracking"
        },
        {
          "id": "p8",
          "target": "The business and its customer both seeing where a shipment is now, not where the schedule says it should be",
          "label": "Real-time visibility"
        }
      ]
    },
    "pob-s4-1": {
      "title": "Contract Elements Desk",
      "subtitle": "Drag each requirement of a valid contract, and each type, to what it means.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "One party puts a definite proposal to the other",
          "label": "Offer"
        },
        {
          "id": "p2",
          "target": "The other party agrees to the proposal as it stands",
          "label": "Acceptance"
        },
        {
          "id": "p3",
          "target": "Something of value passes each way, usually money for goods",
          "label": "Consideration"
        },
        {
          "id": "p4",
          "target": "Both parties mean the agreement to be legally binding, not a favour",
          "label": "Intention to create legal relations"
        },
        {
          "id": "p5",
          "target": "Each party is legally able to contract, and is not a minor acting beyond necessaries",
          "label": "Capacity"
        },
        {
          "id": "p6",
          "target": "Written, signed and witnessed as a deed, and needing no proof of consideration",
          "label": "Specialty contract"
        },
        {
          "id": "p7",
          "target": "It was never a contract at all, so neither party can enforce it",
          "label": "Void"
        },
        {
          "id": "p8",
          "target": "It exists, but one party may choose to set it aside",
          "label": "Voidable"
        }
      ]
    },
    "pob-s4-2": {
      "title": "Simple Contract Check",
      "subtitle": "Sort each statement into a characteristic of a simple contract or a rule about communicating the offer and acceptance.",
      "kind": "sort",
      "categories": [
        {
          "id": "char",
          "label": "Characteristic of a simple contract"
        },
        {
          "id": "comm",
          "label": "Rule of communication"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "It is not made as a deed, and it may be spoken or written",
          "category": "char"
        },
        {
          "id": "i2",
          "label": "A minor must still pay a reasonable price for necessaries",
          "category": "char"
        },
        {
          "id": "i3",
          "label": "Consent obtained by misrepresentation or duress can be set aside",
          "category": "char"
        },
        {
          "id": "i4",
          "label": "A price list on a shelf is an invitation to treat, not an offer",
          "category": "comm"
        },
        {
          "id": "i5",
          "label": "Silence is never acceptance, so a supplier who hears nothing has no order",
          "category": "comm"
        },
        {
          "id": "i6",
          "label": "A counter-offer kills the original offer and puts a new one in its place",
          "category": "comm"
        },
        {
          "id": "i7",
          "label": "An offer may be revoked at any time before it is accepted",
          "category": "comm"
        },
        {
          "id": "i8",
          "label": "A posted acceptance takes effect when the letter is posted",
          "category": "comm"
        }
      ]
    },
    "pob-s4-3": {
      "title": "Deed or Simple",
      "subtitle": "Sort each feature into the specialty contract (a deed) or the simple contract.",
      "kind": "sort",
      "categories": [
        {
          "id": "deed",
          "label": "Specialty contract (deed)"
        },
        {
          "id": "simple",
          "label": "Simple contract"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "Must be in writing, signed, witnessed and delivered",
          "category": "deed"
        },
        {
          "id": "i2",
          "label": "Consideration does not have to be proved, because the seal supplies it",
          "category": "deed"
        },
        {
          "id": "i3",
          "label": "A claim on it may be brought within twelve years",
          "category": "deed"
        },
        {
          "id": "i4",
          "label": "Used to transfer land, to mortgage property and to appoint a trustee",
          "category": "deed"
        },
        {
          "id": "i5",
          "label": "May be made by word of mouth or implied by conduct",
          "category": "simple"
        },
        {
          "id": "i6",
          "label": "Consideration must be shown, or the promise is not enforceable",
          "category": "simple"
        },
        {
          "id": "i7",
          "label": "A claim on it must be brought within six years",
          "category": "simple"
        },
        {
          "id": "i8",
          "label": "Used for the ordinary sale of goods across a counter",
          "category": "simple"
        }
      ]
    },
    "pob-s4-4": {
      "title": "End of the Road",
      "subtitle": "Drag each way a contract can end to the business situation that shows it.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "The goods are delivered and paid for, and nothing is left to do",
          "label": "Performance"
        },
        {
          "id": "p2",
          "target": "Both parties sign a variation replacing the old terms with new ones",
          "label": "Agreement"
        },
        {
          "id": "p3",
          "target": "The supplier delivers three weeks late and the buyer cancels and claims",
          "label": "Breach"
        },
        {
          "id": "p4",
          "target": "A hurricane destroys the hall booked for the function",
          "label": "Frustration"
        },
        {
          "id": "p5",
          "target": "A one-year supply agreement reaches its last day",
          "label": "Lapse of time"
        },
        {
          "id": "p6",
          "target": "The painter engaged by name dies before the work is finished",
          "label": "Operation of law"
        }
      ]
    },
    "pob-s4-5": {
      "title": "Why Keep Records",
      "subtitle": "Sort each reason for business documentation into what the law demands or what the business itself needs.",
      "kind": "sort",
      "categories": [
        {
          "id": "law",
          "label": "Required by law"
        },
        {
          "id": "need",
          "label": "Needed to run the business"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "A company must keep proper accounting records",
          "category": "law"
        },
        {
          "id": "i2",
          "label": "Records must support every General Consumption Tax return",
          "category": "law"
        },
        {
          "id": "i3",
          "label": "Payroll records must be kept for income tax and National Insurance Scheme contributions",
          "category": "law"
        },
        {
          "id": "i4",
          "label": "A written record proves the debt when the customer denies it",
          "category": "need"
        },
        {
          "id": "i5",
          "label": "A bank lends against three years of written figures, not assurances",
          "category": "need"
        },
        {
          "id": "i6",
          "label": "The stock list and purchase invoices are what an insurer pays on",
          "category": "need"
        },
        {
          "id": "i7",
          "label": "Only written figures show which of two shops actually makes money",
          "category": "need"
        },
        {
          "id": "i8",
          "label": "The records keep the business running when the person who kept them leaves",
          "category": "need"
        }
      ]
    },
    "pob-s4-6": {
      "title": "Document Trail",
      "subtitle": "Arrange the documents of a sale in the order a business prepares them.",
      "kind": "order",
      "items": [
        {
          "id": "o1",
          "label": "The seller quotes a price and the terms it will offer",
          "order": 1
        },
        {
          "id": "o2",
          "label": "The customer sends an order to buy on those terms",
          "order": 2
        },
        {
          "id": "o3",
          "label": "A note travels with the goods and is signed by the person receiving them",
          "order": 3
        },
        {
          "id": "o4",
          "label": "The seller claims the money, with the tax shown as a separate line",
          "order": 4
        },
        {
          "id": "o5",
          "label": "The customer pays and is given an acknowledgement of the money",
          "order": 5
        },
        {
          "id": "o6",
          "label": "At month end the seller lists the invoices, the payments and the balance",
          "order": 6
        }
      ]
    },
    "pob-s4-7": {
      "title": "Claim Desk",
      "subtitle": "Drag each principle of insurance to the claim situation it decides.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "The shopkeeper may insure her own stock but not her neighbour's shop",
          "label": "Insurable interest"
        },
        {
          "id": "p2",
          "target": "Hiding that the building stores paint lets the insurer avoid the policy",
          "label": "Utmost good faith"
        },
        {
          "id": "p3",
          "target": "The claim puts the policyholder back where she was, never better off",
          "label": "Indemnity"
        },
        {
          "id": "p4",
          "target": "Two policies cover the same fire, so the insurers share the payment",
          "label": "Contribution"
        },
        {
          "id": "p5",
          "target": "Having paid, the insurer takes over the right to recover from the person at fault",
          "label": "Subrogation"
        },
        {
          "id": "p6",
          "target": "The nearest effective cause decides whether the policy responds",
          "label": "Proximate cause"
        },
        {
          "id": "p7",
          "target": "The policyholder moves the surviving stock under cover instead of leaving it",
          "label": "Mitigation of loss"
        }
      ]
    },
    "pob-s4-8": {
      "title": "Policy Picker",
      "subtitle": "Drag each type of cover, and each term of sale, to the risk it deals with.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "Covers the profit and fixed costs lost while the business is shut after a fire",
          "label": "Consequential loss"
        },
        {
          "id": "p2",
          "target": "Covers goods in transit by sea, air or road",
          "label": "Marine cargo"
        },
        {
          "id": "p3",
          "target": "Covers injury or damage suffered by customers and visitors on the premises",
          "label": "Public liability"
        },
        {
          "id": "p4",
          "target": "Covers loss caused by an employee who handles cash or stock dishonestly",
          "label": "Fidelity guarantee"
        },
        {
          "id": "p5",
          "target": "Covers a foreign buyer who takes the goods and does not pay",
          "label": "Export credit insurance"
        },
        {
          "id": "p6",
          "target": "The seller arranges and pays for the cover to the port of destination",
          "label": "CIF"
        },
        {
          "id": "p7",
          "target": "The seller's responsibility ends on board, and the buyer insures from there",
          "label": "FOB"
        },
        {
          "id": "p8",
          "target": "Travels with the shipping documents, and the bank will not release them without it",
          "label": "Certificate of insurance"
        }
      ]
    },
    "pob-s10-1":     {
      "title": "Technology Sorter",
      "subtitle": "Sort each item into hardware, software or a way of working, and see where the technology sits in the business.",
      "kind": "sort",
      "categories": [
        {
          "id": "hw",
          "label": "Hardware"
        },
        {
          "id": "sw",
          "label": "Software"
        },
        {
          "id": "method",
          "label": "Way of working"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "A point-of-sale terminal on the shop counter",
          "category": "hw"
        },
        {
          "id": "i2",
          "label": "A barcode scanner at the cash desk",
          "category": "hw"
        },
        {
          "id": "i3",
          "label": "An accounting package that produces the wage sheet",
          "category": "sw"
        },
        {
          "id": "i4",
          "label": "A stock program that counts what is left on the shelf",
          "category": "sw"
        },
        {
          "id": "i5",
          "label": "A booking system for a guest house",
          "category": "sw"
        },
        {
          "id": "i6",
          "label": "A garment workshop where a handful of machinists cut and sew",
          "category": "method"
        },
        {
          "id": "i7",
          "label": "A bottling line that runs mainly on machinery per worker",
          "category": "method"
        },
        {
          "id": "i8",
          "label": "Automation that replaces a repeated hand operation",
          "category": "method"
        },
        {
          "id": "i9",
          "label": "A card reader that takes payment at the counter",
          "category": "hw"
        }
      ]
    },
    "pob-s10-2":     {
      "title": "ICT Desk",
      "subtitle": "Match each part of an ICT system to the job it does in a business.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "Reads each item at the counter and reduces the stock figure as it sells",
          "label": "Point-of-sale terminal"
        },
        {
          "id": "p2",
          "target": "Rents storage and programs over the internet instead of building a server room",
          "label": "Cloud computing"
        },
        {
          "id": "p3",
          "target": "Joins the computers inside one office so they share printers and files",
          "label": "Local network"
        },
        {
          "id": "p4",
          "target": "Holds customer, stock and wage records so one entry serves everyone",
          "label": "Database"
        },
        {
          "id": "p5",
          "target": "Lets a supplier in another island see and speak to the buyer at the same time",
          "label": "Video conferencing"
        },
        {
          "id": "p6",
          "target": "Takes the payment from a customer's bank card and records the sale",
          "label": "Card reader"
        },
        {
          "id": "p7",
          "target": "Adds up a column of figures and recalculates them when one number changes",
          "label": "Spreadsheet"
        },
        {
          "id": "p8",
          "target": "Sends money from a phone to pay a supplier or a delivery driver",
          "label": "Mobile money"
        }
      ]
    },
    "pob-s10-3":     {
      "title": "Sale or Process",
      "subtitle": "Sort each activity into e-commerce (a sale made electronically) or the wider e-business process around it.",
      "kind": "sort",
      "categories": [
        {
          "id": "ec",
          "label": "E-commerce: a sale"
        },
        {
          "id": "eb",
          "label": "E-business: a process"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "A customer pays by card for a bag on the firm's website",
          "category": "ec"
        },
        {
          "id": "i2",
          "label": "A shop orders stock through its supplier's online portal",
          "category": "ec"
        },
        {
          "id": "i3",
          "label": "A hotel takes a room booking on its own website",
          "category": "ec"
        },
        {
          "id": "i4",
          "label": "A phone application sells a phone case to a walk-in buyer",
          "category": "ec"
        },
        {
          "id": "i5",
          "label": "The fortnightly payroll is run from the hours stored in the system",
          "category": "eb"
        },
        {
          "id": "i6",
          "label": "Customer records sit in one database that every branch can read",
          "category": "eb"
        },
        {
          "id": "i7",
          "label": "Output is planned from live sales figures rather than last month's books",
          "category": "eb"
        },
        {
          "id": "i8",
          "label": "An enquiry is answered by email before the office opens",
          "category": "eb"
        },
        {
          "id": "i9",
          "label": "Two offices work on the same set of accounts at once",
          "category": "eb"
        }
      ]
    },
    "pob-s10-4":     {
      "title": "Efficiency Desk",
      "subtitle": "Match each gain in speed or accuracy to the ICT that delivers it.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "The owner sees an item running low before a customer asks for it",
          "label": "Electronic point of sale with barcode stock control"
        },
        {
          "id": "p2",
          "target": "The statement is prepared without anyone re-entering the figures",
          "label": "Accounting software"
        },
        {
          "id": "p3",
          "target": "The supplier's confirmation arrives in writing the same day",
          "label": "Email"
        },
        {
          "id": "p4",
          "target": "The payment settles at once and leaves a record of its own",
          "label": "Card terminal and mobile money"
        },
        {
          "id": "p5",
          "target": "The records survive a stolen laptop",
          "label": "Data backup"
        },
        {
          "id": "p6",
          "target": "Two branches can see the same stock figure",
          "label": "Networked database"
        },
        {
          "id": "p7",
          "target": "The wage sheet is produced each fortnight from stored hours",
          "label": "Payroll software"
        },
        {
          "id": "p8",
          "target": "A customer's routine question is answered outside opening hours",
          "label": "Website and messaging"
        }
      ]
    },
    "pob-s10-5":     {
      "title": "Right or Wrong Use",
      "subtitle": "Sort each use of ICT in a business into ethical use or unethical use, and see what the firm owes the people whose information it holds.",
      "kind": "sort",
      "categories": [
        {
          "id": "ok",
          "label": "Ethical use"
        },
        {
          "id": "bad",
          "label": "Unethical use"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "Telling customers what their details will be used for",
          "category": "ok"
        },
        {
          "id": "i2",
          "label": "Collecting only the details the order actually needs",
          "category": "ok"
        },
        {
          "id": "i3",
          "label": "Telling staff what is monitored and why",
          "category": "ok"
        },
        {
          "id": "i4",
          "label": "Correcting a customer's record when they show it is wrong",
          "category": "ok"
        },
        {
          "id": "i5",
          "label": "Reading staff email with no notice and no stated reason",
          "category": "bad"
        },
        {
          "id": "i6",
          "label": "Selling a customer list to another firm without permission",
          "category": "bad"
        },
        {
          "id": "i7",
          "label": "Copying software instead of buying the licences",
          "category": "bad"
        },
        {
          "id": "i8",
          "label": "Dumping old computers and monitors in a gully",
          "category": "bad"
        },
        {
          "id": "i9",
          "label": "Using a customer's card details for a purchase they did not authorise",
          "category": "bad"
        }
      ]
    },
    "pob-s10-6":     {
      "title": "Income or Well-being",
      "subtitle": "Sort each measure into standard of living (what money buys) or quality of life (what life is like).",
      "kind": "sort",
      "categories": [
        {
          "id": "sol",
          "label": "Standard of living"
        },
        {
          "id": "qol",
          "label": "Quality of life"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "Real income per head",
          "category": "sol"
        },
        {
          "id": "i2",
          "label": "How many households own a refrigerator",
          "category": "sol"
        },
        {
          "id": "i3",
          "label": "How much a family spends on food and housing",
          "category": "sol"
        },
        {
          "id": "i4",
          "label": "The number of vehicles per household",
          "category": "sol"
        },
        {
          "id": "i5",
          "label": "Life expectancy at birth",
          "category": "qol"
        },
        {
          "id": "i6",
          "label": "The literacy rate",
          "category": "qol"
        },
        {
          "id": "i7",
          "label": "The number of hours worked each week",
          "category": "qol"
        },
        {
          "id": "i8",
          "label": "Levels of air and water pollution",
          "category": "qol"
        },
        {
          "id": "i9",
          "label": "The infant mortality rate",
          "category": "qol"
        }
      ]
    },
    "pob-s10-7":     {
      "title": "National Income Desk",
      "subtitle": "Match each concept to its exact definition, and see which figure answers which question.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "The market value of final goods and services produced inside a country's borders in a period, whoever owns the producer",
          "label": "Gross domestic product"
        },
        {
          "id": "p2",
          "target": "GDP adjusted for income residents earn abroad and income foreigners earn inside the country",
          "label": "Gross national product"
        },
        {
          "id": "p3",
          "target": "National income divided by the population, which hides how the income is shared",
          "label": "Per capita income"
        },
        {
          "id": "p4",
          "target": "A figure measured at the prices of the year it describes",
          "label": "Nominal value"
        },
        {
          "id": "p5",
          "target": "A figure adjusted for inflation so it can be compared with other years",
          "label": "Real value"
        },
        {
          "id": "p6",
          "target": "A pension or a grant, which moves income but produces no good or service",
          "label": "Transfer payment"
        },
        {
          "id": "p7",
          "target": "The extra worth a firm adds to its inputs before selling the output",
          "label": "Value added"
        },
        {
          "id": "p8",
          "target": "The year whose prices are used to turn money figures into real ones",
          "label": "Base year"
        }
      ]
    },
    "pob-s10-8":     {
      "title": "Why Trade",
      "subtitle": "Match each reason for international trade to the Caribbean example that shows it.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "Jamaica grows yams and coffee that Canada cannot, and Canada supplies machinery the Caribbean does not make",
          "label": "Difference in factor endowment"
        },
        {
          "id": "p2",
          "target": "A country gains by concentrating where its disadvantage is smallest, even if a neighbour is better at everything",
          "label": "Comparative advantage"
        },
        {
          "id": "p3",
          "target": "A factory making for export spreads its fixed costs over more units and sells each one cheaper",
          "label": "Economies of scale"
        },
        {
          "id": "p4",
          "target": "A hotel buys imported fittings and linen because they cost less or last longer than the local product",
          "label": "Cheaper or better inputs"
        },
        {
          "id": "p5",
          "target": "Shoppers can choose between local produce and imported brands",
          "label": "Consumer variety"
        },
        {
          "id": "p6",
          "target": "Selling abroad earns the money a country needs to pay for what it buys abroad",
          "label": "Foreign exchange earnings"
        },
        {
          "id": "p7",
          "target": "New machines arrive with the methods and ideas needed to run them",
          "label": "Technology transfer"
        },
        {
          "id": "p8",
          "target": "Neighbouring states reduce the barriers between them so trade is easier",
          "label": "Regional integration"
        }
      ]
    },
    "pob-s10-9":     {
      "title": "Institution Desk",
      "subtitle": "Match each regional and global institution to what it actually does.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "The regional grouping of Caribbean states that provides a framework for cooperation and trade among its members",
          "label": "CARICOM"
        },
        {
          "id": "p2",
          "target": "The arrangement meant to let goods, services, capital and skilled people move among participating members",
          "label": "CARICOM Single Market and Economy"
        },
        {
          "id": "p3",
          "target": "The regional development lender, based in Barbados, that lends to member countries and projects",
          "label": "Caribbean Development Bank"
        },
        {
          "id": "p4",
          "target": "The central bank for the states that share the Eastern Caribbean dollar",
          "label": "Eastern Caribbean Central Bank"
        },
        {
          "id": "p5",
          "target": "Jamaica's central bank, which issues the Jamaican dollar and manages monetary policy",
          "label": "Bank of Jamaica"
        },
        {
          "id": "p6",
          "target": "Administers the rules of trade between countries, hosts negotiations and settles disputes",
          "label": "World Trade Organization"
        },
        {
          "id": "p7",
          "target": "Lends to countries in balance-of-payments difficulty and watches members' economies",
          "label": "International Monetary Fund"
        },
        {
          "id": "p8",
          "target": "Lends for infrastructure, education, health and agriculture, on concessional terms for poorer members",
          "label": "World Bank"
        }
      ]
    },
    "pob-s10-10":     {
      "title": "Problem Desk",
      "subtitle": "Match each Caribbean economic problem to the solution that actually reduces it.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "Diversify into agro-processing, services, creative industries and digital work",
          "label": "Dependence on one or two exports"
        },
        {
          "id": "p2",
          "target": "Develop renewable energy so the fuel import bill falls",
          "label": "An expensive imported fuel bill"
        },
        {
          "id": "p3",
          "target": "Trade through CARICOM and its Single Market and Economy to reach more customers",
          "label": "A home market too small for the firm"
        },
        {
          "id": "p4",
          "target": "Building codes, early warning and disaster risk insurance",
          "label": "Damage from hurricanes and storms"
        },
        {
          "id": "p5",
          "target": "Training in the skills the new sectors need",
          "label": "Unemployment, especially among young people"
        },
        {
          "id": "p6",
          "target": "Strengthen local food production for the home market",
          "label": "A large imported food bill"
        },
        {
          "id": "p7",
          "target": "Credit schemes and development lending for small firms",
          "label": "Costly credit for small businesses"
        },
        {
          "id": "p8",
          "target": "Better pay, conditions and opportunities so trained people stay",
          "label": "Skilled people leaving to work abroad"
        }
      ]
    },
    "pob-s10-11":     {
      "title": "Gain or Cost",
      "subtitle": "Sort each effect of foreign investment into a gain to the host country or a cost it carries.",
      "kind": "sort",
      "categories": [
        {
          "id": "gain",
          "label": "Gain to the host country"
        },
        {
          "id": "cost",
          "label": "Cost to the host country"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "Capital that domestic savings cannot supply",
          "category": "gain"
        },
        {
          "id": "i2",
          "label": "Jobs in the hotel and in the firms that supply it",
          "category": "gain"
        },
        {
          "id": "i3",
          "label": "Equipment, technology and management methods brought in with the money",
          "category": "gain"
        },
        {
          "id": "i4",
          "label": "Foreign exchange earned when the output is exported or sold to visitors",
          "category": "gain"
        },
        {
          "id": "i5",
          "label": "Training that raises the skills of local staff",
          "category": "gain"
        },
        {
          "id": "i6",
          "label": "Profit and dividends sent home to the parent company",
          "category": "cost"
        },
        {
          "id": "i7",
          "label": "The investor brings its own suppliers, so local firms get few contracts",
          "category": "cost"
        },
        {
          "id": "i8",
          "label": "Profit moved to a low-tax country through transfer pricing",
          "category": "cost"
        },
        {
          "id": "i9",
          "label": "Tax incentives that cut the revenue the country collects",
          "category": "cost"
        },
        {
          "id": "i10",
          "label": "Land, water or coastline taken with environmental damage left behind",
          "category": "cost"
        }
      ]
    },
    "pob-s5-1":     {
      "title": "Caribbean Resource Desk",
      "subtitle": "Match each Caribbean resource-based product to the industry that produces it.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "Bauxite mined, refined into alumina and shipped abroad",
          "label": "Mineral industry"
        },
        {
          "id": "p2",
          "target": "Bananas grown on volcanic slopes and sold green to Europe",
          "label": "Banana industry"
        },
        {
          "id": "p3",
          "target": "Oil and gas piped ashore and turned into methanol and ammonia",
          "label": "Petroleum industry"
        },
        {
          "id": "p4",
          "target": "Cane cut, milled into sugar and boiled down to molasses",
          "label": "Sugar industry"
        },
        {
          "id": "p5",
          "target": "Sun, sea and sand sold to visitors through hotels and tours",
          "label": "Tourism"
        },
        {
          "id": "p6",
          "target": "Timber felled in tropical forest and sawn into lumber",
          "label": "Forestry industry"
        },
        {
          "id": "p7",
          "target": "Fish and conch landed and sold fresh or on ice",
          "label": "Fishing industry"
        },
        {
          "id": "p8",
          "target": "Nutmeg, mace and cocoa grown on volcanic soil",
          "label": "Spice and cocoa industry"
        }
      ]
    },
    "pob-s5-2":     {
      "title": "Productivity Check",
      "subtitle": "Sort each situation into productivity rising or productivity falling, and see which input changed.",
      "kind": "sort",
      "categories": [
        {
          "id": "rise",
          "label": "Productivity rises"
        },
        {
          "id": "fall",
          "label": "Productivity falls"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "The same eight staff pack a fifth more boxes in a shift",
          "category": "rise"
        },
        {
          "id": "i2",
          "label": "Two machines are bought but one stands idle for want of spare parts",
          "category": "fall"
        },
        {
          "id": "i3",
          "label": "A cashier trained on the till serves twice as many customers an hour",
          "category": "rise"
        },
        {
          "id": "i4",
          "label": "Three extra labourers are hired to do work one machine used to do",
          "category": "fall"
        },
        {
          "id": "i5",
          "label": "Power cuts stop the line for two hours every day",
          "category": "fall"
        },
        {
          "id": "i6",
          "label": "A new layout cuts the distance goods travel across the factory floor",
          "category": "rise"
        },
        {
          "id": "i7",
          "label": "Absenteeism doubles, so the same output costs more overtime",
          "category": "fall"
        },
        {
          "id": "i8",
          "label": "A bigger order book spreads the same rent and supervision over more units",
          "category": "rise"
        }
      ]
    },
    "pob-s5-3":     {
      "title": "What the Machine Does",
      "subtitle": "Match each item of capital to the job it does in production that labour alone cannot do.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "Keeps fish cold from boat to market so nothing spoils",
          "label": "Cold storage"
        },
        {
          "id": "p2",
          "target": "Lifts a vehicle so the mechanic can work underneath it",
          "label": "Vehicle hoist"
        },
        {
          "id": "p3",
          "target": "Crushes cane at a rate no gang of workers could match by hand",
          "label": "Sugar mill"
        },
        {
          "id": "p4",
          "target": "Moves a container from wharf to shop in a single trip",
          "label": "Delivery truck"
        },
        {
          "id": "p5",
          "target": "Keeps the accounts and stock records in minutes instead of days",
          "label": "Computer and accounting software"
        },
        {
          "id": "p6",
          "target": "Bakes four hundred loaves an hour at an even temperature",
          "label": "Deck oven"
        },
        {
          "id": "p7",
          "target": "Pumps water to the fields instead of carrying it in buckets",
          "label": "Irrigation pump"
        },
        {
          "id": "p8",
          "target": "Cuts cane rows far faster than a crew with cutlasses",
          "label": "Mechanical harvester"
        }
      ]
    },
    "pob-s5-4":     {
      "title": "Cottage or Factory",
      "subtitle": "Sort each feature of production into a cottage industry or a factory.",
      "kind": "sort",
      "categories": [
        {
          "id": "cottage",
          "label": "Cottage industry"
        },
        {
          "id": "factory",
          "label": "Factory"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "Work done at home by members of one family",
          "category": "cottage"
        },
        {
          "id": "i2",
          "label": "Hundreds of identical units coming off a powered line",
          "category": "factory"
        },
        {
          "id": "i3",
          "label": "Simple hand tools and a small kiln in the yard",
          "category": "cottage"
        },
        {
          "id": "i4",
          "label": "Inspectors checking output against a written specification",
          "category": "factory"
        },
        {
          "id": "i5",
          "label": "Skills passed down from mother to daughter",
          "category": "cottage"
        },
        {
          "id": "i6",
          "label": "Raw materials bought in bulk on a supply contract",
          "category": "factory"
        },
        {
          "id": "i7",
          "label": "Goods sold on market day and to hotel gift shops",
          "category": "cottage"
        },
        {
          "id": "i8",
          "label": "Each job timed and paid by the hour against a target",
          "category": "factory"
        }
      ]
    },
    "pob-s5-5":     {
      "title": "Who Does What",
      "subtitle": "Match each small Caribbean firm to the function it performs for the economy.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "Supplies hotels with vegetables grown a mile away",
          "label": "Local farmer"
        },
        {
          "id": "p2",
          "target": "Repairs the delivery vans of a large distributor",
          "label": "Village garage"
        },
        {
          "id": "p3",
          "target": "Takes on garment assembly subcontracted by an exporter",
          "label": "Small sewing shop"
        },
        {
          "id": "p4",
          "target": "Sells goods on credit to households in the district",
          "label": "Rural shop"
        },
        {
          "id": "p5",
          "target": "Runs island tours the big hotels do not organise",
          "label": "Tour guide"
        },
        {
          "id": "p6",
          "target": "Bakes bread for a village the supermarket chain does not serve",
          "label": "Bakery"
        },
        {
          "id": "p7",
          "target": "Turns local fruit into jam and pepper sauce for gift shops",
          "label": "Food processor"
        },
        {
          "id": "p8",
          "target": "Cleans and launders linen for the hotels on the strip",
          "label": "Laundry service"
        }
      ]
    },
    "pob-s5-6":     {
      "title": "Advantage or Disadvantage",
      "subtitle": "Sort each fact about a small firm into an advantage it enjoys or a disadvantage it carries.",
      "kind": "sort",
      "categories": [
        {
          "id": "adv",
          "label": "Advantage"
        },
        {
          "id": "dis",
          "label": "Disadvantage"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "The owner decides and acts on the same day",
          "category": "adv"
        },
        {
          "id": "i2",
          "label": "Banks ask for security the owner does not have",
          "category": "dis"
        },
        {
          "id": "i3",
          "label": "Customers are known by name and given credit",
          "category": "adv"
        },
        {
          "id": "i4",
          "label": "Bulk discounts are out of reach at small order sizes",
          "category": "dis"
        },
        {
          "id": "i5",
          "label": "Start-up money can come from savings and family",
          "category": "adv"
        },
        {
          "id": "i6",
          "label": "The owner must be buyer, accountant and salesperson at once",
          "category": "dis"
        },
        {
          "id": "i7",
          "label": "A sole trader's own property stands behind business debts",
          "category": "dis"
        },
        {
          "id": "i8",
          "label": "A niche too small for a chain can be served profitably",
          "category": "adv"
        }
      ]
    },
    "pob-s5-7":     {
      "title": "Growth Route Sorter",
      "subtitle": "Sort each expansion into internal growth, horizontal integration or vertical integration.",
      "kind": "sort",
      "categories": [
        {
          "id": "internal",
          "label": "Internal growth"
        },
        {
          "id": "horizontal",
          "label": "Horizontal integration"
        },
        {
          "id": "vertical",
          "label": "Vertical integration"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "A bakery opens a second shop in the next town",
          "category": "internal"
        },
        {
          "id": "i2",
          "label": "Two supermarkets on the same street become one company",
          "category": "horizontal"
        },
        {
          "id": "i3",
          "label": "A sugar producer buys the distillery that turns its molasses into rum",
          "category": "vertical"
        },
        {
          "id": "i4",
          "label": "A hotel group builds a new wing out of retained profit",
          "category": "internal"
        },
        {
          "id": "i5",
          "label": "Two bakeries serving the same district merge",
          "category": "horizontal"
        },
        {
          "id": "i6",
          "label": "A food processor buys the farm that supplies its fruit",
          "category": "vertical"
        },
        {
          "id": "i7",
          "label": "A tour operator adds a second island using a bank loan",
          "category": "internal"
        },
        {
          "id": "i8",
          "label": "A hardware chain buys the importer that supplies it",
          "category": "vertical"
        }
      ]
    },
    "pob-s5-8":     {
      "title": "Linkage Sorter",
      "subtitle": "Sort each supporting activity into a backward linkage or a forward linkage of the main industry.",
      "kind": "sort",
      "categories": [
        {
          "id": "back",
          "label": "Backward linkage"
        },
        {
          "id": "fwd",
          "label": "Forward linkage"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "Farmers cut cane and deliver it to the sugar factory",
          "category": "back"
        },
        {
          "id": "i2",
          "label": "The factory's molasses is distilled into rum",
          "category": "fwd"
        },
        {
          "id": "i3",
          "label": "A workshop repairs the factory's machinery",
          "category": "back"
        },
        {
          "id": "i4",
          "label": "Bagasse left from the cane is burned to generate electricity",
          "category": "fwd"
        },
        {
          "id": "i5",
          "label": "A box factory supplies cartons for the packaged sugar",
          "category": "back"
        },
        {
          "id": "i6",
          "label": "Alumina from the refinery is smelted into aluminium",
          "category": "fwd"
        },
        {
          "id": "i7",
          "label": "A laundry washes linen for the hotels on the coast",
          "category": "back"
        },
        {
          "id": "i8",
          "label": "A visitor buys a straw hat from a village weaver",
          "category": "fwd"
        }
      ]
    },
    "pob-s5-9":     {
      "title": "Gain or Cost",
      "subtitle": "Sort each effect of business growth into a gain or a cost, and see who carries it.",
      "kind": "sort",
      "categories": [
        {
          "id": "gain",
          "label": "Gain"
        },
        {
          "id": "cost",
          "label": "Cost"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "Unit costs fall as machinery is used at full capacity",
          "category": "gain"
        },
        {
          "id": "i2",
          "label": "Decisions slow down through many layers of management",
          "category": "cost"
        },
        {
          "id": "i3",
          "label": "Two merged accounts departments become one and staff are made redundant",
          "category": "cost"
        },
        {
          "id": "i4",
          "label": "A larger order book wins bulk discounts from suppliers",
          "category": "gain"
        },
        {
          "id": "i5",
          "label": "The firm now dominates its market and raises its prices",
          "category": "cost"
        },
        {
          "id": "i6",
          "label": "More tax revenue and more jobs in the district",
          "category": "gain"
        },
        {
          "id": "i7",
          "label": "The owner no longer knows customers by name",
          "category": "cost"
        },
        {
          "id": "i8",
          "label": "Growth into new products spreads the risk of one market failing",
          "category": "gain"
        }
      ]
    },
    // PoB slice 7 — Section 1 The Nature of Business: one Play-tab lab per new lesson.
    "pob-s1-1":     {
      "title": "Barter Problems",
      "subtitle": "Sort each trading situation into the weakness of barter it shows.",
      "kind": "sort",
      "categories": [
        {
          "id": "wants",
          "label": "Double coincidence of wants"
        },
        {
          "id": "value",
          "label": "No common measure of value"
        },
        {
          "id": "split",
          "label": "Goods cannot be divided"
        },
        {
          "id": "keep",
          "label": "No store of value"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "A shoemaker needs rice, but the rice farmer already has all the shoes he needs",
          "category": "wants"
        },
        {
          "id": "i2",
          "label": "A trader must work out how many bags of yams equal one goat",
          "category": "value"
        },
        {
          "id": "i3",
          "label": "A customer wants nails worth half the price of a goat",
          "category": "split"
        },
        {
          "id": "i4",
          "label": "A fisherman's surplus fish rot before he finds anyone with plantains",
          "category": "keep"
        },
        {
          "id": "i5",
          "label": "A carpenter wants bread, but the baker wants a plumber, not a table",
          "category": "wants"
        },
        {
          "id": "i6",
          "label": "Two farmers argue over whether a bunch of bananas is worth three or five breadfruits",
          "category": "value"
        },
        {
          "id": "i7",
          "label": "A farmer cannot hand over a quarter of a live cow for a sack of corn",
          "category": "split"
        },
        {
          "id": "i8",
          "label": "A cane cutter cannot save this week's work to buy a bicycle next year",
          "category": "keep"
        }
      ]
    },
    "pob-s1-2":     {
      "title": "Money Check",
      "subtitle": "Sort each statement into a function of money or a quality of good money.",
      "kind": "sort",
      "categories": [
        {
          "id": "function",
          "label": "A function of money"
        },
        {
          "id": "quality",
          "label": "A quality of good money"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "It is accepted everywhere in the country",
          "category": "quality"
        },
        {
          "id": "i2",
          "label": "It lets a buyer and a seller trade without each wanting the other's goods",
          "category": "function"
        },
        {
          "id": "i3",
          "label": "It does not rot, rust or wear out quickly",
          "category": "quality"
        },
        {
          "id": "i4",
          "label": "It allows a price to be put on every good and service",
          "category": "function"
        },
        {
          "id": "i5",
          "label": "It can be divided into small amounts to pay an exact price",
          "category": "quality"
        },
        {
          "id": "i6",
          "label": "It lets a family keep its savings for a later purchase",
          "category": "function"
        },
        {
          "id": "i7",
          "label": "It is light enough to carry to market",
          "category": "quality"
        },
        {
          "id": "i8",
          "label": "It lets a loan be repaid in the same unit it was borrowed in",
          "category": "function"
        }
      ]
    },
    "pob-s1-3":     {
      "title": "Payment Desk",
      "subtitle": "Match each way of paying to the instrument it actually is.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "A written order telling a bank to pay J$15,000 from the drawer's account",
          "label": "Cheque"
        },
        {
          "id": "p2",
          "target": "The holder's own account is reduced the moment the card is used at the till",
          "label": "Debit card"
        },
        {
          "id": "p3",
          "target": "The issuer pays the shop now and the holder repays later, with interest if unpaid",
          "label": "Credit card"
        },
        {
          "id": "p4",
          "target": "Bought for a fixed sum at a post office by someone with no bank account",
          "label": "Money order"
        },
        {
          "id": "p5",
          "target": "The bank draws it on itself, so the money is already set aside for a large payment",
          "label": "Bank draft"
        },
        {
          "id": "p6",
          "target": "A seller orders a buyer to pay a stated sum on a stated date, and a bank may buy it before then",
          "label": "Bill of exchange"
        },
        {
          "id": "p7",
          "target": "A bank promises an exporter payment once the shipping documents are presented",
          "label": "Letter of credit"
        },
        {
          "id": "p8",
          "target": "Money held against a phone number and sent by phone",
          "label": "Mobile wallet"
        }
      ]
    },
    "pob-s1-4":     {
      "title": "System Sorter",
      "subtitle": "Sort each feature into a free-market, planned or traditional economy.",
      "kind": "sort",
      "categories": [
        {
          "id": "market",
          "label": "Free-market economy"
        },
        {
          "id": "planned",
          "label": "Planned economy"
        },
        {
          "id": "traditional",
          "label": "Traditional economy"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "Prices decide what is produced, because buyers and sellers agree them",
          "category": "market"
        },
        {
          "id": "i2",
          "label": "A government plan sets an output target for each industry",
          "category": "planned"
        },
        {
          "id": "i3",
          "label": "A family fishes and farms what its grandparents fished and farmed",
          "category": "traditional"
        },
        {
          "id": "i4",
          "label": "Private owners keep the profit and carry the loss",
          "category": "market"
        },
        {
          "id": "i5",
          "label": "The state owns the factories and decides which goods are made first",
          "category": "planned"
        },
        {
          "id": "i6",
          "label": "Occupations pass from parent to child",
          "category": "traditional"
        },
        {
          "id": "i7",
          "label": "Competition between firms keeps prices low and quality up",
          "category": "market"
        },
        {
          "id": "i8",
          "label": "Queues and shortages appear when the plan sets a price too low",
          "category": "planned"
        },
        {
          "id": "i9",
          "label": "Custom decides how the harvest is shared among the village",
          "category": "traditional"
        }
      ]
    },
    "pob-s1-5":     {
      "title": "Department Desk",
      "subtitle": "Match each task to the functional area that does it.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "Recruits a cashier and arranges her training",
          "label": "Human resources"
        },
        {
          "id": "p2",
          "target": "Agrees a price and a delivery date with the flour supplier",
          "label": "Purchasing"
        },
        {
          "id": "p3",
          "target": "Prepares the monthly accounts and the cash-flow forecast",
          "label": "Finance and accounting"
        },
        {
          "id": "p4",
          "target": "Sets the price of the new line and plans the radio advert",
          "label": "Marketing and sales"
        },
        {
          "id": "p5",
          "target": "Schedules the shifts so the order is filled by Friday",
          "label": "Production"
        },
        {
          "id": "p6",
          "target": "Stores the goods and books the van that will deliver them",
          "label": "Distribution and logistics"
        },
        {
          "id": "p7",
          "target": "Tests a cheaper recipe that keeps the same taste",
          "label": "Research and development"
        },
        {
          "id": "p8",
          "target": "Keeps the computer network and the customer records running",
          "label": "Administration and IT"
        }
      ]
    },
    "pob-s1-6":     {
      "title": "Ethics and Law Desk",
      "subtitle": "Match each issue to the area of business it belongs to.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "A label claims \"no added sugar\" while the product contains added syrup",
          "label": "Advertising and labelling"
        },
        {
          "id": "p2",
          "target": "A fifteen-year-old is hired to work night shifts in a factory",
          "label": "Employment"
        },
        {
          "id": "p3",
          "target": "Waste oil is poured into a drain that runs to the sea",
          "label": "The environment"
        },
        {
          "id": "p4",
          "target": "Two rivals agree to keep their prices at the same level",
          "label": "Competition"
        },
        {
          "id": "p5",
          "target": "A manager sells a customer list to another company without asking",
          "label": "Customer information"
        },
        {
          "id": "p6",
          "target": "A supplier is paid ninety days late although the contract says thirty",
          "label": "Contracts and suppliers"
        },
        {
          "id": "p7",
          "target": "A clerk changes the sales figures before the accounts are filed",
          "label": "Accounts and tax"
        },
        {
          "id": "p8",
          "target": "A buyer accepts a gift from a supplier bidding for the contract",
          "label": "Bribery and conflicts of interest"
        }
      ]
    },
    "pob-s1-7":     {
      "title": "Principle Check",
      "subtitle": "Match each operating principle to the rule it produces in daily work.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "Every sale is entered in the books on the day it is made",
          "label": "Integrity in the records"
        },
        {
          "id": "p2",
          "target": "Bills are paid on the agreed date, not when it suits the buyer",
          "label": "Fair dealing with suppliers"
        },
        {
          "id": "p3",
          "target": "The same rate of pay applies to the same job whoever does it",
          "label": "Respect for employees"
        },
        {
          "id": "p4",
          "target": "The year's accounts are audited before they are published",
          "label": "Accountability to owners"
        },
        {
          "id": "p5",
          "target": "Customer records are not shared outside the firm",
          "label": "Confidentiality"
        },
        {
          "id": "p6",
          "target": "A buyer may not own shares in a company bidding for the contract",
          "label": "No conflict of interest"
        },
        {
          "id": "p7",
          "target": "Waste is separated and sent to a licensed handler",
          "label": "Stewardship of the environment"
        },
        {
          "id": "p8",
          "target": "Prices are set from our own costs, never agreed with a rival",
          "label": "Competing on merit"
        }
      ]
    },
    "pob-s1-8":     {
      "title": "Consequence Desk",
      "subtitle": "Sort each consequence into the one the business bears and the one people outside it bear.",
      "kind": "sort",
      "categories": [
        {
          "id": "business",
          "label": "Borne by the business"
        },
        {
          "id": "outside",
          "label": "Borne by people outside it"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "A fine, a court order and legal costs",
          "category": "business"
        },
        {
          "id": "i2",
          "label": "Workers lose their jobs when the firm closes",
          "category": "outside"
        },
        {
          "id": "i3",
          "label": "Insurance premiums rise at the next renewal",
          "category": "business"
        },
        {
          "id": "i4",
          "label": "Customers are made ill by the unsafe product",
          "category": "outside"
        },
        {
          "id": "i5",
          "label": "The firm is struck off the list of approved government suppliers",
          "category": "business"
        },
        {
          "id": "i6",
          "label": "Small investors lose the money they put into the company",
          "category": "outside"
        },
        {
          "id": "i7",
          "label": "Skilled staff leave and recruitment becomes harder",
          "category": "business"
        },
        {
          "id": "i8",
          "label": "The community loses a local employer and the taxes it paid",
          "category": "outside"
        },
        {
          "id": "i9",
          "label": "Honest rivals lose sales to the firm that cut the corner",
          "category": "outside"
        },
        {
          "id": "i10",
          "label": "Banks charge more for a loan because the accounts are not trusted",
          "category": "business"
        }
      ]
    },
    "pob-s1-9":     {
      "title": "Careers Desk",
      "subtitle": "Match each business job to what the work mainly involves.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "Recording sales, purchases and payments in the books",
          "label": "Accounts clerk"
        },
        {
          "id": "p2",
          "target": "Checking another firm's accounts against its records",
          "label": "Auditor"
        },
        {
          "id": "p3",
          "target": "Visiting shops to take orders for a company's products",
          "label": "Sales representative"
        },
        {
          "id": "p4",
          "target": "Recruiting staff and keeping their records and training",
          "label": "Human resource officer"
        },
        {
          "id": "p5",
          "target": "Following an order from the supplier to the customer's door",
          "label": "Supply chain officer"
        },
        {
          "id": "p6",
          "target": "Running a shift so the output target is met safely",
          "label": "Production supervisor"
        },
        {
          "id": "p7",
          "target": "Answering customers' calls and solving their problems",
          "label": "Customer service agent"
        },
        {
          "id": "p8",
          "target": "Owning the business and carrying its risk",
          "label": "Entrepreneur"
        }
      ]
    },
    "pob-s3-1":     {
      "title": "Motive Sorter",
      "subtitle": "Sort each reason for starting a business into the kind of motive it is.",
      "kind": "sort",
      "categories": [
        {
          "id": "pull",
          "label": "A pull: an opportunity the owner can see"
        },
        {
          "id": "push",
          "label": "A push: no job, or too little pay"
        },
        {
          "id": "family",
          "label": "Family tradition or service to a community"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "A trained chef leaves a hotel kitchen to cook for weddings on her own account",
          "category": "pull"
        },
        {
          "id": "i2",
          "label": "A machine operator is made redundant when the factory closes",
          "category": "push"
        },
        {
          "id": "i3",
          "label": "A district has no laundry near its hotels, and a resident opens one",
          "category": "pull"
        },
        {
          "id": "i4",
          "label": "A father's hardware shop passes to his daughter",
          "category": "family"
        },
        {
          "id": "i5",
          "label": "A teacher sells snacks at break because the salary will not carry the household",
          "category": "push"
        },
        {
          "id": "i6",
          "label": "A youth group starts a homework centre for children with nowhere quiet to study",
          "category": "family"
        }
      ]
    },
    "pob-s3-2":     {
      "title": "Feasibility Gate",
      "subtitle": "Sort each test of the idea into the part of the study it belongs to.",
      "kind": "sort",
      "categories": [
        {
          "id": "market",
          "label": "Market feasibility"
        },
        {
          "id": "technical",
          "label": "Technical and operational feasibility"
        },
        {
          "id": "financial",
          "label": "Financial feasibility"
        },
        {
          "id": "people",
          "label": "The people and the permissions"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "Counting the customers who pass the shop between four and six in the evening",
          "category": "market"
        },
        {
          "id": "i2",
          "label": "Asking thirty households what they pay now for the same service",
          "category": "market"
        },
        {
          "id": "i3",
          "label": "Checking that one oven can bake the loaves four hotels order each week",
          "category": "technical"
        },
        {
          "id": "i4",
          "label": "Written quotations from two suppliers of flour and the delivery days they promise",
          "category": "technical"
        },
        {
          "id": "i5",
          "label": "Working out the sales needed each month to cover rent and wages",
          "category": "financial"
        },
        {
          "id": "i6",
          "label": "Testing the figures again as if sales reach only half the forecast",
          "category": "financial"
        },
        {
          "id": "i7",
          "label": "Confirming a food handler's permit can be had for the premises",
          "category": "people"
        },
        {
          "id": "i8",
          "label": "Deciding who will run the business and what they know",
          "category": "people"
        }
      ]
    },
    "pob-s3-3":     {
      "title": "Compliance Desk",
      "subtitle": "Match each step of setting up legally to the office that issues it.",
      "kind": "match",
      "pairs": [
        {
          "id": "p1",
          "target": "Registers a business name or incorporates a company, and receives its annual return",
          "label": "Companies Office of Jamaica"
        },
        {
          "id": "p2",
          "target": "Issues the Tax Registration Number, registers income tax and, past the threshold, GCT",
          "label": "Tax Administration Jamaica"
        },
        {
          "id": "p3",
          "target": "Registers an employer for NIS, NHT and HEART and receives the monthly payments",
          "label": "Ministry of Labour and Social Security and the statutory funds"
        },
        {
          "id": "p4",
          "target": "Issues the trade licence for the kind of business and approves its sign",
          "label": "The parish council"
        },
        {
          "id": "p5",
          "target": "Issues the food handler's permit and inspects the kitchen",
          "label": "The parish health authority"
        },
        {
          "id": "p6",
          "target": "Licenses tourist accommodation",
          "label": "Jamaica Tourist Board"
        }
      ]
    },
    "pob-s3-4":     {
      "title": "Security Desk",
      "subtitle": "Sort each way of getting money into what a lender takes, a source that needs less, or the price paid for it.",
      "kind": "sort",
      "categories": [
        {
          "id": "security",
          "label": "What a lender takes as security"
        },
        {
          "id": "less",
          "label": "A source that needs less security"
        },
        {
          "id": "price",
          "label": "The price of money with weaker security"
        }
      ],
      "items": [
        {
          "id": "i1",
          "label": "A house with a registered title, charged to the bank",
          "category": "security"
        },
        {
          "id": "i2",
          "label": "A third person who signs to repay if the borrower does not",
          "category": "security"
        },
        {
          "id": "i3",
          "label": "A deposit held at the same institution that is lending",
          "category": "security"
        },
        {
          "id": "i4",
          "label": "A credit union lending a member against her shares",
          "category": "less"
        },
        {
          "id": "i5",
          "label": "A supplier who delivers goods now and is paid in ninety days",
          "category": "less"
        },
        {
          "id": "i6",
          "label": "An outside owner who puts in equity and takes a share of the profit",
          "category": "less"
        },
        {
          "id": "i7",
          "label": "A higher rate because there is no title to pledge",
          "category": "price"
        },
        {
          "id": "i8",
          "label": "Repayment over fewer years because the security is thin",
          "category": "price"
        }
      ]
    },
    "pob-s8-1": {
      title: "Regulator Desk",
      subtitle: "Sort each job into the body whose remit it actually is.",
      kind: "sort",
      categories: [
        { id: "boj", label: "Bank of Jamaica" },
        { id: "fsc", label: "Financial Services Commission" },
        { id: "jdic", label: "Jamaica Deposit Insurance Corporation" },
        { id: "our", label: "Office of Utilities Regulation" },
      ],
      items: [
        { id: "i1", label: "Sets monetary policy and issues the currency", category: "boj" },
        { id: "i2", label: "Supervises the commercial banks, merchant banks and building societies that take deposits", category: "boj" },
        { id: "i3", label: "Licenses insurance companies and supervises the securities industry and pension funds", category: "fsc" },
        { id: "i4", label: "Protects a small depositor when a deposit-taking institution fails", category: "jdic" },
        { id: "i5", label: "Insures deposits up to a limit it publishes and reviews", category: "jdic" },
        { id: "i6", label: "Reviews the rates and standards of the electricity and water providers", category: "our" },
        { id: "i7", label: "Requires a bank to hold enough capital and liquid assets to pay what it owes", category: "boj" },
        { id: "i8", label: "Belongs in an answer about a wrong utility bill, not about a bank account", category: "our" },
      ],
    },
    "pob-s8-2": {
      title: "Supervision Ledger",
      subtitle: "Sort each item into what the business must send, what supervision costs and what it gets back.",
      kind: "sort",
      categories: [
        { id: "send", label: "What it must send or allow" },
        { id: "cost", label: "What it costs the business" },
        { id: "gain", label: "What it gets back" },
      ],
      items: [
        { id: "i1", label: "Periodic returns on deposits, loans, capital and liquid assets", category: "send" },
        { id: "i2", label: "Records the supervisor can inspect, and examiners admitted on site", category: "send" },
        { id: "i3", label: "Notice of a change of directors or of ownership", category: "send" },
        { id: "i4", label: "Compliance staff and systems, and an annual audit", category: "cost" },
        { id: "i5", label: "Capital that must be held and therefore cannot be lent out", category: "cost" },
        { id: "i6", label: "A licence it can trade on, and the confidence of depositors", category: "gain" },
        { id: "i7", label: "Access to the payments system and cheaper funds", category: "gain" },
        { id: "i8", label: "Penalties for a return that is late or wrong", category: "cost" },
      ],
    },
    "pob-s8-3": {
      title: "Paycheck Plan",
      subtitle: "Sort a month's calls on the money into needs, wants and saving.",
      kind: "sort",
      categories: [
        { id: "need", label: "Need - cannot be postponed" },
        { id: "want", label: "Want - can be postponed" },
        { id: "save", label: "Saving - paid first" },
      ],
      items: [
        { id: "i1", label: "Rent for the month", category: "need" },
        { id: "i2", label: "Food for the household", category: "need" },
        { id: "i3", label: "Transport to work and school fees", category: "need" },
        { id: "i4", label: "Medicines for a sick child", category: "need" },
        { id: "i5", label: "A night out at the movies", category: "want" },
        { id: "i6", label: "The newer phone", category: "want" },
        { id: "i7", label: "Money put into the emergency fund", category: "save" },
        { id: "i8", label: "A deposit into the credit union account", category: "save" },
      ],
    },
    "pob-s8-4": {
      title: "Save or Invest",
      subtitle: "Sort each instrument into saving or investing, and check what it costs to get the money back.",
      kind: "sort",
      categories: [
        { id: "save", label: "Saving - safe and within reach" },
        { id: "invest", label: "Investing - can rise or fall" },
      ],
      items: [
        { id: "i1", label: "An ordinary deposit account at a bank", category: "save" },
        { id: "i2", label: "A credit union deposit", category: "save" },
        { id: "i3", label: "A partner plan, paid every period until your turn comes", category: "save" },
        { id: "i4", label: "A short fixed deposit held to its date", category: "save" },
        { id: "i5", label: "Credit union shares that can earn a dividend", category: "invest" },
        { id: "i6", label: "A unit trust or mutual fund managed for a fee", category: "invest" },
        { id: "i7", label: "A bond that pays interest and returns the principal at the end", category: "invest" },
        { id: "i8", label: "Land and property that can produce rent and gain in value", category: "invest" },
      ],
    },
    "pob-s8-5": {
      title: "Own Money Desk",
      subtitle: "Match each source of the owner's own money to what it can do and what it costs.",
      kind: "match",
      pairs: [
        { id: "p1", label: "The owner's own savings", target: "Money already earned and put in: no interest, no security and no repayment date, and every decision stays with the owner" },
        { id: "p2", label: "A partner's contribution", target: "Cash from someone joining the business, which buys a share of the profit and a voice in decisions that stays after a lender would have gone" },
        { id: "p3", label: "Family money given as a gift", target: "Needs no repayment, but can arrive with expectations about how the business is run" },
        { id: "p4", label: "Family money lent", target: "Must be repaid, often without interest and often without a written agreement, so each side remembers different terms" },
        { id: "p5", label: "A bank loan", target: "Keeps every decision with the owner, but must be repaid with interest and is usually secured on the assets" },
        { id: "p6", label: "Personal capital", target: "The owner's own money in the business, entered in the accounts as capital rather than as a liability" },
      ],
    },
    "pob-s9-1": {
      title: "State Duties Desk",
      subtitle: "Sort each duty of government into the part of the economy it holds together.",
      kind: "sort",
      categories: [
        { id: "law", label: "Law, order and property" },
        { id: "prot", label: "Protection and public goods" },
        { id: "econ", label: "Managing the economy as a whole" },
      ],
      items: [
        { id: "i1", label: "Courts that enforce a contract and settle a commercial dispute", category: "law" },
        { id: "i2", label: "A police force and a system of prisons", category: "law" },
        { id: "i3", label: "A registry that records who owns each parcel of land", category: "law" },
        { id: "i4", label: "Inspectors who test food and weigh goods offered for sale", category: "prot" },
        { id: "i5", label: "A minimum wage and safety rules at work", category: "prot" },
        { id: "i6", label: "Street lighting and flood control that no firm could charge for", category: "prot" },
        { id: "i7", label: "Pensions and disability support for people who cannot work", category: "prot" },
        { id: "i8", label: "Raising taxes and public spending to keep employment up and prices steady", category: "econ" },
        { id: "i9", label: "The central bank raising interest rates to hold inflation down", category: "econ" },
      ],
    },
    "pob-s9-2": {
      title: "Help for Firms Desk",
      subtitle: "Drag each form of help to the job it does.",
      kind: "match",
      pairs: [
        { id: "p1", label: "Tax holiday", target: "The firm keeps the tax it would otherwise pay over for an agreed period, in return for investing, expanding or taking on staff" },
        { id: "p2", label: "Duty-free concession", target: "Imported inputs or equipment come in without the customs duty, which lowers the cost of setting up or producing" },
        { id: "p3", label: "Grant", target: "Part of a cost is paid outright, such as training staff or buying machinery, and nothing is repaid" },
        { id: "p4", label: "Subsidised credit", target: "A loan below the market rate, or with easier security, usually through a development bank" },
        { id: "p5", label: "Export support", target: "Trade fairs, buyers' missions and market information that help a firm find buyers overseas" },
        { id: "p6", label: "Free zone", target: "An area where imported inputs enter free of duty on condition that most of the output is exported" },
        { id: "p7", label: "Business development services", target: "Free or cheap advice and training on the plan, the accounts, marketing and quality" },
        { id: "p8", label: "Procurement set-aside", target: "Part of the state's own buying is kept for small local suppliers" },
      ],
    },
},
  // --------------------------------------------------------------------------
  "edpm": {
    "edpm-l1-1": {
      title: "Departments and their Jobs",
      subtitle: "Drag each department to the work it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Office manager", label: "Plans, organises and controls the work of the office so information flows" },
        { id: "p2", target: "Accounts department", label: "Records money received and paid out and prepares the payroll" },
        { id: "p3", target: "Human resources department", label: "Recruits staff, keeps personnel records and looks after welfare" },
        { id: "p4", target: "Sales and marketing department", label: "Finds customers, promotes the product and processes orders" },
        { id: "p5", target: "Purchasing department", label: "Orders the goods and materials the firm needs and checks deliveries" },
        { id: "p6", target: "The office", label: "The place where information is received, recorded, processed and passed on" },
      ],
    },
    "edpm-l1-2": {
      title: "The Document Processing Cycle",
      subtitle: "Arrange the stages of processing a business document in order.",
      kind: "order",
      items: [
        { id: "o1", label: "Information comes in from inside or outside the firm", order: 1 },
        { id: "o2", label: "The information is recorded in a suitable form", order: 2 },
        { id: "o3", label: "The document is drafted from the recorded information", order: 3 },
        { id: "o4", label: "The draft is checked and verified for accuracy", order: 4 },
        { id: "o5", label: "The document is produced and signed or authorised", order: 5 },
        { id: "o6", label: "Copies are distributed to the people who need them", order: 6 },
        { id: "o7", label: "A copy is filed for future reference", order: 7 },
      ],
    },
    "edpm-l1-3": {
      title: "Classification and Filing of Records",
      subtitle: "Drag each filing method to the way it arranges records.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Alphabetical classification", label: "Records kept in the order of the letters of the alphabet" },
        { id: "p2", target: "Subject classification", label: "Records arranged by topic or subject, as in a library" },
        { id: "p3", target: "Geographical classification", label: "Records arranged by town, district or sales territory" },
        { id: "p4", target: "Numerical classification", label: "Records numbered so new files can be added without disturbing others" },
        { id: "p5", target: "Chronological classification", label: "Records arranged by date or by invoice number as they arrive" },
        { id: "p6", target: "Out guide", label: "A card left in the file to show which document has been removed and who has it" },
      ],
    },
    "edpm-l2-1": {
      title: "Hardware and Office Equipment",
      subtitle: "Drag each item of hardware to what it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "CPU", label: "Processes data and carries out the instructions of the program" },
        { id: "p2", target: "Hard disk drive", label: "Stores programs and files permanently, even when the power is off" },
        { id: "p3", target: "RAM", label: "Holds data being worked on and loses it when the power is switched off" },
        { id: "p4", target: "Inkjet printer", label: "Prints by spraying tiny droplets of ink onto the page" },
        { id: "p5", target: "Scanner", label: "Reads printed text or pictures and makes a digital copy" },
        { id: "p6", target: "Uninterruptible power supply", label: "Keeps the computer running for a few minutes when the power fails" },
      ],
    },
    "edpm-l2-2": {
      title: "Software and File Management",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Word processor", label: "A program used to type, edit, format and print text documents" },
        { id: "p2", target: "Spreadsheet", label: "A program of rows and columns used for calculations and charts" },
        { id: "p3", target: "Database", label: "A program for storing, searching and reporting on structured records" },
        { id: "p4", target: "Presentation software", label: "A program used to build slides and show them to an audience" },
        { id: "p5", target: "File extension", label: "The part of a file name that shows what kind of file it is, such as .docx" },
        { id: "p6", target: "Folder", label: "A named area on a disk where related files are kept together" },
      ],
    },
    "edpm-l2-3": {
      title: "Keyboarding Technique",
      subtitle: "Sort each habit into Correct technique or Poor technique.",
      kind: "sort",
      categories: [
        { id: "ok", label: "Correct technique" },
        { id: "bad", label: "Poor technique" },
      ],
      items: [
        { id: "i1", label: "Keeping the wrists level and floating above the home row", category: "ok" },
        { id: "i2", label: "Using the correct finger for each key", category: "ok" },
        { id: "i3", label: "Sitting with the back straight and both feet flat on the floor", category: "ok" },
        { id: "i4", label: "Watching the copy or the screen instead of the keys", category: "ok" },
        { id: "i5", label: "Resting the wrists heavily on the desk while typing", category: "bad" },
        { id: "i6", label: "Looking down at the keyboard for every key", category: "bad" },
        { id: "i7", label: "Typing with two fingers and hammering the keys", category: "bad" },
        { id: "i8", label: "Slouching in the chair with the feet on the chair rungs", category: "bad" },
      ],
    },
    "edpm-l3-1": {
      title: "Formatting and Editing Documents",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Justified alignment", label: "Lining a paragraph up evenly on both the left and right margins" },
        { id: "p2", target: "Ctrl + C", label: "The keyboard shortcut that copies selected text to the clipboard" },
        { id: "p3", target: "Ctrl + V", label: "The keyboard shortcut that puts copied text into the document" },
        { id: "p4", target: "Find and replace", label: "Correcting every occurrence of the same mistake in one operation" },
        { id: "p5", target: "Margins", label: "The blank space between the text and the edge of the paper" },
        { id: "p6", target: "Double line spacing", label: "Spacing that leaves one blank line between each line of text" },
      ],
    },
    "edpm-l3-2": {
      title: "Business and Meeting Documents",
      subtitle: "Drag each document to what it is used for.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Invoice", label: "Sent to a customer giving details of goods supplied and money due" },
        { id: "p2", target: "Memorandum", label: "A short note sent internally to another member of the same firm" },
        { id: "p3", target: "Notice of meeting", label: "Tells members when and where a meeting will be held and what is on the agenda" },
        { id: "p4", target: "Minutes", label: "The formal record of what was said and decided at a meeting" },
        { id: "p5", target: "Covering letter", label: "A letter sent with an enclosed document that was requested" },
        { id: "p6", target: "Curriculum vitae", label: "A summary of a job applicant's education, skills and experience" },
      ],
    },
    "edpm-l3-3": {
      title: "Presenting Information with Tables and Graphics",
      subtitle: "Drag each chart or feature to what it is best for.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Pie chart", label: "Shows how each part contributes to a whole amount" },
        { id: "p2", target: "Bar chart", label: "Compares the size of separate categories side by side" },
        { id: "p3", target: "Line graph", label: "Shows how a value changes over a period of time" },
        { id: "p4", target: "Flow chart", label: "Shows the steps in a process or the levels of an organisation" },
        { id: "p5", target: "Column heading", label: "A row at the top of a table naming what is in each column" },
        { id: "p6", target: "Font and style", label: "The same type and size of lettering used consistently throughout a document" },
      ],
    },
    "edpm-l4-1": {
      title: "Spreadsheet Fundamentals",
      subtitle: "Drag each spreadsheet term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Cell", label: "The intersection of a column and a row, addressed as B7" },
        { id: "p2", target: "Column", label: "A vertical set of cells labelled A, B, C and so on" },
        { id: "p3", target: "Row", label: "A horizontal set of cells labelled 1, 2, 3 and so on" },
        { id: "p4", target: "Range", label: "Two or more selected cells written as A1:C5" },
        { id: "p5", target: "Formula bar", label: "The box that shows the contents of the active cell and any formula in it" },
        { id: "p6", target: "Sheet tab", label: "The tab at the bottom of the window that shows each sheet in the file" },
      ],
    },
    "edpm-l4-2": {
      title: "Formulas and Functions",
      subtitle: "Drag each function or reference to what it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "SUM function", label: "Adds the values in a range, written as =SUM(B2:B10)" },
        { id: "p2", target: "AVERAGE function", label: "Works out the mean value of a range of cells" },
        { id: "p3", target: "MAX function", label: "Returns the largest value in a range" },
        { id: "p4", target: "COUNT function", label: "Counts how many cells in a range hold numbers" },
        { id: "p5", target: "IF function", label: "Displays a message only when a condition is met" },
        { id: "p6", target: "Absolute reference", label: "A cell reference that stays the same when copied, written as $B$2" },
      ],
    },
    "edpm-l4-3": {
      title: "Spreadsheets in Business Documents",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Line total", label: "The quantity ordered multiplied by the unit price" },
        { id: "p2", target: "VAT", label: "A tax added to the bill on most goods and services" },
        { id: "p3", target: "Discount", label: "A reduction in the price for buying in bulk or paying early" },
        { id: "p4", target: "Amount due", label: "The money the customer owes after any discount is taken off" },
        { id: "p5", target: "Due date", label: "The date by which the payment must reach the seller" },
        { id: "p6", target: "Credit note", label: "A document sent when goods are returned, reducing the amount owed" },
      ],
    },
    "edpm-l5-1": {
      title: "Databases and Structured Information",
      subtitle: "Drag each database term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Database", label: "A collection of related records stored so they can be searched and sorted" },
        { id: "p2", target: "Record", label: "All the information held about one person or item" },
        { id: "p3", target: "Field", label: "A single piece of information about a record, such as a surname" },
        { id: "p4", target: "Primary key", label: "The field that identifies each record uniquely, such as a customer number" },
        { id: "p5", target: "Sort", label: "Arranging records in order, for example alphabetically by surname" },
        { id: "p6", target: "Query", label: "Showing only the records that meet a condition, such as all overdue accounts" },
      ],
    },
    "edpm-l5-2": {
      title: "Presentations and Desktop Publishing",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Title slide", label: "The first slide, giving the title of the talk and the presenter" },
        { id: "p2", target: "Layout", label: "The way text, pictures and white space are arranged on a page or slide" },
        { id: "p3", target: "Font", label: "The typeface and size chosen for the text of a document or slide" },
        { id: "p4", target: "House style", label: "The same colours and fonts used throughout a firm's material" },
        { id: "p5", target: "Desktop publishing", label: "Preparing a poster, leaflet or booklet that combines text and graphics" },
        { id: "p6", target: "Footer", label: "A note printed at the bottom of every page, often carrying the page number" },
      ],
    },
    "edpm-l5-3": {
      title: "Electronic Communication and Security",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Email", label: "A program used to send and receive written messages over the internet" },
        { id: "p2", target: "Password", label: "A secret set of characters that proves a user's identity" },
        { id: "p3", target: "Firewall", label: "Software that checks incoming data and blocks unauthorised access" },
        { id: "p4", target: "Encryption", label: "Scrambling a message so that only the intended reader can make sense of it" },
        { id: "p5", target: "Phishing", label: "A message that pretends to come from a bank in order to steal your details" },
        { id: "p6", target: "Malware", label: "Software written deliberately to damage a system or steal data" },
      ],
    },
    "edpm-l6-1": {
      title: "Reprographics and Document Finishing",
      subtitle: "Drag each term to what it means.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Photocopier", label: "Produces many copies quickly by transferring toner onto the paper" },
        { id: "p2", target: "Binding", label: "Joining the pages of a document along one edge so it holds together" },
        { id: "p3", target: "Collating", label: "Arranging the pages of each copy into the correct order" },
        { id: "p4", target: "Letter fold", label: "Folding a document into three panels for posting in a window envelope" },
        { id: "p5", target: "Laminating", label: "Covering a finished document with a thin plastic film so it lasts longer" },
        { id: "p6", target: "Laser printer", label: "The machine that prints a large number of pages quickly from a computer file" },
      ],
    },
    "edpm-l6-2": {
      title: "Mail, Reception and the Telephone",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Mail register", label: "The book in which every item of incoming and outgoing mail is listed" },
        { id: "p2", target: "Receptionist", label: "The member of staff who greets visitors and directs them to the right officer" },
        { id: "p3", target: "Telephone message", label: "A written note of a caller's name, number and message when the person called is out" },
        { id: "p4", target: "Telephone greeting", label: "The answer that gives the firm's name and your own name when a call comes in" },
        { id: "p5", target: "Appointment book", label: "The book in which appointments and expected visitors are recorded" },
        { id: "p6", target: "Courier service", label: "A delivery service used for urgent or valuable documents" },
      ],
    },
    "edpm-l6-3": {
      title: "Safety, Security and the Environment in the Office",
      subtitle: "Sort each habit into Good practice or Bad practice.",
      kind: "sort",
      categories: [
        { id: "ok", label: "Good practice" },
        { id: "bad", label: "Bad practice" },
      ],
      items: [
        { id: "i1", label: "Keeping gangways and fire exits clear", category: "ok" },
        { id: "i2", label: "Locking confidential files away in a cabinet each evening", category: "ok" },
        { id: "i3", label: "Reporting a frayed electrical cable at once", category: "ok" },
        { id: "i4", label: "Backing up computer files regularly and recycling waste paper", category: "ok" },
        { id: "i5", label: "Trailing cables across a walkway", category: "bad" },
        { id: "i6", label: "Leaving a visitor to walk unaccompanied through the office", category: "bad" },
        { id: "i7", label: "Sharing your password with a colleague", category: "bad" },
        { id: "i8", label: "Stacking boxes in front of the fire exit", category: "bad" },
      ],
    },
    "edpm-s1-1": {
      title: "Computer Usage: Advantages and Disadvantages",
      subtitle: "Sort each statement into Advantage or Disadvantage.",
      kind: "sort",
      categories: [
        { id: "adv", label: "Advantage" },
        { id: "dis", label: "Disadvantage" },
      ],
      items: [
        { id: "i1", label: "Work is done far faster and without arithmetic slips", category: "adv" },
        { id: "i2", label: "Records are stored, searched and retrieved in seconds", category: "adv" },
        { id: "i3", label: "The same routine task is repeated without tiredness", category: "adv" },
        { id: "i4", label: "Programs, licences, training and maintenance cost money", category: "dis" },
        { id: "i5", label: "A failed disk or a virus can destroy years of records", category: "dis" },
        { id: "i6", label: "The office stops when the power or the network fails", category: "dis" },
      ],
    },
    "edpm-s1-2": {
      title: "Storage Media and their Uses",
      subtitle: "Match each storage medium to the office job it suits.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Solid-state drive", label: "The internal store that keeps programs and files and has no moving parts" },
        { id: "p2", target: "Magnetic tape", label: "Cheap, high-capacity storage used for long archives and nightly backups" },
        { id: "p3", target: "DVD", label: "An optical disc used to send a finished copy that the reader cannot change" },
        { id: "p4", target: "USB flash drive", label: "A small removable chip drive for carrying a presentation to a meeting" },
        { id: "p5", target: "Memory card", label: "The removable chip that holds photographs taken on a digital camera" },
        { id: "p6", target: "Cloud storage", label: "Space on a provider's servers reached over the internet and shared with colleagues" },
      ],
    },
    "edpm-s1-3": {
      title: "System Software or Application Software",
      subtitle: "Sort each program into the class it belongs to.",
      kind: "sort",
      categories: [
        { id: "sys", label: "System software" },
        { id: "app", label: "Application software" },
      ],
      items: [
        { id: "i1", label: "Operating system", category: "sys" },
        { id: "i2", label: "Device driver for a printer", category: "sys" },
        { id: "i3", label: "Antivirus utility program", category: "sys" },
        { id: "i4", label: "Word processor", category: "app" },
        { id: "i5", label: "Spreadsheet", category: "app" },
        { id: "i6", label: "Web browser", category: "app" },
      ],
    },
    "edpm-s2-1": {
      title: "Posture at the Computer",
      subtitle: "Sort each seated habit into Correct posture or Poor posture.",
      kind: "sort",
      categories: [
        { id: "ok", label: "Correct posture" },
        { id: "bad", label: "Poor posture" },
      ],
      items: [
        { id: "i1", label: "Screen at eye level about an arm's length away", category: "ok" },
        { id: "i2", label: "Chair backrest supporting the lower back", category: "ok" },
        { id: "i3", label: "Elbows close to the body at about a right angle", category: "ok" },
        { id: "i4", label: "Screen facing a bright window so that glare falls on it", category: "bad" },
        { id: "i5", label: "Keyboard too high, so the wrists bend upward to reach it", category: "bad" },
        { id: "i6", label: "Twisting sideways in the chair to face the desk", category: "bad" },
      ],
    },
    "edpm-s2-2": {
      title: "Special Keys and What They Do",
      subtitle: "Match each special key to its job.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Shift", label: "Produces one capital letter or the upper symbol while it is held down" },
        { id: "p2", target: "Caps Lock", label: "Locks the letters into capitals until it is pressed again" },
        { id: "p3", target: "Tab", label: "Moves the cursor to the next tab stop or the next field" },
        { id: "p4", target: "Backspace", label: "Deletes the character to the left of the cursor" },
        { id: "p5", target: "Delete", label: "Deletes the character to the right of the cursor or the selected text" },
        { id: "p6", target: "Ctrl + Z", label: "Undoes the last action" },
      ],
    },
    "edpm-s2-3": {
      title: "From Marked Manuscript to Corrected Typescript",
      subtitle: "Arrange the steps a keyboarder takes in order.",
      kind: "order",
      items: [
        { id: "o1", label: "Read the marked manuscript through and make sure every sign is understood", order: 1 },
        { id: "o2", label: "Query any sign that is not clear before typing", order: 2 },
        { id: "o3", label: "Type the draft from the manuscript", order: 3 },
        { id: "o4", label: "Correct the typescript from the top of the page downwards, applying each sign and ticking it off", order: 4 },
        { id: "o5", label: "Compare the corrected typescript with the marked manuscript, mark by mark", order: 5 },
        { id: "o6", label: "Proofread the finished typescript and return the manuscript with it", order: 6 },
      ],
    },
    "edpm-s2-4": {
      title: "Typescript Preparation Rules",
      subtitle: "Sort each habit into Rule to follow or Not a rule.",
      kind: "sort",
      categories: [
        { id: "rule", label: "Rule to follow" },
        { id: "no", label: "Not a rule" },
      ],
      items: [
        { id: "i1", label: "Typing on one side of the sheet only", category: "rule" },
        { id: "i2", label: "Leaving a wider left margin for binding", category: "rule" },
        { id: "i3", label: "Proofreading the finished typescript before it is released", category: "rule" },
        { id: "i4", label: "Typing on both sides to save paper", category: "no" },
        { id: "i5", label: "Changing the author's wording to improve the style", category: "no" },
        { id: "i6", label: "Printing the pages before the signs have been applied", category: "no" },
      ],
    },
    "edpm-s2-5": {
      title: "Typing Proficiency Terms",
      subtitle: "Match each term to its meaning.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Gross words per minute", label: "The raw speed, counting every five characters struck as one word" },
        { id: "p2", target: "Net words per minute", label: "The speed after a penalty is deducted for each uncorrected error" },
        { id: "p3", target: "Touch typing", label: "Typing on the home row without looking at the hands" },
        { id: "p4", target: "Rhythm", label: "A light, even keystroke at a steady pace rather than bursts of speed" },
        { id: "p5", target: "Error rate", label: "The number of mistakes made in a timed passage" },
        { id: "p6", target: "Speed test", label: "A timed passage typed to measure words per minute and accuracy" },
      ],
    },
    "edpm-s4-1": {
      title: "Document Editing Techniques",
      subtitle: "Match each editing command to the job it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Undo", label: "Reverses the last action so that an experiment is safe" },
        { id: "p2", target: "Find and replace", label: "Changes every occurrence of a word or figure in one operation" },
        { id: "p3", target: "Thesaurus", label: "Offers synonyms so that a repeated word can be varied without changing the sense" },
        { id: "p4", target: "Tracked changes", label: "Records every insertion and deletion so the author can accept or reject each one" },
        { id: "p5", target: "Comment", label: "A note written beside a passage without altering the text" },
        { id: "p6", target: "Word count", label: "Gives the number of words, pages and characters in the document" },
      ],
    },
    "edpm-s4-2": {
      title: "Document Tabulation and Data Functions",
      subtitle: "Match each tabulation feature to the job it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Decimal tab", label: "Lines figures up on the decimal point so amounts of different length can be compared" },
        { id: "p2", target: "Leader", label: "The row of dots running from the text to the tab stop in a contents or price list" },
        { id: "p3", target: "Merge cells", label: "Joins cells so that a heading can span several columns" },
        { id: "p4", target: "Header row", label: "The first row of a table, repeated automatically when the table runs onto a second page" },
        { id: "p5", target: "Convert text to table", label: "Turns a list typed with tabs or commas into rows and columns" },
        { id: "p6", target: "Table formula", label: "Adds or averages the figures above or to the left of the cell in the document" },
      ],
    },
    "edpm-s4-3": {
      title: "The Steps of a Mail Merge",
      subtitle: "Arrange the steps of a mail merge in the order they are done.",
      kind: "order",
      items: [
        { id: "o1", label: "Prepare the data source with one record for each recipient", order: 1 },
        { id: "o2", label: "Create the main document holding the wording that never changes", order: 2 },
        { id: "o3", label: "Insert the merge fields where each recipient's details must appear", order: 3 },
        { id: "o4", label: "Filter and sort the records to select and order the recipients", order: 4 },
        { id: "o5", label: "Preview the merge and check the first and last record", order: 5 },
        { id: "o6", label: "Run the merge to letters, labels or envelopes and print", order: 6 },
      ],
    },
    "edpm-s5-1": {
      title: "Paper Sizes, Weights and Orientation",
      subtitle: "Match each paper size or orientation to its description.",
      kind: "match",
      pairs: [
        { id: "p1", target: "A4", label: "210 mm by 297 mm, the everyday sheet for letters, reports and forms" },
        { id: "p2", target: "A5", label: "148 mm by 210 mm, half of A4, used for booklets and small notices" },
        { id: "p3", target: "A3", label: "297 mm by 420 mm, twice A4, used for plans, posters and large tables" },
        { id: "p4", target: "Foolscap", label: "216 mm by 330 mm, the long sheet still kept in offices for drafts" },
        { id: "p5", target: "Portrait", label: "The sheet with its short edge at the top, suited to letters and reports" },
        { id: "p6", target: "Landscape", label: "The sheet with its long edge at the top, suited to a wide table or chart" },
      ],
    },
    "edpm-s5-2": {
      title: "Stationery for the Job",
      subtitle: "Match each item of stationery to the job it is chosen for.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Letterhead paper", label: "The pre-printed sheet that gives every letter the same house style" },
        { id: "p2", target: "Carbonless set (NCR)", label: "The multi-part set that gives copies in one writing without carbon paper" },
        { id: "p3", target: "Pre-printed form", label: "A numbered invoice or receipt controlled so that none goes missing" },
        { id: "p4", target: "Window envelope", label: "The envelope that shows the name and address typed on the letter" },
        { id: "p5", target: "Lever-arch file", label: "The strong file that holds a year's correspondence for reference" },
        { id: "p6", target: "Ruled paper", label: "The lined sheet used for handwritten notes and registers" },
      ],
    },
    "edpm-s5-3": {
      title: "From Draft to Despatch",
      subtitle: "Arrange the production of a business letter in order.",
      kind: "order",
      items: [
        { id: "o1", label: "The writer drafts the letter and checks the facts and figures", order: 1 },
        { id: "o2", label: "The typist types the letter to the house layout", order: 2 },
        { id: "o3", label: "The typed letter is proofread against the draft and corrected", order: 3 },
        { id: "o4", label: "The writer signs the letter and a copy is made for the file", order: 4 },
        { id: "o5", label: "The enclosures are checked and attached and the envelope is addressed", order: 5 },
        { id: "o6", label: "The letter is recorded in the outgoing mail and despatched", order: 6 },
      ],
    },
    "edpm-s5-4": {
      title: "From Skeleton Note to Finished Letter",
      subtitle: "Sort each item into Taken from the notes or Supplied by the writer.",
      kind: "sort",
      categories: [
        { id: "notes", label: "Taken from the notes" },
        { id: "writer", label: "Supplied by the writer" },
      ],
      items: [
        { id: "i1", label: "The name and address of the person to be written to", category: "notes" },
        { id: "i2", label: "The figures, dates and reference numbers for the letter", category: "notes" },
        { id: "i3", label: "The action the reader is asked to take", category: "notes" },
        { id: "i4", label: "The salutation and the courteous opening paragraph", category: "writer" },
        { id: "i5", label: "The complimentary close and the typed name and designation", category: "writer" },
        { id: "i6", label: "The polite closing sentence that says what happens next", category: "writer" },
      ],
    },
    "edpm-s5-5": {
      title: "Memorandum or Letter?",
      subtitle: "Sort each feature into Memorandum or Letter.",
      kind: "sort",
      categories: [
        { id: "memo", label: "Memorandum" },
        { id: "letter", label: "Letter" },
      ],
      items: [
        { id: "i1", label: "Guide words To, From, Date and Subject", category: "memo" },
        { id: "i2", label: "No salutation and no complimentary close", category: "memo" },
        { id: "i3", label: "Sent from one member of staff to another in the same firm", category: "memo" },
        { id: "i4", label: "Typed on letterhead with an inside address", category: "letter" },
        { id: "i5", label: "Addressed to a customer or supplier outside the organisation", category: "letter" },
        { id: "i6", label: "Ends with a complimentary close, a signature and a typed designation", category: "letter" },
      ],
    },
    "edpm-s5-6": {
      title: "Graphics in a Business Document",
      subtitle: "Match each graphics term to its meaning.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Inline graphic", label: "A picture that sits in the line of text and moves with the paragraph" },
        { id: "p2", target: "Floating graphic", label: "A picture anchored to a position on the page with the text wrapped around it" },
        { id: "p3", target: "Cropping", label: "Trimming the edge of a picture to remove what is not wanted" },
        { id: "p4", target: "Aspect ratio", label: "The proportion of width to height, kept so that the picture is not stretched" },
        { id: "p5", target: "Resolution", label: "The density of dots in a picture, about 300 per inch for print" },
        { id: "p6", target: "Caption", label: "The numbered title and source note printed beneath a figure" },
      ],
    },
    "edpm-s6-1": {
      title: "Displays and Where They Are Used",
      subtitle: "Match each kind of display document to the place it is used.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Poster", label: "A large printed sheet that announces an event to the people passing it" },
        { id: "p2", target: "Notice", label: "A short printed message that tells the staff of a new procedure or a rule" },
        { id: "p3", target: "Sign", label: "A brief direction or warning that is read at a glance, such as a fire exit or a room number" },
        { id: "p4", target: "Chart", label: "Figures drawn so that a trend or a comparison can be taken in at one look" },
        { id: "p5", target: "Slide", label: "One screen of a talk, carrying a single point for the whole audience" },
        { id: "p6", target: "Flip chart", label: "Large sheets clipped together so that the notes of a meeting can be written up and kept" },
      ],
    },
    "edpm-s6-2": {
      title: "Features of a Long Document",
      subtitle: "Match each specialised formatting feature to the job it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Footnote", label: "A note printed at the foot of the page that gives the source or the explanation of a point" },
        { id: "p2", target: "Bibliography", label: "The full list of the works consulted, set out at the end in a consistent style" },
        { id: "p3", target: "Table of contents", label: "The list of headings and page numbers generated from the headings the writer applied" },
        { id: "p4", target: "Index", label: "The list of subjects discussed with the pages on which each one is found" },
        { id: "p5", target: "Cross-reference", label: "A field that points to another part of the document and updates when the numbering changes" },
        { id: "p6", target: "Section break", label: "The division that lets one part of the document have a different page setup from the next" },
      ],
    },
    "edpm-s6-3": {
      title: "Building a House Template",
      subtitle: "Arrange the steps for making a house template and using it.",
      kind: "order",
      items: [
        { id: "o1", label: "Take the office's best example of the letter or report as the starting point", order: 1 },
        { id: "o2", label: "Set the page size, orientation, margins, spacing and columns", order: 2 },
        { id: "o3", label: "Define the styles and headings so that one definition controls every heading of that level", order: 3 },
        { id: "o4", label: "Build the headers and footers and type the standard wording that never changes", order: 4 },
        { id: "o5", label: "Insert placeholders where the details of each new document will be typed", order: 5 },
        { id: "o6", label: "Save the file as a protected template so that opening it creates a copy", order: 6 },
      ],
    },
    "edpm-s7-1": {
      title: "Which Channel for Which Job",
      subtitle: "Match each type of electronic communication to what it is suited to.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Email", label: "A written message to one or more people that is kept in the mailbox and can be passed on" },
        { id: "p2", target: "Instant messaging", label: "A short exchange in a chat window for a question that needs an answer now" },
        { id: "p3", target: "Video conferencing", label: "A meeting in sound and picture between people in different places" },
        { id: "p4", target: "Discussion forum", label: "A conversation kept in threads that everyone in the group can read and answer" },
        { id: "p5", target: "Wiki", label: "A set of pages that a group edits together, with each change recorded" },
        { id: "p6", target: "Intranet", label: "A private web of pages and forms that only the staff of the office can reach" },
      ],
    },
    "edpm-s7-2": {
      title: "The Parts of an Email Message",
      subtitle: "Match each part of an email message to what it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "To line", label: "The address of the person the message is written for" },
        { id: "p2", target: "Bcc", label: "Hides a recipient's address from the other people who receive the message" },
        { id: "p3", target: "Subject line", label: "A few words saying what the message is about, so that it can be found and sorted" },
        { id: "p4", target: "Attachment", label: "A document or picture sent with the message, named and mentioned in the body" },
        { id: "p5", target: "Signature block", label: "The sender's name, position and contact details at the foot of the message" },
        { id: "p6", target: "Read receipt", label: "A request that tells the sender the message has been opened" },
      ],
    },
    "edpm-s7-3": {
      title: "Advantages and Disadvantages",
      subtitle: "Sort each point into Advantage or Disadvantage of electronic communication.",
      kind: "sort",
      categories: [
        { id: "adv", label: "Advantage" },
        { id: "dis", label: "Disadvantage" },
      ],
      items: [
        { id: "i1", label: "A message reaches the other side of the world in seconds", category: "adv" },
        { id: "i2", label: "A written record is kept of what was said and when", category: "adv" },
        { id: "i3", label: "Documents and pictures can be sent with the message", category: "adv" },
        { id: "i4", label: "There is no tone of voice or body language, so a remark is misread", category: "dis" },
        { id: "i5", label: "Spam, viruses and phishing messages arrive by the same channel", category: "dis" },
        { id: "i6", label: "The office's messages stop when the power or the connection fails", category: "dis" },
      ],
    },
    "edpm-s7-4": {
      title: "Emerging Tools in the Office",
      subtitle: "Match each emerging communication technology to the task it serves.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Cloud storage", label: "Documents kept where the staff can reach them from any device" },
        { id: "p2", target: "Unified communications", label: "The telephone, video call, chat and mailbox brought into one application" },
        { id: "p3", target: "Electronic signature", label: "A document signed on a screen and verified afterwards" },
        { id: "p4", target: "Mobile payment", label: "A customer pays by phone and a business is paid on a tablet in the field" },
        { id: "p5", target: "Chatbot", label: "Answers routine questions on a website from the information it has been given" },
        { id: "p6", target: "File sharing service", label: "Moves a large document that a mailbox would refuse" },
      ],
    },
    "edpm-s7-5": {
      title: "Sorting the Mailbox",
      subtitle: "Sort each message into Keep and file or Delete.",
      kind: "sort",
      categories: [
        { id: "keep", label: "Keep and file" },
        { id: "del", label: "Delete" },
      ],
      items: [
        { id: "i1", label: "An answered customer order that must be kept for the account", category: "keep" },
        { id: "i2", label: "A supplier's quotation that belongs in the project folder", category: "keep" },
        { id: "i3", label: "An attachment that must be saved in the customer's folder", category: "keep" },
        { id: "i4", label: "An advertisement from a sender nobody in the office knows", category: "del" },
        { id: "i5", label: "A message the spam filter has already marked as phishing", category: "del" },
        { id: "i6", label: "An old message whose retention period has ended", category: "del" },
      ],
    },
    "edpm-s7-6": {
      title: "Choosing the Medium",
      subtitle: "Match each office situation to the medium that suits it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "A contract that must be signed today", label: "A letter or a signed attachment, because a written record and a signature are needed" },
        { id: "p2", target: "A question that must be answered within the hour", label: "A telephone call or an instant message, because an immediate answer is needed" },
        { id: "p3", target: "The same notice to fifty customers", label: "Email, because one message reaches many at almost no cost" },
        { id: "p4", target: "A confidential staffing matter", label: "A face-to-face talk or a telephone call, not an email that can be forwarded" },
        { id: "p5", target: "A large plan that must reach a client abroad", label: "A file sharing service or an email attachment, because distance rules out a visit" },
        { id: "p6", target: "A signed original that must arrive the same day", label: "A courier, because the original document is needed and not a copy" },
      ],
    },
  },
  // --------------------------------------------------------------------------
  "visual-arts": {
    "va-l1-1": {
      title: "The Elements of Art",
      subtitle: "Drag each element to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Line", label: "A mark that moves across a surface and can be thick, thin, straight or curved" },
        { id: "p2", target: "Shape", label: "A flat area enclosed by a line, such as a square or a circle" },
        { id: "p3", target: "Form", label: "A three-dimensional shape with height, width and depth" },
        { id: "p4", target: "Tone", label: "The way light and dark are used to show volume and depth" },
        { id: "p5", target: "Texture", label: "How a surface feels, or looks as though it would feel" },
        { id: "p6", target: "Space", label: "The area around, between and inside objects" },
      ],
    },
    "va-l1-2": {
      title: "Drawing Skills and Observation",
      subtitle: "Drag each drawing term to what it means.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Gesture drawing", label: "A quick drawing that catches the main shapes and movement in a few seconds" },
        { id: "p2", target: "Observational drawing", label: "Drawing what is really in front of you, recording light, shadow and texture" },
        { id: "p3", target: "Proportion", label: "The size relationship of the parts of an object and to the whole" },
        { id: "p4", target: "Vanishing point", label: "The point on the horizon where parallel lines appear to meet" },
        { id: "p5", target: "Sighting", label: "Checking sizes by holding a pencil at arm's length and comparing" },
        { id: "p6", target: "Sketch", label: "A first rough drawing that is worked over and improved later" },
      ],
    },
    "va-l1-3": {
      title: "The Principles of Design",
      subtitle: "Drag each principle to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Balance", label: "Arranging the parts so the picture feels steady and even" },
        { id: "p2", target: "Rhythm", label: "Repeating lines, shapes or colours so the eye moves through the work" },
        { id: "p3", target: "Emphasis", label: "Making one part of a work stand out more than the rest" },
        { id: "p4", target: "Proportion", label: "The size relationship of one part to another and to the whole" },
        { id: "p5", target: "Contrast", label: "Using differences in tone, colour or texture to create interest" },
        { id: "p6", target: "Pattern", label: "A shape or motif that keeps coming back in the design" },
      ],
    },
    "va-l2-1": {
      title: "Colour Theory",
      subtitle: "Drag each colour term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Primary colours", label: "Red, yellow and blue — they cannot be mixed from other colours" },
        { id: "p2", target: "Secondary colours", label: "Green, orange and purple — each mixed from two primaries" },
        { id: "p3", target: "Complementary colours", label: "Colours opposite each other on the wheel, such as red and green" },
        { id: "p4", target: "Analogous colours", label: "Colours next to each other on the wheel, such as blue and green" },
        { id: "p5", target: "Tint", label: "A colour mixed with white so that it becomes lighter" },
        { id: "p6", target: "Shade", label: "A colour darkened or dulled with black or its complement" },
      ],
    },
    "va-l2-2": {
      title: "Painting Media and Techniques",
      subtitle: "Drag each medium or term to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Oil paint", label: "Pigment in a drying oil, worked in layers and slow to dry" },
        { id: "p2", target: "Watercolour", label: "Pigment bound with gum arabic, used with water, drying transparent" },
        { id: "p3", target: "Acrylic paint", label: "Pigment in a synthetic resin, thinned with water and drying quickly" },
        { id: "p4", target: "Pastel", label: "A stick of soft pigment used for drawing and colouring" },
        { id: "p5", target: "Wash", label: "A thin layer of colour brushed over the surface before detail is added" },
        { id: "p6", target: "Palette knife", label: "The flexible blade used to spread thick paint on a canvas" },
      ],
    },
    "va-l2-3": {
      title: "Drawing Media and Printmaking",
      subtitle: "Drag each medium or process to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Pencil", label: "A drawing medium of graphite in a wooden case" },
        { id: "p2", target: "Charcoal", label: "Compressed burnt wood that gives dark, smudging marks" },
        { id: "p3", target: "Relief printing", label: "The image is cut into a block and the raised surface is inked and printed" },
        { id: "p4", target: "Lithography", label: "A prepared stone or metal plate holds the ink in the drawn image" },
        { id: "p5", target: "Screen printing", label: "Ink is forced through a stretched mesh to print the design" },
        { id: "p6", target: "Textile surface design", label: "Decorating cloth by tying, wax resist or painting" },
      ],
    },
    "va-l3-1": {
      title: "Sculpture and Three-dimensional Construction",
      subtitle: "Drag each method to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Modelling", label: "Shaping soft material such as clay into a form with the hands" },
        { id: "p2", target: "Carving", label: "Cutting away unwanted material from a block of stone or wood" },
        { id: "p3", target: "Construction", label: "Joining metal, wood or plastic to build up a form" },
        { id: "p4", target: "Casting", label: "Pouring liquid plaster or metal into a mould and letting it set" },
        { id: "p5", target: "Mobile", label: "A work whose parts hang and move, often driven by air" },
        { id: "p6", target: "Relief sculpture", label: "Figures raised slightly from a flat background" },
      ],
    },
    "va-l3-2": {
      title: "Ceramics: Making and Firing a Piece",
      subtitle: "Arrange the stages of making a clay piece in the correct order.",
      kind: "order",
      items: [
        { id: "o1", label: "Wedge the clay to work out the air pockets", order: 1 },
        { id: "o2", label: "Form the piece by slab, coil, pinching or throwing on the wheel", order: 2 },
        { id: "o3", label: "Dry the work until it is leather-hard", order: 3 },
        { id: "o4", label: "Trim the base and join handles or spouts with slip", order: 4 },
        { id: "o5", label: "Fire the bisque so the clay becomes hard and permanent", order: 5 },
        { id: "o6", label: "Glaze the fired piece", order: 6 },
        { id: "o7", label: "Fire the glaze firing at a higher temperature", order: 7 },
      ],
    },
    "va-l3-3": {
      title: "Caribbean Craft Traditions and Applied Art",
      subtitle: "Drag each tradition to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Wood carving", label: "Panels of carved wood, often with figures or faces, cut with hand tools" },
        { id: "p2", target: "Straw craft", label: "Plaiting dried straw or palm to make hats, mats and baskets" },
        { id: "p3", target: "Amerindian pottery", label: "Pots built up by hand and fired, made by the first Caribbean peoples" },
        { id: "p4", target: "Batik and tie-dye", label: "Wax-resist and tied cloth, used for clothing and home textiles" },
        { id: "p5", target: "Seed and shell craft", label: "Jewellery and ornaments made from seeds, shells and local stone" },
        { id: "p6", target: "Caribbean canvas painting", label: "Painting in oil or acrylic on canvas, celebrating Caribbean life" },
      ],
    },
    "va-l4-1": {
      title: "Graphic Design: Layout and Identity",
      subtitle: "Drag each graphic design term to what it means.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Typography", label: "The typeface chosen for a piece of printed work" },
        { id: "p2", target: "Layout", label: "The arrangement of text and images so the eye moves easily" },
        { id: "p3", target: "White space", label: "The empty space left between and around the elements" },
        { id: "p4", target: "Logo", label: "A simple symbol that identifies a company wherever it appears" },
        { id: "p5", target: "Corporate identity", label: "The approved name, colours and type used on all of a firm's material" },
        { id: "p6", target: "Visual hierarchy", label: "Arranging elements in order of importance so the reader knows where to look first" },
      ],
    },
    "va-l4-2": {
      title: "Illustration and Visual Narrative",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Storyboard", label: "A row of drawings showing the main events of a story" },
        { id: "p2", target: "Character", label: "The person or animal whose story is being told" },
        { id: "p3", target: "Setting", label: "The time and place in which the story happens" },
        { id: "p4", target: "Close-up frame", label: "A close-up view used to show a character's feelings" },
        { id: "p5", target: "Caption", label: "Lettering or a bubble that carries words inside the picture" },
        { id: "p6", target: "Bird's-eye view", label: "A view looking down on the scene from above" },
      ],
    },
    "va-l4-3": {
      title: "Photography and Digital Art",
      subtitle: "Drag each photographic term to what it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Aperture", label: "The opening in the lens that controls how much light reaches the sensor" },
        { id: "p2", target: "Shutter speed", label: "The length of time the sensor is exposed to the light" },
        { id: "p3", target: "ISO", label: "The light-sensitivity setting; a higher number works better in dim light" },
        { id: "p4", target: "Rule of thirds", label: "Placing the subject on one of the lines of an imaginary grid" },
        { id: "p5", target: "Pixel", label: "One tiny square of colour in a digital image" },
        { id: "p6", target: "Resolution", label: "The number of pixels in an image; more of them means sharper detail" },
      ],
    },
    "va-l5-1": {
      title: "Indigenous, Ancestral and Folk Traditions",
      subtitle: "Drag each tradition to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Amerindian craft", label: "Hand-built pottery, baskets and carved tools of the first Caribbean peoples" },
        { id: "p2", target: "African ancestral traditions", label: "Drumming, storytelling and dance carried across from Africa" },
        { id: "p3", target: "Indo-Caribbean traditions", label: "Painted and carved patterns brought by indentured workers from India" },
        { id: "p4", target: "Vernacular architecture", label: "Fretwork, fanlights and shutters on old colonial-style buildings" },
        { id: "p5", target: "Carnival art", label: "Masks, headdresses and costumes made for Carnival" },
        { id: "p6", target: "Maroon traditions", label: "Crafts, foods and chants kept by communities who escaped slavery" },
      ],
    },
    "va-l5-2": {
      title: "National Art Movements and Major Artists",
      subtitle: "Drag each term to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Edna Manley's work", label: "The sculpture Negro Aroused, carved as a symbol of Jamaican identity" },
        { id: "p2", target: "Intuitive art", label: "Vivid, dreamlike painting by self-taught Jamaican artists" },
        { id: "p3", target: "Edna Manley College", label: "The college in Kingston that trains artists, dancers and actors" },
        { id: "p4", target: "National Gallery", label: "The body that collects and exhibits the country's national art collection" },
        { id: "p5", target: "Cultural nationalism", label: "Art that draws on folk life, landscape and history to express national identity" },
      ],
    },
    "va-l5-3": {
      title: "Exhibiting Art and the Law",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Curator", label: "The person who selects the works and decides how they are shown" },
        { id: "p2", target: "Copyright", label: "The exclusive legal right of an artist over their own work" },
        { id: "p3", target: "Reproduction permission", label: "Written permission to reproduce someone else's artwork" },
        { id: "p4", target: "Caption label", label: "A label beside a work giving the artist, title, medium and date" },
        { id: "p5", target: "Exhibition design", label: "The plan for hanging, lighting and spacing the works in a show" },
        { id: "p6", target: "Auction", label: "A public sale at which buyers bid for the works on show" },
      ],
    },
    "va-l6-1": {
      title: "The Sketchbook and Process Journal",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Sketchbook", label: "A book of drawings, notes and experiments kept while working on an idea" },
        { id: "p2", target: "Annotations", label: "Written notes explaining what you did and why, added after each session" },
        { id: "p3", target: "Source images", label: "Images by other artists collected as visual research" },
        { id: "p4", target: "Artist reference", label: "An artist whose work you study and refer to in your own" },
        { id: "p5", target: "Support", label: "The surface a work is made on, such as paper, canvas or board" },
      ],
    },
    "va-l6-2": {
      title: "Producing the SBA Portfolio",
      subtitle: "Arrange the stages of the SBA portfolio in the correct order.",
      kind: "order",
      items: [
        { id: "o1", label: "Choose a theme and research it", order: 1 },
        { id: "o2", label: "Collect and annotate source images and sketches", order: 2 },
        { id: "o3", label: "Develop compositions through studies and experiments", order: 3 },
        { id: "o4", label: "Test materials and techniques to see what works", order: 4 },
        { id: "o5", label: "Produce the final artwork for the portfolio", order: 5 },
        { id: "o6", label: "Annotate, mount and present the finished portfolio with a statement", order: 6 },
      ],
    },
    "va-l6-3": {
      title: "Safe Studio Practice",
      subtitle: "Sort each habit into Safe practice or Unsafe practice.",
      kind: "sort",
      categories: [
        { id: "ok", label: "Safe practice" },
        { id: "bad", label: "Unsafe practice" },
      ],
      items: [
        { id: "i1", label: "Washing brushes and hands after using solvents", category: "ok" },
        { id: "i2", label: "Storing solvents in a locked cabinet away from heat", category: "ok" },
        { id: "i3", label: "Spraying fixative near an open window or extractor", category: "ok" },
        { id: "i4", label: "Keeping clay dust damped down and swept up", category: "ok" },
        { id: "i5", label: "Eating and drinking at the workbench", category: "bad" },
        { id: "i6", label: "Cutting lino with the blade pulled towards your body", category: "bad" },
        { id: "i7", label: "Pouring turpentine down the sink", category: "bad" },
        { id: "i8", label: "Leaving a heat gun or kiln switch unattended", category: "bad" },
      ],
    },
  },
  // --------------------------------------------------------------------------
  "theater-arts": {
    "ta-l1-1": {
      title: "Theatre: Key Terms",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Audience", label: "The group of people who watch a performance" },
        { id: "p2", target: "Rehearsal", label: "A session in which actors learn lines, moves and business together" },
        { id: "p3", target: "Director", label: "The person who shapes the acting, design and pace of a production" },
        { id: "p4", target: "Script", label: "The written text of a play" },
        { id: "p5", target: "Dialogue", label: "The words the characters speak to each other" },
        { id: "p6", target: "Soliloquy", label: "A speech in which a character alone on stage shares their private thoughts" },
      ],
    },
    "ta-l1-2": {
      title: "Who Does What in a Theatre Company",
      subtitle: "Drag each role to the work it involves.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Director", label: "Interprets the script and coaches the actors through the whole production" },
        { id: "p2", target: "Playwright", label: "Writes the play" },
        { id: "p3", target: "Set designer", label: "Designs the set and liases with the builder and stage crew" },
        { id: "p4", target: "Lighting designer", label: "Plans the lighting states and writes the light cues" },
        { id: "p5", target: "Stage manager", label: "Runs the backstage, checks props and cues everyone during the show" },
        { id: "p6", target: "Understudy", label: "Learns a leading actor's part and is ready to perform it at short notice" },
      ],
    },
    "ta-l1-3": {
      title: "Performance Spaces and Staging Forms",
      subtitle: "Drag each staging form to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Thrust stage", label: "The audience sits on three sides of a platform stage" },
        { id: "p2", target: "Theatre in the round", label: "The audience surrounds the acting area on every side" },
        { id: "p3", target: "Proscenium arch stage", label: "The audience faces the stage from one side, through an arch" },
        { id: "p4", target: "End-on stage", label: "A low platform with the audience straight in front, common in schools" },
        { id: "p5", target: "Site-specific theatre", label: "A performance given in a street, yard or other space not built as a theatre" },
        { id: "p6", target: "The pit", label: "The sunken area in front of the stage where the musicians sit" },
      ],
    },
    "ta-l2-1": {
      title: "Voice and Speech for the Stage",
      subtitle: "Drag each voice term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Intonation", label: "Raising and lowering the pitch to keep speech interesting" },
        { id: "p2", target: "Volume", label: "How loudly or softly a line is spoken" },
        { id: "p3", target: "Pace", label: "The speed at which the lines are delivered" },
        { id: "p4", target: "Pause", label: "A short silence used for effect or to show a character thinking" },
        { id: "p5", target: "Tone", label: "The feeling or colouring an actor gives to a line" },
        { id: "p6", target: "Articulation", label: "Speaking clearly so that every sound reaches the back of the audience" },
      ],
    },
    "ta-l2-2": {
      title: "Movement, Mime and Physical Theatre",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Mime", label: "Telling a story using the body with no words at all" },
        { id: "p2", target: "Gesture", label: "A movement of the hand, arm or head that shows meaning" },
        { id: "p3", target: "Posture", label: "How a character stands, walks and carries themselves" },
        { id: "p4", target: "Improvisation", label: "Making up action and dialogue on the spot without a script" },
        { id: "p5", target: "Tableau", label: "A frozen picture made by a group of performers" },
        { id: "p6", target: "Levels", label: "Using high, medium and low positions to make the stage picture interesting" },
      ],
    },
    "ta-l2-3": {
      title: "Building a Character in Rehearsal",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Character research", label: "Working out a character's background, wants and fears before playing them" },
        { id: "p2", target: "Blocking", label: "The planned positions and movements of the actors on stage" },
        { id: "p3", target: "Cue", label: "The last words of one actor that signal another to speak or enter" },
        { id: "p4", target: "Prop", label: "An object handled on stage, such as a letter or a cup" },
        { id: "p5", target: "Motivation", label: "The reason a character behaves as they do in a scene" },
        { id: "p6", target: "Subtext", label: "What a character really means behind the words they speak" },
      ],
    },
    "ta-l3-1": {
      title: "The Structure of a Play",
      subtitle: "Arrange the parts of the plot in the correct order.",
      kind: "order",
      items: [
        { id: "o1", label: "Exposition — the characters and situation are introduced", order: 1 },
        { id: "o2", label: "Inciting incident — the problem that starts the action", order: 2 },
        { id: "o3", label: "Rising action — complications build the tension", order: 3 },
        { id: "o4", label: "Climax — the moment of highest tension and decision", order: 4 },
        { id: "o5", label: "Falling action — the results of the climax unfold", order: 5 },
        { id: "o6", label: "Resolution — the conflict is settled and the play ends", order: 6 },
      ],
    },
    "ta-l3-2": {
      title: "Reading a Script",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Stage directions", label: "The printed directions describing the setting, entrances and actions" },
        { id: "p2", target: "Theme", label: "The central idea or message the play explores" },
        { id: "p3", target: "Conflict", label: "The struggle between two forces that drives the plot" },
        { id: "p4", target: "Interpretation", label: "How the director and actors choose to present the play's ideas" },
        { id: "p5", target: "Context", label: "The period, place and social setting of the play" },
      ],
    },
    "ta-l3-3": {
      title: "Playwriting, Devising and Caribbean Texts",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Devising", label: "Making a play from scratch with the whole company, without a script" },
        { id: "p2", target: "Scenario", label: "The plan of the play, scene by scene, drawn up before the dialogue is written" },
        { id: "p3", target: "Dialogue", label: "Words written for the actors to say" },
        { id: "p4", target: "Transition", label: "A short scene used to bridge two parts of the action" },
        { id: "p5", target: "Derek Walcott", label: "Wrote Dream on Monkey Mountain and Ti-Jean and His Brothers" },
        { id: "p6", target: "Trevor Rhone", label: "Wrote Old Story Time, a landmark Jamaican play" },
      ],
    },
    "ta-l4-1": {
      title: "Elements of Dance and Rhythm",
      subtitle: "Drag each element to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Rhythm", label: "The pattern of beats that drives the movement" },
        { id: "p2", target: "Tempo", label: "The speed of the music and of the movement" },
        { id: "p3", target: "Pathway", label: "The path a dancer makes through the space" },
        { id: "p4", target: "Dynamics", label: "The amount of energy or force put into a movement" },
        { id: "p5", target: "Body shape", label: "The shape the body makes and how it relates to other dancers" },
        { id: "p6", target: "Balance", label: "Control and stillness that stop the dancer wobbling" },
      ],
    },
    "ta-l4-2": {
      title: "Caribbean Dance Forms",
      subtitle: "Drag each dance form to the description that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Kumina", label: "A Jamaican dance of African ancestry, danced to drums in a circle" },
        { id: "p2", target: "Kalinda", label: "A Trinidadian stick-fighting dance performed at Carnival" },
        { id: "p3", target: "Quadrille", label: "A set dance of French-Caribbean origin danced at Christmas and weddings" },
        { id: "p4", target: "Calypso and soca dance", label: "A carnival dance performed to calypso and soca rhythms" },
        { id: "p5", target: "Ring game", label: "A children's dance with a sung rhyme, performed in a ring" },
      ],
    },
    "ta-l4-3": {
      title: "Choreography and Composition",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Choreography", label: "Movement invented and arranged by the performer or a choreographer" },
        { id: "p2", target: "Motif", label: "A short movement idea that is repeated and developed through the dance" },
        { id: "p3", target: "Canon", label: "Performing the same movement one dancer after another" },
        { id: "p4", target: "Levels", label: "Different heights, such as kneeling, standing and jumping, used in a dance" },
        { id: "p5", target: "Formation", label: "The shapes a group of dancers makes together on the stage" },
        { id: "p6", target: "Variation", label: "A change made to the motif to give variety and interest" },
      ],
    },
    "ta-l5-1": {
      title: "Set Design, Props and Stage Technology",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Ground plan", label: "A drawing showing the set as seen from above" },
        { id: "p2", target: "Flat", label: "A flat panel of scenery that forms a wall of the set" },
        { id: "p3", target: "Rostrum", label: "A low platform used to raise part of the acting area" },
        { id: "p4", target: "Fly system", label: "The counterweight system used to raise and lower scenery" },
        { id: "p5", target: "Props table", label: "The table backstage where props are laid out ready for the actors" },
        { id: "p6", target: "Scene change", label: "Changing the scenery between scenes, often in a blackout" },
      ],
    },
    "ta-l5-2": {
      title: "Costume, Make-up, Hair and Mask",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Costume design", label: "A drawing of a costume showing fabric, colour and detail" },
        { id: "p2", target: "Costume plot", label: "A chart showing what each character wears in each scene" },
        { id: "p3", target: "Character make-up", label: "Make-up used to turn an actor into an animal or mythical figure" },
        { id: "p4", target: "Ageing make-up", label: "Highlights, powder and shading used to make a face look older" },
        { id: "p5", target: "Half mask", label: "A mask covering only the eyes and nose" },
        { id: "p6", target: "Wardrobe rail", label: "The rail backstage where costumes hang ready for quick changes" },
      ],
    },
    "ta-l5-3": {
      title: "Lighting, Sound and Stage Management",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Cue sheet", label: "The sheet showing every light and sound change in the show" },
        { id: "p2", target: "Standby", label: "The warning given to an operator to get ready for a cue" },
        { id: "p3", target: "Stage manager", label: "The person who follows the script and calls every cue during the show" },
        { id: "p4", target: "Follow spot", label: "A lamp that follows a performer around the stage" },
        { id: "p5", target: "Sound track", label: "Recorded music or effects played to set the mood of a scene" },
        { id: "p6", target: "Preset", label: "The lighting state set on stage before the play begins" },
      ],
    },
    "ta-l6-1": {
      title: "From Rehearsal to Performance",
      subtitle: "Arrange the production timeline in the correct order.",
      kind: "order",
      items: [
        { id: "o1", label: "Auditions — performers try out for the roles", order: 1 },
        { id: "o2", label: "Cast announced and the first read-through of the script", order: 2 },
        { id: "o3", label: "Blocking rehearsals — positions and movements are set", order: 3 },
        { id: "o4", label: "Rehearsals with props, costume and sound", order: 4 },
        { id: "o5", label: "Technical and dress rehearsals — lights, sound and costumes are run", order: 5 },
        { id: "o6", label: "Opening night and the run of performances", order: 6 },
      ],
    },
    "ta-l6-2": {
      title: "Appreciation, Criticism and Audience",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Review", label: "A short written response giving an opinion supported by evidence from the show" },
        { id: "p2", target: "Criticism", label: "Judging how well a production worked and explaining the reasons" },
        { id: "p3", target: "Audience response", label: "The group reaction — laughter, clapping or silence — during the show" },
        { id: "p4", target: "Programme", label: "The booklet giving the cast, crew and scene list" },
        { id: "p5", target: "The house", label: "The seating area where the audience sits" },
        { id: "p6", target: "SBA performance", label: "A performance given for the teacher and examiners as part of the SBA" },
      ],
    },
    "ta-l6-3": {
      title: "Safe Practice on Stage",
      subtitle: "Sort each habit into Safe practice or Unsafe practice.",
      kind: "sort",
      categories: [
        { id: "ok", label: "Safe practice" },
        { id: "bad", label: "Unsafe practice" },
      ],
      items: [
        { id: "i1", label: "Warming up the voice and body before rehearsal", category: "ok" },
        { id: "i2", label: "Moving a heavy flat with two people and lifting with the knees", category: "ok" },
        { id: "i3", label: "Taping down cables that cross the stage floor", category: "ok" },
        { id: "i4", label: "Clearing obstacles from the stage before a blackout", category: "ok" },
        { id: "i5", label: "Standing on a chair to reach the lighting rig", category: "bad" },
        { id: "i6", label: "Running across a darkened auditorium", category: "bad" },
        { id: "i7", label: "Using a real blade on stage without checking it first", category: "bad" },
        { id: "i8", label: "Ignoring a frayed cable because the show must go on", category: "bad" },
      ],
    },
  },
  // --------------------------------------------------------------------------
  "caribbean-history": {
    "ch-l1-1": {
      title: "Taino and Kalinago Societies",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Taino", label: "The first settlers of the Greater Antilles, who farmed cassava and maize" },
        { id: "p2", target: "Kalinago", label: "The people of the Lesser Antilles known for raids and dugout canoes" },
        { id: "p3", target: "Cacique", label: "The village chief among the Taino" },
        { id: "p4", target: "Bohio", label: "A house of poles and thatch where an extended family lived" },
        { id: "p5", target: "Conuco", label: "Mounds of earth used to grow cassava and sweet potato" },
        { id: "p6", target: "Batey", label: "The paved court where the Taino played a ball game" },
      ],
    },
    "ch-l1-2": {
      title: "European Exploration and Rivalry",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Columbus's first voyage", label: "The Spanish expedition that reached the Caribbean in 1492" },
        { id: "p2", target: "Treaty of Tordesillas", label: "The 1494 agreement dividing the New World between Spain and Portugal" },
        { id: "p3", target: "Privateers", label: "English, French and Dutch raiders who attacked Spanish ships and ports" },
        { id: "p4", target: "The Spanish Main", label: "The coastal shipping route of Spain's Caribbean empire" },
        { id: "p5", target: "Encomienda", label: "A Spanish grant of indigenous labour to a settler" },
        { id: "p6", target: "Rival colony", label: "An island base seized by another power to attack Spanish trade" },
      ],
    },
    "ch-l1-3": {
      title: "The Impact of European Contact",
      subtitle: "Sort each effect by who it affected.",
      kind: "sort",
      categories: [
        { id: "ind", label: "Effect on the indigenous peoples" },
        { id: "eur", label: "Effect on Europe" },
      ],
      items: [
        { id: "i1", label: "Populations destroyed by European diseases such as smallpox", category: "ind" },
        { id: "i2", label: "Forced labour under the encomienda system", category: "ind" },
        { id: "i3", label: "Loss of land and of traditional food crops", category: "ind" },
        { id: "i4", label: "Wars and raids by European settlers", category: "ind" },
        { id: "i5", label: "New foods such as cassava, cocoa and pineapple reached Europe", category: "eur" },
        { id: "i6", label: "Gold and silver were shipped across the Atlantic", category: "eur" },
        { id: "i7", label: "Colonies supplied cheap raw materials and bought European goods", category: "eur" },
        { id: "i8", label: "Sugarcane and cotton became major plantation crops", category: "eur" },
      ],
    },
    "ch-l2-1": {
      title: "The Sugar Revolution in Order",
      subtitle: "Arrange the stages of the sugar revolution in the correct order.",
      kind: "order",
      items: [
        { id: "o1", label: "The market for sugar grows in Europe", order: 1 },
        { id: "o2", label: "Land is cleared and planted with sugarcane", order: 2 },
        { id: "o3", label: "Cane is cut and carted to the mill", order: 3 },
        { id: "o4", label: "The juice is boiled and crystallised into sugar", order: 4 },
        { id: "o5", label: "Molasses and rum are made from the by-products", order: 5 },
        { id: "o6", label: "Plantations expand and small farms and forests are taken over", order: 6 },
        { id: "o7", label: "African enslaved labour replaces European indentured servants", order: 7 },
      ],
    },
    "ch-l2-2": {
      title: "The Transatlantic Slave Trade",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Middle Passage", label: "The voyage that carried enslaved Africans across the Atlantic" },
        { id: "p2", target: "Triangular trade", label: "The three-way trade linking Europe, Africa and the Americas" },
        { id: "p3", target: "Slave castle", label: "The fortified post where captives were held before shipment" },
        { id: "p4", target: "Seasoning", label: "The period of forced adjustment after arrival in the Americas" },
        { id: "p5", target: "African traders", label: "African rulers and traders who sold captives to Europeans" },
        { id: "p6", target: "Abolition of the trade", label: "The campaign that brought the trade to an end in 1807" },
      ],
    },
    "ch-l2-3": {
      title: "Plantation Society and Its Groups",
      subtitle: "Drag each group to the role it played on the plantation.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Planter", label: "Owned the estate, lived in the Great House and dominated local politics" },
        { id: "p2", target: "Attorney or overseer", label: "Managed the estate day to day on behalf of the owner" },
        { id: "p3", target: "Artisans", label: "Skilled enslaved workers such as carpenters and coopers" },
        { id: "p4", target: "Field gang", label: "Enslaved workers who did the heaviest field work in gangs" },
        { id: "p5", target: "Driver", label: "The enslaved person who drove the gang and applied punishment" },
        { id: "p6", target: "Grass gang", label: "Children and older workers given lighter tasks around the estate" },
      ],
    },
    "ch-l3-1": {
      title: "Resistance and Maroon Societies",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Maroons", label: "Enslaved people who escaped and built free communities in the hills" },
        { id: "p2", target: "Passive resistance", label: "Refusing to work, feigning illness or damaging tools" },
        { id: "p3", target: "Tacky's Rebellion", label: "The 1760 uprising in Jamaica led by Tacky" },
        { id: "p4", target: "Maroon treaties", label: "The 1739 agreements ending the Maroon wars with the colonial state" },
        { id: "p5", target: "Christmas Rebellion", label: "The 1831 revolt across Jamaica, also called the Baptist War" },
        { id: "p6", target: "Runaways", label: "Enslaved people who escaped but stayed close to the plantation" },
      ],
    },
    "ch-l3-2": {
      title: "Abolition and Emancipation",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Abolition of the slave trade", label: "The 1807 law that ended British participation in the slave trade" },
        { id: "p2", target: "Emancipation Act", label: "The 1833 law that freed enslaved people from 1 August 1834" },
        { id: "p3", target: "Apprenticeship", label: "The system that kept the newly freed working on the estates without wages" },
        { id: "p4", target: "Compensation to owners", label: "The money paid to slave owners for the loss of their property" },
        { id: "p5", target: "William Wilberforce", label: "The British MP who led the campaign against slavery" },
        { id: "p6", target: "1838", label: "The year apprenticeship ended and full freedom was granted" },
      ],
    },
    "ch-l3-3": {
      title: "Why Apprenticeship Failed",
      subtitle: "Sort each point into Intended aim or Reason it failed.",
      kind: "sort",
      categories: [
        { id: "aim", label: "Intended aim" },
        { id: "fail", label: "Reason it failed" },
      ],
      items: [
        { id: "i1", label: "To keep the estates supplied with labour after 1834", category: "aim" },
        { id: "i2", label: "To give the planter a period of adjustment", category: "aim" },
        { id: "i3", label: "To teach the ex-enslaved the habits of free wage labour", category: "aim" },
        { id: "i4", label: "To protect the rights of the apprentices through special magistrates", category: "aim" },
        { id: "i5", label: "Too few special magistrates to hear the complaints", category: "fail" },
        { id: "i6", label: "Planters charged illegal rents and fees for use of land and tools", category: "fail" },
        { id: "i7", label: "Apprentices were still flogged for small offences", category: "fail" },
        { id: "i8", label: "Freed people left the estates as soon as they could", category: "fail" },
      ],
    },
    "ch-l4-1": {
      title: "Indentureship and Immigration",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Indian indentured labourers", label: "Labourers brought from India from 1845 to work on the estates" },
        { id: "p2", target: "Indenture", label: "The contract binding a labourer to one employer for a fixed term" },
        { id: "p3", target: "Liberated Africans", label: "Africans freed from slave ships and settled in the Caribbean" },
        { id: "p4", target: "Chinese immigrants", label: "Labourers brought from China to Trinidad and British Guiana from 1853" },
        { id: "p5", target: "Portuguese immigrants", label: "Labourers recruited from Madeira to work on the estates" },
        { id: "p6", target: "Return passage", label: "The free passage home offered at the end of the contract" },
      ],
    },
    "ch-l4-2": {
      title: "The Peasantry and Free Villages",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Free villages", label: "Villages bought by freed people, often with the help of missionaries" },
        { id: "p2", target: "Peasant holdings", label: "Small farms worked by freed families for food and market" },
        { id: "p3", target: "William Knibb", label: "The Baptist missionary who helped buy land for free villages" },
        { id: "p4", target: "Cash crops", label: "Crops grown for sale such as cocoa, coffee, pimento and banana" },
        { id: "p5", target: "Wage labour", label: "Working part of the week on an estate for wages" },
        { id: "p6", target: "Ground provisions", label: "Yams, plantains and other food crops grown for the family" },
      ],
    },
    "ch-l4-3": {
      title: "Labour Unrest, Unions and Politics",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Labour disturbances", label: "The strikes and riots that swept the region in 1937" },
        { id: "p2", target: "Trade union", label: "An association formed to bargain for better wages and conditions" },
        { id: "p3", target: "Alexander Bustamante", label: "Founded the Bustamante Industrial Trade Union in Jamaica" },
        { id: "p4", target: "Norman Manley", label: "Leader of the People's National Party and campaigner for self-government" },
        { id: "p5", target: "People's National Party", label: "Formed in 1938 to win political rights for the working people" },
        { id: "p6", target: "Limited franchise", label: "A voting system in which only property owners could vote" },
      ],
    },
    "ch-l5-1": {
      title: "Early Nationalism and Garveyism",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Marcus Garvey", label: "The Jamaican who founded the Universal Negro Improvement Association" },
        { id: "p2", target: "Garveyism", label: "The movement teaching black pride, self-help and unity" },
        { id: "p3", target: "UNIA", label: "The organisation Garvey founded and led from New York" },
        { id: "p4", target: "1938 labour rebellion", label: "The 1938 revolt that launched the modern labour movement" },
        { id: "p5", target: "Federation movement", label: "The campaign to unite the British Caribbean islands" },
      ],
    },
    "ch-l5-2": {
      title: "The West Indies Federation",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "West Indies Federation", label: "The union of British Caribbean territories begun in 1958" },
        { id: "p2", target: "Grantley Adams", label: "The first and only Prime Minister of the Federation" },
        { id: "p3", target: "Jamaica", label: "The island whose withdrawal in 1962 ended the Federation" },
        { id: "p4", target: "Chaguaramas", label: "The site chosen for the federal capital in Trinidad" },
        { id: "p5", target: "Four years", label: "The number of years the Federation lasted" },
        { id: "p6", target: "The Little Eight", label: "The plan for a smaller union of the remaining islands" },
      ],
    },
    "ch-l5-3": {
      title: "Independence and Nation-Building",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "1962", label: "The year Jamaica and Trinidad and Tobago became independent" },
        { id: "p2", target: "National symbols", label: "The flag, anthem, coat of arms and motto of a new nation" },
        { id: "p3", target: "Unity in diversity", label: "The idea expressed in the motto Out of Many, One People" },
        { id: "p4", target: "Self-government", label: "Taking control of the country's own affairs" },
        { id: "p5", target: "Republican status", label: "A state with an elected head of state instead of the monarch" },
      ],
    },
    "ch-l6-1": {
      title: "Regional Cooperation after Federation",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "CARICOM", label: "The community of Caribbean states formed in 1973" },
        { id: "p2", target: "University of the West Indies", label: "The regional university founded in 1948 and serving many islands" },
        { id: "p3", target: "Caribbean Development Bank", label: "The bank set up to fund regional development projects" },
        { id: "p4", target: "CSME", label: "The agreement creating a single regional market and economy" },
        { id: "p5", target: "West Indies team", label: "The cricket team representing the islands as one" },
      ],
    },
    "ch-l6-2": {
      title: "Migration and the Diaspora",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Outward migration", label: "Caribbean people leaving to live and work in Britain, the USA and Canada" },
        { id: "p2", target: "Remittances", label: "Money sent home by family members working abroad" },
        { id: "p3", target: "Diaspora", label: "Caribbean communities living overseas" },
        { id: "p4", target: "Windrush migration", label: "The post-1948 migration of Caribbean workers to Britain" },
        { id: "p5", target: "Brain drain", label: "The loss of young skilled workers to richer countries" },
      ],
    },
    "ch-l6-3": {
      title: "Culture, Tourism and Caribbean Identity",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Carnival", label: "The pre-Lenten festival of parades, calypso and costumes" },
        { id: "p2", target: "Reggae", label: "The music form that grew from mento, ska and rhythm and blues" },
        { id: "p3", target: "Steelpan", label: "The steel instrument invented in Trinidad from oil drums" },
        { id: "p4", target: "National heroes", label: "The men and women honoured for their role in national freedom" },
        { id: "p5", target: "Cultural diversity", label: "The mixture of African, Indian, European and indigenous heritage" },
      ],
    },
  },
  // --------------------------------------------------------------------------
  "integrated-science": {
    "is-l1-1": {
      title: "Laboratory Apparatus and Safety",
      subtitle: "Drag each item to what it is used for.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Measuring cylinder", label: "Used to measure the volume of a liquid accurately" },
        { id: "p2", target: "Beaker", label: "A wide-mouthed glass vessel used for mixing and heating liquids" },
        { id: "p3", target: "Bunsen burner", label: "Gives a hot flame when gas is burned; has a blue inner cone" },
        { id: "p4", target: "Test-tube holder", label: "Holds a test tube safely while it is heated" },
        { id: "p5", target: "Dropper", label: "Used to add a few drops of liquid to a test" },
        { id: "p6", target: "Tripod and gauze", label: "Supports apparatus such as a gauze above a flame" },
      ],
    },
    "is-l1-2": {
      title: "Measurement, Units and Accuracy",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Metre", label: "The SI unit of length" },
        { id: "p2", target: "Kilogram", label: "The SI unit of mass" },
        { id: "p3", target: "Second", label: "The SI unit of time" },
        { id: "p4", target: "Kelvin", label: "The SI unit of temperature" },
        { id: "p5", target: "Balance", label: "The instrument used to measure mass accurately in the laboratory" },
        { id: "p6", target: "Accuracy", label: "How close a reading is to the true value" },
      ],
    },
    "is-l1-3": {
      title: "The Scientific Method in Order",
      subtitle: "Arrange the steps of a scientific investigation in order.",
      kind: "order",
      items: [
        { id: "o1", label: "Make an observation and ask a question", order: 1 },
        { id: "o2", label: "Form a hypothesis that can be tested", order: 2 },
        { id: "o3", label: "Plan a fair test and identify the variables", order: 3 },
        { id: "o4", label: "Carry out the experiment and record the results", order: 4 },
        { id: "o5", label: "Present the results in a table or graph and analyse them", order: 5 },
        { id: "o6", label: "Draw a conclusion and compare it with the hypothesis", order: 6 },
      ],
    },
    "is-l2-1": {
      title: "Cells and Life Processes",
      subtitle: "Drag each part of the cell to what it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Cytoplasm", label: "The jelly-like material where the cell's reactions take place" },
        { id: "p2", target: "Nucleus", label: "Controls the cell and contains the genetic material" },
        { id: "p3", target: "Cell membrane", label: "Controls what enters and leaves the cell" },
        { id: "p4", target: "Cell wall", label: "A rigid outer layer that supports a plant cell" },
        { id: "p5", target: "Chloroplast", label: "The green structure where photosynthesis happens" },
        { id: "p6", target: "Respiration", label: "The process by which cells release energy from food" },
      ],
    },
    "is-l2-2": {
      title: "Life Processes",
      subtitle: "Drag each process to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Nutrition", label: "Taking in food and breaking it down for the body to use" },
        { id: "p2", target: "Aerobic respiration", label: "Releasing energy from glucose using oxygen" },
        { id: "p3", target: "Transport", label: "Moving materials around the body in blood or plant vessels" },
        { id: "p4", target: "Gaseous exchange", label: "Taking in oxygen and giving out carbon dioxide" },
        { id: "p5", target: "Excretion", label: "Removing waste products made by the body" },
        { id: "p6", target: "Growth", label: "Increasing in size and repairing worn out tissues" },
      ],
    },
    "is-l2-3": {
      title: "Biotic and Abiotic Factors",
      subtitle: "Sort each factor in an ecosystem into Biotic or Abiotic.",
      kind: "sort",
      categories: [
        { id: "bio", label: "Biotic factor" },
        { id: "abio", label: "Abiotic factor" },
      ],
      items: [
        { id: "i1", label: "Predators in the habitat", category: "bio" },
        { id: "i2", label: "Disease organisms", category: "bio" },
        { id: "i3", label: "Competition between plants for light", category: "bio" },
        { id: "i4", label: "The food supply available", category: "bio" },
        { id: "i5", label: "Temperature of the habitat", category: "abio" },
        { id: "i6", label: "Light intensity", category: "abio" },
        { id: "i7", label: "Water supply and rainfall", category: "abio" },
        { id: "i8", label: "Soil pH and mineral content", category: "abio" },
      ],
    },
    "is-l3-1": {
      title: "Changes of State",
      subtitle: "Drag each change of state to the process that causes it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Melting", label: "Solid to liquid on heating" },
        { id: "p2", target: "Boiling", label: "Liquid to gas at the boiling point" },
        { id: "p3", target: "Condensation", label: "Gas to liquid on cooling" },
        { id: "p4", target: "Freezing", label: "Liquid to solid on cooling" },
        { id: "p5", target: "Sublimation", label: "Solid changing straight to gas without melting" },
        { id: "p6", target: "Latent heat", label: "The energy taken in to break the forces between particles" },
      ],
    },
    "is-l3-2": {
      title: "Mixtures, Solutions and Separation",
      subtitle: "Drag each method or term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Filtration", label: "Separating a solid from a liquid by pouring it through filter paper" },
        { id: "p2", target: "Evaporation", label: "Getting a dissolved solid back by heating away the liquid" },
        { id: "p3", target: "Distillation", label: "Separating a solvent from a solution by boiling and condensing it" },
        { id: "p4", target: "Chromatography", label: "Separating coloured dyes on paper using a solvent" },
        { id: "p5", target: "Suspension", label: "A mixture whose particles settle or can be filtered out" },
        { id: "p6", target: "Solution", label: "A mixture whose particles are evenly spread and never settle" },
      ],
    },
    "is-l3-3": {
      title: "Acids, Bases and Household Chemicals",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Acid", label: "Turns blue litmus paper red" },
        { id: "p2", target: "Base or alkali", label: "Turns red litmus paper blue" },
        { id: "p3", target: "Neutral", label: "Has a pH of 7 and is neither acid nor alkali" },
        { id: "p4", target: "Neutralisation", label: "The reaction between an acid and an alkali forming a salt and water" },
        { id: "p5", target: "Citric and ethanoic acid", label: "The acid found in vinegar and lime juice" },
        { id: "p6", target: "Sodium hydroxide", label: "The alkali found in soap and oven cleaner" },
      ],
    },
    "is-l4-1": {
      title: "Energy Forms and Conservation",
      subtitle: "Drag each energy form to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Chemical energy", label: "Energy stored in food, fuel and batteries" },
        { id: "p2", target: "Kinetic energy", label: "The energy of a moving object" },
        { id: "p3", target: "Potential energy", label: "Energy stored in a stretched spring or a raised mass" },
        { id: "p4", target: "Thermal energy", label: "Energy transferred because of a temperature difference" },
        { id: "p5", target: "Electrical energy", label: "Energy transferred by a current in a wire" },
        { id: "p6", target: "Conservation of energy", label: "The law that energy is never created or destroyed, only changed" },
      ],
    },
    "is-l4-2": {
      title: "Forces, Motion and Pressure",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Weight", label: "The force of gravity acting on a mass" },
        { id: "p2", target: "Friction", label: "The force that opposes motion between two surfaces" },
        { id: "p3", target: "Pressure", label: "Force divided by area; measured in pascals" },
        { id: "p4", target: "Velocity", label: "Speed in a stated direction" },
        { id: "p5", target: "Upthrust", label: "The upward force on an object in a liquid" },
        { id: "p6", target: "Work", label: "Force multiplied by the distance moved in the direction of the force" },
      ],
    },
    "is-l4-3": {
      title: "Work, Machines and Efficiency",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Mechanical advantage", label: "The number of times a machine multiplies the effort applied" },
        { id: "p2", target: "Efficiency", label: "Useful work done divided by energy supplied, as a percentage" },
        { id: "p3", target: "Pulley", label: "A wheel and rope used to raise a load, changing the direction of the effort" },
        { id: "p4", target: "Inclined plane", label: "A sloping surface used to raise a load with less effort" },
        { id: "p5", target: "Fulcrum", label: "The point about which a lever turns" },
        { id: "p6", target: "Wasted energy", label: "The energy lost as heat because of friction in a machine" },
      ],
    },
    "is-l5-1": {
      title: "Circuits and Household Electricity",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Series circuit", label: "A circuit in which the current has only one path" },
        { id: "p2", target: "Parallel circuit", label: "A circuit in which the current can take more than one path" },
        { id: "p3", target: "Ampere", label: "The unit of electric current" },
        { id: "p4", target: "Volt", label: "The unit of potential difference" },
        { id: "p5", target: "Fuse", label: "A thin wire that melts and breaks the circuit when the current is too large" },
        { id: "p6", target: "Earth wire", label: "The wire that connects the metal case of an appliance to earth for safety" },
      ],
    },
    "is-l5-2": {
      title: "Magnetism and Its Applications",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Poles", label: "The ends of a magnet where the field is strongest" },
        { id: "p2", target: "Magnetic field", label: "The region around a magnet where its force can be felt" },
        { id: "p3", target: "Electromagnet", label: "A coil with an iron core that becomes magnetic when current flows" },
        { id: "p4", target: "Electric motor", label: "A device that uses magnetism to turn a coil and produce movement" },
        { id: "p5", target: "Repel", label: "Two like poles do this when brought together" },
        { id: "p6", target: "Attract", label: "Two unlike poles do this when brought together" },
      ],
    },
    "is-l5-3": {
      title: "Heat Transfer and Temperature Control",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Conduction", label: "Heat transfer through a solid as its particles vibrate" },
        { id: "p2", target: "Convection", label: "Heat transfer in liquids and gases by the movement of the fluid itself" },
        { id: "p3", target: "Radiation", label: "Heat transfer by infrared waves, which needs no medium" },
        { id: "p4", target: "Insulator", label: "A material that slows heat transfer, such as foam" },
        { id: "p5", target: "Conductor", label: "A material that lets heat pass through quickly, such as copper" },
        { id: "p6", target: "Matt black", label: "The surface colour that absorbs radiant heat best" },
      ],
    },
    "is-l6-1": {
      title: "Earth Structure, Rocks and Soil",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Crust", label: "The thin outer layer of the Earth on which we live" },
        { id: "p2", target: "Mantle", label: "The thick layer of hot, semi-molten rock below the crust" },
        { id: "p3", target: "Igneous rock", label: "Rock formed when magma or lava cools and solidifies" },
        { id: "p4", target: "Sedimentary rock", label: "Rock formed from layers of sediment pressed together" },
        { id: "p5", target: "Metamorphic rock", label: "Rock changed by great heat and pressure" },
        { id: "p6", target: "Soil", label: "The layer of broken rock and humus in which plants grow" },
      ],
    },
    "is-l6-2": {
      title: "The Water Cycle in Order",
      subtitle: "Arrange the stages of the water cycle in order.",
      kind: "order",
      items: [
        { id: "o1", label: "Water evaporates from the sea, lakes and land", order: 1 },
        { id: "o2", label: "The water vapour rises and cools", order: 2 },
        { id: "o3", label: "The vapour condenses into clouds", order: 3 },
        { id: "o4", label: "Water falls as rain, hail or snow", order: 4 },
        { id: "o5", label: "Water runs off the land into rivers", order: 5 },
        { id: "o6", label: "Water soaks into the ground and is stored as groundwater", order: 6 },
      ],
    },
    "is-l6-3": {
      title: "Water, Waste and Sustainable Living",
      subtitle: "Sort each habit into Sustainable practice or Not sustainable.",
      kind: "sort",
      categories: [
        { id: "ok", label: "Sustainable practice" },
        { id: "bad", label: "Not sustainable" },
      ],
      items: [
        { id: "i1", label: "Harvesting rainwater from the roof", category: "ok" },
        { id: "i2", label: "Composting kitchen and garden waste", category: "ok" },
        { id: "i3", label: "Installing a solar water heater", category: "ok" },
        { id: "i4", label: "Repairing a leaking tap at once", category: "ok" },
        { id: "i5", label: "Leaving the tap running while washing", category: "bad" },
        { id: "i6", label: "Pouring used cooking oil down the drain", category: "bad" },
        { id: "i7", label: "Burning plastic and tyres in the yard", category: "bad" },
        { id: "i8", label: "Using a new plastic bag for every purchase", category: "bad" },
      ],
    },
    "is-l7-1": {
      title: "Microbes at Work",
      subtitle: "Drag each microbe or process to the use it is put to.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Lactobacillus bacteria", label: "Turn the sugar in milk into acid to make yoghurt" },
        { id: "p2", target: "Yeast, a fungus", label: "Ferments sugar into alcohol and carbon dioxide, which raises bread" },
        { id: "p3", target: "Rhizobium bacteria", label: "Fix nitrogen from the air inside the root nodules of peas and other legumes" },
        { id: "p4", target: "Penicillium mould", label: "The mould from which the antibiotic penicillin was first obtained" },
        { id: "p5", target: "Decomposers", label: "Break down dead material and return minerals such as nitrates to the soil" },
        { id: "p6", target: "Plasmodium", label: "A protozoan carried by mosquitoes that causes malaria" },
      ],
    },
    "is-l8-1": {
      title: "Asexual or Sexual",
      subtitle: "Sort each example of reproduction into the method it uses.",
      kind: "sort",
      categories: [
        { id: "asex", label: "Asexual reproduction" },
        { id: "sex", label: "Sexual reproduction" },
      ],
      items: [
        { id: "i1", label: "Binary fission in Amoeba", category: "asex" },
        { id: "i2", label: "A yeast cell budding off a new cell", category: "asex" },
        { id: "i3", label: "A potato tuber growing into a new plant", category: "asex" },
        { id: "i4", label: "A strawberry runner forming a new plant", category: "asex" },
        { id: "i5", label: "A cutting of a sugar-cane stem growing into a new plant", category: "asex" },
        { id: "i6", label: "A sperm fusing with an egg", category: "sex" },
        { id: "i7", label: "Pollen from one flower fertilising another", category: "sex" },
        { id: "i8", label: "Two parents producing offspring that all differ", category: "sex" },
      ],
    },
    "is-l8-2": {
      title: "Reproductive Parts",
      subtitle: "Drag each part of a flower or of the human system to what it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Anther", label: "Produces the pollen grains that carry the male gamete" },
        { id: "p2", target: "Stigma", label: "The sticky surface that receives pollen grains" },
        { id: "p3", target: "Ovule", label: "Holds the egg cell and becomes the seed after fertilisation" },
        { id: "p4", target: "Ovary of a flower", label: "Grows into the fruit around the seeds" },
        { id: "p5", target: "Testes", label: "Produce sperm and the hormone testosterone" },
        { id: "p6", target: "Oviduct", label: "The tube where the egg and the sperm normally meet" },
      ],
    },
    "is-l8-3": {
      title: "The Menstrual Cycle",
      subtitle: "Arrange the stages of one menstrual cycle in the order they happen.",
      kind: "order",
      items: [
        { id: "o1", label: "Menstruation: the lining of the uterus breaks down and is lost", order: 1 },
        { id: "o2", label: "Oestrogen makes the lining of the uterus build up again", order: 2 },
        { id: "o3", label: "An egg matures in the ovary", order: 3 },
        { id: "o4", label: "Ovulation: the egg is released from the ovary", order: 4 },
        { id: "o5", label: "Progesterone keeps the lining thick and ready for an embryo", order: 5 },
        { id: "o6", label: "No fertilisation, so the lining breaks down and the cycle begins again", order: 6 },
      ],
    },
    "is-l8-4": {
      title: "Know the STIs",
      subtitle: "Drag each infection to the fact that describes it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Gonorrhoea", label: "A bacterial infection that can be cured with antibiotics" },
        { id: "p2", target: "Syphilis", label: "A bacterial infection that starts as a painless sore" },
        { id: "p3", target: "Chlamydia", label: "A bacterial infection that often causes no symptoms at all" },
        { id: "p4", target: "HIV", label: "A virus that damages the cells of the immune system" },
        { id: "p5", target: "Herpes", label: "A viral infection that causes blisters and is not cured by antibiotics" },
        { id: "p6", target: "Condom", label: "A barrier that reduces the risk of passing an STI during sex" },
      ],
    },
    "is-l8-5": {
      title: "Populations",
      subtitle: "Drag each term about growth and populations to its meaning.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Birth rate", label: "The number of live births per 1000 people per year" },
        { id: "p2", target: "Death rate", label: "The number of deaths per 1000 people per year" },
        { id: "p3", target: "Carrying capacity", label: "The largest population an environment can support" },
        { id: "p4", target: "Limiting factor", label: "Food, space or disease that stops a population growing further" },
        { id: "p5", target: "Meristem", label: "The region of a plant where cells divide and growth happens" },
        { id: "p6", target: "Quadrat", label: "A square frame used to sample the plants in an area" },
      ],
    },
    "is-l9-1": {
      title: "Follow the Energy",
      subtitle: "Arrange a food chain from producer to decomposer in order.",
      kind: "order",
      items: [
        { id: "o1", label: "Grass and sugar cane trap light energy by photosynthesis", order: 1 },
        { id: "o2", label: "A primary consumer such as a grasshopper eats the producer", order: 2 },
        { id: "o3", label: "A secondary consumer such as a lizard eats the grasshopper", order: 3 },
        { id: "o4", label: "A tertiary consumer such as a hawk eats the lizard", order: 4 },
        { id: "o5", label: "Decomposers break down the dead bodies and the waste", order: 5 },
        { id: "o6", label: "Minerals return to the soil and are taken up by the producers again", order: 6 },
      ],
    },
    "is-l9-2": {
      title: "Keeping Food Safe",
      subtitle: "Drag each preservation method to the reason it works.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Refrigeration", label: "Low temperature slows the growth of microorganisms" },
        { id: "p2", target: "Drying in the sun", label: "Removes the water that microorganisms need" },
        { id: "p3", target: "Salting or sugaring", label: "Draws water out of the microbial cells by osmosis" },
        { id: "p4", target: "Pickling in vinegar", label: "Makes the food too acidic for microorganisms to grow" },
        { id: "p5", target: "Canning and sealing", label: "Heat kills the microorganisms and the seal keeps new ones out" },
        { id: "p6", target: "Fermenting milk into yoghurt", label: "Useful bacteria make the food acidic and outgrow spoilage organisms" },
      ],
    },
    "is-l9-3": {
      title: "Through the Gut",
      subtitle: "Arrange the stages of digesting a starchy meal in the order they happen.",
      kind: "order",
      items: [
        { id: "o1", label: "Teeth chew the food and salivary amylase starts to break down starch", order: 1 },
        { id: "o2", label: "Peristalsis moves the food down the oesophagus to the stomach", order: 2 },
        { id: "o3", label: "The stomach adds acid and pepsin and churns the food into a paste", order: 3 },
        { id: "o4", label: "Bile from the liver emulsifies fats in the small intestine", order: 4 },
        { id: "o5", label: "Amylase, protease and lipase finish the breakdown in the ileum", order: 5 },
        { id: "o6", label: "Villi absorb the soluble products into the blood", order: 6 },
        { id: "o7", label: "The large intestine absorbs water and the waste is egested", order: 7 },
      ],
    },
    "is-l10-1": {
      title: "Moving Materials",
      subtitle: "Drag each transport term to the job it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Surface area to volume ratio", label: "Falls as an organism gets bigger, so diffusion alone cannot supply it" },
        { id: "p2", target: "Root hair cell", label: "A long thin cell that takes up water and minerals from the soil" },
        { id: "p3", target: "Xylem", label: "Carries water and dissolved minerals up the plant" },
        { id: "p4", target: "Phloem", label: "Carries sugars made in the leaves to the rest of the plant" },
        { id: "p5", target: "Transpiration", label: "The loss of water vapour from the leaves through the stomata" },
        { id: "p6", target: "Turgor", label: "The pressure of water in the cells that holds a plant upright" },
      ],
    },
    "is-l10-2": {
      title: "Artery or Vein",
      subtitle: "Sort each feature into the vessel it belongs to.",
      kind: "sort",
      categories: [
        { id: "art", label: "Artery" },
        { id: "vein", label: "Vein" },
      ],
      items: [
        { id: "i1", label: "Carries blood away from the heart", category: "art" },
        { id: "i2", label: "Has valves along its length", category: "vein" },
        { id: "i3", label: "Thick muscular elastic wall", category: "art" },
        { id: "i4", label: "Carries blood towards the heart", category: "vein" },
        { id: "i5", label: "Narrow lumen and high pressure", category: "art" },
        { id: "i6", label: "Wide lumen and low pressure", category: "vein" },
        { id: "i7", label: "Takes oxygenated blood from the left ventricle to the body", category: "art" },
        { id: "i8", label: "Returns deoxygenated blood from the body to the right atrium", category: "vein" },
      ],
    },
    "is-l10-3": {
      title: "Safe Transfusion",
      subtitle: "Drag each blood group to what it can safely receive.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Group A", label: "Can receive red cells from group A and group O" },
        { id: "p2", target: "Group B", label: "Can receive red cells from group B and group O" },
        { id: "p3", target: "Group AB", label: "The universal recipient: can receive red cells from A, B, AB and O" },
        { id: "p4", target: "Group O", label: "The universal donor: its red cells can be given to any group" },
        { id: "p5", target: "Anti-A antibody", label: "Found in the plasma of group B and group O people" },
        { id: "p6", target: "Rhesus (D) antigen", label: "Present on the red cells of an Rh-positive person" },
      ],
    },
    "is-l10-4": {
      title: "Heart Health",
      subtitle: "Drag each term about cardiovascular disease to its meaning.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Atherosclerosis", label: "Fatty plaques build up and narrow the arteries" },
        { id: "p2", target: "Hypertension", label: "Blood pressure that stays higher than normal" },
        { id: "p3", target: "Coronary heart disease", label: "Narrowed coronary arteries reduce the blood supply to the heart muscle" },
        { id: "p4", target: "Stroke", label: "The blood supply to part of the brain is cut off" },
        { id: "p5", target: "Risk factor", label: "A habit or condition that makes a disease more likely" },
        { id: "p6", target: "Systolic pressure", label: "The pressure in the arteries when the heart contracts" },
      ],
    },
    "is-l11-1": {
      title: "Name That Drug Class",
      subtitle: "Sort each substance into the class of drug it belongs to.",
      kind: "sort",
      categories: [
        { id: "dep", label: "Depressant" },
        { id: "stim", label: "Stimulant" },
        { id: "analg", label: "Analgesic" },
        { id: "hall", label: "Hallucinogen" },
      ],
      items: [
        { id: "i1", label: "The alcohol in beer and rum", category: "dep" },
        { id: "i2", label: "A sleeping tablet prescribed by a doctor", category: "dep" },
        { id: "i3", label: "The nicotine in a cigarette", category: "stim" },
        { id: "i4", label: "The caffeine in strong coffee", category: "stim" },
        { id: "i5", label: "Paracetamol taken for a headache", category: "analg" },
        { id: "i6", label: "Morphine given in hospital for severe pain", category: "analg" },
        { id: "i7", label: "LSD", category: "hall" },
        { id: "i8", label: "The solvents in glue, sniffed from a bag", category: "hall" },
      ],
    },
    "is-l11-2": {
      title: "Axial or Appendicular",
      subtitle: "Sort each bone into the part of the skeleton it belongs to.",
      kind: "sort",
      categories: [
        { id: "ax", label: "Axial skeleton" },
        { id: "app", label: "Appendicular skeleton" },
      ],
      items: [
        { id: "i1", label: "The skull", category: "ax" },
        { id: "i2", label: "The vertebral column", category: "ax" },
        { id: "i3", label: "The ribs", category: "ax" },
        { id: "i4", label: "The sternum", category: "ax" },
        { id: "i5", label: "The femur", category: "app" },
        { id: "i6", label: "The humerus", category: "app" },
        { id: "i7", label: "The pelvis", category: "app" },
        { id: "i8", label: "The scapula", category: "app" },
        { id: "i9", label: "The clavicle", category: "app" },
      ],
    },
    "is-l11-3": {
      title: "One Breath In",
      subtitle: "Drag the stages of breathing into the order the air meets them.",
      kind: "order",
      items: [
        { id: "o1", label: "The nose, where the air is warmed, moistened and filtered", order: 1 },
        { id: "o2", label: "The pharynx and larynx", order: 2 },
        { id: "o3", label: "The trachea, held open by rings of cartilage", order: 3 },
        { id: "o4", label: "A bronchus, one leading to each lung", order: 4 },
        { id: "o5", label: "The bronchioles", order: 5 },
        { id: "o6", label: "An alveolus", order: 6 },
        { id: "o7", label: "Across the alveolar wall into the blood in the capillary", order: 7 },
      ],
    },
    "is-l11-4": {
      title: "Pollutant and Effect",
      subtitle: "Drag each air pollutant to the harm it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "PM2.5 particles", label: "Small enough to reach the alveoli, and a main trigger of asthma attacks" },
        { id: "p2", target: "Carbon monoxide", label: "Binds to haemoglobin far more strongly than oxygen, so less oxygen is carried" },
        { id: "p3", target: "Sulphur dioxide", label: "Comes from fuels that contain sulphur and makes bronchitis worse" },
        { id: "p4", target: "Nitrogen oxides", label: "Formed in any hot flame, and react in sunlight to make ozone" },
        { id: "p5", target: "Ground-level ozone", label: "Not released directly: it forms in sunlight and inflames the airways" },
        { id: "p6", target: "Pollen and mould spores", label: "Biological particles that set off allergic rhinitis and asthma" },
      ],
    },
    "is-l12-1": {
      title: "From Blood to Bladder",
      subtitle: "Drag the stages of making and passing urine into order.",
      kind: "order",
      items: [
        { id: "o1", label: "Ultrafiltration in the glomerulus and Bowman's capsule", order: 1 },
        { id: "o2", label: "Selective reabsorption of all the glucose in the tubule", order: 2 },
        { id: "o3", label: "Water reabsorbed from the collecting duct under ADH", order: 3 },
        { id: "o4", label: "Urine drains to the pelvis of the kidney", order: 4 },
        { id: "o5", label: "Down the ureter", order: 5 },
        { id: "o6", label: "Stored in the bladder", order: 6 },
        { id: "o7", label: "Out through the urethra", order: 7 },
      ],
    },
    "is-l12-2": {
      title: "Parts of the Eye",
      subtitle: "Drag each part of the eye to the job it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Cornea", label: "The clear curved front that does most of the bending of the light" },
        { id: "p2", target: "Iris", label: "The coloured ring of muscle that sets the size of the pupil" },
        { id: "p3", target: "Lens", label: "Changes shape to fine-tune the focus" },
        { id: "p4", target: "Retina", label: "The sheet of rods and cones on which the image falls" },
        { id: "p5", target: "Rods", label: "Work in dim light and see only in black and white" },
        { id: "p6", target: "Cones", label: "Need bright light and give colour and sharp detail" },
        { id: "p7", target: "Optic nerve", label: "Carries the impulses from the retina to the brain" },
      ],
    },
    "is-l12-3": {
      title: "How a Sound Reaches the Brain",
      subtitle: "Drag the stages into the order the vibration travels.",
      kind: "order",
      items: [
        { id: "o1", label: "The pinna collects the pressure waves", order: 1 },
        { id: "o2", label: "The auditory canal carries them inwards", order: 2 },
        { id: "o3", label: "The eardrum vibrates in step with them", order: 3 },
        { id: "o4", label: "The ossicles amplify the vibration", order: 4 },
        { id: "o5", label: "The oval window and the fluid of the cochlea", order: 5 },
        { id: "o6", label: "The hair cells send impulses along the auditory nerve", order: 6 },
        { id: "o7", label: "The brain interprets the sound", order: 7 },
      ],
    },
    "is-l13-1": {
      title: "Whose Job Is It",
      subtitle: "Sort each hygiene practice into personal or community.",
      kind: "sort",
      categories: [
        { id: "per", label: "Personal hygiene" },
        { id: "com", label: "Community hygiene" },
      ],
      items: [
        { id: "i1", label: "Washing the hands with soap before eating", category: "per" },
        { id: "i2", label: "Bathing every day", category: "per" },
        { id: "i3", label: "Brushing the teeth twice a day with fluoride toothpaste", category: "per" },
        { id: "i4", label: "Covering a cough with the inside of the elbow", category: "per" },
        { id: "i5", label: "Chlorinating the piped water supply", category: "com" },
        { id: "i6", label: "Treating the sewage at a sewage plant", category: "com" },
        { id: "i7", label: "Collecting refuse on a weekly schedule", category: "com" },
        { id: "i8", label: "Emptying and scrubbing water containers to stop Aedes aegypti breeding", category: "com" },
      ],
    },
    "is-l13-2": {
      title: "Pest and Control",
      subtitle: "Drag each pest to the control that works against it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Housefly", label: "Screen the windows and keep refuse in a bin with a tight lid" },
        { id: "p2", target: "Rat", label: "Store grain in sealed metal bins and clear the rubbish it could nest in" },
        { id: "p3", target: "Cockroach", label: "Seal the cracks in the wall and clean up food scraps each night" },
        { id: "p4", target: "Grain weevil", label: "Keep grain in airtight containers and inspect it for holes and webbing" },
        { id: "p5", target: "Aphids on a crop", label: "Release ladybirds, which feed on them" },
        { id: "p6", target: "Mosquito larvae in a water drum", label: "Treat the water with Bacillus thuringiensis israelensis" },
      ],
    },
    "is-l13-3": {
      title: "Three Bins",
      subtitle: "Sort each item of waste into biodegradable, recyclable or hazardous.",
      kind: "sort",
      categories: [
        { id: "bio", label: "Biodegradable" },
        { id: "rec", label: "Recyclable" },
        { id: "haz", label: "Hazardous" },
      ],
      items: [
        { id: "i1", label: "Food peelings from the kitchen", category: "bio" },
        { id: "i2", label: "Grass cuttings and dry leaves", category: "bio" },
        { id: "i3", label: "An aluminium drink can", category: "rec" },
        { id: "i4", label: "A glass bottle", category: "rec" },
        { id: "i5", label: "A PET plastic bottle", category: "rec" },
        { id: "i6", label: "A used car battery", category: "haz" },
        { id: "i7", label: "A tin of leftover paint", category: "haz" },
        { id: "i8", label: "Expired pesticide from the farm shed", category: "haz" },
        { id: "i9", label: "A broken mercury thermometer", category: "haz" },
      ],
    },
    "is-l14-1": {
      title: "Thermostat Parts",
      subtitle: "Drag each part or idea of a thermostat to the job it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Thermostat", label: "A device that holds a chosen temperature by switching a heater or cooler on and off" },
        { id: "p2", target: "Bimetallic strip", label: "Two different metals joined together that bend when they warm because one expands more" },
        { id: "p3", target: "Sensor", label: "The part that responds to a change in temperature" },
        { id: "p4", target: "Set point", label: "The temperature the user chooses the device to hold" },
        { id: "p5", target: "Differential", label: "The small gap between the switching-on and switching-off temperatures" },
        { id: "p6", target: "Negative feedback", label: "A rise in temperature causes an action that lowers it again" },
        { id: "p7", target: "Thermal fuse", label: "A one-time safety link that melts and cuts the power if a heater runs away" },
        { id: "p8", target: "Wax pellet", label: "A sensor that expands as it melts and opens the valve in a car engine thermostat" },
      ],
    },
    "is-l14-2": {
      title: "Thermometer Sense",
      subtitle: "Drag each thermometer or term to what it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Thermometric property", label: "A property that changes steadily with temperature, such as expansion" },
        { id: "p2", target: "Alcohol thermometer", label: "Cheap, coloured liquid that freezes near -115 degrees Celsius" },
        { id: "p3", target: "Mercury", label: "Liquid that does not wet glass but freezes at -39 degrees Celsius and is poisonous" },
        { id: "p4", target: "Constriction", label: "The narrow place in a clinical thermometer that holds the reading" },
        { id: "p5", target: "Upper fixed point", label: "The temperature of steam above boiling water at standard pressure" },
        { id: "p6", target: "Parallax", label: "The reading error caused by the eye not being level with the liquid column" },
        { id: "p7", target: "Thermocouple", label: "Two different metals joined to make a small voltage, used for a furnace" },
        { id: "p8", target: "Maximum-minimum thermometer", label: "Records the highest and lowest temperatures since it was reset" },
      ],
    },
    "is-l14-3": {
      title: "Cooling by Evaporation",
      subtitle: "Drag each example or term to the reason it works.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Evaporation", label: "The fastest molecules escape from the surface and leave the liquid cooler" },
        { id: "p2", target: "Sweating", label: "Water on the skin evaporates and takes heat from the body" },
        { id: "p3", target: "Earthenware water pot", label: "Water seeps through the porous wall and evaporates, cooling the water inside" },
        { id: "p4", target: "Evaporative cooler", label: "Air blown through a wet pad arrives cooler and more humid" },
        { id: "p5", target: "Relative humidity", label: "The amount of water vapour in the air compared with the most it could hold" },
        { id: "p6", target: "Wet-bulb thermometer", label: "Its bulb is wrapped in wet cloth, so it reads lower when evaporation is fast" },
        { id: "p7", target: "Refrigerant", label: "A liquid that evaporates inside the freezer pipes and takes heat from the food" },
        { id: "p8", target: "Dehydration", label: "The loss of water and salt from the body through heavy sweating" },
      ],
    },
    "is-l14-4": {
      title: "Air Through a House",
      subtitle: "Drag each feature to the way it moves air.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Stack effect", label: "Warm air rises and leaves through high openings while cool air is drawn in low" },
        { id: "p2", target: "Cross ventilation", label: "Air enters on the windward side and leaves on the leeward side" },
        { id: "p3", target: "Louvre", label: "Slatted window that lets air through while keeping rain out" },
        { id: "p4", target: "Eaves", label: "Overhanging roof edge that shades the wall and shelters the openings" },
        { id: "p5", target: "Extractor fan", label: "A fan that pulls steam, smells and moisture out of a kitchen or bathroom" },
        { id: "p6", target: "Air changes per hour", label: "How many times the whole volume of air in a room is replaced in an hour" },
        { id: "p7", target: "Carbon monoxide", label: "An odourless gas from an unvented flame that can kill in a closed room" },
        { id: "p8", target: "Stale air", label: "Air that has gained carbon dioxide, water vapour and smells from the people and cooking in it" },
      ],
    },
    "is-l15-1": {
      title: "Follow the Energy",
      subtitle: "Arrange the steps of the energy chain for grid electricity in order.",
      kind: "order",
      items: [
        { id: "o1", label: "Chemical energy stored in imported fuel oil", order: 1 },
        { id: "o2", label: "Burning the fuel in the generating station, giving thermal energy", order: 2 },
        { id: "o3", label: "Steam turns a turbine, giving kinetic energy", order: 3 },
        { id: "o4", label: "The turbine turns a generator, giving electrical energy", order: 4 },
        { id: "o5", label: "Transformers step the voltage up for the transmission line", order: 5 },
        { id: "o6", label: "Transformers step the voltage down near the homes", order: 6 },
        { id: "o7", label: "The appliance turns the electrical energy into light, movement or heat", order: 7 },
      ],
    },
    "is-l15-2": {
      title: "Momentum in a Crash",
      subtitle: "Drag each term to what it means in a collision.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Momentum", label: "Mass multiplied by velocity, measured in kilogram metres per second" },
        { id: "p2", target: "Impulse", label: "Force multiplied by the time it acts, equal to the change in momentum" },
        { id: "p3", target: "Conservation of momentum", label: "The total momentum of a system stays the same when no outside force acts" },
        { id: "p4", target: "Elastic collision", label: "A collision in which kinetic energy as well as momentum is conserved" },
        { id: "p5", target: "Inelastic collision", label: "A collision in which some kinetic energy becomes heat, sound and damage" },
        { id: "p6", target: "Recoil", label: "The backward movement of a rifle or a boat when something is thrown forward" },
        { id: "p7", target: "Crumple zone", label: "A part of a car designed to crush so that the stopping time is longer and the force smaller" },
        { id: "p8", target: "Airbag", label: "A cushion that spreads the stopping force over a longer time and a larger area" },
      ],
    },
    "is-l16-1": {
      title: "Conductor or Insulator",
      subtitle: "Sort each material by whether it carries a current.",
      kind: "sort",
      categories: [
        { id: "con", label: "Conductor" },
        { id: "ins", label: "Insulator" },
      ],
      items: [
        { id: "i1", label: "Copper wire", category: "con" },
        { id: "i2", label: "Aluminium overhead line", category: "con" },
        { id: "i3", label: "Graphite pencil lead", category: "con" },
        { id: "i4", label: "Salt water", category: "con" },
        { id: "i5", label: "Rubber cable sheath", category: "ins" },
        { id: "i6", label: "Glass", category: "ins" },
        { id: "i7", label: "Dry wooden handle", category: "ins" },
        { id: "i8", label: "Ceramic pylon insulator", category: "ins" },
        { id: "i9", label: "Dry air", category: "ins" },
      ],
    },
    "is-l16-2": {
      title: "Safety Devices",
      subtitle: "Drag each device or wire to the job it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Fuse", label: "A thin wire that melts and breaks the circuit when the current is too large" },
        { id: "p2", target: "Fuse rating", label: "The current the fuse is designed to carry before it melts" },
        { id: "p3", target: "Miniature circuit breaker", label: "A switch in the distribution board that trips and can be reset" },
        { id: "p4", target: "Residual current device", label: "Cuts the supply when a small current leaks to earth through a person" },
        { id: "p5", target: "Earthing", label: "Connects the metal case to the ground so that a fault blows the fuse" },
        { id: "p6", target: "Live wire", label: "The brown wire that carries the current to the appliance" },
        { id: "p7", target: "Neutral wire", label: "The blue wire that completes the circuit back to the supply" },
        { id: "p8", target: "Double insulation", label: "A plastic case with no exposed metal, so no earth connection is needed" },
      ],
    },
    "is-l16-3": {
      title: "Appliance Currents",
      subtitle: "Drag each appliance or term to the fact that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "2000 W heater on 230 V", label: "Draws about 8.7 A, so it needs a 13 A fuse" },
        { id: "p2", target: "100 W lamp on 230 V", label: "Draws about 0.43 A, so a 3 A fuse is enough" },
        { id: "p3", target: "3000 W kettle on 230 V", label: "Draws about 13 A, which is the limit of a 13 A fuse" },
        { id: "p4", target: "Ring circuit", label: "A socket circuit that leaves the board, visits every socket and returns" },
        { id: "p5", target: "Radial circuit", label: "A circuit that runs out from the board and stops" },
        { id: "p6", target: "Dedicated circuit", label: "A circuit given to one big appliance such as a shower or a cooker" },
        { id: "p7", target: "Distribution board", label: "The box where each circuit has its own breaker" },
        { id: "p8", target: "Overload", label: "More current in a circuit than it is rated to carry" },
      ],
    },
    "is-l16-4": {
      title: "Cost of Running",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Kilowatt-hour", label: "The energy used by a 1 kW appliance running for one hour" },
        { id: "p2", target: "Tariff", label: "The price charged for each unit of electricity" },
        { id: "p3", target: "Meter reading", label: "The total units recorded by the meter, so this month is the difference of two readings" },
        { id: "p4", target: "Standing charge", label: "A fixed amount paid for being connected, whatever is used" },
        { id: "p5", target: "Fuel charge", label: "A charge that follows the price of the fuel the island imports" },
        { id: "p6", target: "Prepaid meter", label: "A meter that counts down credit bought in advance" },
        { id: "p7", target: "Standby power", label: "Electricity used by an appliance that is switched off but still plugged in" },
        { id: "p8", target: "2 kW heater for 3 hours a day for 30 days", label: "Uses 180 kWh in the month" },
      ],
    },
    "is-l16-5": {
      title: "Which Lamp",
      subtitle: "Drag each kind of lamp or term to the fact that describes it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Incandescent lamp", label: "A tungsten filament glows white hot; only about one twentieth of the energy becomes light" },
        { id: "p2", target: "Halogen lamp", label: "An incandescent lamp with halogen gas that returns tungsten to the filament and lasts longer" },
        { id: "p3", target: "Compact fluorescent lamp", label: "A mercury vapour tube with a phosphor coating; contains mercury and must be recycled" },
        { id: "p4", target: "LED", label: "A semiconductor that gives out light when current flows, and stays cool" },
        { id: "p5", target: "Lumen", label: "The unit of light output" },
        { id: "p6", target: "Efficacy", label: "The light output in lumens for each watt of power" },
        { id: "p7", target: "Colour temperature", label: "Whether the light looks warm white or daylight white" },
        { id: "p8", target: "Heat load", label: "The extra cooling an air conditioner must do because a lamp gives off heat" },
      ],
    },
    "is-l17-1": {
      title: "First Aid in Order",
      subtitle: "Arrange the steps of first aid for a chemical splash on the skin in order.",
      kind: "order",
      items: [
        { id: "o1", label: "Check for danger and move the person away from the chemical", order: 1 },
        { id: "o2", label: "Call for help and send someone for the first aid kit", order: 2 },
        { id: "o3", label: "Flood the skin with clean running water for at least twenty minutes", order: 3 },
        { id: "o4", label: "Remove contaminated clothing and jewellery while the water runs", order: 4 },
        { id: "o5", label: "Cover the area with a clean non-fluffy dressing", order: 5 },
        { id: "o6", label: "Get medical advice and show the label of the chemical", order: 6 },
        { id: "o7", label: "Record the accident in the accident book", order: 7 },
      ],
    },
    "is-l17-2": {
      title: "Which Extinguisher",
      subtitle: "Drag each kind of fire to the extinguisher or method that is safe for it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Wood, paper and cloth alight", label: "Water extinguisher" },
        { id: "p2", target: "Petrol or kerosene alight", label: "Foam extinguisher" },
        { id: "p3", target: "A live electrical appliance alight", label: "Carbon dioxide extinguisher" },
        { id: "p4", target: "Chip pan of burning oil", label: "Fire blanket laid over the pan after the heat is switched off" },
        { id: "p5", target: "LPG cylinder leaking and burning", label: "Close the valve if it is safe, then cool the cylinder from a distance and call the fire service" },
        { id: "p6", target: "Clothing on fire", label: "Stop, drop and roll, then smother with a blanket" },
        { id: "p7", target: "A room full of smoke", label: "Stay low near the floor and leave by the nearest exit" },
        { id: "p8", target: "A small spill fire in a workshop", label: "Sand or dry powder" },
      ],
    },
    "is-l17-3": {
      title: "Spot the Hazard",
      subtitle: "Sort each situation by the kind of hazard it is.",
      kind: "sort",
      categories: [
        { id: "elec", label: "Electrical hazard" },
        { id: "heat", label: "Heat hazard" },
        { id: "mech", label: "Mechanical hazard" },
        { id: "gas", label: "Gas hazard" },
      ],
      items: [
        { id: "i1", label: "A flex with the inner wires showing", category: "elec" },
        { id: "i2", label: "A socket loaded with three adaptors", category: "elec" },
        { id: "i3", label: "A wet hand reaching for a switch", category: "elec" },
        { id: "i4", label: "The sole plate of a hot iron", category: "heat" },
        { id: "i5", label: "A soldering iron left on the bench", category: "heat" },
        { id: "i6", label: "A blender blade still turning after the power is switched off", category: "mech" },
        { id: "i7", label: "A circular saw without its guard", category: "mech" },
        { id: "i8", label: "A smell of gas near a cooker", category: "gas" },
        { id: "i9", label: "A gas water heater in a sealed bathroom", category: "gas" },
      ],
    },
    "is-l17-4": {
      title: "Gear for the Job",
      subtitle: "Drag each hazard to the protective equipment that controls it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Splash from a corrosive chemical", label: "Safety goggles and a face shield" },
        { id: "p2", target: "Hot apparatus on a tripod", label: "Heat-resistant gloves and tongs" },
        { id: "p3", target: "Cement dust in the air", label: "A fitted dust mask" },
        { id: "p4", target: "Noise so loud that you must shout to be heard", label: "Ear defenders" },
        { id: "p5", target: "Work on recently isolated electrical equipment", label: "Insulating gloves and an insulating mat" },
        { id: "p6", target: "Welding sparks and bright light", label: "A welding helmet with the right shade" },
        { id: "p7", target: "Work at height", label: "A safety harness clipped to an anchor point" },
        { id: "p8", target: "Blood or other body fluid", label: "Disposable gloves and a mask" },
      ],
    },
    "is-l18-1": {
      title: "Name the Class",
      subtitle: "Sort each lever by its class.",
      kind: "sort",
      categories: [
        { id: "one", label: "First class" },
        { id: "two", label: "Second class" },
        { id: "three", label: "Third class" },
      ],
      items: [
        { id: "i1", label: "See-saw", category: "one" },
        { id: "i2", label: "Crowbar", category: "one" },
        { id: "i3", label: "Pair of scissors", category: "one" },
        { id: "i4", label: "Wheelbarrow", category: "two" },
        { id: "i5", label: "Nutcracker", category: "two" },
        { id: "i6", label: "Bottle opener", category: "two" },
        { id: "i7", label: "Tweezers", category: "three" },
        { id: "i8", label: "Fishing rod", category: "three" },
        { id: "i9", label: "The forearm with the biceps", category: "three" },
        { id: "i10", label: "Broom", category: "three" },
      ],
    },
    "is-l18-2": {
      title: "Machine Numbers",
      subtitle: "Drag each machine or term to the value or meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Mechanical advantage", label: "The load divided by the effort" },
        { id: "p2", target: "Velocity ratio", label: "The distance moved by the effort divided by the distance moved by the load" },
        { id: "p3", target: "Efficiency", label: "The useful work output divided by the total work input, multiplied by 100" },
        { id: "p4", target: "A lever with effort arm 1.2 m and load arm 0.3 m", label: "A velocity ratio of 4" },
        { id: "p5", target: "A lever with velocity ratio 4 and mechanical advantage 3", label: "An efficiency of 75 per cent" },
        { id: "p6", target: "A single fixed pulley", label: "A velocity ratio of 1; it only changes the direction of the effort" },
        { id: "p7", target: "A movable pulley", label: "A velocity ratio of 2" },
        { id: "p8", target: "An inclined plane 6 m long and 1.5 m high", label: "A velocity ratio of 4" },
      ],
    },
    "is-l18-3": {
      title: "Where the Energy Goes",
      subtitle: "Drag each cause or term to what it does to a machine.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Friction at a pivot", label: "Turns useful work into heat" },
        { id: "p2", target: "Lubricant", label: "Reduces friction between moving surfaces" },
        { id: "p3", target: "Bearing", label: "Lets a shaft turn with much less friction than a plain hole" },
        { id: "p4", target: "Idle load", label: "The effort spent lifting or moving the machine's own parts" },
        { id: "p5", target: "Blunt blade", label: "Wastes far more energy than a sharp one for the same cut" },
        { id: "p6", target: "500 J put in, 350 J of useful work out", label: "An efficiency of 70 per cent" },
        { id: "p7", target: "Air resistance", label: "Carries energy away from fast-moving parts" },
        { id: "p8", target: "Wear", label: "Gradual loss of material that makes a machine looser and less efficient" },
      ],
    },
    "is-l19-1": {
      title: "Which Property",
      subtitle: "Drag each property to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Strength", label: "How much force a material can take before it breaks" },
        { id: "p2", target: "Hardness", label: "How well a material resists being scratched" },
        { id: "p3", target: "Elasticity", label: "The ability to return to the original shape after being stretched" },
        { id: "p4", target: "Plasticity", label: "A permanent change of shape, which lets a metal be beaten into a bowl" },
        { id: "p5", target: "Ductility", label: "The ability to be drawn out into a wire" },
        { id: "p6", target: "Malleability", label: "The ability to be hammered into a thin sheet" },
        { id: "p7", target: "Brittleness", label: "The tendency to shatter instead of bending" },
        { id: "p8", target: "Density", label: "The mass of a given volume of the material" },
        { id: "p9", target: "Corrosion resistance", label: "How well a material survives weather, water and salt" },
      ],
    },
    "is-l19-2": {
      title: "Setting or Not",
      subtitle: "Sort each plastic by whether it softens again when heated.",
      kind: "sort",
      categories: [
        { id: "thermo", label: "Thermoplastic" },
        { id: "set", label: "Thermosetting" },
      ],
      items: [
        { id: "i1", label: "Polythene bag", category: "thermo" },
        { id: "i2", label: "PVC pipe", category: "thermo" },
        { id: "i3", label: "PET drinks bottle", category: "thermo" },
        { id: "i4", label: "Polypropylene food container", category: "thermo" },
        { id: "i5", label: "Bakelite electrical fitting", category: "set" },
        { id: "i6", label: "Melamine plate", category: "set" },
        { id: "i7", label: "Epoxy glue", category: "set" },
        { id: "i8", label: "The resin in fibreglass", category: "set" },
      ],
    },
    "is-l20-1": {
      title: "Reactivity Order",
      subtitle: "Arrange the metals from most reactive to least reactive.",
      kind: "order",
      items: [
        { id: "o1", label: "Potassium", order: 1 },
        { id: "o2", label: "Sodium", order: 2 },
        { id: "o3", label: "Calcium", order: 3 },
        { id: "o4", label: "Magnesium", order: 4 },
        { id: "o5", label: "Aluminium", order: 5 },
        { id: "o6", label: "Zinc", order: 6 },
        { id: "o7", label: "Iron", order: 7 },
        { id: "o8", label: "Lead", order: 8 },
        { id: "o9", label: "Copper", order: 9 },
        { id: "o10", label: "Gold", order: 10 },
      ],
    },
    "is-l20-2": {
      title: "Aluminium in the Kitchen",
      subtitle: "Drag each property of aluminium to what it means for a cooking pot.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Low density", label: "A large pot can be lifted with one hand" },
        { id: "p2", target: "Good conductor of heat", label: "The pot heats quickly and evenly" },
        { id: "p3", target: "Oxide layer", label: "A thin, tough film that seals the metal and stops it corroding away" },
        { id: "p4", target: "Anodising", label: "An electrolytic treatment that thickens the oxide layer and takes dye" },
        { id: "p5", target: "Amphoteric", label: "Reacts with both acids and alkalis, so tomato or strong soda attacks it" },
        { id: "p6", target: "Soft metal", label: "Dents and scratches easily, and a scratched pan sticks" },
        { id: "p7", target: "Hard water", label: "Leaves a film on the pan when it is boiled in it" },
        { id: "p8", target: "Recycling", label: "Takes about one twentieth of the energy needed to make aluminium from ore" },
      ],
    },
    "is-l20-3": {
      title: "Alloys and Their Jobs",
      subtitle: "Drag each alloy to what it is made of and used for.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Brass", label: "Copper with zinc, used for taps and fittings that resist corrosion" },
        { id: "p2", target: "Bronze", label: "Copper with tin, used for bells and bearings" },
        { id: "p3", target: "Steel", label: "Iron with a carefully controlled amount of carbon" },
        { id: "p4", target: "Stainless steel", label: "Steel with chromium, which forms an oxide layer so it resists rust and stains" },
        { id: "p5", target: "Solder", label: "Tin with lead, or a lead-free mixture, chosen because it melts at a low temperature" },
        { id: "p6", target: "Duralumin", label: "Aluminium with copper and magnesium, light and strong enough for aircraft" },
        { id: "p7", target: "Galvanised steel", label: "Steel coated with zinc, used for roofing and buckets" },
        { id: "p8", target: "Tungsten carbide", label: "An alloy hard enough to keep an edge on a cutting tool at high temperature" },
      ],
    },
    "is-l20-4": {
      title: "Stop the Rust",
      subtitle: "Drag each term or method to the way it works.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Rust", label: "Hydrated iron(III) oxide, soft and flaky, that exposes fresh iron as it falls away" },
        { id: "p2", target: "What rusting needs", label: "Oxygen and water together, both of them" },
        { id: "p3", target: "Salt", label: "Speeds up rusting, which is why coastal cars rust faster" },
        { id: "p4", target: "Paint or grease", label: "A barrier that keeps water and oxygen away from the iron" },
        { id: "p5", target: "Galvanising", label: "A zinc coating that is a barrier and also corrodes instead of the steel" },
        { id: "p6", target: "Sacrificial protection", label: "A block of zinc or magnesium fixed to the steel so that the block corrodes first" },
        { id: "p7", target: "Electroplating", label: "A hard, shiny layer of chromium, nickel or zinc deposited on the iron" },
        { id: "p8", target: "Nail in boiled water under oil", label: "Does not rust, because no air can reach it" },
      ],
    },
    "is-l21-1": {
      title: "Sort the Mixture",
      subtitle: "Sort each mixture as a solution, a suspension or a colloid.",
      kind: "sort",
      categories: [
        { id: "sol", label: "Solution" },
        { id: "sus", label: "Suspension" },
        { id: "col", label: "Colloid" },
      ],
      items: [
        { id: "i1", label: "Salt dissolved in water", category: "sol" },
        { id: "i2", label: "Sugar dissolved in water", category: "sol" },
        { id: "i3", label: "Vinegar", category: "sol" },
        { id: "i4", label: "Muddy water", category: "sus" },
        { id: "i5", label: "Chalk stirred into water", category: "sus" },
        { id: "i6", label: "Sand in water", category: "sus" },
        { id: "i7", label: "Milk", category: "col" },
        { id: "i8", label: "Fog", category: "col" },
        { id: "i9", label: "Jelly", category: "col" },
        { id: "i10", label: "Mayonnaise", category: "col" },
      ],
    },
    "is-l22-1": {
      title: "Hazard or Not",
      subtitle: "Drag each cleaning product or term to the hazard it carries.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Drain cleaner", label: "Corrosive: burns skin and eyes on contact" },
        { id: "p2", target: "Most washing-up liquid", label: "Irritant: makes skin red and sore with repeated use" },
        { id: "p3", target: "Some disinfectants and pesticides", label: "Toxic: poison if swallowed or absorbed" },
        { id: "p4", target: "Methylated spirit and thinners", label: "Flammable: catch fire easily" },
        { id: "p5", target: "Bleach and hydrogen peroxide", label: "Oxidising: give off oxygen and can make a fire worse" },
        { id: "p6", target: "Bleach mixed with an acid", label: "Gives off chlorine gas, which damages the eyes and lungs" },
        { id: "p7", target: "Bleach mixed with ammonia", label: "Gives off chloramine vapour, which damages the lungs" },
        { id: "p8", target: "Diluting a concentrated chemical", label: "Add the chemical to the water, never the water to the chemical" },
      ],
    },
    "is-l22-2": {
      title: "How a Detergent Works",
      subtitle: "Arrange the steps by which a detergent lifts grease from a plate.",
      kind: "order",
      items: [
        { id: "o1", label: "Detergent is added to the wash water", order: 1 },
        { id: "o2", label: "The hydrophobic tails push into the grease and the hydrophilic heads stay in the water", order: 2 },
        { id: "o3", label: "The detergent lowers the surface tension so the water wets the plate", order: 3 },
        { id: "o4", label: "The grease is lifted off the plate as a micelle", order: 4 },
        { id: "o5", label: "Agitation from rubbing or the machine lifts the loosened dirt", order: 5 },
        { id: "o6", label: "The micelles stay suspended in the water and are rinsed away", order: 6 },
      ],
    },
    "is-l22-3": {
      title: "Hard or Soft",
      subtitle: "Drag each fact or method to what it tells you about water hardness.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Hard water", label: "Water containing dissolved calcium and magnesium ions" },
        { id: "p2", target: "Temporary hardness", label: "Caused by hydrogencarbonates and removed by boiling" },
        { id: "p3", target: "Permanent hardness", label: "Caused by sulphates and chlorides and not removed by boiling" },
        { id: "p4", target: "Limescale", label: "The insoluble carbonate that settles out of hard water when it is heated" },
        { id: "p5", target: "Scum", label: "The insoluble grey solid formed when soap meets hard water" },
        { id: "p6", target: "Washing soda", label: "Precipitates the calcium so that it cannot form scum with soap" },
        { id: "p7", target: "Ion exchange", label: "Swaps calcium and magnesium ions for sodium ions in a water softener" },
        { id: "p8", target: "Reverse osmosis", label: "Removes the ions altogether to give very soft water" },
      ],
    },
    "is-l22-4": {
      title: "Soap or Detergent",
      subtitle: "Drag each statement to the product it describes.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Saponification", label: "Boiling a fat or oil with a strong alkali to make soap" },
        { id: "p2", target: "Glycerol", label: "The other product of saponification, used in creams and moisturisers" },
        { id: "p3", target: "Sodium hydroxide", label: "The alkali used to make a hard soap" },
        { id: "p4", target: "Potassium hydroxide", label: "The alkali used to make a soft soap" },
        { id: "p5", target: "Scum", label: "The insoluble calcium salt that soap forms in hard water" },
        { id: "p6", target: "Readily biodegradable", label: "A strength of soap, which bacteria break down easily" },
        { id: "p7", target: "Works in hard water without scum", label: "A strength of a detergent" },
        { id: "p8", target: "Phosphates in a detergent", label: "Fed algal growth in rivers until they were banned" },
      ],
    },
    "is-l23-1": {
      title: "How Far Away Is It?",
      subtitle: "Drag each term of scale to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Universe", label: "Everything that exists: all matter, energy, space and time" },
        { id: "p2", target: "Galaxy", label: "A huge collection of stars, gas and dust held together by gravity" },
        { id: "p3", target: "Milky Way", label: "The spiral galaxy in which the Sun and the Earth are found" },
        { id: "p4", target: "Astronomical unit", label: "The average distance from the Earth to the Sun, about 150 million kilometres" },
        { id: "p5", target: "Light year", label: "The distance light travels in one year" },
        { id: "p6", target: "Star", label: "A body such as the Sun that shines by releasing energy of its own" },
        { id: "p7", target: "Local Group", label: "The small cluster of galaxies that includes the Milky Way and Andromeda" },
      ],
    },
    "is-l23-2": {
      title: "Orbits and What Keeps Them",
      subtitle: "Drag each orbital term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Orbit", label: "The curved path one body follows around another" },
        { id: "p2", target: "Gravity", label: "The force that pulls an orbiting body towards the one it circles" },
        { id: "p3", target: "Ellipse", label: "The oval shape a planet's path takes, with the Sun at one focus" },
        { id: "p4", target: "Geostationary orbit", label: "An orbit 36,000 km above the equator in which a satellite takes 24 hours and appears to hang still" },
        { id: "p5", target: "Escape velocity", label: "The speed an object needs to break free of a planet's gravity for good" },
        { id: "p6", target: "Satellite", label: "Any body, natural or made by people, that orbits another" },
        { id: "p7", target: "Orbital period", label: "The time one complete circuit of an orbit takes" },
      ],
    },
    "is-l23-3": {
      title: "Inner or Outer?",
      subtitle: "Sort each body of the Solar System into the group it belongs to.",
      kind: "sort",
      categories: [
        { id: "inner", label: "Inner rocky planet" },
        { id: "outer", label: "Outer gas or ice giant" },
      ],
      items: [
        { id: "i1", label: "Mercury", category: "inner" },
        { id: "i2", label: "Venus", category: "inner" },
        { id: "i3", label: "Earth", category: "inner" },
        { id: "i4", label: "Mars", category: "inner" },
        { id: "i5", label: "Jupiter", category: "outer" },
        { id: "i6", label: "Saturn", category: "outer" },
        { id: "i7", label: "Uranus", category: "outer" },
        { id: "i8", label: "Neptune", category: "outer" },
      ],
    },
    "is-l23-4": {
      title: "The Earth in Motion",
      subtitle: "Drag each motion or event to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Rotation", label: "The Earth spinning on its axis once every 24 hours, giving day and night" },
        { id: "p2", target: "Revolution", label: "The Earth travelling once around the Sun every 365.25 days" },
        { id: "p3", target: "Axial tilt", label: "The 23.5 degree lean of the Earth's axis, which causes the seasons" },
        { id: "p4", target: "Phase", label: "The part of the Moon that sunlight makes visible from the Earth" },
        { id: "p5", target: "Eclipse", label: "An event in which one body passes into the shadow of another" },
        { id: "p6", target: "Meteoroid", label: "A piece of rock or dust travelling through space" },
        { id: "p7", target: "Meteorite", label: "A space rock that survives its fall and lands on the ground" },
        { id: "p8", target: "Magnetosphere", label: "The region of the Earth's magnetic field that deflects charged particles from the Sun" },
      ],
    },
    "is-l23-5": {
      title: "Tools of Exploration",
      subtitle: "Drag each tool to the job it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Telescope", label: "Collects faint light so distant objects can be seen" },
        { id: "p2", target: "Space probe", label: "An unmanned craft sent to fly past, orbit or land on another body" },
        { id: "p3", target: "Rocket", label: "Carries a spacecraft to escape velocity, burning its own oxygen" },
        { id: "p4", target: "Satellite", label: "An object in orbit used for weather watching, communication or navigation" },
        { id: "p5", target: "Remote sensing", label: "Studying the Earth's surface from instruments above it" },
        { id: "p6", target: "GPS", label: "A navigation system that fixes a position from signals from several satellites" },
        { id: "p7", target: "Space debris", label: "Dead satellites and fragments left in orbit that threaten working craft" },
        { id: "p8", target: "Spinoff", label: "Everyday technology that was developed for space work, such as solar panels" },
      ],
    },
    "is-l23-6": {
      title: "Which Soil Is It?",
      subtitle: "Drag each soil term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Sand", label: "The largest mineral particles; water drains through quickly" },
        { id: "p2", target: "Clay", label: "Tiny flat particles that hold water and nutrients but drain badly" },
        { id: "p3", target: "Silt", label: "Particles between sand and clay in size" },
        { id: "p4", target: "Loam", label: "A balanced mixture of sand, silt and clay, the best soil for crops" },
        { id: "p5", target: "Humus", label: "Dark decayed organic matter that improves almost any soil" },
        { id: "p6", target: "Soil profile", label: "The layers, or horizons, seen in a cut through the soil" },
        { id: "p7", target: "Water-holding capacity", label: "How much water a soil can store against drainage" },
        { id: "p8", target: "Aeration", label: "The air-filled pore spaces that roots and soil organisms need" },
      ],
    },
    "is-l23-7": {
      title: "The Nitrogen Cycle in Order",
      subtitle: "Arrange the stages of the nitrogen cycle in order.",
      kind: "order",
      items: [
        { id: "o1", label: "Nitrogen gas is present in the air and in the air spaces of the soil", order: 1 },
        { id: "o2", label: "Nitrogen-fixing bacteria in legume root nodules, or lightning, convert the gas into ammonium compounds", order: 2 },
        { id: "o3", label: "Nitrifying bacteria convert ammonium into nitrites and then into nitrates", order: 3 },
        { id: "o4", label: "Plant roots absorb the nitrates and build them into proteins", order: 4 },
        { id: "o5", label: "Decomposers break down dead plants and animals and return ammonium to the soil", order: 5 },
        { id: "o6", label: "Denitrifying bacteria convert nitrates back into nitrogen gas, which returns to the air", order: 6 },
      ],
    },
    "is-l23-8": {
      title: "Air, Wind and Dust",
      subtitle: "Drag each term of air movement to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Air mass", label: "A large body of air that has taken on the temperature and humidity of the surface below it" },
        { id: "p2", target: "Trade winds", label: "The steady north-east winds that carry Atlantic air across the Caribbean" },
        { id: "p3", target: "Humidity", label: "The amount of water vapour in the air" },
        { id: "p4", target: "Temperature inversion", label: "A layer of warm air above cooler air that traps pollution beneath it" },
        { id: "p5", target: "Dispersion", label: "The spreading and diluting of pollution by the wind" },
        { id: "p6", target: "Saharan dust", label: "Fine dust blown across the Atlantic that colours the sky and worsens asthma" },
        { id: "p7", target: "Sea breeze", label: "Cooler air flowing in from the sea as air rises over the heated land" },
        { id: "p8", target: "Air quality index", label: "A published scale of how polluted the air is" },
      ],
    },
    "is-l23-9": {
      title: "Fronts and Instruments",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Cold front", label: "Advancing cold air lifting warm air steeply: heavy short rain and thunderstorms" },
        { id: "p2", target: "Warm front", label: "Warm air riding gently over cold air: hours of steady drizzle" },
        { id: "p3", target: "Occluded front", label: "A cold front catching up a warm one and lifting it clear of the ground" },
        { id: "p4", target: "Isobar", label: "A line on a weather map joining places of equal air pressure" },
        { id: "p5", target: "Barometer", label: "The instrument that measures air pressure" },
        { id: "p6", target: "Anemometer", label: "The instrument that measures wind speed" },
        { id: "p7", target: "Rain shadow", label: "The dry leeward side of a mountain range" },
        { id: "p8", target: "Convectional rain", label: "A heavy late-afternoon shower produced by air rising over a heated island" },
      ],
    },
    "is-l23-10": {
      title: "Inside a Cyclone",
      subtitle: "Drag each part of a tropical cyclone to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Eye", label: "The calm, clear centre of the storm" },
        { id: "p2", target: "Eyewall", label: "The ring around the centre with the strongest wind and heaviest rain" },
        { id: "p3", target: "Spiral band", label: "A curved band of cloud that sweeps across the island in turn" },
        { id: "p4", target: "Storm surge", label: "The sea pushed ashore by the wind and low pressure, which drowns low coasts" },
        { id: "p5", target: "Coriolis effect", label: "The deflection caused by the Earth's rotation, which makes the storm spin" },
        { id: "p6", target: "Saffir-Simpson scale", label: "The 1 to 5 grading of a hurricane by its sustained wind speed" },
        { id: "p7", target: "Hurricane season", label: "The June to November period in which Atlantic storms are most likely" },
        { id: "p8", target: "Storm shutters", label: "Panels fixed over windows so that wind and debris cannot break them in" },
      ],
    },
    "is-l23-11": {
      title: "Tsunami Terms",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Tsunami", label: "A series of waves caused by a sudden displacement of the sea" },
        { id: "p2", target: "Submarine earthquake", label: "The commonest cause: a sea-floor rupture that lifts or drops a block of water" },
        { id: "p3", target: "Wavelength", label: "The distance from one wave crest to the next, hundreds of kilometres in the open ocean" },
        { id: "p4", target: "Shallow-water amplification", label: "The slowing and piling up of the wave as it reaches the coast" },
        { id: "p5", target: "Run-up", label: "The height the water reaches above normal sea level on land" },
        { id: "p6", target: "Inundation", label: "The flooding of land by the incoming wave" },
        { id: "p7", target: "Warning buoy", label: "A sea-floor sensor and buoy that confirm a wave has been generated" },
        { id: "p8", target: "Mangrove buffer", label: "Coastal trees that slow and break an incoming wave" },
      ],
    },
    "is-l23-12": {
      title: "How Will It Erupt?",
      subtitle: "Sort each feature into the eruption style it belongs to.",
      kind: "sort",
      categories: [
        { id: "eff", label: "Effusive eruption" },
        { id: "exp", label: "Explosive eruption" },
      ],
      items: [
        { id: "i1", label: "Runny basaltic lava that flows a long way", category: "eff" },
        { id: "i2", label: "Lava fountains and thin lava flows", category: "eff" },
        { id: "i3", label: "Low-silica magma that lets gas escape easily", category: "eff" },
        { id: "i4", label: "A shield volcano built of many thin flows", category: "eff" },
        { id: "i5", label: "Stiff high-silica magma that traps gas", category: "exp" },
        { id: "i6", label: "A towering ash column and tephra fall", category: "exp" },
        { id: "i7", label: "Pyroclastic flows racing down the slope", category: "exp" },
        { id: "i8", label: "A caldera left when the magma chamber collapses", category: "exp" },
      ],
    },
    "is-l23-13": {
      title: "Earthquake Terms",
      subtitle: "Drag each seismic term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Focus", label: "The point underground where the rock breaks" },
        { id: "p2", target: "Epicentre", label: "The point on the surface directly above the focus" },
        { id: "p3", target: "P wave", label: "The fast compressional wave that arrives first" },
        { id: "p4", target: "S wave", label: "The slower transverse wave that arrives second" },
        { id: "p5", target: "Seismograph", label: "The instrument that records the arrival of seismic waves" },
        { id: "p6", target: "Magnitude", label: "A logarithmic measure of the energy an earthquake releases" },
        { id: "p7", target: "Intensity", label: "A measure of the effects of an earthquake at a particular place" },
        { id: "p8", target: "Elastic rebound", label: "The snapping back of bent rock when it finally breaks" },
      ],
    },
    "is-l23-14": {
      title: "Spring or Neap?",
      subtitle: "Sort each statement into the tide it describes.",
      kind: "sort",
      categories: [
        { id: "spring", label: "Spring tide" },
        { id: "neap", label: "Neap tide" },
      ],
      items: [
        { id: "i1", label: "Occurs at new moon", category: "spring" },
        { id: "i2", label: "Occurs at full moon", category: "spring" },
        { id: "i3", label: "The Sun and Moon pull in line", category: "spring" },
        { id: "i4", label: "The largest range between high and low water", category: "spring" },
        { id: "i5", label: "Occurs at the first quarter", category: "neap" },
        { id: "i6", label: "Occurs at the third quarter", category: "neap" },
        { id: "i7", label: "The Sun and Moon pull at right angles", category: "neap" },
        { id: "i8", label: "The smallest range between high and low water", category: "neap" },
      ],
    },
    "is-l23-15": {
      title: "What Water Is Used For",
      subtitle: "Drag each use of water to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Fresh water", label: "Water with little dissolved salt, only 2.5 per cent of all the Earth's water" },
        { id: "p2", target: "Irrigation", label: "Supplying water to crops artificially; the largest single use worldwide" },
        { id: "p3", target: "Domestic use", label: "Drinking, cooking, washing and sanitation in homes" },
        { id: "p4", target: "Industrial use", label: "Cooling, washing and processing in factories" },
        { id: "p5", target: "Water footprint", label: "The total fresh water used to produce the goods and services a person consumes" },
        { id: "p6", target: "Hydropower", label: "Electricity generated by water falling through a dam" },
        { id: "p7", target: "Sanitation", label: "The safe removal and treatment of sewage" },
        { id: "p8", target: "Water scarcity", label: "A shortage of water when demand is greater than the reliable supply" },
      ],
    },
    "is-l23-16": {
      title: "Why Water Behaves As It Does",
      subtitle: "Drag each property of water to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Polarity", label: "The slight charges at the two ends of a water molecule" },
        { id: "p2", target: "Hydrogen bond", label: "The attraction between the positive and negative ends of neighbouring water molecules" },
        { id: "p3", target: "Specific heat capacity", label: "The energy needed to raise the temperature of a substance; very high for water" },
        { id: "p4", target: "Latent heat of vaporisation", label: "The energy absorbed when water turns to vapour, which makes sweating cool us" },
        { id: "p5", target: "Surface tension", label: "The skin-like effect that lets a water strider stand on water" },
        { id: "p6", target: "Universal solvent", label: "Water's ability to dissolve so many substances" },
        { id: "p7", target: "Density anomaly", label: "Water being densest at 4 degrees Celsius, so ice floats" },
        { id: "p8", target: "Capillary action", label: "Water climbing a narrow tube against gravity" },
      ],
    },
    "is-l23-17": {
      title: "Why Things Float",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Upthrust", label: "The upward force a fluid exerts on an object in it" },
        { id: "p2", target: "Archimedes' principle", label: "The rule that upthrust equals the weight of fluid displaced" },
        { id: "p3", target: "Density", label: "Mass per unit volume" },
        { id: "p4", target: "Relative density", label: "The density of a substance compared with that of water" },
        { id: "p5", target: "Displacement", label: "The volume of fluid pushed aside by a floating or submerged object" },
        { id: "p6", target: "Ballast", label: "Water taken into tanks to make a submarine sink" },
        { id: "p7", target: "Plimsoll line", label: "The load mark on a hull showing the deepest safe loading" },
        { id: "p8", target: "Hydrometer", label: "An instrument that measures relative density by the depth it floats at" },
      ],
    },
    "is-l23-18": {
      title: "Pollution Terms",
      subtitle: "Drag each pollution term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Eutrophication", label: "Algal blooms fed by nitrate and phosphate, followed by oxygen loss" },
        { id: "p2", target: "Biochemical oxygen demand", label: "The oxygen used up by bacteria breaking down organic waste in water" },
        { id: "p3", target: "Bioaccumulation", label: "A pollutant building up in the tissues of an organism over its life" },
        { id: "p4", target: "Biomagnification", label: "A pollutant becoming more concentrated at each step up the food chain" },
        { id: "p5", target: "Turbidity", label: "How cloudy the water is because of suspended particles" },
        { id: "p6", target: "Effluent", label: "Liquid waste discharged from a works or a sewer" },
        { id: "p7", target: "Dead zone", label: "An area of water so low in oxygen that almost nothing can live in it" },
        { id: "p8", target: "Indicator species", label: "An organism whose presence or absence shows the water quality" },
      ],
    },
    "is-l23-19": {
      title: "How Selective Is the Gear?",
      subtitle: "Sort each fishing method by how much it takes besides the fish it is after.",
      kind: "sort",
      categories: [
        { id: "low", label: "Selective: little bycatch or damage" },
        { id: "high", label: "Unselective: high bycatch or habitat damage" },
      ],
      items: [
        { id: "i1", label: "Handline from a pirogue", category: "low" },
        { id: "i2", label: "Trolling a lure behind a moving boat", category: "low" },
        { id: "i3", label: "Fish traps fitted with escape gaps", category: "low" },
        { id: "i4", label: "Spear fishing by free diver", category: "low" },
        { id: "i5", label: "Bottom trawl dragged across the sea floor", category: "high" },
        { id: "i6", label: "Longline set with hundreds of baited hooks", category: "high" },
        { id: "i7", label: "Gill net left hanging overnight", category: "high" },
        { id: "i8", label: "Dynamite or bleach fishing on a reef", category: "high" },
      ],
    },
    "is-l23-20": {
      title: "Navigation Match",
      subtitle: "Drag each navigational device to what it tells the navigator.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Compass", label: "The direction the boat is heading, allowing for variation and deviation" },
        { id: "p2", target: "Sextant", label: "The angle of the sun or a star above the horizon, from which latitude is found" },
        { id: "p3", target: "Dead reckoning", label: "An estimated position worked forward from the course steered and the distance run" },
        { id: "p4", target: "GPS", label: "An accurate position fixed from timing signals from several satellites" },
        { id: "p5", target: "Radar", label: "The range and bearing of other vessels, land and squalls" },
        { id: "p6", target: "Echo sounder", label: "The depth of water beneath the keel" },
        { id: "p7", target: "Chart", label: "Depths, hazards, channels and buoyage drawn to scale" },
        { id: "p8", target: "Buoy", label: "A floating mark with its own colour, shape and light pattern showing the safe route" },
      ],
    },
    "is-l23-21": {
      title: "What Does It Do For You?",
      subtitle: "Sort each safety item into what it does for a person in trouble.",
      kind: "sort",
      categories: [
        { id: "float", label: "Keeps a person afloat" },
        { id: "signal", label: "Attracts attention or calls for help" },
      ],
      items: [
        { id: "i1", label: "Life jacket", category: "float" },
        { id: "i2", label: "Buoyancy aid", category: "float" },
        { id: "i3", label: "Lifebuoy on a line", category: "float" },
        { id: "i4", label: "Life raft", category: "float" },
        { id: "i5", label: "Red hand flare", category: "signal" },
        { id: "i6", label: "Orange smoke signal", category: "signal" },
        { id: "i7", label: "EPIRB", category: "signal" },
        { id: "i8", label: "Whistle", category: "signal" },
      ],
    },
    "is-l23-22": {
      title: "Diving Hazards",
      subtitle: "Drag each diving hazard to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Barotrauma", label: "Injury to the ear or sinuses when the gas space is not equalised on descent" },
        { id: "p2", target: "Lung overexpansion injury", label: "Rupture caused by holding the breath while rising as the gas expands" },
        { id: "p3", target: "Nitrogen narcosis", label: "A drunken loss of judgement caused by nitrogen under pressure at depth" },
        { id: "p4", target: "Decompression sickness", label: "Bubbles in the joints and tissues after a too-rapid ascent" },
        { id: "p5", target: "Safety stop", label: "Three to five minutes at five metres before surfacing" },
        { id: "p6", target: "Buddy system", label: "Diving in pairs so each diver is checked by another" },
        { id: "p7", target: "Buoyancy control", label: "Adjusting the air in the jacket so the diver neither sinks nor shoots up" },
        { id: "p8", target: "No-fly interval", label: "The waiting time before boarding an aircraft after diving" },
      ],
    },
    "is-l23-23": {
      title: "Fossil Fuel Terms",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Coal", label: "A fuel formed from buried swamp forests, becoming harder with deeper burial" },
        { id: "p2", target: "Petroleum", label: "Crude oil formed mainly from buried marine plankton" },
        { id: "p3", target: "Natural gas", label: "Methane-rich gas found with oil and trapped in its own reservoirs" },
        { id: "p4", target: "Fractional distillation", label: "Separating crude oil into fuels by boiling them off at different temperatures" },
        { id: "p5", target: "Non-renewable", label: "A resource that takes millions of years to form and is used up when burnt" },
        { id: "p6", target: "Greenhouse gas", label: "A gas such as carbon dioxide that traps heat in the atmosphere" },
        { id: "p7", target: "Reservoir rock", label: "Porous rock holding oil or gas beneath an impermeable cap rock" },
        { id: "p8", target: "Energy security", label: "Being able to rely on a supply of energy that cannot be cut off" },
      ],
    },
    "is-l23-24": {
      title: "Renewable or Not?",
      subtitle: "Sort each energy source into the group it belongs to.",
      kind: "sort",
      categories: [
        { id: "ren", label: "Renewable" },
        { id: "non", label: "Non-renewable" },
      ],
      items: [
        { id: "i1", label: "Solar photovoltaic panel", category: "ren" },
        { id: "i2", label: "Wind turbine on a ridge", category: "ren" },
        { id: "i3", label: "Geothermal steam from volcanic rock", category: "ren" },
        { id: "i4", label: "Bagasse from crushed sugar cane", category: "ren" },
        { id: "i5", label: "Coal", category: "non" },
        { id: "i6", label: "Diesel for a generator", category: "non" },
        { id: "i7", label: "Natural gas", category: "non" },
        { id: "i8", label: "Petrol for vehicles", category: "non" },
      ],
    },
    "is-l23-25": {
      title: "Gravity and Stability",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Gravity", label: "The force of attraction between masses" },
        { id: "p2", target: "Weight", label: "The force of gravity on an object, measured in newtons" },
        { id: "p3", target: "Stable", label: "An object that rocks and settles back after a small push" },
        { id: "p4", target: "Base area", label: "The area on which an object rests; a wider one makes it harder to topple" },
        { id: "p5", target: "Centre of gravity", label: "The point at which the whole weight of an object may be taken to act" },
        { id: "p6", target: "Toppling", label: "Falling over when the vertical line from the centre of gravity leaves the base" },
        { id: "p7", target: "Line of action", label: "The vertical line drawn down through the centre of gravity" },
        { id: "p8", target: "Metacentre", label: "The point that decides whether a floating hull stays upright" },
      ],
    },
    "is-l23-26": {
      title: "Finding the Centre of Gravity in Order",
      subtitle: "Arrange the plumb-line method for an irregular lamina in order.",
      kind: "order",
      items: [
        { id: "o1", label: "Make a small hole near one edge of the lamina and hang it from a pin so that it swings freely", order: 1 },
        { id: "o2", label: "Hang the plumb line from the same pin and let it come to rest", order: 2 },
        { id: "o3", label: "Draw a line on the lamina along the plumb line", order: 3 },
        { id: "o4", label: "Hang the lamina from a hole in a different position and let it settle", order: 4 },
        { id: "o5", label: "Hang the plumb line again and draw the second line", order: 5 },
        { id: "o6", label: "Mark where the two lines cross: that point is the centre of gravity", order: 6 },
      ],
    },
  },
  // --------------------------------------------------------------------------
  "agriculture-double-option": {
    "ag-l1-1": {
      title: "Farm Inputs and Outputs",
      subtitle: "Sort each item into Input or Output of a farm system.",
      kind: "sort",
      categories: [
        { id: "in", label: "Input" },
        { id: "out", label: "Output" },
      ],
      items: [
        { id: "i1", label: "Seed and planting material", category: "in" },
        { id: "i2", label: "Fertiliser and manure", category: "in" },
        { id: "i3", label: "Labour and machinery", category: "in" },
        { id: "i4", label: "Water for irrigation", category: "in" },
        { id: "i5", label: "The crop harvested and sold", category: "out" },
        { id: "i6", label: "Milk from the dairy herd", category: "out" },
        { id: "i7", label: "Meat and eggs produced", category: "out" },
        { id: "i8", label: "Income from sales", category: "out" },
      ],
    },
    "ag-l1-2": {
      title: "Soils: Formation, Types and Fertility",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Parent rock", label: "The weathered rock material from which the soil is formed" },
        { id: "p2", target: "Humus", label: "Decayed plant and animal material that improves fertility" },
        { id: "p3", target: "Loam", label: "A soil with a good balance of sand, silt and clay" },
        { id: "p4", target: "Sandy soil", label: "A light soil that drains quickly and dries out" },
        { id: "p5", target: "Clay soil", label: "A heavy soil that holds water and is sticky when wet" },
        { id: "p6", target: "Soil pH", label: "The measure of how acidic or alkaline the soil is" },
      ],
    },
    "ag-l1-3": {
      title: "Caribbean Climate and Crop Planning",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Rainy season", label: "The wet period from roughly June to November" },
        { id: "p2", target: "Dry season", label: "The dry period from roughly December to May when irrigation is needed" },
        { id: "p3", target: "Hurricanes", label: "Storms with very strong winds that can destroy a crop" },
        { id: "p4", target: "Altitude", label: "The height above sea level, which lowers the temperature" },
        { id: "p5", target: "Water requirement", label: "The amount of water a crop needs over its growing period" },
        { id: "p6", target: "Crop planning", label: "Choosing the crop and planting date to suit the season and soil" },
      ],
    },
    "ag-l2-1": {
      title: "Plant Growth, Seeds and Propagation",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Sexual propagation", label: "Growing a new plant from a seed" },
        { id: "p2", target: "Asexual propagation", label: "Growing a new plant from a cutting, sucker or graft" },
        { id: "p3", target: "Grafting", label: "Joining a scion to a rootstock so they grow as one plant" },
        { id: "p4", target: "Layering", label: "Bending a stem into the soil so it roots while still on the parent" },
        { id: "p5", target: "Plumule", label: "The part of the seedling that grows into the shoot" },
        { id: "p6", target: "Cotyledon", label: "The food store inside the seed that feeds the seedling" },
      ],
    },
    "ag-l2-2": {
      title: "Land Preparation and Crop Husbandry in Order",
      subtitle: "Arrange the stages of growing a crop in order.",
      kind: "order",
      items: [
        { id: "o1", label: "Clear the land of bush and old crop remains", order: 1 },
        { id: "o2", label: "Test the soil and apply lime or fertiliser as needed", order: 2 },
        { id: "o3", label: "Plough or fork the land to break it up", order: 3 },
        { id: "o4", label: "Harrow or rake to make a fine tilth", order: 4 },
        { id: "o5", label: "Mark the rows and plant seed at the correct spacing", order: 5 },
        { id: "o6", label: "Weed, thin and water the crop as it grows", order: 6 },
        { id: "o7", label: "Harvest the crop at the right stage of maturity", order: 7 },
      ],
    },
    "ag-l2-3": {
      title: "Crop Protection: Pests, Diseases and Weeds",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Pests", label: "Insects and other animals that eat the leaves, stems or fruit" },
        { id: "p2", target: "Diseases", label: "Fungi, bacteria and viruses that cause spots, wilts and rots" },
        { id: "p3", target: "Weeds", label: "Unwanted plants that compete for water, light and nutrients" },
        { id: "p4", target: "Pesticide", label: "A chemical sprayed to kill pests" },
        { id: "p5", target: "Biological control", label: "Introducing a natural enemy to control a pest" },
        { id: "p6", target: "Crop rotation", label: "Changing the crop each season so pests do not build up" },
      ],
    },
    "ag-l3-1": {
      title: "Farm Animals, Breeds and Rearing Systems",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Zero grazing", label: "Keeping animals in a shed and carrying feed and water to them" },
        { id: "p2", target: "Free range", label: "Allowing animals to roam over pasture and find their own feed" },
        { id: "p3", target: "Layer production", label: "Rearing poultry for egg production" },
        { id: "p4", target: "Dairy production", label: "Rearing cattle for milk" },
        { id: "p5", target: "Buck", label: "A male goat kept for breeding" },
        { id: "p6", target: "Heifer", label: "A young female that has not yet produced young" },
      ],
    },
    "ag-l3-2": {
      title: "Animal Nutrition, Feeding and Housing",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Energy feed", label: "Feed that supplies energy, such as corn or molasses" },
        { id: "p2", target: "Protein feed", label: "Feed that builds muscle and milk, such as soya or fish meal" },
        { id: "p3", target: "Forage", label: "Roughage from grass, hay or silage" },
        { id: "p4", target: "Mineral supplement", label: "A mineral mixture offered to stock free choice" },
        { id: "p5", target: "Water", label: "Clean water available to stock at all times" },
        { id: "p6", target: "Animal housing", label: "A building that shelters animals from sun and rain and allows ventilation" },
      ],
    },
    "ag-l3-3": {
      title: "Animal Health, Reproduction and Records",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Infectious disease", label: "A disease that spreads quickly through a herd" },
        { id: "p2", target: "Gestation", label: "The period between mating and birth" },
        { id: "p3", target: "Vaccination", label: "Injecting a weakened germ to protect an animal from disease" },
        { id: "p4", target: "Isolation", label: "Separating a sick animal from the rest of the herd" },
        { id: "p5", target: "Culling", label: "Removing an animal from the herd because it is unproductive" },
        { id: "p6", target: "Animal records", label: "The record of matings, births and treatments kept by the farmer" },
      ],
    },
    "ag-l4-1": {
      title: "Hand Tools and Their Care",
      subtitle: "Drag each tool or practice to what it is for.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Cutlass", label: "A long-bladed tool for cutting grass and weeds" },
        { id: "p2", target: "Garden fork", label: "Used for digging, loosening soil and lifting root crops" },
        { id: "p3", target: "Shovel", label: "Used for moving soil, sand and compost" },
        { id: "p4", target: "Pruning shears", label: "Used for pruning branches and cutting back hedges" },
        { id: "p5", target: "Watering can", label: "Used for watering plants and seedlings by hand" },
        { id: "p6", target: "Tool care", label: "Cleaning, oiling and storing tools under cover after use" },
      ],
    },
    "ag-l4-2": {
      title: "Machinery, Mechanisation and Power",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Tractor", label: "A machine that ploughs, harrows and hauls on the farm" },
        { id: "p2", target: "Harvester", label: "A machine that cuts and gathers the ripe crop" },
        { id: "p3", target: "Mechanisation", label: "Replacing hand labour with machines" },
        { id: "p4", target: "Internal combustion engine", label: "An engine that burns diesel or petrol to produce power" },
        { id: "p5", target: "Electric motor", label: "A machine driven by electricity or by the tractor" },
        { id: "p6", target: "Machinery hazard", label: "The risk of serious injury when machine guards are removed" },
      ],
    },
    "ag-l4-3": {
      title: "Farm Structures, Irrigation and Drainage",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Wire fencing", label: "A fence of posts and wire that keeps animals in and others out" },
        { id: "p2", target: "Irrigation", label: "Watering crops with pipes, sprinklers or drip lines" },
        { id: "p3", target: "Drainage", label: "Open channels or buried pipes that carry surplus water away" },
        { id: "p4", target: "Storage shed", label: "A covered store for harvested crops and farm inputs" },
        { id: "p5", target: "Animal pen", label: "A structure that shelters animals and holds feed" },
        { id: "p6", target: "Drip irrigation", label: "Applying water only where the plant roots are, to save water" },
      ],
    },
    "ag-l5-1": {
      title: "Farm Records and Their Uses",
      subtitle: "Drag each record to what it shows.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Livestock records", label: "Records of animals born, died, treated and sold" },
        { id: "p2", target: "Crop records", label: "Records of what was planted, the inputs used and the yield" },
        { id: "p3", target: "Financial records", label: "Records of money received and spent by the farm" },
        { id: "p4", target: "Labour records", label: "Records of workers, their hours and wages" },
        { id: "p5", target: "Farm performance", label: "Comparing this year's yield with previous years" },
        { id: "p6", target: "Proof for credit", label: "Records used when applying for a loan or a grant" },
      ],
    },
    "ag-l5-2": {
      title: "Costs, Budgets and Farm Profit",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Fixed costs", label: "Costs that do not change with the size of the crop, such as land rent" },
        { id: "p2", target: "Variable costs", label: "Costs that rise with output, such as fertiliser and labour" },
        { id: "p3", target: "Profit", label: "Total income from sales minus total costs" },
        { id: "p4", target: "Farm budget", label: "A plan of expected income and expenditure for the season" },
        { id: "p5", target: "Bookkeeping", label: "Recording every sale and purchase so the budget can be checked" },
        { id: "p6", target: "Cost per unit", label: "Dividing total costs by the number of units produced" },
      ],
    },
    "ag-l5-3": {
      title: "Marketing, Grading, Packaging and Pricing",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Grading", label: "Sorting produce by size, quality and ripeness" },
        { id: "p2", target: "Packaging", label: "Wrapping or boxing produce to protect it and attract buyers" },
        { id: "p3", target: "Value addition", label: "Processing produce to raise its value, such as making jam" },
        { id: "p4", target: "Farm-gate price", label: "The price the farmer receives at the farm gate" },
        { id: "p5", target: "Direct marketing", label: "Selling directly to consumers at a market or roadside stall" },
        { id: "p6", target: "Marketing co-operative", label: "Farmers selling together to get a better price" },
      ],
    },
    "ag-l6-1": {
      title: "Soil and Water Conservation",
      subtitle: "Sort each practice into Conserves soil and water or Causes erosion and waste.",
      kind: "sort",
      categories: [
        { id: "ok", label: "Conserves soil and water" },
        { id: "bad", label: "Causes erosion and waste" },
      ],
      items: [
        { id: "i1", label: "Ploughing along the contour of a slope", category: "ok" },
        { id: "i2", label: "Mulching the soil between plants", category: "ok" },
        { id: "i3", label: "Building terraces on steep land", category: "ok" },
        { id: "i4", label: "Planting cover crops to protect bare soil", category: "ok" },
        { id: "i5", label: "Ploughing straight up and down a slope", category: "bad" },
        { id: "i6", label: "Burning crop residues after harvest", category: "bad" },
        { id: "i7", label: "Clearing every tree along the river bank", category: "bad" },
        { id: "i8", label: "Leaving the soil bare through the rainy season", category: "bad" },
      ],
    },
    "ag-l6-2": {
      title: "Post-Harvest Handling in Order",
      subtitle: "Arrange the post-harvest stages in order.",
      kind: "order",
      items: [
        { id: "o1", label: "Harvest the produce at the correct stage of maturity", order: 1 },
        { id: "o2", label: "Handle the crop carefully to avoid bruising", order: 2 },
        { id: "o3", label: "Clean, grade and remove damaged items", order: 3 },
        { id: "o4", label: "Cool or store the produce properly", order: 4 },
        { id: "o5", label: "Package and label the goods", order: 5 },
        { id: "o6", label: "Transport quickly to the market or processor", order: 6 },
      ],
    },
    "ag-l6-3": {
      title: "Agricultural Enterprise and Support Services",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Extension officers", label: "Government officers who advise farmers on crops and animals" },
        { id: "p2", target: "Agribusiness services", label: "Businesses that sell inputs and buy the farmer's produce" },
        { id: "p3", target: "Agricultural credit", label: "Money lent to farmers to buy land, seed or machinery" },
        { id: "p4", target: "Agricultural policy", label: "Government rules on food safety, pesticides and land use" },
        { id: "p5", target: "Farmers' co-operative", label: "A co-operative that processes and markets members' produce" },
        { id: "p6", target: "Crop insurance", label: "Insurance against crop loss from storms or drought" },
      ],
    },
  },
  // --------------------------------------------------------------------------
  "food-and-nutrition": {
    "fn-l1-1": {
      title: "Nutrients and Their Functions",
      subtitle: "Drag each nutrient to the work it does in the body.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Protein", label: "Builds and repairs body tissues; found in fish, meat and peas" },
        { id: "p2", target: "Carbohydrate", label: "The body's main source of energy; found in rice, bread and roots" },
        { id: "p3", target: "Fat", label: "Stored energy and the carrier of vitamins A, D, E and K" },
        { id: "p4", target: "Vitamins", label: "Needed in small amounts to regulate body processes" },
        { id: "p5", target: "Minerals", label: "Calcium and iron, which build bones and blood" },
        { id: "p6", target: "Dietary fibre", label: "The part of plant food that helps the gut work properly" },
      ],
    },
    "fn-l1-2": {
      title: "A Balanced Diet and Meal Planning",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Balanced meal", label: "A meal supplying all the nutrients in the right proportions" },
        { id: "p2", target: "Variety", label: "Eating a wide range of foods rather than the same ones daily" },
        { id: "p3", target: "Main dish", label: "The main dish around which the rest of the meal is planned" },
        { id: "p4", target: "Accompaniment", label: "Food served with the main dish to add colour and nutrients" },
        { id: "p5", target: "Meal planning", label: "Planning ahead so food and money are not wasted" },
        { id: "p6", target: "Seasonality", label: "Buying the local produce that is cheapest at that time of year" },
      ],
    },
    "fn-l1-3": {
      title: "Nutrition-Related Health Conditions",
      subtitle: "Drag each condition to its cause.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Anaemia", label: "Caused by too little iron in the diet" },
        { id: "p2", target: "Diabetes", label: "A condition in which the body cannot use sugar properly" },
        { id: "p3", target: "Osteoporosis", label: "Weak, brittle bones caused by too little calcium and vitamin D" },
        { id: "p4", target: "Obesity", label: "Being very overweight because more energy is eaten than is used" },
        { id: "p5", target: "Dental caries", label: "Tooth decay caused by eating too much sugar" },
        { id: "p6", target: "Scurvy", label: "Bleeding gums and slow healing caused by too little vitamin C" },
      ],
    },
    "fn-l2-1": {
      title: "Heat Transfer and Cooking Methods",
      subtitle: "Drag each method to the way it cooks food.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Boiling", label: "Cooking food in liquid at 100 °C in a covered or open pan" },
        { id: "p2", target: "Steaming", label: "Cooking food in the steam rising from boiling water" },
        { id: "p3", target: "Baking", label: "Cooking by dry heat in an oven" },
        { id: "p4", target: "Grilling", label: "Cooking food over or under a hot element until browned" },
        { id: "p5", target: "Shallow frying", label: "Cooking food in a shallow layer of hot fat in a pan" },
        { id: "p6", target: "Pressure cooking", label: "Cooking quickly in a sealed pot under high pressure" },
      ],
    },
    "fn-l2-2": {
      title: "Changes in Food During Cooking",
      subtitle: "Drag each change to the process that causes it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Gelatinisation", label: "Starch grains swell and thicken a liquid when heated" },
        { id: "p2", target: "Coagulation", label: "Egg or meat protein firms and sets when heated" },
        { id: "p3", target: "Caramelisation", label: "Sugar browns and gives colour and flavour when heated" },
        { id: "p4", target: "Fermentation", label: "Yeast produces carbon dioxide so bread dough rises" },
        { id: "p5", target: "Enzymic browning", label: "Cut fruit darkens because enzymes react with oxygen" },
        { id: "p6", target: "Emulsion", label: "Oil and liquid are held together with the help of egg yolk" },
      ],
    },
    "fn-l2-3": {
      title: "Sensory Evaluation and Food Experiments",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Sensory evaluation", label: "Judging food by taste, smell, texture and appearance" },
        { id: "p2", target: "Blind testing", label: "Testing coded samples when the taster does not know which is which" },
        { id: "p3", target: "Score sheet", label: "A scoring sheet used to record opinions of each sample" },
        { id: "p4", target: "Appearance", label: "The look of the food, including colour and shape" },
        { id: "p5", target: "Texture", label: "How the food feels in the mouth, such as crisp or smooth" },
        { id: "p6", target: "Fair test", label: "Changing one factor at a time so the test is fair" },
      ],
    },
    "fn-l3-1": {
      title: "Micro-organisms and Food Poisoning",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Micro-organisms", label: "Tiny living things too small to see that can spoil food" },
        { id: "p2", target: "Food-poisoning bacteria", label: "Bacteria that grow fast in warm, moist, protein-rich food" },
        { id: "p3", target: "Mould", label: "The growth seen on stale bread and opened jam" },
        { id: "p4", target: "Spoiled food", label: "Food that has changed colour, smell or texture" },
        { id: "p5", target: "Danger zone (5 to 63 °C)", label: "The temperature range in which bacteria multiply fastest" },
        { id: "p6", target: "Pasteurisation", label: "Heating milk or juice to kill most micro-organisms" },
      ],
    },
    "fn-l3-2": {
      title: "Kitchen Hygiene and Food Safety",
      subtitle: "Sort each habit into Good practice or Bad practice.",
      kind: "sort",
      categories: [
        { id: "ok", label: "Good practice" },
        { id: "bad", label: "Bad practice" },
      ],
      items: [
        { id: "i1", label: "Storing raw meat below cooked food in the fridge", category: "ok" },
        { id: "i2", label: "Washing hands before handling food", category: "ok" },
        { id: "i3", label: "Using separate chopping boards for meat and vegetables", category: "ok" },
        { id: "i4", label: "Reheating leftovers thoroughly until piping hot", category: "ok" },
        { id: "i5", label: "Leaving cooked rice at room temperature overnight", category: "bad" },
        { id: "i6", label: "Refreezing meat that has already been thawed", category: "bad" },
        { id: "i7", label: "Using the same cloth for the dishes and the floor", category: "bad" },
        { id: "i8", label: "Sneezing or coughing over food being prepared", category: "bad" },
      ],
    },
    "fn-l3-3": {
      title: "Food Preservation and Processing",
      subtitle: "Drag each method to how it preserves food.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Curing", label: "Adding salt or sugar to draw water out of the food" },
        { id: "p2", target: "Drying", label: "Removing water from food in the sun or in a low oven" },
        { id: "p3", target: "Pickling", label: "Keeping food in vinegar or brine in sealed jars" },
        { id: "p4", target: "Canning", label: "Heating food in sealed cans or bottles to sterilise it" },
        { id: "p5", target: "Freezing", label: "Storing food at -18 °C to stop micro-organisms growing" },
        { id: "p6", target: "Smoking", label: "Using the smoke and heat of a fire to preserve and flavour food" },
      ],
    },
    "fn-l4-1": {
      title: "Feeding the Family on a Budget",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Meal plan", label: "A plan of the meals the family will eat for the week" },
        { id: "p2", target: "Shopping list", label: "A list of what to buy, drawn up before going to the market" },
        { id: "p3", target: "Bulk buying", label: "Buying in larger amounts or in season to pay less" },
        { id: "p4", target: "Cost per portion", label: "The cost of a dish divided by the number of portions it serves" },
        { id: "p5", target: "Convenience food", label: "Food bought ready-prepared, which costs more than making it at home" },
        { id: "p6", target: "Leftover cookery", label: "Using leftovers to make another dish instead of throwing them away" },
      ],
    },
    "fn-l4-2": {
      title: "Nutrition Through the Life Cycle",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Pregnancy needs", label: "Extra nutrients, especially iron and calcium, needed by a mother-to-be" },
        { id: "p2", target: "Weaning", label: "Introducing soft foods gradually to a baby alongside milk" },
        { id: "p3", target: "Calcium", label: "A mineral adolescents need in larger amounts for growing bones" },
        { id: "p4", target: "Needs of the elderly", label: "Older people need less energy but still need protein and calcium" },
        { id: "p5", target: "Breastfeeding", label: "Feeding a baby directly from the breast" },
        { id: "p6", target: "School meal", label: "A midday meal provided at school to help concentration" },
      ],
    },
    "fn-l4-3": {
      title: "Special Diets and Modified Meals",
      subtitle: "Drag each diet to the person or condition it suits.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Vegetarian diet", label: "A diet with no meat, fish or poultry" },
        { id: "p2", target: "Gluten-free diet", label: "A diet avoiding wheat, barley and rye" },
        { id: "p3", target: "Diabetic diet", label: "A diet with controlled carbohydrate portions and little sugar" },
        { id: "p4", target: "Low-sodium diet", label: "A diet with reduced salt for high blood pressure" },
        { id: "p5", target: "Light or convalescent diet", label: "Soft, easily digested food eaten while recovering from illness" },
        { id: "p6", target: "Special diet", label: "Food chosen to suit a religious or medical rule" },
      ],
    },
    "fn-l5-1": {
      title: "The Kitchen and Work Organisation",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Work triangle", label: "Arranging the sink, cooker and fridge as three points close together" },
        { id: "p2", target: "Work simplification", label: "Doing tasks in the best order with the fewest movements" },
        { id: "p3", target: "Clearing up as you go", label: "Cleaning as you go so the kitchen stays hygienic" },
        { id: "p4", target: "Logical storage", label: "Keeping the most used equipment nearest to where it is used" },
        { id: "p5", target: "Labour-saving device", label: "Using a trolley or mixer to save time and effort" },
        { id: "p6", target: "Dovetailing", label: "Planning the job so several dishes are ready at the same time" },
      ],
    },
    "fn-l5-2": {
      title: "Buying Food and Managing the Food Budget",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Buying at source", label: "Buying produce directly from the farmer or the market" },
        { id: "p2", target: "Unit price comparison", label: "Comparing the price and weight of two similar packets" },
        { id: "p3", target: "Own-brand product", label: "A shop's own brand, usually cheaper than a national brand" },
        { id: "p4", target: "Perishable food", label: "Food that must be bought fresh and used quickly" },
        { id: "p5", target: "Food budget record", label: "A written record of money spent on food each week" },
        { id: "p6", target: "Food waste", label: "Food bought but not eaten, which wastes both food and money" },
      ],
    },
    "fn-l5-3": {
      title: "Consumer Rights and Food Legislation",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Food legislation", label: "The law setting standards for food labelling and hygiene" },
        { id: "p2", target: "Food label", label: "The panel giving ingredients, weight, best-before date and origin" },
        { id: "p3", target: "Consumer right", label: "Your right to a refund, repair or replacement for faulty goods" },
        { id: "p4", target: "Public health inspector", label: "The officer who inspects shops and food premises" },
        { id: "p5", target: "Consumer affairs body", label: "An organisation that speaks up for buyers' interests" },
        { id: "p6", target: "Food retailing", label: "Buying food from a producer in order to sell it on to consumers" },
      ],
    },
    "fn-l6-1": {
      title: "Caribbean Foods and Foodways",
      subtitle: "Drag each dish to what it is.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Rice and peas", label: "One-pot dish of rice and peas cooked with coconut milk" },
        { id: "p2", target: "Cassava", label: "The bitter root grated and baked to make bammy and farine" },
        { id: "p3", target: "Ackee and saltfish", label: "The national dish of Jamaica, eaten with fried dumplings" },
        { id: "p4", target: "Callaloo", label: "A green leafy soup or stew cooked with coconut milk" },
        { id: "p5", target: "Pepperpot", label: "A dark, peppery stew of meat simmered for hours" },
        { id: "p6", target: "Roti", label: "A flatbread wrapped round a curried filling" },
      ],
    },
    "fn-l6-2": {
      title: "Food Security and Sustainability",
      subtitle: "Sort each practice into Improves food security or Threatens food security.",
      kind: "sort",
      categories: [
        { id: "ok", label: "Improves food security" },
        { id: "bad", label: "Threatens food security" },
      ],
      items: [
        { id: "i1", label: "Growing a kitchen garden at home", category: "ok" },
        { id: "i2", label: "Buying local produce that is in season", category: "ok" },
        { id: "i3", label: "Storing surplus food safely for later", category: "ok" },
        { id: "i4", label: "Diversifying the crops a district grows", category: "ok" },
        { id: "i5", label: "Relying on imported processed food", category: "bad" },
        { id: "i6", label: "Throwing away edible food", category: "bad" },
        { id: "i7", label: "Building houses on good farmland", category: "bad" },
        { id: "i8", label: "Depending on a single crop for income", category: "bad" },
      ],
    },
    "fn-l6-3": {
      title: "Planning and Producing Food for a Group",
      subtitle: "Arrange the stages of catering for a group in order.",
      kind: "order",
      items: [
        { id: "o1", label: "Decide how many people are to be served and check for special diets", order: 1 },
        { id: "o2", label: "Choose a menu with a good balance of nutrients", order: 2 },
        { id: "o3", label: "Work out the shopping list and the cost per portion", order: 3 },
        { id: "o4", label: "Organise the equipment, the work plan and the timing", order: 4 },
        { id: "o5", label: "Prepare and cook the dishes hygienically", order: 5 },
        { id: "o6", label: "Serve the food attractively and clear up afterwards", order: 6 },
      ],
    },
  },
  // --------------------------------------------------------------------------
  "technical-drawing": {
    "td-l1-1": {
      title: "Drawing Instruments and Their Use",
      subtitle: "Drag each instrument to its job.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Compass", label: "Used to draw circles and arcs to a set radius" },
        { id: "p2", target: "Protractor", label: "Used to measure and set out angles" },
        { id: "p3", target: "T-square", label: "The T-shaped instrument that slides along the edge of the board" },
        { id: "p4", target: "Set squares", label: "Used with the T-square to draw vertical, 30° and 45° lines" },
        { id: "p5", target: "Scale rule", label: "The scale rule used to measure and set off lengths" },
        { id: "p6", target: "Eraser", label: "Soft rubber used to remove pencil lines without damaging the paper" },
        { id: "p7", target: "Pencil grades", label: "Pencils graded 2H for construction lines and 2B for outlines" },
      ],
    },
    "td-l1-2": {
      title: "Sheets, Title Blocks, Lines and Lettering",
      subtitle: "Drag each item to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Title block", label: "The box in the corner giving the title, scale, date and draughtsman" },
        { id: "p2", target: "Outline", label: "The thick continuous line used for visible outlines" },
        { id: "p3", target: "Hidden detail line", label: "The short-dashed line used for hidden edges" },
        { id: "p4", target: "Centre line", label: "The line of long and short dashes marking the centre of a circle" },
        { id: "p5", target: "Dimension line", label: "The thin line with arrowheads giving the size of a part" },
        { id: "p6", target: "Lettering", label: "Simple capital letters, sloped to the right, used for notes" },
      ],
    },
    "td-l1-3": {
      title: "Scales, Units and Proportioning",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Full size", label: "A drawing the same size as the object, 1:1" },
        { id: "p2", target: "Reducing scale", label: "A drawing smaller than the object, such as 1:10" },
        { id: "p3", target: "Enlarging scale", label: "A drawing larger than the object, such as 2:1" },
        { id: "p4", target: "Scale bar", label: "The bar drawn on a plan so lengths can be checked after printing" },
        { id: "p5", target: "Scale conversion", label: "Working back from a measured length on the drawing to the real size" },
        { id: "p6", target: "Millimetre", label: "The unit normally used for building dimensions in metric drawing" },
      ],
    },
    "td-l2-1": {
      title: "Lines, Angles, Triangles and Polygons",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Right angle", label: "An angle of exactly 90 degrees" },
        { id: "p2", target: "Equilateral triangle", label: "A triangle with three equal sides and angles" },
        { id: "p3", target: "Isosceles triangle", label: "A triangle with two equal sides" },
        { id: "p4", target: "Parallelogram", label: "A four-sided figure with opposite sides parallel and equal" },
        { id: "p5", target: "Regular polygon", label: "A many-sided plane figure with equal sides and angles" },
        { id: "p6", target: "Altitude", label: "The line from a vertex drawn at right angles to the opposite side" },
      ],
    },
    "td-l2-2": {
      title: "Circles, Arcs, Tangents and Blending",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Radius", label: "The distance from the centre of a circle to its edge" },
        { id: "p2", target: "Diameter", label: "A straight line through the centre joining two points on the circle" },
        { id: "p3", target: "Arc", label: "Part of the circumference of a circle" },
        { id: "p4", target: "Tangent", label: "A line that touches a circle at one point only" },
        { id: "p5", target: "Blending", label: "The smooth curve joining a straight line to a circle or another arc" },
        { id: "p6", target: "Point of tangency", label: "The point where a curve and a line meet without a corner" },
      ],
    },
    "td-l2-3": {
      title: "Loci and Conic Sections",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Locus", label: "The path traced by a point moving under a given rule" },
        { id: "p2", target: "Circle", label: "The curve formed by cutting a cone parallel to its base" },
        { id: "p3", target: "Parabola", label: "The curve cut from a cone at an angle, like the path of a thrown ball" },
        { id: "p4", target: "Ellipse", label: "The curve traced by a point whose distances from two fixed points add to a constant" },
        { id: "p5", target: "Hyperbola", label: "The curve formed when the cutting plane passes through both parts of a double cone" },
        { id: "p6", target: "Directrix", label: "The fixed line that guides the curve of a conic section" },
      ],
    },
    "td-l3-1": {
      title: "First and Third Angle Orthographic Projection",
      subtitle: "Drag each view or system to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Plan", label: "The view showing the object seen from above" },
        { id: "p2", target: "Front elevation", label: "The view of the front face, showing width and height" },
        { id: "p3", target: "Side elevation", label: "The view from the side, showing depth and height" },
        { id: "p4", target: "First angle projection", label: "The system in which the plan is placed above the front view" },
        { id: "p5", target: "Third angle projection", label: "The system in which the plan is placed below the front view" },
        { id: "p6", target: "Pictorial view", label: "A view showing the object as the eye sees it, not flat" },
      ],
    },
    "td-l3-2": {
      title: "Missing Views and Auxiliary Views",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Missing view", label: "The view drawn when only two of the three views are given" },
        { id: "p2", target: "Auxiliary view", label: "A view drawn to show a sloping surface at its true shape" },
        { id: "p3", target: "Auxiliary elevation", label: "An auxiliary view projected in the direction of the arrow" },
        { id: "p4", target: "Auxiliary plan", label: "An auxiliary view projected sideways from the plan" },
        { id: "p5", target: "Reference line", label: "The line from which distances are measured to build a view" },
        { id: "p6", target: "Projection", label: "Projecting the outline of the object onto an imaginary plane" },
      ],
    },
    "td-l3-3": {
      title: "Sections, Conventions and Dimensioning",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Section", label: "A view showing the inside of the object as if it were cut through" },
        { id: "p2", target: "Cutting plane", label: "The line showing where the object has been cut" },
        { id: "p3", target: "Hatching", label: "The parallel thin lines shading a cut surface" },
        { id: "p4", target: "Dimensioning", label: "Lines, arrowheads and figures giving the size of a part" },
        { id: "p5", target: "Diameter dimension", label: "The note giving the diameter of a circle using the symbol Ø" },
        { id: "p6", target: "Broken-out section", label: "A small part of a view cut away to reveal a detail" },
      ],
    },
    "td-l4-1": {
      title: "Isometric Drawing and Projection",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Isometric drawing", label: "A pictorial drawing whose lines recede at 30° to the horizontal" },
        { id: "p2", target: "Isometric axes", label: "The three axes of an isometric drawing, meeting at 120°" },
        { id: "p3", target: "Isometric lines", label: "Lines drawn true length because they are parallel to an isometric axis" },
        { id: "p4", target: "Non-isometric lines", label: "Lines not parallel to any axis, so they are drawn at an angle" },
        { id: "p5", target: "Isometric circle", label: "The ellipse drawn in place of a circle in an isometric view" },
        { id: "p6", target: "Isometric grid", label: "A grid of 30° triangles used to construct an isometric drawing" },
      ],
    },
    "td-l4-2": {
      title: "Oblique, Perspective and Freehand Sketching",
      subtitle: "Drag each type of drawing to its description.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Oblique projection", label: "A drawing with a true-shape front face and 45° receding lines" },
        { id: "p2", target: "Perspective", label: "A drawing in which parallel lines appear to meet at a point" },
        { id: "p3", target: "One-point perspective", label: "Perspective with a single vanishing point on the horizon" },
        { id: "p4", target: "Two-point perspective", label: "Perspective with two vanishing points on the horizon" },
        { id: "p5", target: "Freehand sketch", label: "A rough drawing done by eye without instruments" },
        { id: "p6", target: "Proportion sketch", label: "A quick sketch checking proportions with the pencil held up" },
      ],
    },
    "td-l4-3": {
      title: "Computer-Aided Drawing and Plotting",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "CAD", label: "Software used to draw buildings and machine parts on a computer" },
        { id: "p2", target: "CAD command", label: "A typed or clicked instruction that tells the program what to draw" },
        { id: "p3", target: "Layers", label: "Separate levels used for walls, dimensions and services" },
        { id: "p4", target: "Associative dimension", label: "A dimension that updates itself when the drawing changes" },
        { id: "p5", target: "Plotter", label: "The machine that prints large drawings on paper" },
        { id: "p6", target: "Plot file", label: "Saving the drawing as a file such as a PDF or DXF that others can print" },
      ],
    },
    "td-l5-1": {
      title: "Site Plans, Foundations and Ground Floors",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Site plan", label: "A plan showing the building plot, boundaries and the north point" },
        { id: "p2", target: "Foundation", label: "The ground or concrete on which the building stands" },
        { id: "p3", target: "Strip foundation", label: "A strip of concrete under the walls carrying the load" },
        { id: "p4", target: "Raft foundation", label: "A concrete slab covering the whole plan area" },
        { id: "p5", target: "Damp-proof course", label: "The layer that stops moisture rising up the walls" },
        { id: "p6", target: "Services plan", label: "A plan showing drainage, water and electrical services" },
      ],
    },
    "td-l5-2": {
      title: "Walls, Openings, Doors and Windows",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Lintel", label: "The beam over a door or window opening that carries the wall above" },
        { id: "p2", target: "Window sill", label: "The sloping ledge at the bottom of a window that sheds water" },
        { id: "p3", target: "Reveal", label: "The inside face of an opening, at right angles to the wall" },
        { id: "p4", target: "Frame", label: "The frame into which a door or window is hung" },
        { id: "p5", target: "Threshold", label: "The strip at the bottom of a doorway" },
        { id: "p6", target: "Cavity wall", label: "A wall built with two skins and a gap between them" },
      ],
    },
    "td-l5-3": {
      title: "Roofs, Sections and Elevations",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Gable roof", label: "A roof sloping down on two sides from a central ridge" },
        { id: "p2", target: "Hip roof", label: "A roof sloping on all four sides" },
        { id: "p3", target: "Eaves", label: "The lower edge of a roof where it overhangs the wall" },
        { id: "p4", target: "Ridge", label: "The horizontal edge at the top where two slopes meet" },
        { id: "p5", target: "Section", label: "A drawing showing a building cut through vertically to show inside" },
        { id: "p6", target: "Elevation", label: "A drawing showing the outside face of a building" },
      ],
    },
    "td-l6-1": {
      title: "Fasteners, Threads and Joints",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Screw", label: "A fastener with a slotted head turned with a screwdriver" },
        { id: "p2", target: "Bolt and nut", label: "A fastener with a hexagonal head turned with a spanner" },
        { id: "p3", target: "Key joint", label: "A joint where a key in a slot stops a pulley turning on its shaft" },
        { id: "p4", target: "Thread", label: "The raised spiral on a bolt that a nut screws onto" },
        { id: "p5", target: "Welded joint", label: "A joint made by melting metal so the two parts run together" },
        { id: "p6", target: "Riveted joint", label: "A joint where a rivet is hammered over to hold two plates together" },
      ],
    },
    "td-l6-2": {
      title: "Working Drawings, Limits, Fits and Assembly",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Limits", label: "The permitted range of sizes for a part, written as 20 ± 0.05" },
        { id: "p2", target: "Clearance fit", label: "A fit in which the shaft is always smaller than the hole" },
        { id: "p3", target: "Interference fit", label: "A fit in which the shaft must be pressed into the hole" },
        { id: "p4", target: "Assembly drawing", label: "A drawing showing all the parts of a machine in their positions" },
        { id: "p5", target: "Parts list", label: "The table listing each part, its number, material and quantity" },
        { id: "p6", target: "Item number", label: "The ballooned number linking a part on the drawing to the parts list" },
      ],
    },
    "td-l6-3": {
      title: "Presenting a CAD Project in Order",
      subtitle: "Arrange the stages of preparing a drawing for presentation.",
      kind: "order",
      items: [
        { id: "o1", label: "Plan the drawing and decide which views are needed", order: 1 },
        { id: "o2", label: "Set up the sheet size, title block and layers", order: 2 },
        { id: "o3", label: "Construct the geometry using the drawing commands", order: 3 },
        { id: "o4", label: "Add dimensions, notes and hatching", order: 4 },
        { id: "o5", label: "Check the drawing against the specification", order: 5 },
        { id: "o6", label: "Print or plot the finished drawing and present it for marking", order: 6 },
      ],
    },
  },
  // --------------------------------------------------------------------------
  "physical-education": {
    "pe-l1-1": {
      title: "Physical Education: Key Terms",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Physical education", label: "Planned physical activity that develops fitness and movement skills" },
        { id: "p2", target: "Physical fitness", label: "The ability to carry out daily tasks without undue tiredness" },
        { id: "p3", target: "Recreation", label: "Activity done in free time for enjoyment and health" },
        { id: "p4", target: "Sport", label: "An organised, competitive physical activity governed by rules" },
        { id: "p5", target: "Games", label: "Activity played for fun that develops skills and social behaviour" },
        { id: "p6", target: "Wellness", label: "The quality of life gained from being active and healthy" },
      ],
    },
    "pe-l1-2": {
      title: "Sport and Society in the Caribbean",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "West Indies team", label: "The cricket team that represents the islands as one region" },
        { id: "p2", target: "100 metres sprint", label: "The event in which Caribbean athletes have dominated world sport" },
        { id: "p3", target: "CARICOM", label: "The regional grouping that also promotes sport and culture" },
        { id: "p4", target: "Champs", label: "The premier Jamaican schools athletics meeting held each year" },
        { id: "p5", target: "Netball", label: "The team sport in which Caribbean netballers are world ranked" },
      ],
    },
    "pe-l1-3": {
      title: "Growth, Development and the Active Lifestyle",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Adolescence", label: "The period of rapid growth during the teenage years" },
        { id: "p2", target: "Growth", label: "Changes in body size such as height and weight" },
        { id: "p3", target: "Development", label: "Changes in skill and maturity that come with age" },
        { id: "p4", target: "Infancy", label: "The stage of life from birth to about two years" },
        { id: "p5", target: "Adulthood", label: "The stage when the body has finished growing" },
        { id: "p6", target: "Old age", label: "The stage of life after about sixty-five years" },
      ],
    },
    "pe-l2-1": {
      title: "The Skeletal System and Joints",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Ribs", label: "The bones of the chest that protect the heart and lungs" },
        { id: "p2", target: "Femur", label: "The longest bone in the body, in the upper leg" },
        { id: "p3", target: "Hinge joint", label: "The joint at the knee, which bends in one plane" },
        { id: "p4", target: "Ball and socket joint", label: "The joint at the shoulder, which moves in all directions" },
        { id: "p5", target: "Fixed joint", label: "The joint between the bones of the skull, which does not move" },
        { id: "p6", target: "Tendon", label: "The tough tissue that joins muscle to bone" },
      ],
    },
    "pe-l2-2": {
      title: "The Muscular System",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Biceps", label: "The muscle at the front of the upper arm" },
        { id: "p2", target: "Triceps", label: "The muscle at the back of the upper arm" },
        { id: "p3", target: "Antagonistic pairs", label: "Muscles that work in pairs, one contracting while the other relaxes" },
        { id: "p4", target: "Muscle tone", label: "The slight tension kept in muscles at rest" },
        { id: "p5", target: "Resistance training", label: "Exercising a muscle against a load to make it stronger" },
        { id: "p6", target: "Delayed onset muscle soreness", label: "Stiffness felt in the muscles a day after hard exercise" },
      ],
    },
    "pe-l2-3": {
      title: "The Cardiorespiratory System and Energy Systems",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Heart rate", label: "The number of times the heart beats in one minute" },
        { id: "p2", target: "Cardiac output", label: "The volume of blood pumped by the heart in one minute" },
        { id: "p3", target: "ATP-PC system", label: "The system used for a few seconds of explosive effort" },
        { id: "p4", target: "Lactic acid system", label: "The system used for high intensity effort of up to about two minutes" },
        { id: "p5", target: "Aerobic system", label: "The system that uses oxygen for longer, steady exercise" },
        { id: "p6", target: "VO2 max", label: "The greatest amount of oxygen the body can use during exercise" },
      ],
    },
    "pe-l3-1": {
      title: "Components of Fitness",
      subtitle: "Drag each component to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Endurance", label: "The ability to keep going for a long time without tiring" },
        { id: "p2", target: "Strength", label: "The greatest force a muscle can produce in one effort" },
        { id: "p3", target: "Flexibility", label: "The range of movement possible at a joint" },
        { id: "p4", target: "Agility", label: "The ability to change direction quickly under control" },
        { id: "p5", target: "Reaction time", label: "The time taken to respond to a stimulus" },
        { id: "p6", target: "Co-ordination", label: "Using the body parts together smoothly and accurately" },
      ],
    },
    "pe-l3-2": {
      title: "Principles and Methods of Training",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Specificity", label: "Training the exact muscle group or skill used in the sport" },
        { id: "p2", target: "Overload", label: "Working harder than the body is used to so that it adapts" },
        { id: "p3", target: "Progression", label: "Increasing the training load gradually over the weeks" },
        { id: "p4", target: "Periodisation", label: "A planned cycle of training, competition and rest" },
        { id: "p5", target: "Continuous training", label: "Steady exercise for a long time, such as distance running" },
        { id: "p6", target: "Interval training", label: "Short bursts of hard work followed by periods of rest" },
      ],
    },
    "pe-l3-3": {
      title: "Warm-Up and Cool-Down in Order",
      subtitle: "Arrange the stages of a warm-up and cool-down in order.",
      kind: "order",
      items: [
        { id: "o1", label: "Jog or skip gently to raise the pulse", order: 1 },
        { id: "o2", label: "Mobilise the joints with slow controlled movements", order: 2 },
        { id: "o3", label: "Stretch the main muscle groups with dynamic stretches", order: 3 },
        { id: "o4", label: "Take part in the sport-specific activity", order: 4 },
        { id: "o5", label: "Cool down with gentle jogging and static stretching", order: 5 },
        { id: "o6", label: "Replace fluids and rest to help recovery", order: 6 },
      ],
    },
    "pe-l4-1": {
      title: "Skill and Stages of Learning",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Skill", label: "A movement learned and performed with ease and accuracy" },
        { id: "p2", target: "Closed skill", label: "A skill performed in a stable, predictable setting, such as a free throw" },
        { id: "p3", target: "Open skill", label: "A skill performed in a changing setting, such as passing in a game" },
        { id: "p4", target: "Cognitive stage", label: "The stage when the beginner thinks about every movement" },
        { id: "p5", target: "Associative stage", label: "The stage when the skill is practised but still needs attention" },
        { id: "p6", target: "Autonomous stage", label: "The stage when the skill is automatic and needs little thought" },
      ],
    },
    "pe-l4-2": {
      title: "Feedback, Practice and Motivation",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Feedback", label: "Information about a performance received after the movement" },
        { id: "p2", target: "Intrinsic feedback", label: "Feedback from the performer's own body, such as how a dive felt" },
        { id: "p3", target: "Extrinsic feedback", label: "Feedback given by the coach, a partner or a video" },
        { id: "p4", target: "Whole practice", label: "Practising a whole skill from start to finish" },
        { id: "p5", target: "Part practice", label: "Practising one part of a skill before joining the parts together" },
        { id: "p6", target: "Intrinsic motivation", label: "Taking part because you enjoy it rather than for a reward" },
      ],
    },
    "pe-l4-3": {
      title: "Sport Psychology",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Arousal", label: "The level of excitement or alertness before a performance" },
        { id: "p2", target: "Anxiety", label: "The feeling of worry or nervousness before competing" },
        { id: "p3", target: "Optimum arousal", label: "The level of arousal at which a performer does best" },
        { id: "p4", target: "Team cohesion", label: "Working together so the team performs better than the individuals" },
        { id: "p5", target: "Visualisation", label: "Rehearsing a skill in your mind before performing it" },
        { id: "p6", target: "Captain", label: "The player who organises and encourages the team on the field" },
      ],
    },
    "pe-l5-1": {
      title: "Rules, Officials and Fair Play",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Referee", label: "The official who controls the play and applies the rules" },
        { id: "p2", target: "Assistant referee", label: "The official who judges decisions along the touchline" },
        { id: "p3", target: "Fair play", label: "Respecting opponents and officials and keeping to the rules" },
        { id: "p4", target: "Doping", label: "Taking a banned drug to improve performance" },
        { id: "p5", target: "Red card", label: "The card shown to a player for a serious offence" },
        { id: "p6", target: "Code of conduct", label: "The agreed behaviour expected of players and coaches" },
      ],
    },
    "pe-l5-2": {
      title: "Organising a Sports Event in Order",
      subtitle: "Arrange the stages of organising a sports event in order.",
      kind: "order",
      items: [
        { id: "o1", label: "Form a committee and give each member a task", order: 1 },
        { id: "o2", label: "Set the date, venue and rules of the event", order: 2 },
        { id: "o3", label: "Prepare the budget of expected income and expenditure", order: 3 },
        { id: "o4", label: "Advertise the event and invite the teams and officials", order: 4 },
        { id: "o5", label: "Prepare the venue, equipment and officials on the day", order: 5 },
        { id: "o6", label: "Record the results, settle the bills and report to the body", order: 6 },
      ],
    },
    "pe-l5-3": {
      title: "Facilities, Risk Management and Ethics",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Risk assessment", label: "Checking the venue and activity for hazards before it starts" },
        { id: "p2", target: "Equipment check", label: "Checking the condition of bats, balls and mats before a session" },
        { id: "p3", target: "Emergency care", label: "Having a first-aid kit and a trained person at the venue" },
        { id: "p4", target: "Equity", label: "Treating every participant equally, whatever their background" },
        { id: "p5", target: "Ethics", label: "Behaving honestly and within the rules of the sport" },
        { id: "p6", target: "Accident report", label: "The written record completed after an accident at the venue" },
      ],
    },
    "pe-l6-1": {
      title: "Nutrition for Sport",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Carbohydrate", label: "The nutrient that supplies most of the energy for sport" },
        { id: "p2", target: "Protein", label: "The nutrient that repairs and builds muscle after training" },
        { id: "p3", target: "Sodium", label: "The mineral lost in sweat that must be replaced" },
        { id: "p4", target: "Hydration", label: "Drinking before, during and after exercise to avoid dehydration" },
        { id: "p5", target: "Pre-event meal", label: "A high carbohydrate meal eaten about three hours before competing" },
        { id: "p6", target: "Sports drinks", label: "Drinks containing carbohydrate and electrolytes for long events" },
      ],
    },
    "pe-l6-2": {
      title: "Body Composition, Weight and Drugs in Sport",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Body fat percentage", label: "The percentage of body weight that is fat" },
        { id: "p2", target: "Weight gain", label: "Eating more energy than the body uses so that weight rises" },
        { id: "p3", target: "Weight management", label: "Losing weight sensibly by eating well and exercising" },
        { id: "p4", target: "Anabolic steroids", label: "Drugs used illegally to build muscle" },
        { id: "p5", target: "Diuretics", label: "Substances used to pass more urine and hide other drugs" },
        { id: "p6", target: "Drug testing", label: "Testing athletes for banned substances" },
      ],
    },
    "pe-l6-3": {
      title: "Physical Activity, Health and Public Health",
      subtitle: "Drag each term to the meaning that matches it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Non-communicable disease", label: "Illness linked to inactivity and being overweight, such as diabetes" },
        { id: "p2", target: "Physical activity campaign", label: "A government campaign encouraging people to move more" },
        { id: "p3", target: "Community fitness programme", label: "Free exercise sessions run for the community" },
        { id: "p4", target: "Social cohesion", label: "Sport bringing people together and building national pride" },
        { id: "p5", target: "Health care cost", label: "The cost of treating illnesses caused by inactivity" },
        { id: "p6", target: "Mental wellbeing", label: "Regular activity that lowers stress and improves mood" },
      ],
    },
  },
  // ------------------------------------------------------------- MATHEMATICS
  // Per-lesson sets for the syllabus-gap lessons (Consumer Arithmetic,
  // Sets and the lessons added to the existing modules). The older
  // mathematics lessons keep resolving through subjectTypeSets.mathematics
  // by experiment type, which already matches their own topics.
  // ------------------------------------------------------------- MATHEMATICS
  // Per-lesson sets for the syllabus-gap lessons (Consumer Arithmetic,
  // Sets and the lessons added to the existing modules). The older
  // mathematics lessons keep resolving through subjectTypeSets.mathematics
  // by experiment type, which already matches their own topics.
  mathematics: {
    // Consumer Arithmetic
    "profit-loss-and-discounts": {
      title: "Profit, Loss and Discount",
      subtitle: "Drag each shop story to its correct result.",
      kind: "match",
      pairs: [
        { id: "p1", target: "20% profit", label: "Cost $2,500, sold for $3,000" },
        { id: "p2", target: "20% loss", label: "Cost $2,500, sold for $2,000" },
        { id: "p3", target: "$30,000", label: "Marked $40,000 with 25% off" },
        { id: "p4", target: "$720", label: "$1,000 with 20% then 10% off" },
        { id: "p5", target: "Cost price $4,000", label: "Selling price $4,600 at 15% profit" },
      ],
    },
    "simple-and-compound-interest": {
      title: "Simple or Compound?",
      subtitle: "Sort each statement into simple interest or compound interest.",
      kind: "sort",
      categories: [
        { id: "c1", label: "Simple interest" },
        { id: "c2", label: "Compound interest" },
      ],
      items: [
        { id: "i1", label: "I = PRT ÷ 100", category: "c1" },
        { id: "i2", label: "A = P(1 + r/100)^n", category: "c2" },
        { id: "i3", label: "$10,000 at 8% for 3 years earns $2,400", category: "c1" },
        { id: "i4", label: "$10,000 at 8% for 3 years grows to $12,597.12", category: "c2" },
        { id: "i5", label: "Interest is paid on the original sum only", category: "c1" },
        { id: "i6", label: "Each year's interest also earns interest", category: "c2" },
      ],
    },
    "hire-purchase-and-instalments": {
      title: "Hire Purchase Breakdown",
      subtitle: "Drag each part of the agreement to its value.",
      kind: "match",
      pairs: [
        { id: "p1", target: "$9,600 deposit", label: "Cash price $48,000 with a 20% deposit" },
        { id: "p2", target: "$43,200", label: "12 monthly instalments of $3,600" },
        { id: "p3", target: "$52,800 total", label: "Deposit plus all instalments" },
        { id: "p4", target: "$4,800 extra", label: "Total hire purchase price minus cash price" },
        { id: "p5", target: "10%", label: "Extra cost as a share of the cash price" },
      ],
    },
    "taxes-and-utility-bills": {
      title: "Pay Slips and Bills",
      subtitle: "Sort each line into the correct part of a pay slip or bill.",
      kind: "sort",
      categories: [
        { id: "c1", label: "Income tax" },
        { id: "c2", label: "GCT" },
        { id: "c3", label: "Usage charge" },
        { id: "c4", label: "Fixed charge" },
      ],
      items: [
        { id: "i1", label: "Charged in bands on chargeable income", category: "c1" },
        { id: "i2", label: "15% added to the price of goods", category: "c2" },
        { id: "i3", label: "Kilowatt-hours multiplied by the rate", category: "c3" },
        { id: "i4", label: "Monthly service charge on every bill", category: "c4" },
        { id: "i5", label: "Gross pay minus allowances gives this base", category: "c1" },
        { id: "i6", label: "Found by dividing a tax-inclusive price by 1.15", category: "c2" },
      ],
    },
    "exchange-rates-and-currency": {
      title: "Money Changer",
      subtitle: "At US$1 = J$155.60, drag each request to its result.",
      kind: "match",
      pairs: [
        { id: "p1", target: "US$321.34", label: "Change J$50,000 into US dollars" },
        { id: "p2", target: "J$38,900", label: "Change US$250 into Jamaican dollars" },
        { id: "p3", target: "Selling rate", label: "The rate a bank charges when you buy foreign cash" },
        { id: "p4", target: "Buying rate", label: "The rate a bank pays for your foreign cash" },
        { id: "p5", target: "US$316.52", label: "1.5% commission on US$321.34" },
      ],
    },
    "insurance-and-budgeting": {
      title: "Budget Sort",
      subtitle: "Sort each household payment into the correct category.",
      kind: "sort",
      categories: [
        { id: "c1", label: "Fixed expense" },
        { id: "c2", label: "Variable expense" },
        { id: "c3", label: "Insurance term" },
      ],
      items: [
        { id: "i1", label: "Rent paid on the first of every month", category: "c1" },
        { id: "i2", label: "Monthly loan repayment", category: "c1" },
        { id: "i3", label: "Electricity bill that changes each month", category: "c2" },
        { id: "i4", label: "Food and bus fare", category: "c2" },
        { id: "i5", label: "Premium paid each year", category: "c3" },
        { id: "i6", label: "Excess paid on a claim", category: "c3" },
        { id: "i7", label: "Sum insured on the policy", category: "c3" },
        { id: "i8", label: "School fee instalment", category: "c1" },
      ],
    },
    // Sets
    "set-notation": {
      title: "Set or Not?",
      subtitle: "Drag each item to the correct answer about a set.",
      kind: "match",
      pairs: [
        { id: "p1", target: "4", label: "n({2, 4, 6, 8})" },
        { id: "p2", target: "True", label: "3 ∈ {1, 3, 5}" },
        { id: "p3", target: "False", label: "4 ∈ {1, 3, 5}" },
        { id: "p4", target: "{2, 4, 6, 8}", label: "{x : x is even and 0 < x < 10}" },
        { id: "p5", target: "∅", label: "A set with no elements" },
      ],
    },
    "subsets-and-cardinality": {
      title: "Subset, Complement or Count?",
      subtitle: "Sort each statement into the correct set idea.",
      kind: "sort",
      categories: [
        { id: "c1", label: "Subsets" },
        { id: "c2", label: "Complement and universal set" },
        { id: "c3", label: "Counting elements" },
      ],
      items: [
        { id: "i1", label: "∅ and {1, 2, 3} are both subsets of {1, 2, 3}", category: "c1" },
        { id: "i2", label: "A ⊆ B means every element of A is in B", category: "c1" },
        { id: "i3", label: "ξ contains every element under discussion", category: "c2" },
        { id: "i4", label: "A' is everything outside A but inside ξ", category: "c2" },
        { id: "i5", label: "A set with 3 elements has 8 subsets", category: "c3" },
        { id: "i6", label: "n(A) = 4 when A = {2, 4, 6, 8}", category: "c3" },
      ],
    },
    "venn-diagrams": {
      title: "Survey Venn Diagram",
      subtitle: "40 students: 25 play cricket, 18 play football, 10 play both.",
      kind: "match",
      pairs: [
        { id: "p1", target: "10", label: "Play both cricket and football" },
        { id: "p2", target: "15", label: "Play cricket only" },
        { id: "p3", target: "8", label: "Play football only" },
        { id: "p4", target: "7", label: "Play neither game" },
        { id: "p5", target: "40", label: "Total students surveyed" },
      ],
    },
    "union-intersection-complement": {
      title: "Set Operations",
      subtitle: "ξ = {1, 2, 3, 4, 5, 6, 7, 8}, A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7}. Drag each expression to its set.",
      kind: "match",
      pairs: [
        { id: "p1", target: "{1, 2, 3, 4, 5, 6, 7}", label: "A ∪ B" },
        { id: "p2", target: "{4, 5}", label: "A ∩ B" },
        { id: "p3", target: "{6, 7, 8}", label: "A'" },
        { id: "p4", target: "{1, 2, 3}", label: "A − B" },
        { id: "p5", target: "{6, 7}", label: "B − A" },
      ],
    },
    "shading-venn-regions": {
      title: "Name the Region",
      subtitle: "Drag each notation to the words that describe it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "In A but not in B", label: "A ∩ B'" },
        { id: "p2", target: "In neither A nor B", label: "(A ∪ B)'" },
        { id: "p3", target: "In all three sets", label: "A ∩ B ∩ C" },
        { id: "p4", target: "In A and B but not C", label: "A ∩ B ∩ C'" },
        { id: "p5", target: "In A only", label: "A ∩ B' ∩ C'" },
      ],
    },
    "set-word-problems": {
      title: "Club Survey Values",
      subtitle: "Class of 40: D = 24, C = 20, both = 7. Drag each group to its number.",
      kind: "match",
      pairs: [
        { id: "p1", target: "7", label: "Belong to both clubs" },
        { id: "p2", target: "17", label: "Debating only" },
        { id: "p3", target: "13", label: "Chess only" },
        { id: "p4", target: "3", label: "Belong to neither club" },
        { id: "p5", target: "37", label: "Belong to at least one club" },
      ],
    },
    // Additions to the existing modules
    "types-of-numbers": {
      title: "Number Families",
      subtitle: "Drag each number to its most specific family.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Perfect square", label: "9" },
        { id: "p2", target: "Prime number", label: "7" },
        { id: "p3", target: "A cube number", label: "27" },
        { id: "p4", target: "Irrational", label: "√2" },
        { id: "p5", target: "Neither prime nor composite", label: "1" },
      ],
    },
    "indices-and-surds": {
      title: "Index and Surd Values",
      subtitle: "Simplify each expression, then drag it to its value.",
      kind: "match",
      pairs: [
        { id: "p1", target: "32", label: "2³ × 2²" },
        { id: "p2", target: "25", label: "5⁶ ÷ 5⁴" },
        { id: "p3", target: "1", label: "2⁰" },
        { id: "p4", target: "1/8", label: "2⁻³" },
        { id: "p5", target: "5√2", label: "√50" },
        { id: "p6", target: "√3/3", label: "1/√3" },
      ],
    },
    "standard-form": {
      title: "Standard Form Match",
      subtitle: "Drag each number to its standard form.",
      kind: "match",
      pairs: [
        { id: "p1", target: "4.5 × 10⁴", label: "45,000" },
        { id: "p2", target: "6.7 × 10⁶", label: "6,700,000" },
        { id: "p3", target: "7.2 × 10⁻⁴", label: "0.00072" },
        { id: "p4", target: "6 × 10⁸", label: "(3 × 10⁵) × (2 × 10³)" },
        { id: "p5", target: "2 × 10⁶", label: "(5 × 10³) × (4 × 10²)" },
      ],
    },
    "factorization": {
      title: "Factorise and Solve",
      subtitle: "Drag each expression to its fully factorised form.",
      kind: "match",
      pairs: [
        { id: "p1", target: "3x(2x + 3)", label: "6x² + 9x" },
        { id: "p2", target: "(5x + 4)(5x − 4)", label: "25x² − 16" },
        { id: "p3", target: "(x + 3)(x + 4)", label: "x² + 7x + 12" },
        { id: "p4", target: "(3x + 4)(2x + 1)", label: "6x² + 11x + 4" },
        { id: "p5", target: "x = 2 or x = 3", label: "x² − 5x + 6 = 0" },
      ],
    },
    "algebraic-fractions": {
      title: "Algebraic Fraction Match",
      subtitle: "Drag each fraction to its simplest form.",
      kind: "match",
      pairs: [
        { id: "p1", target: "(x + y)/xy", label: "1/x + 1/y" },
        { id: "p2", target: "x − 3", label: "(x² − 9)/(x + 3)" },
        { id: "p3", target: "(a × d)/(b × c)", label: "(a/b) ÷ (c/d)" },
        { id: "p4", target: "x = 6", label: "1/x + 1/3 = 1/2" },
        { id: "p5", target: "Cannot be simplified", label: "(x + 3)/(x + 5)" },
      ],
    },
    "transposition-and-substitution": {
      title: "Change the Subject",
      subtitle: "Drag each formula to the correct rearrangement or value.",
      kind: "match",
      pairs: [
        { id: "p1", target: "t = (v − u)/a", label: "v = u + at, make t the subject" },
        { id: "p2", target: "r = √(A/π)", label: "A = πr², make r the subject" },
        { id: "p3", target: "b = P/2 − l", label: "P = 2(l + b), make b the subject" },
        { id: "p4", target: "57.5", label: "s = ut + ½at² with u = 4, a = 3, t = 5" },
        { id: "p5", target: "4", label: "a = −2, so a² is" },
      ],
    },
    "linear-and-quadratic-graphs": {
      title: "Line or Curve?",
      subtitle: "Drag each equation to the correct description of its graph.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Gradient 3, intercept 2", label: "y = 3x + 2" },
        { id: "p2", target: "Falls from left to right", label: "y = −2x + 5" },
        { id: "p3", target: "Parabola opening upwards", label: "y = x² − 2x − 3" },
        { id: "p4", target: "Parabola opening downwards", label: "y = −x² + 4" },
        { id: "p5", target: "x = −1 and x = 3", label: "Roots of y = x² − 2x − 3" },
      ],
    },
    "angles-and-polygons": {
      title: "Polygon Angles",
      subtitle: "Drag each polygon fact to its value.",
      kind: "match",
      pairs: [
        { id: "p1", target: "180°", label: "Interior angle sum of a triangle" },
        { id: "p2", target: "360°", label: "Interior angle sum of a quadrilateral" },
        { id: "p3", target: "108°", label: "Each interior angle of a regular pentagon" },
        { id: "p4", target: "60°", label: "Each exterior angle of a regular hexagon" },
        { id: "p5", target: "135°", label: "Each interior angle of a regular octagon" },
        { id: "p6", target: "1440°", label: "Interior angle sum of a 10-sided polygon" },
      ],
    },
    "circle-theorems": {
      title: "Circle Theorem Match",
      subtitle: "Drag each circle fact to the correct conclusion.",
      kind: "match",
      pairs: [
        { id: "p1", target: "90°", label: "Angle in a semicircle" },
        { id: "p2", target: "Centre angle is double", label: "Angle at the centre to angle at the circumference" },
        { id: "p3", target: "Equal", label: "Angles in the same segment" },
        { id: "p4", target: "Add to 180°", label: "Opposite angles of a cyclic quadrilateral" },
        { id: "p5", target: "Right angle", label: "Radius meeting a tangent at the point of contact" },
        { id: "p6", target: "Equal in length", label: "Two tangents from one external point" },
      ],
    },
    "transformations": {
      title: "Transformation Match",
      subtitle: "Drag each transformation to the information needed to describe it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Mirror line", label: "Reflection" },
        { id: "p2", target: "Centre, angle and direction", label: "Rotation" },
        { id: "p3", target: "Column vector", label: "Translation" },
        { id: "p4", target: "Area becomes 9 times", label: "Enlargement with scale factor 3" },
        { id: "p5", target: "Image lands on the other side of the centre", label: "Negative scale factor" },
      ],
    },
    "frequency-tables-and-cumulative-frequency": {
      title: "Read the Ogive",
      subtitle: "Drag each statistic to how it is found.",
      kind: "match",
      pairs: [
        { id: "p1", target: "At n/2 on the cumulative axis", label: "Median" },
        { id: "p2", target: "At n/4 on the cumulative axis", label: "Lower quartile" },
        { id: "p3", target: "At 3n/4 on the cumulative axis", label: "Upper quartile" },
        { id: "p4", target: "Q3 − Q1", label: "Interquartile range" },
        { id: "p5", target: "Σfx ÷ Σf", label: "Estimated mean of grouped data" },
        { id: "p6", target: "Interval with the highest frequency", label: "Modal class" },
      ],
    },
    "si-units-and-conversion": {
      title: "Unit Conversion Match",
      subtitle: "Drag each quantity, ratio or proportion onto its equivalent or formula.",
      kind: "match",
      pairs: [
        { id: "p1", target: "1000 m", label: "1 km" },
        { id: "p2", target: "10,000 cm²", label: "1 m²" },
        { id: "p3", target: "1000 L", label: "1 m³" },
        { id: "p4", target: "1 mL", label: "1 cm³" },
        { id: "p5", target: "20 m/s", label: "72 km/h" },
        { id: "p6", target: "2.75 hours", label: "2 hours 45 minutes" },
        { id: "p7", target: "y = kx", label: "Direct proportion" },
        { id: "p8", target: "y = k/x", label: "Inverse proportion" },
      ],
    },
    "mat-num-number-bases-and-place-value": {
      title: "Place Value in Any Base",
      subtitle: "Drag each base or conversion method onto the statement it describes.",
      kind: "match",
      pairs: [
        { id: "p1", target: "uses only 0 and 1", label: "Base 2 (binary)" },
        { id: "p2", target: "uses 0 to 7", label: "Base 8 (octal)" },
        { id: "p3", target: "1 × 8 + 0 × 4 + 1 × 2 + 1 × 1", label: "Expanding by place value" },
        { id: "p4", target: "read the remainders from the bottom up", label: "Repeated division" },
        { id: "p5", target: "carry a 1 as soon as a column reaches 2", label: "Adding in base two" },
        { id: "p6", target: "the check that always works", label: "Converting back to base ten" },
      ],
    },
    "mat-num-significant-figures-and-decimal-places": {
      title: "Count, Then Round",
      subtitle: "Drag each idea or value to be rounded onto the rule or rounded result it belongs to.",
      kind: "match",
      pairs: [
        { id: "p1", target: "the first non-zero digit", label: "First significant figure" },
        { id: "p2", target: "the zeros at the start of a decimal", label: "Leading zeros" },
        { id: "p3", target: "the zeros between two non-zero digits", label: "Significant zeros" },
        { id: "p4", target: "round up if it is 5 or more", label: "The rounding rule" },
        { id: "p5", target: "rounding to 0 decimal places", label: "Nearest whole number" },
        { id: "p6", target: "3.85", label: "3.8462 to 3 significant figures" },
      ],
    },
    "mat-num-properties-of-operations": {
      title: "Name the Property",
      subtitle: "Drag each property onto the worked statement it demonstrates.",
      kind: "match",
      pairs: [
        { id: "p1", target: "3 + 5 = 5 + 3", label: "Commutative" },
        { id: "p2", target: "(2 + 3) + 4 = 2 + (3 + 4)", label: "Associative" },
        { id: "p3", target: "7 × 98 = 7 × (100 - 2)", label: "Distributive" },
        { id: "p4", target: "12 + 0 = 12", label: "Additive identity" },
        { id: "p5", target: "9 × 1 = 9", label: "Multiplicative identity" },
        { id: "p6", target: "8 + (-8) = 0", label: "Inverse" },
      ],
    },
    "mat-num-number-sequences": {
      title: "Find the Rule",
      subtitle: "Drag each rule, term or named sequence onto the statement it belongs to.",
      kind: "match",
      pairs: [
        { id: "p1", target: "add 3 each time", label: "Term-to-term rule" },
        { id: "p2", target: "the common difference", label: "The number in front of n" },
        { id: "p3", target: "3n + 2", label: "nth term of 5, 8, 11, 14" },
        { id: "p4", target: "multiplies by the same number each time", label: "Geometric sequence" },
        { id: "p5", target: "1, 4, 9, 16, 25", label: "Square numbers" },
        { id: "p6", target: "3(10) - 1", label: "The 10th term of 3n - 1" },
      ],
    },
    "mat-num-ratio-and-proportion": {
      title: "Share It in a Ratio",
      subtitle: "Drag each step or share onto the part of the method it belongs to.",
      kind: "match",
      pairs: [
        { id: "p1", target: "add the parts of the ratio", label: "The first step" },
        { id: "p2", target: "25 ÷ 5 = 5", label: "The value of one part" },
        { id: "p3", target: "3 × 5 = 15", label: "The boys' share" },
        { id: "p4", target: "divide every part by the highest common factor", label: "Simplifying a ratio" },
        { id: "p5", target: "one pen costs $12 ÷ 4 = $3", label: "The unitary method" },
        { id: "p6", target: "the shares add back to the whole", label: "The check" },
      ],
    },
    "mat-meas-surface-area-of-solids": {
      title: "Surface Area Match",
      subtitle: "Drag each solid, term or task onto the formula or instruction it belongs to.",
      kind: "match",
      pairs: [
        { id: "p1", target: "the total area of every face", label: "Surface area" },
        { id: "p2", target: "the solid opened out and laid flat", label: "A net" },
        { id: "p3", target: "6 × side²", label: "Cube" },
        { id: "p4", target: "2(lw + lh + wh)", label: "Cuboid" },
        { id: "p5", target: "2πr² + 2πrh", label: "Cylinder" },
        { id: "p6", target: "subtract the top face", label: "Open-top tank" },
      ],
    },
    "mat-meas-measurement-error": {
      title: "Measurement Error Match",
      subtitle: "Drag each error term or measured value onto the calculation or the bounds it gives.",
      kind: "match",
      pairs: [
        { id: "p1", target: "measured value − true value", label: "Absolute error" },
        { id: "p2", target: "absolute error ÷ true value", label: "Relative error" },
        { id: "p3", target: "relative error × 100", label: "Percentage error" },
        { id: "p4", target: "4.55 kg to 4.65 kg", label: "4.6 kg to 1 d.p." },
        { id: "p5", target: "0.5 × 10⁻¹ = 0.05 kg", label: "Greatest possible error" },
        { id: "p6", target: "24.5 cm to 25.5 cm", label: "25 cm to the nearest cm" },
      ],
    },
    "mat-meas-scale-and-scale-drawings": {
      title: "Scale Drawing Match",
      subtitle: "Drag each scale, length or area onto the conversion it gives.",
      kind: "match",
      pairs: [
        { id: "p1", target: "1 cm on the drawing is 50 cm real", label: "1:50" },
        { id: "p2", target: "drawing length × scale factor", label: "Real length" },
        { id: "p3", target: "real length ÷ scale factor", label: "Drawing length" },
        { id: "p4", target: "1 cm on the map is 250 m", label: "1:25,000" },
        { id: "p5", target: "50² = 2500", label: "Area scale factor" },
        { id: "p6", target: "350 cm = 3.5 m", label: "A wall drawn 7 cm at 1:50" },
      ],
    },
    "mat-stat-data-types-and-sampling": {
      title: "Data and Sampling Match",
      subtitle: "Drag each data term onto the description that defines it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "every member of the group", label: "Population" },
        { id: "p2", target: "a part chosen to represent the whole", label: "Sample" },
        { id: "p3", target: "asks every member of the population", label: "Census" },
        { id: "p4", target: "questions asked of a sample", label: "Survey" },
        { id: "p5", target: "only whole-number values", label: "Discrete data" },
        { id: "p6", target: "any value in a range", label: "Continuous data" },
      ],
    },
    "mat-stat-statistical-diagrams": {
      title: "Statistical Diagrams Match",
      subtitle: "Drag each diagram or angle term onto the description that defines it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "bars with gaps between them", label: "Bar chart" },
        { id: "p2", target: "one circle cut into sectors", label: "Pie chart" },
        { id: "p3", target: "bars with no gaps, for grouped data", label: "Histogram" },
        { id: "p4", target: "the class midpoints joined by straight lines", label: "Frequency polygon" },
        { id: "p5", target: "cumulative frequency plotted against the upper class boundary", label: "Ogive" },
        { id: "p6", target: "(frequency ÷ total) × 360°", label: "Pie-chart angle" },
      ],
    },
    "mat-stat-standard-deviation": {
      title: "Standard Deviation Steps Match",
      subtitle: "Drag each step name onto what that step does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "add the values and divide by how many there are", label: "Mean" },
        { id: "p2", target: "value minus the mean", label: "Deviation" },
        { id: "p3", target: "the deviation multiplied by itself", label: "Squared deviation" },
        { id: "p4", target: "the mean of the squared deviations", label: "Variance" },
        { id: "p5", target: "the square root of the variance", label: "Standard deviation" },
        { id: "p6", target: "highest value minus lowest value", label: "Range" },
      ],
    },
    "mat-stat-statistical-inference": {
      title: "Reading a Sample Match",
      subtitle: "Drag each inference term onto the description that defines it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "a conclusion about a population drawn from a sample", label: "Inference" },
        { id: "p2", target: "a statement about a value not yet measured", label: "Prediction" },
        { id: "p3", target: "two samples placed side by side", label: "Comparison" },
        { id: "p4", target: "chosen so the sample mirrors the population", label: "Representative sample" },
        { id: "p5", target: "a more reliable estimate", label: "Larger sample" },
        { id: "p6", target: "how much a repeated sample would agree", label: "Reliability" },
      ],
    },
    // Mathematics Slice 4 (algebra) — four new lessons. Every displayed string is
    // taught verbatim by its own lesson's copy: tools/check-mathematics-labs.mjs A7
    // holds these sets to the corpus rule (they are not grandfathered).
    "mat-alg-binary-operations-and-distributive-law": {
      title: "Binary Operation Match",
      subtitle: "Drag each expression to the value or expanded form it gives.",
      kind: "match",
      pairs: [
        { id: "p1", target: "13", label: "3\u26055" },
        { id: "p2", target: "11", label: "5\u26053" },
        { id: "p3", target: "x = 8", label: "4\u2605x = 20" },
        { id: "p4", target: "x - 11", label: "4(x - 2) - 3(x + 1)" },
        { id: "p5", target: "x\u00b2 + 5x + 6", label: "(x + 2)(x + 3)" },
        { id: "p6", target: "(x + 2)(x + 3)", label: "x\u00b2 + 5x + 6" },
        { id: "p7", target: "17", label: "13\u26052" },
      ],
    },
    "mat-alg-simultaneous-equations": {
      title: "Simultaneous Solution Match",
      subtitle: "Drag each pair of equations to the values that satisfy both.",
      kind: "match",
      pairs: [
        { id: "p1", target: "x = 4, y = 3", label: "2x + y = 11 and x - y = 1" },
        { id: "p2", target: "x = 2, y = 5", label: "3x + 2y = 16 and 2x + 3y = 19" },
        { id: "p3", target: "x = 2, y = 3", label: "y = 2x - 1 and 3x + y = 9" },
        { id: "p4", target: "(2, 3) and (-1, 0)", label: "y = x + 1 and y = x\u00b2 - 1" },
        { id: "p5", target: "x\u00b2 - x - 2 = 0", label: "x + 1 = x\u00b2 - 1" },
        { id: "p6", target: "(x - 2)(x + 1) = 0", label: "x\u00b2 - x - 2 = 0" },
      ],
    },
    "mat-alg-word-problems": {
      title: "Word Problem Match",
      subtitle: "Drag each story to the answer it produces.",
      kind: "match",
      pairs: [
        { id: "p1", target: "20, 21 and 22", label: "Three consecutive integers sum to 63" },
        { id: "p2", target: "the son is 6 and the father is 24", label: "A father is 4 times as old as his son; in 12 years he will be twice as old" },
        { id: "p3", target: "the width is 7 cm and the length 10 cm", label: "A rectangle is 3 cm longer than it is wide with perimeter 34 cm" },
        { id: "p4", target: "a tie costs $28 and a shirt $40", label: "A shirt costs $12 more than a tie; three ties and two shirts cost $164" },
        { id: "p5", target: "a pencil costs $2 and a pen $7", label: "5 pencils and 3 pens cost $31; 2 pencils and 3 pens cost $25" },
        { id: "p6", target: "3n + 3 = 63", label: "n + (n + 1) + (n + 2) = 63" },
        { id: "p7", target: "31", label: "5 \u00d7 2 + 3 \u00d7 7" },
      ],
    },
    "mat-alg-variation": {
      title: "Variation Sorter",
      subtitle: "Sort each statement, equation or graph description into the kind of variation it is.",
      kind: "sort",
      categories: [
        { id: "c1", label: "Direct variation" },
        { id: "c2", label: "Inverse variation" },
        { id: "c3", label: "Joint variation" },
        { id: "c4", label: "Partial variation" },
      ],
      items: [
        { id: "i1", label: "y = kx", category: "c1" },
        { id: "i2", label: "y = k/x", category: "c2" },
        { id: "i3", label: "z = kxy", category: "c3" },
        { id: "i4", label: "y = kx + c", category: "c4" },
        { id: "i5", label: "a straight line through the origin", category: "c1" },
        { id: "i6", label: "a curve that never touches either axis", category: "c2" },
        { id: "i7", label: "z = 4xy", category: "c3" },
        { id: "i8", label: "y = 3x + 5", category: "c4" },
      ],
    },
    "mat-rel-linear-programming": {
      title: "Corner Point Match",
      subtitle: "Drag each corner of the feasible region to the value of P = 3x + 2y it gives.",
      kind: "match",
      pairs: [
        { id: "p1", target: "P = 0", label: "(0, 0)" },
        { id: "p2", target: "P = 12", label: "(4, 0)" },
        { id: "p3", target: "P = 6", label: "(0, 3)" },
        { id: "p4", target: "P = 10", label: "(2, 2)" },
      ],
    },
    "mat-rel-non-linear-functions": {
      title: "Non-Linear Graph Sorter",
      subtitle: "Sort each equation, description or graph reading into the family it belongs to.",
      kind: "sort",
      categories: [
        { id: "c1", label: "Reciprocal graph" },
        { id: "c2", label: "Exponential graph" },
        { id: "c3", label: "Cubic graph" },
        { id: "c4", label: "Travel graph" },
      ],
      items: [
        { id: "i1", label: "y = 1/x", category: "c1" },
        { id: "i2", label: "two branches that never touch either axis", category: "c1" },
        { id: "i3", label: "y = 2\u02e3", category: "c2" },
        { id: "i4", label: "multiplied by the same factor at every step", category: "c2" },
        { id: "i5", label: "y = x\u00b3", category: "c3" },
        { id: "i6", label: "up to three roots", category: "c3" },
        { id: "i7", label: "the gradient is the speed", category: "c4" },
        { id: "i8", label: "the area under it is the distance travelled", category: "c4" },
      ],
    },
    "mat-geo-geometric-drawing-and-constructions": {
      title: "Construction Match",
      subtitle: "Drag each construction to the result its equal-radius arcs produce.",
      kind: "match",
      pairs: [
        { id: "p1", target: "every point is the same distance from A and from B", label: "perpendicular bisector of AB" },
        { id: "p2", target: "two equal angles at the vertex", label: "bisector of an angle" },
        { id: "p3", target: "the shortest distance from the point to the line", label: "perpendicular from a point to a line" },
        { id: "p4", target: "an equilateral triangle on the same radius", label: "constructing 60\u00b0" },
        { id: "p5", target: "the same arc drawn from the new vertex", label: "copying an angle" },
      ],
    },
    "mat-geo-symmetry": {
      title: "Symmetry Sorter",
      subtitle: "Sort each plane figure into the symmetry it has.",
      kind: "sort",
      categories: [
        { id: "c1", label: "Both line and rotational symmetry" },
        { id: "c2", label: "Line symmetry only" },
        { id: "c3", label: "Rotational symmetry only" },
        { id: "c4", label: "No symmetry" },
      ],
      items: [
        { id: "i1", label: "square", category: "c1" },
        { id: "i2", label: "rectangle", category: "c1" },
        { id: "i3", label: "equilateral triangle", category: "c1" },
        { id: "i4", label: "regular pentagon", category: "c1" },
        { id: "i5", label: "isosceles triangle", category: "c2" },
        { id: "i6", label: "kite", category: "c2" },
        { id: "i7", label: "parallelogram", category: "c3" },
        { id: "i8", label: "scalene triangle", category: "c4" },
      ],
    },
    "mat-geo-sine-and-cosine-rules": {
      title: "Rule and Answer Match",
      subtitle: "Drag each triangle description to the value the correct rule gives.",
      kind: "match",
      pairs: [
        { id: "p1", target: "b = 11.28 cm", label: "A = 40\u00b0, B = 65\u00b0, a = 8 cm" },
        { id: "p2", target: "c = 7.00 cm", label: "a = 7 cm, b = 9 cm, C = 50\u00b0" },
        { id: "p3", target: "A = 38.2\u00b0", label: "a = 5 cm, b = 8 cm, c = 7 cm" },
        { id: "p4", target: "use the Cosine Rule", label: "two sides and the angle between them" },
        { id: "p5", target: "use the Sine Rule", label: "two angles and one opposite side" },
      ],
    },
    "mat-geo-bearings": {
      title: "Bearing Match",
      subtitle: "Drag each direction or back bearing to its three-figure bearing.",
      kind: "match",
      pairs: [
        { id: "p1", target: "000\u00b0", label: "north" },
        { id: "p2", target: "090\u00b0", label: "east" },
        { id: "p3", target: "180\u00b0", label: "south" },
        { id: "p4", target: "270\u00b0", label: "west" },
        { id: "p5", target: "250\u00b0", label: "the back bearing of 070\u00b0" },
        { id: "p6", target: "310\u00b0", label: "the back bearing of 130\u00b0" },
      ],
    },
    "mat-vm-vector-geometry-and-applications": {
      title: "Vector Geometry Match",
      subtitle: "Drag each vector calculation to the conclusion it proves.",
      kind: "match",
      pairs: [
        { id: "p1", target: "P, Q and R are collinear", label: "PQ = (3, 2) and QR = (6, 4)" },
        { id: "p2", target: "ABCD is a parallelogram", label: "AB = (3, 0) and DC = (3, 0)" },
        { id: "p3", target: "(5, 5)", label: "the midpoint of A(2, 3) and B(8, 7)" },
        { id: "p4", target: "AB is parallel to CD", label: "AB = (4, 6) and CD = (2, 3)" },
        { id: "p5", target: "OM = \u00bd(OA + OB)", label: "M is the midpoint of AB" },
      ],
    },
    "mat-vm-matrix-transformations-and-applications": {
      title: "Matrix Transformation Match",
      subtitle: "Drag each matrix or determinant to what it does.",
      kind: "match",
      pairs: [
        { id: "p1", target: "rotation through 90\u00b0 anticlockwise", label: "[0 \u22121; 1 0]" },
        { id: "p2", target: "reflection in the y-axis", label: "[\u22121 0; 0 1]" },
        { id: "p3", target: "enlargement with scale factor k", label: "[k 0; 0 k]" },
        { id: "p4", target: "det M = 5", label: "[2 1; 3 4]" },
        { id: "p5", target: "the matrix is singular and has no inverse", label: "a determinant of 0" },
        { id: "p6", target: "an image of area 15", label: "an object of area 3 under M = [2 1; 3 4]" },
      ],
    },
  },
  "english-a": {
    // One lab per lesson, keyed by lesson id. Every English A lesson resolves its
    // own set here, so the experiment-type library in DragDropLabel (englishSets)
    // is no longer what a lesson Play tab renders — it stays for the subject-page
    // tab, which passes no lessonId (asserted by tools/check-english-a-gap-labs.mjs
    // §1 the count derived from modules.json, §3 no lesson falls through).
    // A set exercises what its own lesson's body teaches; where the lesson's
    // experiment.description promised a mechanism no lab renders (a dropdown, a
    // cloze, a highlight, a diagram), the description was rewritten to describe
    // the set that does render.
    "literal-meaning": {
      title: "Stated or Inferred?",
      subtitle: "A boy walks to the shop in the rain. Sort each line by whether the passage says it outright or the reader has to infer it.",
      kind: "sort",
      categories: [
        { id: "stated", label: "Says it outright" },
        { id: "inferred", label: "The reader has to infer it" },
      ],
      items: [
        { id: "i1", label: "John walked to the shop at three o'clock", category: "stated" },
        { id: "i2", label: "John's shoulders were slumped", category: "stated" },
        { id: "i3", label: "The rain fell harder as he walked", category: "stated" },
        { id: "i4", label: "John is unhappy", category: "inferred" },
        { id: "i5", label: "John regrets going out in the rain", category: "inferred" },
        { id: "i6", label: "The writer wants the reader to feel sorry for John", category: "inferred" },
      ],
    },
    "figurative-language": {
      title: "Figure of Speech Match",
      subtitle: "Drag each literary device onto the poem snippet that uses it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "her laughter rang like a bell across the yard", label: "Simile" },
        { id: "p2", target: "night is a thief that steals the day", label: "Metaphor" },
        { id: "p3", target: "the wind whispered through the shutters", label: "Personification" },
        { id: "p4", target: "I have told you a million times", label: "Hyperbole" },
        { id: "p5", target: "the gate went clang in the dark", label: "Onomatopoeia" },
        { id: "p6", target: "slow silver sails slid past the shore", label: "Alliteration" },
      ],
    },
    "visual-text-literacy": {
      title: "Read the Chart",
      subtitle: "Road deaths in one parish: 2019 – 34, 2020 – 41, 2021 – 38, 2022 – 29, 2023 – 24. Sort each statement by the reading job it does.",
      kind: "sort",
      categories: [
        { id: "states", label: "What the chart states" },
        { id: "implies", label: "What the data implies" },
        { id: "evaluates", label: "How effective the chart is as evidence" },
      ],
      items: [
        { id: "i1", label: "34 people died on the parish roads in 2019", category: "states" },
        { id: "i2", label: "2020 was the worst of the five years", category: "states" },
        { id: "i3", label: "Deaths have fallen every year since 2020", category: "implies" },
        { id: "i4", label: "The fall may follow the road-safety campaign that began in 2021", category: "implies" },
        { id: "i5", label: "The chart is drawn to support the campaign's claim", category: "evaluates" },
        { id: "i6", label: "The chart does not say how many of the dead were drivers", category: "evaluates" },
      ],
    },
    "expository-and-poetic-comprehension": {
      title: "Claim, Evidence, Speaker, Stage or Effect",
      subtitle: "One expository extract, one poem and one printed scene. Sort each line by the reading job it does.",
      kind: "sort",
      categories: [
        { id: "claim", label: "Expository: the writer's claim" },
        { id: "evidence", label: "Expository: the evidence" },
        { id: "poemform", label: "Poem: the speaker or the form" },
        { id: "poemdevice", label: "Poem: a device and its effect" },
        { id: "drama", label: "Scene: a stage direction, or where the conflict sits" },
      ],
      items: [
        { id: "i1", label: "The parish must stop dumping waste in the river", category: "claim" },
        { id: "i2", label: "Water samples taken in March showed contamination above the limit", category: "evidence" },
        { id: "i3", label: "The speaker is a fisherman talking to his son", category: "poemform" },
        { id: "i4", label: "The same line closes every stanza", category: "poemform" },
        { id: "i5", label: "'the sea gnawed the shore' makes the water sound hungry", category: "poemdevice" },
        { id: "i6", label: "'the wind whispered' gives the wind a voice", category: "poemdevice" },
        { id: "i7", label: "The stage direction says she turns away before she answers", category: "drama" },
        { id: "i8", label: "The scene turns on the brother wanting the land and the sister refusing to sell", category: "drama" },
      ],
    },
    "fact-and-opinion": {
      title: "Fact, Judgement, Expert, Nobody or Bias",
      subtitle: "One passage on the parish water supply, one line at a time. Sort each line by what it does - and find the lines that show what the whole passage is doing.",
      kind: "sort",
      categories: [
        { id: "fact", label: "States something that can be checked" },
        { id: "opinion", label: "Asserts a judgement" },
        { id: "expert", label: "Expert opinion: a source you can check" },
        { id: "nobody", label: "Names nobody: a source you cannot check" },
        { id: "bias", label: "Bias: what the whole passage is doing" },
      ],
      items: [
        { id: "i1", label: "The mains were laid in the 1970s", category: "fact" },
        { id: "i2", label: "Water samples taken in March showed contamination above the limit", category: "fact" },
        { id: "i3", label: "The council's handling of the water supply has been shameful", category: "opinion" },
        { id: "i4", label: "The eastern villages deserve better than burst pipes every dry season", category: "opinion" },
        { id: "i5", label: "As a plumber of thirty years I have seen these pipes fail", category: "expert" },
        { id: "i6", label: "Many people say the water tastes of chlorine", category: "nobody" },
        { id: "i7", label: "The passage lists every burst pipe in the eastern villages and never mentions the new tank", category: "bias" },
        { id: "i8", label: "The passage opens on the worst week of the dry season and closes on a promise", category: "bias" },
      ],
    },
    "comparing-two-texts": {
      title: "Two Passages, One Theme",
      subtitle: "Passage A: 'Record rainfall met drains that had been blocked for years. The council received three warnings and ignored them.' Passage B: 'Record rainfall overwhelmed drains that residents had blocked with rubbish.' Sort each statement by where it appears.",
      kind: "sort",
      categories: [
        { id: "both", label: "Both passages say it" },
        { id: "a", label: "Only passage A says it" },
        { id: "b", label: "Only passage B says it" },
        { id: "neither", label: "Neither passage says it" },
      ],
      items: [
        { id: "i1", label: "Record rainfall fell", category: "both" },
        { id: "i2", label: "The drains were blocked", category: "both" },
        { id: "i3", label: "The drains had been blocked for years", category: "a" },
        { id: "i4", label: "The council received three warnings", category: "a" },
        { id: "i5", label: "The council ignored the warnings", category: "a" },
        { id: "i6", label: "Residents blocked the drains with rubbish", category: "b" },
        { id: "i7", label: "The flood damaged the school", category: "neither" },
        { id: "i8", label: "New drains are now being built", category: "neither" },
      ],
    },
    "writer-purpose-and-audience": {
      title: "Purpose and Audience",
      subtitle: "One parish leaflet on the water supply. Sort each line into what the leaflet is written to do, and into the clues that tell you who it was written for.",
      kind: "sort",
      categories: [
        { id: "inform", label: "Written to inform or explain" },
        { id: "persuade", label: "Written to persuade or warn" },
        { id: "explained", label: "Audience clue: the leaflet stops to explain it" },
        { id: "assumed", label: "Audience clue: the leaflet assumes you know it" },
      ],
      items: [
        { id: "i1", label: "The parish adds chlorine to the supply to kill bacteria", category: "inform" },
        { id: "i2", label: "Boil all water before drinking until further notice", category: "persuade" },
        { id: "i3", label: "Householders must report a leak to the parish office", category: "persuade" },
        { id: "i4", label: "Chlorination is explained in a full sentence", category: "explained" },
        { id: "i5", label: "The water rate is named and the way it is calculated is set out", category: "explained" },
        { id: "i6", label: "The leaflet explains how to read the meter", category: "explained" },
        { id: "i7", label: "'Turbidity' is used with no explanation", category: "assumed" },
        { id: "i8", label: "The leaflet never says what a standpipe is", category: "assumed" },
      ],
    },
    "passage-structure": {
      title: "What Is This Paragraph Doing?",
      subtitle: "One argument about the parish water rate, paragraph by paragraph. Sort each paragraph by the job it does.",
      kind: "sort",
      categories: [
        { id: "opening", label: "Opening: sets out the question or the claim" },
        { id: "development", label: "Development: evidence, example or cause" },
        { id: "turn", label: "The turn: concedes a point or answers an objection" },
        { id: "close", label: "Close: restates, recommends or looks forward" },
      ],
      items: [
        { id: "i1", label: "The first paragraph states that the parish now pays more for water than it did ten years ago", category: "opening" },
        { id: "i2", label: "The first paragraph ends by asking whether the rise can be justified", category: "opening" },
        { id: "i3", label: "The second paragraph gives the council's figures for the last five years", category: "development" },
        { id: "i4", label: "The third paragraph explains why the cost of pumping rose", category: "development" },
        { id: "i5", label: "The fourth paragraph begins 'However, the council has known about the pipes since 2019'", category: "turn" },
        { id: "i6", label: "The fourth paragraph concedes that the council inherited an old system", category: "turn" },
        { id: "i7", label: "The last paragraph calls for the rate to be reviewed", category: "close" },
        { id: "i8", label: "The last paragraph returns to the question the opening asked", category: "close" },
      ],
    },
    "identifying-main-points": {
      title: "Main Point or Detail?",
      subtitle: "A paragraph on why the parish's water fails each dry season. Sort each line by what a summary does with it.",
      kind: "sort",
      categories: [
        { id: "main", label: "The paragraph's main point" },
        { id: "detail", label: "A detail that supports it" },
        { id: "cut", label: "An example, statistic or flourish to leave out" },
      ],
      items: [
        { id: "i1", label: "The parish's water supply fails every dry season", category: "main" },
        { id: "i2", label: "The mains were laid in the 1970s", category: "detail" },
        { id: "i3", label: "The reservoir sits below the level of the highest houses", category: "detail" },
        { id: "i4", label: "Water has to be pumped uphill to reach those houses", category: "detail" },
        { id: "i5", label: "For example, in 2019 the eastern villages went six weeks without water", category: "cut" },
        { id: "i6", label: "The council's handling of the matter has been shameful", category: "cut" },
      ],
    },
    "drafting-summary": {
      title: "Connective Jobs",
      subtitle: "Drag each connective onto the job it does in a summary.",
      kind: "match",
      pairs: [
        { id: "p1", target: "marks a contrast with the point just made", label: "however" },
        { id: "p2", target: "adds another point in the same direction", label: "furthermore" },
        { id: "p3", target: "shows that the next point is a result", label: "consequently" },
        { id: "p4", target: "concedes a point before the main one", label: "although" },
        { id: "p5", target: "marks the last point in the passage", label: "finally" },
        { id: "p6", target: "shows that two points are alike", label: "similarly" },
      ],
    },
    "condensing-and-paraphrasing": {
      title: "Cut and Keep",
      subtitle: "Match each padded sentence from one passage to the condensed version that keeps its point.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Eastern villages lose their water every dry season", label: "Every dry season, and this has been true for as long as most residents can remember, the pipes that carry water to the eastern villages run dry" },
        { id: "p2", target: "The mains date from the 1970s and have never been replaced", label: "The parish engineer, a man who has held the post for eleven years, told the council that the mains were laid in the 1970s and have never been replaced" },
        { id: "p3", target: "Residents complain that the morning water tastes, looks and smells bad", label: "Residents have complained about the taste, the colour and the smell of the water that comes out of the taps in the mornings" },
        { id: "p4", target: "Water must be pumped uphill to reach the highest houses", label: "Because the reservoir sits below the level of the highest houses, water has to be pumped uphill before it can reach them" },
        { id: "p5", target: "The council promises new works before the next dry season", label: "The council has promised a new tank, a new pumping station and a programme of pipe replacement, all of which it says will be finished before the next dry season" },
        { id: "p6", target: "Many households now store rainwater", label: "Many householders, especially those with young children and elderly relatives, have begun to store rainwater in drums behind their homes" },
      ],
    },
    "summary-structure-and-cohesion": {
      title: "The Shape of a Summary",
      subtitle: "Sort each line of a draft summary by the job it does in the answer.",
      kind: "sort",
      categories: [
        { id: "opening", label: "The opening sentence" },
        { id: "point", label: "A point, in the passage's order" },
        { id: "connective", label: "A connective that carries the reader" },
        { id: "cut", label: "An example or opinion that must be cut" },
      ],
      items: [
        { id: "i1", label: "The article gives three reasons why the water fails each dry season", category: "opening" },
        { id: "i2", label: "The mains were laid in the 1970s and have never been replaced", category: "point" },
        { id: "i3", label: "The council has promised new works before the next dry season", category: "point" },
        { id: "i4", label: "As a result", category: "connective" },
        { id: "i5", label: "In addition", category: "connective" },
        { id: "i6", label: "The bakery on King Street shut after eight months", category: "cut" },
        { id: "i7", label: "The council's plan is clearly a good one", category: "cut" },
        { id: "i8", label: "For example, in 2019 the eastern villages went without water for six weeks", category: "cut" },
      ],
    },
    "expository-writing": {
      title: "Which Expository Pattern?",
      subtitle: "Sort each opening sentence into the expository pattern it uses.",
      kind: "sort",
      categories: [
        { id: "definition", label: "Definition: what a term means" },
        { id: "classification", label: "Classification: which group it belongs to" },
        { id: "process", label: "Process: the steps in order" },
        { id: "cause", label: "Cause and effect: why it happens" },
        { id: "compare", label: "Compare and contrast: two things side by side" },
      ],
      items: [
        { id: "i1", label: "A budget is a plan that sets how much will be spent and on what", category: "definition" },
        { id: "i2", label: "Corrosion is the slow eating away of metal by air and water", category: "definition" },
        { id: "i3", label: "Transport in the parish falls into three kinds: road, rail and sea", category: "classification" },
        { id: "i4", label: "The cocoa is fermented for six days, then dried, then roasted", category: "process" },
        { id: "i5", label: "Next the water is filtered and then pumped to the storage tank", category: "process" },
        { id: "i6", label: "Bare hillsides lose their soil, so the gullies widen every rainy season", category: "cause" },
        { id: "i7", label: "Because the market road floods, traders from the east arrive late", category: "cause" },
        { id: "i8", label: "Both the bicycle and the bus are cheap, but only the bus carries goods", category: "compare" },
      ],
    },
    "argument-structure": {
      title: "PEEL: Which Part?",
      subtitle: "Two body paragraphs, one sentence at a time. Sort each sentence into the PEEL part it does.",
      kind: "sort",
      categories: [
        { id: "point", label: "Point: the claim the paragraph makes" },
        { id: "evidence", label: "Evidence: the proof" },
        { id: "explanation", label: "Explanation: what the evidence shows" },
        { id: "link", label: "Link: back to the thesis or on to the next point" },
      ],
      items: [
        { id: "i1", label: "The council should fund the school bus", category: "point" },
        { id: "i2", label: "Forty students walk three miles to school each morning", category: "evidence" },
        { id: "i3", label: "Those students reach class tired and miss the first lesson", category: "explanation" },
        { id: "i4", label: "A funded bus would therefore protect the school day", category: "link" },
        { id: "i5", label: "The school day should start an hour later", category: "point" },
        { id: "i6", label: "Attendance in the first period falls to sixty per cent", category: "evidence" },
        { id: "i7", label: "Students who are still half asleep cannot take in a new topic", category: "explanation" },
        { id: "i8", label: "A later start would put those students back in the classroom", category: "link" },
      ],
    },
    "persuasive-techniques": {
      title: "Device and Appeal",
      subtitle: "Drag each device onto the line that uses it and the appeal that line works through.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Logos — 'Nine out of ten residents want the road repaired'", label: "Statistic" },
        { id: "p2", target: "Logos — 'The pipe is older than the houses it serves, and pipes that old fail'", label: "Reasoned steps" },
        { id: "p3", target: "Pathos — 'Last year a fisherman lost his boat in the storm'", label: "Anecdote" },
        { id: "p4", target: "Pathos — 'Do we really want our children breathing this air?'", label: "Rhetorical question" },
        { id: "p5", target: "Ethos — 'As a nurse of twenty years, I have seen what this does to children'", label: "Expert testimony" },
        { id: "p6", target: "Ethos — 'We have heard both sides and we are willing to compromise'", label: "Fair hearing" },
      ],
    },
    "plot-structure": {
      title: "Where in the Story?",
      subtitle: "One story, told out of order. Sort each event into the stage of the plot it belongs to.",
      kind: "sort",
      categories: [
        { id: "exposition", label: "Exposition: the situation is set out" },
        { id: "rising", label: "Rising action: tension builds" },
        { id: "climax", label: "Climax: the turning point" },
        { id: "falling", label: "Falling action: the consequences unfold" },
        { id: "resolution", label: "Resolution: the conflict is settled" },
      ],
      items: [
        { id: "i1", label: "The story opens in the harbour at dawn while a fisherman mends his nets", category: "exposition" },
        { id: "i2", label: "Neighbours warn him that boats have gone missing from the bay", category: "rising" },
        { id: "i3", label: "The wind rises and his boat is still not back at its mooring", category: "rising" },
        { id: "i4", label: "He finds the mooring rope cut and the boat gone", category: "climax" },
        { id: "i5", label: "He reports the theft and the village organises a search", category: "falling" },
        { id: "i6", label: "The search party finds the boat drifting offshore, undamaged", category: "falling" },
        { id: "i7", label: "The thief is caught and the fisherman takes his boat out again", category: "resolution" },
      ],
    },
    "narrative-writing": {
      title: "Narrative Craft",
      subtitle: "Sort each note on a draft story into the narrative rule the note says it has broken.",
      kind: "sort",
      categories: [
        { id: "open", label: "Open in the action" },
        { id: "pov", label: "Hold one point of view" },
        { id: "dialogue", label: "New speaker, new paragraph" },
        { id: "pace", label: "Spend the words on the moment that matters" },
        { id: "end", label: "Close on a resolved ending" },
      ],
      items: [
        { id: "i1", label: "The first paragraph explains that it was a Tuesday in March before anything happens", category: "open" },
        { id: "i2", label: "The story begins with the character waking, dressing and eating breakfast", category: "open" },
        { id: "i3", label: "The narration says 'I' in the first paragraph and 'he' in the second", category: "pov" },
        { id: "i4", label: "The narrator reports a conversation held in another room, out of sight", category: "pov" },
        { id: "i5", label: "Two different speakers have their lines in the same paragraph", category: "dialogue" },
        { id: "i6", label: "The speech marks close after the reporting clause instead of before it", category: "dialogue" },
        { id: "i7", label: "Three pages describe the journey to the place where the story happens", category: "pace" },
        { id: "i8", label: "The last paragraph adds one more incident after the moment that matters", category: "end" },
      ],
    },
    "descriptive-writing": {
      title: "Building a Description",
      subtitle: "A description of a market at dusk, one line at a time. Sort each line by the job it does.",
      kind: "sort",
      categories: [
        { id: "open", label: "Opens with the strongest image" },
        { id: "sense", label: "Builds the scene with a second sense" },
        { id: "close", label: "Closes by returning to the impression" },
        { id: "tell", label: "Cut it: it tells instead of showing" },
      ],
      items: [
        { id: "i1", label: "A vendor shouted prices over the crowd while a woman balanced three bags of oranges on her head", category: "open" },
        { id: "i2", label: "Pepper and thyme hit the back of the throat", category: "sense" },
        { id: "i3", label: "A calypso drifted from a rum shop at the corner", category: "sense" },
        { id: "i4", label: "The market was still loud when the last stall folded its table", category: "close" },
        { id: "i5", label: "The market was busy", category: "tell" },
        { id: "i6", label: "The food smelled nice", category: "tell" },
      ],
    },
    "subject-verb-agreement": {
      title: "Which Verb Fits?",
      subtitle: "Each sentence is missing its verb. Sort it by whether the verb must be singular or plural.",
      kind: "sort",
      categories: [
        { id: "singular", label: "Takes a singular verb" },
        { id: "plural", label: "Takes a plural verb" },
      ],
      items: [
        { id: "i1", label: "The team ___ ready to leave", category: "singular" },
        { id: "i2", label: "Everyone ___ welcome at the meeting", category: "singular" },
        { id: "i3", label: "John and Mary ___ here", category: "plural" },
        { id: "i4", label: "Neither John nor Mary ___ here", category: "singular" },
        { id: "i5", label: "The teacher, along with her students, ___ attending", category: "singular" },
        { id: "i6", label: "The boys ___ every morning", category: "plural" },
      ],
    },
    "punctuation-mastery": {
      title: "Which Mark, and Why",
      subtitle: "Drag each gapped sentence onto the mark it needs and the reason it needs it.",
      kind: "match",
      pairs: [
        { id: "p1", target: "a semicolon: two related independent clauses joined without a conjunction", label: "She studied hard ___ she passed the exam" },
        { id: "p2", target: "a semicolon: two clauses that balance each other", label: "The road was flooded ___ the bus turned back" },
        { id: "p3", target: "a colon: it introduces the explanation", label: "There is only one thing to pack ___ your boots" },
        { id: "p4", target: "a colon: it introduces a list", label: "The stall sold three things ___ mangoes, thyme and pepper" },
        { id: "p5", target: "a comma: it sets off an introductory word", label: "However ___ the bus was late" },
        { id: "p6", target: "commas: they separate items in a list", label: "She bought bread ___ cheese and tomatoes" },
      ],
    },
    "syntax-and-sentence-structure": {
      title: "Sentence Types",
      subtitle: "Sort each sentence as simple, compound or complex.",
      kind: "sort",
      categories: [
        { id: "simple", label: "One independent clause" },
        { id: "compound", label: "Two independent clauses joined" },
        { id: "complex", label: "An independent clause plus a dependent one" },
      ],
      items: [
        { id: "i1", label: "The choir rehearses on Thursdays", category: "simple" },
        { id: "i2", label: "The vendor sold ripe mangoes", category: "simple" },
        { id: "i3", label: "The vendor sold mangoes, so the stall emptied by noon", category: "compound" },
        { id: "i4", label: "She studies every evening and reviews her notes", category: "compound" },
        { id: "i5", label: "Because the rain fell heavily, the stall closed early", category: "complex" },
        { id: "i6", label: "Although the bus was late, we reached school on time", category: "complex" },
      ],
    },
    "language-use-and-context": {
      title: "Language Use",
      subtitle: "Match each language-use term to the choice it describes.",
      kind: "match",
      pairs: [
        { id: "p1", target: "How formal the wording must sound for this reader and occasion", label: "Register" },
        { id: "p2", target: "Standard wording with no contractions and no slang", label: "Formal language" },
        { id: "p3", target: "Everyday conversational wording, such as 'she gone home'", label: "Colloquial" },
        { id: "p4", target: "Very informal words shared by one group and one year", label: "Slang" },
        { id: "p5", target: "Specialised vocabulary only one trade or subject uses", label: "Jargon" },
        { id: "p6", target: "The grammar and spelling an examiner marks as correct", label: "Standard English" },
      ],
    },
    "synonyms-antonyms": {
      title: "Keeps or Reverses?",
      subtitle: "Each line swaps one word in a sentence. Sort the swap by whether the meaning survives.",
      kind: "sort",
      categories: [
        { id: "synonym", label: "Keeps the meaning: a synonym" },
        { id: "antonym", label: "Reverses the meaning: an antonym" },
      ],
      items: [
        { id: "i1", label: "'The man was terrified.' swapped for 'The man was very frightened.'", category: "synonym" },
        { id: "i2", label: "'The room was tidy.' swapped for 'The room was messy.'", category: "antonym" },
        { id: "i3", label: "'The bus was late.' swapped for 'The bus was delayed.'", category: "synonym" },
        { id: "i4", label: "'The path was narrow.' swapped for 'The path was wide.'", category: "antonym" },
        { id: "i5", label: "'The exam was difficult.' swapped for 'The exam was hard.'", category: "synonym" },
        { id: "i6", label: "'The shop was open.' swapped for 'The shop was closed.'", category: "antonym" },
      ],
    },
    "diction-context": {
      title: "Positive, Negative or Neutral?",
      subtitle: "The same thing, called three different things. Sort each word by the connotation it carries.",
      kind: "sort",
      categories: [
        { id: "positive", label: "Positive connotation" },
        { id: "negative", label: "Negative connotation" },
        { id: "neutral", label: "Neutral connotation" },
      ],
      items: [
        { id: "i1", label: "They called the house a cottage", category: "positive" },
        { id: "i2", label: "They called the house a home", category: "neutral" },
        { id: "i3", label: "They called the house a shack", category: "negative" },
        { id: "i4", label: "They described him as slim", category: "positive" },
        { id: "i5", label: "They described him as thin", category: "neutral" },
        { id: "i6", label: "They described him as scrawny", category: "negative" },
      ],
    },
    "functional-writing": {
      title: "PARF Planner",
      subtitle: "Sort each part of a Section B task by the decision it forces.",
      kind: "sort",
      categories: [
        { id: "purpose", label: "What the piece must achieve" },
        { id: "audience", label: "Who will read it" },
        { id: "register", label: "How formal it must sound" },
        { id: "form", label: "Which text type it must be" },
      ],
      items: [
        { id: "i1", label: "To persuade the council to repair the road", category: "purpose" },
        { id: "i2", label: "To explain a decision to parents", category: "purpose" },
        { id: "i3", label: "The manager of the hotel", category: "audience" },
        { id: "i4", label: "Readers of the school magazine", category: "audience" },
        { id: "i5", label: "Formal and impersonal", category: "register" },
        { id: "i6", label: "Semi-formal but polite", category: "register" },
        { id: "i7", label: "A letter of complaint", category: "form" },
        { id: "i8", label: "A report with headings", category: "form" },
      ],
    },
    "functional-text-formats": {
      title: "Which Form Is It?",
      subtitle: "Sort each feature into the Section B text type it belongs to.",
      kind: "sort",
      categories: [
        { id: "letter", label: "Letters and emails" },
        { id: "report", label: "Reports" },
        { id: "notice", label: "Notices" },
        { id: "article", label: "Articles" },
      ],
      items: [
        { id: "i1", label: "Dear Sir or Madam", category: "letter" },
        { id: "i2", label: "Yours faithfully", category: "letter" },
        { id: "i3", label: "To / From / Date / Subject headings", category: "report" },
        { id: "i4", label: "Recommendations, signed off", category: "report" },
        { id: "i5", label: "Heading, issuing body and date", category: "notice" },
        { id: "i6", label: "Short lines with a contact for replies", category: "notice" },
        { id: "i7", label: "Headline and byline", category: "article" },
        { id: "i8", label: "Lively first-person opening", category: "article" },
      ],
    },
    "text-structures": {
      title: "Pattern Spotter",
      subtitle: "Three short passages, one line at a time. Sort each line by the text structure its own passage is built on.",
      kind: "sort",
      categories: [
        { id: "cause", label: "Cause and effect" },
        { id: "compare", label: "Compare and contrast" },
        { id: "solution", label: "Problem and solution" },
      ],
      items: [
        { id: "i1", label: "The cocoa is left too long in the sun, so the beans crack in the drying shed", category: "cause" },
        { id: "i2", label: "The school bus leaves at six, so pupils from the hillside reach class on time", category: "cause" },
        { id: "i3", label: "Both routes reach town in the same time, but only the bus carries goods", category: "compare" },
        { id: "i4", label: "The bicycle costs less to run, whereas the bus carries forty passengers", category: "compare" },
        { id: "i5", label: "The difficulty is that nine hundred pupils share one tap", category: "solution" },
        { id: "i6", label: "The board should sink a second well before the next dry season", category: "solution" },
      ],
    },
    "judging-sources": {
      title: "Source Check",
      subtitle: "Six notes on the sources behind one school project. Sort each note by the test it passes or fails.",
      kind: "sort",
      categories: [
        { id: "credibility", label: "Credibility: who is behind it" },
        { id: "currency", label: "Currency: when it was written" },
        { id: "relevance", label: "Relevance: whether it is about this question" },
      ],
      items: [
        { id: "i1", label: "The page names its author and the clinic she works for", category: "credibility" },
        { id: "i2", label: "The article is signed 'Staff Reporter' and gives no other name", category: "credibility" },
        { id: "i3", label: "The figures were collected before the new pipe was laid", category: "currency" },
        { id: "i4", label: "The page was last updated two months before the flood it describes", category: "currency" },
        { id: "i5", label: "The report is about another parish's water supply", category: "relevance" },
        { id: "i6", label: "The guidance is written for schools in another country", category: "relevance" },
      ],
    },
    "listening-salient-points": {
      title: "Salient, Support or Not in the Speech",
      subtitle: "The district-meeting speech is printed in this lesson. Sort each line by what it does in the speech's argument.",
      kind: "sort",
      categories: [
        { id: "salient", label: "A salient point: the argument rests on it" },
        { id: "support", label: "A supporting detail: it illustrates a point" },
        { id: "absent", label: "Not in the speech at all" },
      ],
      items: [
        { id: "i1", label: "The standpipe has been dry for fourteen months", category: "salient" },
        { id: "i2", label: "The council has been told twice", category: "salient" },
        { id: "i3", label: "The speaker wants a written date for replacing the main", category: "salient" },
        { id: "i4", label: "The pipe is older than the road and the school", category: "support" },
        { id: "i5", label: "The water truck has kept the district going", category: "support" },
        { id: "i6", label: "A neighbour carries two buckets up the hill every morning", category: "support" },
        { id: "i7", label: "The council has promised to replace the main by Christmas", category: "absent" },
        { id: "i8", label: "The district wants the water truck withdrawn", category: "absent" },
      ],
    },
    "note-taking-from-transcripts": {
      title: "Notes or Not",
      subtitle: "A student's notes on the market conversation printed in this lesson. Sort each line by the job it does on the page.",
      kind: "sort",
      categories: [
        { id: "heading", label: "A heading" },
        { id: "detail", label: "A detail that sits under a heading" },
        { id: "question", label: "A question still to ask" },
        { id: "transcript", label: "Belongs in the transcript, not in the notes" },
      ],
      items: [
        { id: "i1", label: "UNDER THE ARCADE", category: "heading" },
        { id: "i2", label: "ICE", category: "heading" },
        { id: "i3", label: "one truck at four in the morning, four now, any time", category: "detail" },
        { id: "i4", label: "customers come earlier since the buses changed, never counted", category: "detail" },
        { id: "i5", label: "check the arcade's date against the parish record", category: "question" },
        { id: "i6", label: "how many vendors sell here now?", category: "question" },
        { id: "i7", label: "Good morning. I am doing a project on how the market has changed.", category: "transcript" },
        { id: "i8", label: "Ask away. I have been on this spot since before the arcade was built.", category: "transcript" },
      ],
    },
    "tone-register-and-pausing": {
      title: "Mark the Pause",
      subtitle: "Lines from the broadcast item printed in this lesson. Sort each line by what its mark in the transcript shows.",
      kind: "sort",
      categories: [
        { id: "punctuation", label: "A pause the punctuation should show" },
        { id: "emphasis", label: "A line said slower, because it is the point" },
        { id: "register", label: "Words chosen for the traders, not for everyone" },
      ],
      items: [
        { id: "i1", label: "will close at six tomorrow morning [pause] and stay closed for four days", category: "punctuation" },
        { id: "i2", label: "the culvert under the road has failed [pause] Drivers going east", category: "punctuation" },
        { id: "i3", label: "Do not load your van tonight", category: "emphasis" },
        { id: "i4", label: "Wait until the department says the culvert is done", category: "emphasis" },
        { id: "i5", label: "listen to this part", category: "register" },
        { id: "i6", label: "is how people get hurt", category: "register" },
      ],
    },
    "planning-an-oral-presentation": {
      title: "Plan or Not",
      subtitle: "Lines from a plan for a three-to-five-minute talk on what a district lost when its market moved indoors. Sort each line by the block it belongs to.",
      kind: "sort",
      categories: [
        { id: "opening", label: "Opening: names the subject and the question" },
        { id: "development", label: "Development: a point with the evidence it stands on" },
        { id: "close", label: "Close: answers the question and says what follows" },
        { id: "notpart", label: "Does not belong in the plan at all" },
      ],
      items: [
        { id: "i1", label: "Our market moved into the arcade in 1996, and I want to say what the district lost.", category: "opening" },
        { id: "i2", label: "I am going to talk about my project, and I have done a lot of work on it.", category: "notpart" },
        { id: "i3", label: "The square was the crossroads, so everyone passed it; the arcade is behind the bus park.", category: "development" },
        { id: "i4", label: "The square had shade from the trees and no rent; the arcade has a roof and a rent.", category: "development" },
        { id: "i5", label: "Trade is steadier under the roof, but the older customers stopped coming.", category: "development" },
        { id: "i6", label: "What the district lost was the passing trade, and I would put a market day back in the square.", category: "close" },
        { id: "i7", label: "The arcade kept the market dry and took the crossroads away.", category: "close" },
        { id: "i8", label: "My talk will be five minutes long and has four parts.", category: "notpart" },
      ],
    },
    "oral-presentation-mark-scheme": {
      title: "Four Facets",
      subtitle: "Six examiner's comments on two talks. Sort each comment into the facet of the oral presentation rubric it is marking.",
      kind: "sort",
      categories: [
        { id: "articulation", label: "Articulation" },
        { id: "style", label: "Style of presentation of delivery" },
        { id: "structure", label: "Structure, Comprehensibility and development of topic" },
        { id: "language", label: "Language use and vocabulary" },
      ],
      items: [
        { id: "i1", label: "She paused before the last line, so the point landed.", category: "articulation" },
        { id: "i2", label: "The word 'steadier' was lost because the sentence ran on with no break in it.", category: "articulation" },
        { id: "i3", label: "He stood away from the paper and spoke to the room.", category: "style" },
        { id: "i4", label: "She read the whole talk with her head down.", category: "style" },
        { id: "i5", label: "The question was named in the first sentence and answered in the last.", category: "structure" },
        { id: "i6", label: "The second point was never given any evidence.", category: "structure" },
        { id: "i7", label: "The talk used 'steadier' and 'passing trade' precisely.", category: "language" },
        { id: "i8", label: "The same three words were repeated where a different one was needed.", category: "language" },
      ],
    },
  },
  // City & Guilds English - one topic-matched lab per lesson (18 sets), keyed by lesson
  // id. Every displayed string is a verbatim phrase from that lesson's own text (asserted
  // by tools/check-city-guilds-english-labs.mjs).
  "city-guilds-english": {
    "main-point-and-detail": {
      title: "Finding the Main Point & Key Detail",
      subtitle: "Drag each idea onto the reading term it describes.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Main point", label: "what the writer most wants you to take away, expressible in one sentence" },
        { id: "p2", target: "Key detail", label: "the fact, figure or example that carries the point" },
        { id: "p3", target: "Distractor detail", label: "true information that is not being asked for" },
        { id: "p4", target: "the question's own key word", label: "how much, how many, why, when, which person" },
      ],
    },
    "skimming-scanning-close-reading": {
      title: "Skimming, Scanning & Close Reading",
      subtitle: "Sort each job into the reading speed it needs.",
      kind: "sort",
      categories: [
        { id: "skim", label: "Skim" },
        { id: "scan", label: "Scan" },
        { id: "close", label: "Read closely" },
      ],
      items: [
        { id: "i1", label: "the first two minutes of a hospital appointment card", category: "skim" },
        { id: "i2", label: "the date on the card, the venue in the bulletin", category: "scan" },
        { id: "i3", label: "a school bulletin of six notices", category: "skim" },
        { id: "i4", label: "judge, compare or explain", category: "close" },
      ],
    },
    "instructions-notices-and-workplace-texts": {
      title: "Instructions, Notices & Workplace Texts",
      subtitle: "Put the three questions of an ordered action list back in order.",
      kind: "order",
      items: [
        { id: "o1", label: "what is done first", order: 1 },
        { id: "o2", label: "what must be true before a step is attempted", order: 2 },
        { id: "o3", label: "what happens if it is done out of order", order: 3 },
      ],
    },
    "vocabulary-and-meaning-in-context": {
      title: "Vocabulary & Meaning in Context",
      subtitle: "Drag each idea onto the reading tool it describes.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Context clue", label: "the words around an unknown word that narrow its meaning" },
        { id: "p2", target: "Register", label: "the level of formality a word carries in a situation" },
        { id: "p3", target: "Substitution test", label: "replacing a word to check the meaning you chose works" },
        { id: "p4", target: "the subject of the sentence, the verb it hangs from", label: "the words on either side" },
      ],
    },
    "fact-opinion-and-persuasion": {
      title: "Fact, Opinion & Persuasive Language",
      subtitle: "Sort each line into fact, opinion or persuasive device.",
      kind: "sort",
      categories: [
        { id: "fact", label: "Fact" },
        { id: "opinion", label: "Opinion" },
        { id: "device", label: "Persuasive device" },
      ],
      items: [
        { id: "i1", label: "the bus leaves at six", category: "fact" },
        { id: "i2", label: "the bus service is a disgrace", category: "opinion" },
        { id: "i3", label: "the only school that cares", category: "opinion" },
        { id: "i4", label: "while stocks last, today only", category: "device" },
      ],
    },
    "comparing-texts-and-using-evidence": {
      title: "Comparing Two Texts & Using Evidence",
      subtitle: "Drag each idea onto the comparison tool it describes.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Evidence", label: "the shortest quotation that proves the point" },
        { id: "p2", target: "Explanation", label: "the sentence that says what the evidence shows" },
        { id: "p3", target: "Comparison frame", label: "agreement, difference in emphasis, difference in purpose or audience" },
        { id: "p4", target: "what does it leave out", label: "the same few questions for each" },
      ],
    },
    "planning-and-organising-writing": {
      title: "Planning & Organising Your Writing",
      subtitle: "Put the three stages of planning back in the order this lesson teaches them.",
      kind: "order",
      items: [
        { id: "o1", label: "Turn a task into a purpose, an audience and a length", order: 1 },
        { id: "o2", label: "Choose an order for your points before you write a sentence", order: 2 },
        { id: "o3", label: "Use a one-minute plan to keep a timed piece on track", order: 3 },
      ],
    },
    "sentences-paragraphs-and-punctuation": {
      title: "Sentences, Paragraphs & Punctuation",
      subtitle: "Sort each description into the sentence or paragraph problem it names.",
      kind: "sort",
      categories: [
        { id: "boundary", label: "Sentence boundary" },
        { id: "runon", label: "Run-on" },
        { id: "topic", label: "Topic sentence" },
      ],
      items: [
        { id: "i1", label: "the full stop that separates two complete thoughts", category: "boundary" },
        { id: "i2", label: "two sentences joined with only a comma or nothing at all", category: "runon" },
        { id: "i3", label: "the first sentence that announces what the paragraph does", category: "topic" },
        { id: "i4", label: "a comma splice does the same with a polite mark that pretends to be a full stop", category: "runon" },
      ],
    },
    "spelling-grammar-and-word-choice": {
      title: "Spelling, Grammar & Word Choice",
      subtitle: "Drag each description onto the error or check it belongs to.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Agreement", label: "matching a verb with its subject and a pronoun with its noun" },
        { id: "p2", target: "Homophone", label: "words that sound alike and mean differently" },
        { id: "p3", target: "Proofreading", label: "a last pass read for errors only, not for ideas" },
      ],
    },
    "writing-to-inform-and-instruct": {
      title: "Writing to Inform & Instruct",
      subtitle: "Put a set of instructions back into an order that works.",
      kind: "order",
      items: [
        { id: "o1", label: "put the equipment out", order: 1 },
        { id: "o2", label: "heat the oil", order: 2 },
        { id: "o3", label: "add the dough when the oil shimmers", order: 3 },
        { id: "o4", label: "turn each piece once", order: 4 },
        { id: "o5", label: "drain on paper", order: 5 },
      ],
    },
    "writing-to-persuade-and-argue": {
      title: "Writing to Persuade & Argue",
      subtitle: "Sort each move into the job it does in an argument.",
      kind: "sort",
      categories: [
        { id: "claim", label: "Claim" },
        { id: "evidence", label: "Evidence" },
        { id: "reasoning", label: "Reasoning" },
        { id: "link", label: "Link" },
        { id: "concession", label: "Concession" },
      ],
      items: [
        { id: "i1", label: "where you stand", category: "claim" },
        { id: "i2", label: "a figure, an example, an experience", category: "evidence" },
        { id: "i3", label: "why that evidence supports that claim", category: "reasoning" },
        { id: "i4", label: "carries the reader into the next point", category: "link" },
        { id: "i5", label: "the cost, the inconvenience, the counter-example", category: "concession" },
      ],
    },
    "letters-emails-and-short-reports": {
      title: "Letters, Emails & Short Reports",
      subtitle: "Drag each description onto the part of the letter or report it belongs to.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Format", label: "the layout the reader expects" },
        { id: "p2", target: "Register", label: "how formal the language is, decided by the reader and the purpose" },
        { id: "p3", target: "Report structure", label: "what happened, what it means, what should happen next" },
      ],
    },
    "listening-for-information": {
      title: "Listening for Information & Instructions",
      subtitle: "Put the three listening strategies back in the order this lesson teaches them.",
      kind: "order",
      items: [
        { id: "o1", label: "understanding the purpose before the detail", order: 1 },
        { id: "o2", label: "catching names, numbers, times and order", order: 2 },
        { id: "o3", label: "asking for a repeat or a rephrase instead of guessing", order: 3 },
      ],
    },
    "speaking-clearly-and-confidently": {
      title: "Speaking Clearly & Confidently",
      subtitle: "Sort each habit of delivery into the part of delivery it describes.",
      kind: "sort",
      categories: [
        { id: "pace", label: "Pace and projection" },
        { id: "pause", label: "Pause" },
        { id: "filler", label: "Filler" },
      ],
      items: [
        { id: "i1", label: "the speed and volume that carry to the back of the room", category: "pace" },
        { id: "i2", label: "silence used as punctuation, not as a breakdown", category: "pause" },
        { id: "i3", label: "repeated sounds or words that fill the space where a pause belongs", category: "filler" },
        { id: "i4", label: "aim your voice at the back of the room rather than the paper in front of you", category: "pace" },
      ],
    },
    "asking-and-answering-questions": {
      title: "Asking & Answering Questions in Context",
      subtitle: "Drag each description onto the kind of question or answer it names.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Open and closed questions", label: "the ones that invite detail and the ones that settle a fact" },
        { id: "p2", target: "Complete answer", label: "a sentence that does the job rather than one word" },
        { id: "p3", target: "Register", label: "how formal you are with whom" },
      ],
    },
    "taking-part-in-discussions": {
      title: "Taking Part in Discussions & Group Talk",
      subtitle: "Sort each move into builds the conversation or shuts it down.",
      kind: "sort",
      categories: [
        { id: "turn", label: "Turn-taking" },
        { id: "build", label: "Building" },
        { id: "close", label: "Closing down" },
      ],
      items: [
        { id: "i1", label: "making a space to speak without talking over others", category: "turn" },
        { id: "i2", label: "picking up someone else's point and adding to it", category: "build" },
        { id: "i3", label: "moves that end the exchange rather than the question", category: "close" },
        { id: "i4", label: "interrupting, dismissing a point without a reason, repeating your own position louder", category: "close" },
        { id: "i5", label: "I see it differently because", category: "build" },
      ],
    },
    "giving-a-short-talk": {
      title: "Giving a Short Talk or Presentation",
      subtitle: "Put the three jobs of a short talk back into the order they happen.",
      kind: "order",
      items: [
        { id: "o1", label: "say what you are going to talk about", order: 1 },
        { id: "o2", label: "talk about it in two or three moves", order: 2 },
        { id: "o3", label: "say what you want the audience to take away", order: 3 },
      ],
    },
    "communicating-at-work-and-in-the-community": {
      title: "Communicating at Work & in the Community",
      subtitle: "Drag each description onto the speaking tool it names.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Register", label: "formal, neutral or informal, chosen for the listener" },
        { id: "p2", target: "Clear ask", label: "the single sentence that says what you want to happen" },
        { id: "p3", target: "Follow-up", label: "the written record that confirms what was agreed" },
      ],
    },
  },
  // City & Guilds Mathematics - one topic-matched lab per lesson (18 sets), keyed by
  // lesson id. Every displayed string is a verbatim phrase from that lesson's own text
  // (asserted by tools/check-city-guilds-mathematics-labs.mjs).
  "city-guilds-mathematics": {
    "whole-numbers-and-place-value": {
      title: "Reading, Writing & Ordering Whole Numbers",
      subtitle: "Put the four moves of a place-value question back into the order this lesson teaches them.",
      kind: "order",
      items: [
        { id: "o1", label: "line the digits up from the right", order: 1 },
        { id: "o2", label: "compare from the highest place down", order: 2 },
        { id: "o3", label: "find the digit that decides", order: 3 },
        { id: "o4", label: "replace everything after it with zeros", order: 4 },
      ],
    },
    "fractions-decimals-percentages": {
      title: "Fractions, Decimals & Percentages",
      subtitle: "Drag each description onto the form of the same amount it names.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Fraction", label: "a division written down" },
        { id: "p2", target: "Decimal", label: "the result of carrying that division out" },
        { id: "p3", target: "Percentage", label: "the decimal multiplied by a hundred" },
      ],
    },
    "negative-numbers-in-context": {
      title: "Negative Numbers in Real Context",
      subtitle: "Put the three moves of a below-zero question back into the order this lesson teaches them.",
      kind: "order",
      items: [
        { id: "o1", label: "pick the zero, then count up and down from it", order: 1 },
        { id: "o2", label: "further left is smaller", order: 2 },
        { id: "o3", label: "crossing zero is still part of the journey", order: 3 },
      ],
    },
    "calculator-and-estimating": {
      title: "Using a Calculator & Estimating Answers",
      subtitle: "Drag each description onto the estimating habit or calculator error it belongs to.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Estimate", label: "a rough answer made with rounded numbers" },
        { id: "p2", target: "Order of operations", label: "brackets, then powers and roots, then multiplication and division, then addition and subtraction" },
        { id: "p3", target: "Sanity check", label: "does the size of the display match the size you expected" },
        { id: "p4", target: "Decimal-point slip", label: "a figure like 0.0048 when you expected a few hundred" },
      ],
    },
    "money-and-everyday-calculations": {
      title: "Money & Everyday Calculations",
      subtitle: "Drag each description onto the money skill it names.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Percentage of an amount", label: "build it from ten per cent" },
        { id: "p2", target: "Unit price", label: "the cost of one kilogram, litre or item" },
        { id: "p3", target: "Units inside the answer", label: "the unit shows whether the arithmetic was set up sensibly" },
        { id: "p4", target: "Fifteen per cent", label: "ten per cent plus half of it again" },
      ],
    },
    "ratio-proportion-and-scale": {
      title: "Ratio, Proportion & Scale",
      subtitle: "Drag each description onto the ratio idea it belongs to.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Ratio", label: "a comparison of parts of the same whole" },
        { id: "p2", target: "Proportion", label: "two ratios describing the same relationship" },
        { id: "p3", target: "Scale", label: "a fixed ratio between a drawing and the real thing" },
        { id: "p4", target: "One part", label: "work out the value of one part first" },
      ],
    },
    "powers-roots-and-formulas": {
      title: "Powers, Roots & Simple Formulas",
      subtitle: "Drag each description onto the term or habit it names.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Power", label: "repeated multiplication" },
        { id: "p2", target: "Root", label: "the number that was multiplied by itself to give the value you have" },
        { id: "p3", target: "Substitution", label: "replacing the letters in a formula with the values you know" },
        { id: "p4", target: "Square root", label: "answers the side-length question" },
      ],
    },
    "units-and-conversions": {
      title: "Units of Measure & Conversions",
      subtitle: "Drag each description onto the direction or system it belongs to.",
      kind: "match",
      pairs: [
        { id: "p1", target: "A smaller unit", label: "gives more of them, so multiply" },
        { id: "p2", target: "A bigger unit", label: "gives fewer, so divide" },
        { id: "p3", target: "Time", label: "it is converted inside its own rules" },
        { id: "p4", target: "Conversion", label: "moves a decimal point rather than doing long division" },
      ],
    },
    "perimeter-and-area": {
      title: "Perimeter & Area",
      subtitle: "Drag each description onto the quantity or shape it names.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Perimeter", label: "the distance around the outside" },
        { id: "p2", target: "Area", label: "the space inside" },
        { id: "p3", target: "Composite shape", label: "an awkward outline that can be split into rectangles" },
        { id: "p4", target: "Paint", label: "covers area" },
      ],
    },
    "angles-and-2d-shapes": {
      title: "Angles & 2-D Shapes",
      subtitle: "Sort each angle fact into the shape or situation it belongs to.",
      kind: "sort",
      categories: [
        { id: "line", label: "Straight line" },
        { id: "point", label: "Angles at a point" },
        { id: "triangle", label: "Triangle" },
        { id: "parallel", label: "Parallel lines" },
      ],
      items: [
        { id: "i1", label: "the angles on a straight line add to half a turn", category: "line" },
        { id: "i2", label: "the angles at a point add to a whole turn", category: "point" },
        { id: "i3", label: "the interior angles of every triangle add to the same fixed total", category: "triangle" },
        { id: "i4", label: "corresponding angles are equal", category: "parallel" },
        { id: "i5", label: "alternate angles are equal", category: "parallel" },
        { id: "i6", label: "co-interior angles add to half a turn", category: "parallel" },
      ],
    },
    "circles-circumference-and-area": {
      title: "Circles: Circumference & Area",
      subtitle: "Drag each description onto the circle quantity or measurement it names.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Radius and diameter", label: "the diameter is twice the radius" },
        { id: "p2", target: "Circumference", label: "the distance around the edge" },
        { id: "p3", target: "Area", label: "the space inside, in square units" },
        { id: "p4", target: "Half-circles", label: "handled by working out the whole circle and then taking the fraction" },
      ],
    },
    "volume-and-capacity": {
      title: "Volume & Capacity",
      subtitle: "Drag each description onto the measurement idea it names.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Volume", label: "the space a solid occupies" },
        { id: "p2", target: "Capacity", label: "how much a container holds" },
        { id: "p3", target: "Consistent units", label: "length, width and height must agree before they are multiplied" },
        { id: "p4", target: "One cubic centimetre", label: "holds one millilitre" },
      ],
    },
    "time-speed-and-distance": {
      title: "Time, Speed & Distance",
      subtitle: "Put the three stages of a journey calculation back into the order this lesson teaches them.",
      kind: "order",
      items: [
        { id: "o1", label: "brought into agreement before they can meet", order: 1 },
        { id: "o2", label: "the journey is the difference between them", order: 2 },
        { id: "o3", label: "the total distance divided by the total time", order: 3 },
      ],
    },
    "collecting-and-recording-data": {
      title: "Collecting & Recording Data",
      subtitle: "Sort each description into what it says about a survey question.",
      kind: "sort",
      categories: [
        { id: "clear", label: "Clear question" },
        { id: "leading", label: "Leading or double-barrelled question" },
        { id: "sample", label: "Sample" },
      ],
      items: [
        { id: "i1", label: "one meaning, answers that can be recorded the same way for everyone", category: "clear" },
        { id: "i2", label: "suggests its answer", category: "leading" },
        { id: "i3", label: "asks two things at once", category: "leading" },
        { id: "i4", label: "the group you asked", category: "sample" },
        { id: "i5", label: "the limits of what their answers can tell you", category: "sample" },
      ],
    },
    "tables-charts-and-graphs": {
      title: "Tables, Charts & Graphs",
      subtitle: "Drag each description onto the chart or chart fault it names.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Bar chart", label: "compares separate categories" },
        { id: "p2", target: "Line graph", label: "shows change over time" },
        { id: "p3", target: "Pie chart", label: "shows parts of one whole" },
        { id: "p4", target: "A cut axis", label: "can make a small difference look enormous" },
      ],
    },
    "averages-and-range": {
      title: "Averages & Range",
      subtitle: "Drag each description onto the average or spread it names.",
      kind: "match",
      pairs: [
        { id: "p1", target: "Mean", label: "the total divided by how many values there are" },
        { id: "p2", target: "Median", label: "the middle value once the data is in order" },
        { id: "p3", target: "Mode", label: "the most frequent value" },
        { id: "p4", target: "Range", label: "the largest value minus the smallest" },
      ],
    },
    "probability-and-chance": {
      title: "Probability & Chance",
      subtitle: "Put three points on the probability scale back into order, from impossible upward.",
      kind: "order",
      items: [
        { id: "o1", label: "zero for impossible", order: 1 },
        { id: "o2", label: "one half for an even chance", order: 2 },
        { id: "o3", label: "one for certain", order: 3 },
      ],
    },
    "interpreting-data-and-solve-problems": {
      title: "Interpreting Data to Solve Problems",
      subtitle: "Sort each description into what it is: a supported claim, an unsupported claim, or the evidence.",
      kind: "sort",
      categories: [
        { id: "supported", label: "Supported claim" },
        { id: "unsupported", label: "Unsupported claim" },
        { id: "evidence", label: "Evidence" },
      ],
      items: [
        { id: "i1", label: "a statement the figures in front of you actually justify", category: "supported" },
        { id: "i2", label: "a statement that needs data nobody collected", category: "unsupported" },
        { id: "i3", label: "a trend from one month", category: "unsupported" },
        { id: "i4", label: "a whole town from one street", category: "unsupported" },
        { id: "i5", label: "the specific figure that settles whether a claim stands", category: "evidence" },
      ],
    },
  },
  // ------------------------------------------------------------------ PHYSICS
  // The 8 syllabus-gap lessons each carry their own topic-matched set, so a
  // lesson's Play tab shows the activity that lesson teaches. The 8 older
  // Physics lessons are NOT keys here: they keep resolving through
  // subjectTypeSets.physics (ExperimentSandbox resolves lessonId first).
  physics: {
    "mech-scientific-method": {
      title: "Scientific Method and Galileo",
      subtitle: "Drag each part of the investigation onto what it means.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "testable and falsifiable", label: "A hypothesis" },
        { id: "ph2", target: "the quantity you deliberately change", label: "The independent variable" },
        { id: "ph3", target: "the quantity you measure as a result", label: "The dependent variable" },
        { id: "ph4", target: "the conditions you keep constant", label: "The control variables" },
        { id: "ph5", target: "the distance travelled was proportional to the square of the time", label: "Galileo's inclined plane" },
        { id: "ph6", target: "fall with the same acceleration when air resistance is negligible", label: "All bodies" },
      ],
    },
    "mech-simple-pendulum": {
      title: "Simple Pendulum Experiments",
      subtitle: "Drag each part of the pendulum measurement onto what it gives you.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "The time for one complete oscillation", label: "The period" },
        { id: "ph2", target: "Measured from the underside of the clamp to the centre of the bob", label: "The length" },
        { id: "ph3", target: "Divide the total time by 20 to cut the reaction-time error", label: "Twenty oscillations" },
        { id: "ph4", target: "Does not change the period", label: "The mass of the bob" },
        { id: "ph5", target: "A straight line through the origin whose gradient is 4 pi squared / g", label: "A graph of T squared against l" },
      ],
    },
    "mech-measurement-and-instruments": {
      title: "Measurement, Error, and Instruments",
      subtitle: "Drag each instrument or error onto what it does.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "Reads to 1 mm", label: "A metre rule" },
        { id: "ph2", target: "Read to 0.1 mm", label: "Vernier callipers" },
        { id: "ph3", target: "Reads to 0.01 mm", label: "A micrometer screw gauge" },
        { id: "ph4", target: "Shifts every reading in the same direction", label: "A zero error" },
        { id: "ph5", target: "The eye is not level with the scale being read", label: "A parallax error" },
        { id: "ph6", target: "Uncertainty / reading x 100 per cent", label: "Percentage error" },
      ],
    },
    "mech-density": {
      title: "Density",
      subtitle: "Drag each quantity or method onto how it is found.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "Mass / volume", label: "Density" },
        { id: "ph2", target: "1000 kg/m cubed", label: "1 g/cm cubed" },
        { id: "ph3", target: "Volume = length x width x height", label: "A regular solid" },
        { id: "ph4", target: "The rise in the water level when it is lowered in", label: "An irregular solid" },
        { id: "ph5", target: "Subtracting to get the mass of the liquid", label: "A liquid" },
      ],
    },
    "mech-derived-quantities-and-units": {
      title: "Derived Quantities and Units",
      subtitle: "Sort each quantity under the kind of quantity it is measured as.",
      kind: "sort",
      categories: [
        { id: "base", label: "Base quantity" },
        { id: "derived", label: "Derived quantity" },
      ],
      items: [
        { id: "pi1", label: "Length, measured in metres", category: "base" },
        { id: "pi2", label: "Mass, measured in kilograms", category: "base" },
        { id: "pi3", label: "Time, measured in seconds", category: "base" },
        { id: "pi4", label: "Temperature, measured in kelvin", category: "base" },
        { id: "pi5", label: "Speed, measured in metres per second", category: "derived" },
        { id: "pi6", label: "Density, measured in kilograms per cubic metre", category: "derived" },
        { id: "pi7", label: "Force, measured in kilograms metres per second squared", category: "derived" },
        { id: "pi8", label: "Pressure, measured in newtons per square metre", category: "derived" },
      ],
    },
    "mech-turning-effects-and-moments": {
      title: "Turning Effects and Moments",
      subtitle: "Drag each idea about turning effects onto what it says.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "Force x perpendicular distance from the pivot to the line of action", label: "The moment of a force" },
        { id: "ph2", target: "The sum of the clockwise moments equals the sum of the anticlockwise moments about any point", label: "The principle of moments" },
        { id: "ph3", target: "Removes the pivot force from the equation", label: "Taking moments about the pivot" },
        { id: "ph4", target: "Acts at its midpoint, the 50 cm mark", label: "A uniform rule's weight" },
        { id: "ph5", target: "Two equal, opposite and parallel forces whose lines of action do not coincide", label: "A couple" },
      ],
    },
    "mech-levers": {
      title: "Levers",
      subtitle: "Sort each example and each arrangement under its class of lever.",
      kind: "sort",
      categories: [
        { id: "c1", label: "Class 1 lever" },
        { id: "c2", label: "Class 2 lever" },
        { id: "c3", label: "Class 3 lever" },
      ],
      items: [
        { id: "pi1", label: "A crowbar, a pair of scissors, pliers and a see-saw", category: "c1" },
        { id: "pi2", label: "The pivot is between the effort and the load", category: "c1" },
        { id: "pi3", label: "A wheelbarrow, a nutcracker and a bottle opener", category: "c2" },
        { id: "pi4", label: "The load is between the pivot and the effort", category: "c2" },
        { id: "pi5", label: "Tweezers, a fishing rod and the forearm bending at the elbow", category: "c3" },
        { id: "pi6", label: "The effort is between the pivot and the load", category: "c3" },
      ],
    },
    "mech-centre-of-gravity-and-stability": {
      title: "Centre of Gravity and Stability",
      subtitle: "Sort each object under the state of equilibrium it shows.",
      kind: "sort",
      categories: [
        { id: "stable", label: "Stable equilibrium" },
        { id: "unstable", label: "Unstable equilibrium" },
        { id: "neutral", label: "Neutral equilibrium" },
      ],
      items: [
        { id: "pi1", label: "A cone standing on its base", category: "stable" },
        { id: "pi2", label: "A table lamp has a heavy base", category: "stable" },
        { id: "pi3", label: "A racing car carries its heavy engine low down", category: "stable" },
        { id: "pi4", label: "A cone balanced on its point", category: "unstable" },
        { id: "pi5", label: "Heavy luggage on the roof", category: "unstable" },
        { id: "pi6", label: "A ball resting on a level table", category: "neutral" },
      ],
    },
    "mech-deformation-and-elasticity": {
      title: "Deformation and Elasticity",
      subtitle: "Drag each term about stretching a spring onto what it means.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "The object returns to its original shape when the force is removed", label: "Elastic deformation" },
        { id: "ph2", target: "The object is permanently changed", label: "Plastic deformation" },
        { id: "ph3", target: "The extension is directly proportional to the force applied", label: "Hooke's law" },
        { id: "ph4", target: "The force needed per metre of extension", label: "The spring constant" },
        { id: "ph5", target: "The point where the straight line ends", label: "The limit of proportionality" },
      ],
    },
    // ---- Physics Section D (Electricity and Magnetism) coverage build,
    //      batch 1+2 reconciled: 11 net-new lessons, each with its own
    //      topic-matched set.  Section E (nuclear-) and Section C (waves-)
    //      sets are added by their own authors; every id here is a real
    //      lesson id in modules.json.
    "em-charging-by-friction-and-induction": {
      title: "Charging by Friction and Induction",
      subtitle: "Sort each statement under Charging by friction or Charging by induction.",
      kind: "sort",
      categories: [
        { id: "friction", label: "Charging by friction" },
        { id: "induction", label: "Charging by induction" },
      ],
      items: [
        { id: "e1", label: "Rubbing a polythene rod with a dry cloth", category: "friction" },
        { id: "e2", label: "The two bodies end with equal and opposite charges", category: "friction" },
        { id: "e3", label: "A body that gains electrons becomes negatively charged", category: "friction" },
        { id: "e4", label: "The charges inside the conductor separate", category: "induction" },
        { id: "e5", label: "The conductor is earthed while the charged rod is near it", category: "induction" },
        { id: "e6", label: "Charged by separation and earthing", category: "induction" },
      ],
    },
    "em-forces-between-charges": {
      title: "Forces Between Charges",
      subtitle: "Drag each idea onto the statement that describes it.",
      kind: "match",
      pairs: [
        { id: "e1", target: "Repel each other, so the force pushes them apart", label: "Two like charges" },
        { id: "e2", target: "Attract each other, so the force pulls them together", label: "Two unlike charges" },
        { id: "e3", target: "Doubles the force between the charges", label: "Doubling the size of one charge" },
        { id: "e4", target: "Reduces the force to one quarter of its former value", label: "Doubling the distance between the charges" },
        { id: "e5", target: "Is equal in size and opposite in direction to the force on the other", label: "The force on each charge" },
      ],
    },
    "em-electric-fields": {
      title: "Electric Fields",
      subtitle: "Sort each statement under Radial field or Uniform field.",
      kind: "sort",
      categories: [
        { id: "radial", label: "Radial field" },
        { id: "uniform", label: "Uniform field" },
      ],
      items: [
        { id: "e1", label: "The direction of the force on a small positive test charge", category: "radial" },
        { id: "e2", label: "Further apart field lines mean a weaker field", category: "radial" },
        { id: "e3", label: "Field lines never cross", category: "radial" },
        { id: "e4", label: "The field lines are parallel and equally spaced", category: "uniform" },
        { id: "e5", label: "A small charge feels the same force everywhere between the plates", category: "uniform" },
        { id: "e6", label: "Electric field strength is the force per unit charge, E = F / Q", category: "uniform" },
      ],
    },
    "em-static-charge-applications-and-hazards": {
      title: "Static Charge Applications and Hazards",
      subtitle: "Sort each statement under Useful applications of static charge or Hazards from static charge.",
      kind: "sort",
      categories: [
        { id: "use", label: "Useful applications of static charge" },
        { id: "hazard", label: "Hazards from static charge" },
      ],
      items: [
        { id: "e1", label: "The paint droplets are given a charge and are attracted to the earthed metal object", category: "use" },
        { id: "e2", label: "Attracts toner powder to a charged drum", category: "use" },
        { id: "e3", label: "An electrostatic precipitator in a power station chimney charges the dust particles and collects them on charged plates", category: "use" },
        { id: "e4", label: "A spark from that charge could ignite petrol vapour", category: "hazard" },
        { id: "e5", label: "Charged dust particles can cause a dust explosion", category: "hazard" },
        { id: "e6", label: "Damages electronic components, especially the metal-oxide parts inside a computer", category: "hazard" },
      ],
    },
    "em-direct-and-alternating-current": {
      title: "Direct and Alternating Current",
      subtitle: "Sort each statement under Direct current or Alternating current.",
      kind: "sort",
      categories: [
        { id: "dc", label: "Direct current" },
        { id: "ac", label: "Alternating current" },
      ],
      items: [
        { id: "i1", label: "Flows in one direction only", category: "dc" },
        { id: "i2", label: "Has fixed positive and negative terminals", category: "dc" },
        { id: "i3", label: "A straight horizontal line on the graph", category: "dc" },
        { id: "i4", label: "A cell, a battery or a solar cell", category: "dc" },
        { id: "i5", label: "Reverses direction at a regular frequency", category: "ac" },
        { id: "i6", label: "Supplied by an a.c. generator", category: "ac" },
        { id: "i7", label: "Reaches a peak one way and then a peak the other way", category: "ac" },
        { id: "i8", label: "An alternating supply at a frequency of 50 hertz", category: "ac" },
      ],
    },
    "em-primary-and-secondary-cells": {
      title: "Primary and Secondary Cells",
      subtitle: "Sort each statement under Primary cell or Secondary cell.",
      kind: "sort",
      categories: [
        { id: "primary", label: "Primary cell" },
        { id: "secondary", label: "Secondary cell" },
      ],
      items: [
        { id: "i1", label: "Cannot be recharged", category: "primary" },
        { id: "i2", label: "Its chemicals are used up as it delivers charge", category: "primary" },
        { id: "i3", label: "A flat dry cell is thrown away and replaced", category: "primary" },
        { id: "i4", label: "A torch, a clock or a smoke alarm", category: "primary" },
        { id: "i5", label: "Can be recharged", category: "secondary" },
        { id: "i6", label: "The lead-acid accumulator in a car", category: "secondary" },
        { id: "i7", label: "The lithium-ion cell in a phone or a laptop", category: "secondary" },
        { id: "i8", label: "Used again hundreds of times", category: "secondary" },
      ],
    },
    "em-semiconductor-diodes-and-rectification": {
      title: "Semiconductor Diodes and Rectification",
      subtitle: "Drag each term onto the statement that describes it.",
      kind: "match",
      pairs: [
        { id: "e1", target: "A semiconductor component that lets current flow in one direction only", label: "Diode" },
        { id: "e2", target: "The anode is made positive with respect to the cathode, and the diode conducts", label: "Forward bias" },
        { id: "e3", target: "The anode is made negative with respect to the cathode, and the diode blocks the current", label: "Reverse bias" },
        { id: "e4", target: "One diode lets only half of the cycle reach the output", label: "Half-wave rectification" },
        { id: "e5", target: "Four diodes in a bridge turn both halves of the cycle into direct current", label: "Full-wave rectification" },
        { id: "e6", target: "Stores charge and keeps the output voltage steady between the pulses", label: "Smoothing capacitor" },
      ],
    },
    "em-logic-gates-and-truth-tables": {
      title: "Logic Gates and Truth Tables",
      subtitle: "Drag each gate or term onto the rule it follows.",
      kind: "match",
      pairs: [
        { id: "e1", target: "An AND gate gives 1 only when both inputs are 1", label: "AND gate" },
        { id: "e2", target: "An OR gate gives 1 when at least one input is 1", label: "OR gate" },
        { id: "e3", target: "Its output is the opposite of its single input", label: "NOT gate" },
        { id: "e4", target: "An AND gate followed by a NOT gate", label: "NAND gate" },
        { id: "e5", target: "A table that lists the output for every possible combination of inputs", label: "Truth table" },
        { id: "e6", target: "A high voltage, such as 5 volts", label: "Logic 1" },
      ],
    },
    "em-impact-of-electronics-on-society": {
      title: "Impact of Electronics on Society",
      subtitle: "Sort each statement under Benefit to society or Problem to manage.",
      kind: "sort",
      categories: [
        { id: "benefit", label: "Benefit to society" },
        { id: "problem", label: "Problem to manage" },
      ],
      items: [
        { id: "e1", label: "Small and cheap computing power in phones, laptops and household appliances", category: "benefit" },
        { id: "e2", label: "Electronic instruments monitor a patient's heart and breathing", category: "benefit" },
        { id: "e3", label: "Automatic control keeps a factory machine working safely", category: "benefit" },
        { id: "e4", label: "Toxic metals in discarded circuit boards", category: "problem" },
        { id: "e5", label: "The energy used by data centres and by charging devices", category: "problem" },
        { id: "e6", label: "Jobs changed or lost when a task is automated", category: "problem" },
      ],
    },
    "em-force-on-current-carrying-conductors": {
      title: "Force on Current-Carrying Conductors",
      subtitle: "Drag each idea onto the statement that describes it.",
      kind: "match",
      pairs: [
        { id: "e1", target: "A current-carrying conductor in a magnetic field experiences a force", label: "Motor effect" },
        { id: "e2", target: "Point the first finger along the field, the second finger along the current and the thumb in the direction of the force", label: "Fleming's left-hand rule" },
        { id: "e3", target: "Increases the force on the conductor", label: "Increasing the current, the field strength or the length of conductor in the field" },
        { id: "e4", target: "Reverses the direction of the force", label: "Reversing the current or reversing the magnetic field" },
        { id: "e5", target: "Carry the current in opposite directions, so the forces on them turn the coil", label: "The two sides of a coil" },
      ],
    },
    "em-dc-motor-action": {
      title: "DC Motor Action",
      subtitle: "Drag each part or idea onto what it does in the motor.",
      kind: "match",
      pairs: [
        { id: "e1", target: "It reverses the current in the coil every half turn", label: "Split-ring commutator" },
        { id: "e2", target: "Press on the commutator and connect the coil to the supply", label: "Carbon brushes" },
        { id: "e3", target: "Carries the current in the opposite direction to the other side", label: "Each side of the coil" },
        { id: "e4", target: "Form a couple that turns the coil", label: "The two equal and opposite forces" },
        { id: "e5", target: "Increases the turning effect", label: "Using a stronger magnet or winding more turns on the coil" },
      ],
    },
    "forces-and-newtons-laws": {
      title: "Forces and Newton's Laws",
      subtitle: "Drag each idea onto the statement it belongs with.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "An object stays at rest or moves at constant velocity unless an unbalanced force acts on it", label: "First law" },
        { id: "ph2", target: "The resultant force equals mass times acceleration", label: "Second law" },
        { id: "ph3", target: "Every action has an equal and opposite reaction", label: "Third law" },
        { id: "ph4", target: "Mass times velocity", label: "Momentum" },
        { id: "ph5", target: "The force that opposes motion between surfaces", label: "Friction" },
      ],
    },
    "work-energy-and-power": {
      title: "Work, Energy and Power",
      subtitle: "Drag each idea onto the statement that describes it.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "Force times the distance moved in the direction of the force", label: "Work" },
        { id: "ph2", target: "The energy of motion, KE = 1/2 mv squared", label: "Kinetic energy" },
        { id: "ph3", target: "The rate of transferring energy", label: "Power" },
        { id: "ph4", target: "The energy stored by height, GPE = mgh", label: "Gravitational potential energy" },
        { id: "ph5", target: "Compares useful output with total input", label: "Efficiency" },
      ],
    },
    "fluid-pressure-and-upthrust": {
      title: "Pressure in Fluids and Upthrust",
      subtitle: "Drag each term onto the statement that describes it.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "Force per unit area, P = F/A, measured in pascals", label: "Pressure" },
        { id: "ph2", target: "The upward force a fluid exerts on a body in it", label: "Upthrust" },
        { id: "ph3", target: "The weight of fluid displaced", label: "Archimedes' principle" },
        { id: "ph4", target: "Decreases with height above sea level", label: "Atmospheric pressure" },
        { id: "ph5", target: "A small force on a small piston produces a large force on a larger piston", label: "Hydraulic press" },
      ],
    },
    "specific-and-latent-heat": {
      title: "Specific Heat Capacity and Latent Heat",
      subtitle: "Sort each statement under Specific heat capacity, Latent heat or Thermal expansion.",
      kind: "sort",
      categories: [
        { id: "shc", label: "Specific heat capacity" },
        { id: "latent", label: "Latent heat" },
        { id: "expansion", label: "Thermal expansion" },
      ],
      items: [
        { id: "pi1", label: "Energy needed to raise 1 kg of a substance by 1 degree Celsius", category: "shc" },
        { id: "pi2", label: "Heats and cools slowly and is used in car cooling systems", category: "shc" },
        { id: "pi3", label: "The energy is used to break the forces between particles", category: "latent" },
        { id: "pi4", label: "The energy to melt 1 kg of a solid at its melting point", category: "latent" },
        { id: "pi5", label: "The energy to boil 1 kg of a liquid at its boiling point", category: "latent" },
        { id: "pi6", label: "Railway lines and bridges have expansion gaps", category: "expansion" },
        { id: "pi7", label: "A bimetallic strip of two metals with different expansion rates bends when heated", category: "expansion" },
      ],
    },
    "thermal-thermometers-and-thermometric-properties": {
      title: "Physical Properties and Thermometers",
      subtitle: "Drag each thermometric property onto the thermometer it works in.",
      kind: "match",
      pairs: [
        { id: "th1", target: "in which the liquid expands up a fine capillary bore as it is warmed", label: "The volume of a liquid" },
        { id: "th2", target: "rises with temperature, and it is the property used by a platinum resistance thermometer", label: "The electrical resistance of a metal" },
        { id: "th3", target: "falls as it gets hotter, and it is the property used by a thermistor", label: "The electrical resistance of a semiconductor" },
        { id: "th4", target: "the most accurate type and the one used to check the others", label: "The pressure of a gas at constant volume" },
        { id: "th5", target: "the property used by a thermocouple thermometer", label: "The e.m.f. of a thermocouple" },
        { id: "th6", target: "the property used by a bimetallic thermometer in a thermostat", label: "The expansion of a bimetallic strip" },
      ],
    },
    "thermal-temperature-scales-and-fixed-points": {
      title: "Celsius Scale Fixed Points",
      subtitle: "Drag each fixed point and scale term onto the statement that defines it.",
      kind: "match",
      pairs: [
        { id: "ts1", target: "the temperature of pure melting ice at normal atmospheric pressure", label: "The lower fixed point" },
        { id: "ts2", target: "the temperature of the steam above pure water boiling at normal atmospheric pressure", label: "The upper fixed point" },
        { id: "ts3", target: "one hundredth of the interval between the ice point and the steam point", label: "One degree Celsius" },
        { id: "ts4", target: "and it is given the value 0 degrees Celsius", label: "The ice point" },
        { id: "ts5", target: "and it is given the value 100 degrees Celsius", label: "The steam point" },
        { id: "ts6", target: "the ice point is 32 degrees Fahrenheit and the steam point is 212 degrees Fahrenheit, with 180 divisions between them", label: "The Fahrenheit scale" },
      ],
    },
    "thermal-states-of-matter": {
      title: "States of Matter",
      subtitle: "Sort each description under Solid, Liquid or Gas.",
      kind: "sort",
      categories: [
        { id: "solid", label: "Solid" },
        { id: "liquid", label: "Liquid" },
        { id: "gas", label: "Gas" },
      ],
      items: [
        { id: "sm1", label: "The particles are packed closely in a regular pattern and held by strong forces", category: "solid" },
        { id: "sm2", label: "Its particles can only vibrate about a fixed position", category: "solid" },
        { id: "sm3", label: "A fixed shape and a fixed volume", category: "solid" },
        { id: "sm4", label: "The particles can slide past one another and the liquid can flow", category: "liquid" },
        { id: "sm5", label: "A fixed volume but no fixed shape, because it takes the shape of the container it is poured into", category: "liquid" },
        { id: "sm6", label: "It is very difficult to compress", category: "liquid" },
        { id: "sm7", label: "The particles are far apart and the forces between them are negligible", category: "gas" },
        { id: "sm8", label: "It fills its container completely", category: "gas" },
        { id: "sm9", label: "Easily compressed because of the large empty space between its particles", category: "gas" },
      ],
    },
    "thermal-determining-specific-heat-capacity": {
      title: "Determination of Specific Heat Capacity",
      subtitle: "Drag each quantity, step and precaution onto what it is for.",
      kind: "match",
      pairs: [
        { id: "sh1", target: "is the electrical energy E = VIt, where V is the potential difference in volts", label: "VIt" },
        { id: "sh2", target: "the difference between the two readings", label: "The temperature rise" },
        { id: "sh3", target: "the energy supplied divided by the mass of the block and the temperature rise", label: "c = VIt divided by m delta theta" },
        { id: "sh4", target: "the heat lost by the hot solid equals the heat gained by the water and the calorimeter", label: "The method of mixtures" },
        { id: "sh5", target: "so that little energy escapes to the air", label: "Lagged with insulating material" },
        { id: "sh6", target: "so the energy gained from the room at the start roughly cancels the energy lost to the room at the end", label: "Starts a few degrees below room temperature" },
      ],
    },
    "thermal-determining-specific-latent-heat": {
      title: "Determination of Specific Latent Heat",
      subtitle: "Drag each part of the melting-ice experiment onto what it does.",
      kind: "match",
      pairs: [
        { id: "sl1", target: "hold the ice so that the melted water can be collected in a beaker below", label: "The gauze and funnel" },
        { id: "sl2", target: "supplies the energy E = VIt that melts the ice", label: "An electrical heater" },
        { id: "sl3", target: "is used so that surface water is not weighed as if it had been melted by the heater", label: "Dried crushed ice" },
        { id: "sl4", target: "is found by weighing the water collected while the heater is running", label: "The mass of ice melted" },
        { id: "sl5", target: "is the energy needed to melt one kilogram of ice at 0 degrees Celsius, about 334 000 joules per kilogram", label: "The specific latent heat of fusion" },
        { id: "sl6", target: "is the energy needed to boil one kilogram of water, about 2 260 000 joules per kilogram", label: "The specific latent heat of vaporisation" },
      ],
    },
    "thermal-evaporation-and-boiling": {
      title: "Evaporation and Boiling",
      subtitle: "Sort each statement under Evaporation or Boiling.",
      kind: "sort",
      categories: [
        { id: "evap", label: "Evaporation" },
        { id: "boil", label: "Boiling" },
      ],
      items: [
        { id: "eb1", label: "The change of a liquid into a vapour at any temperature", category: "evap" },
        { id: "eb2", label: "It happens only at the surface of the liquid", category: "evap" },
        { id: "eb3", label: "It needs no bubbles, and it takes place in an open container", category: "evap" },
        { id: "eb4", label: "The liquid that is left behind is cooled, because the fastest particles escape", category: "evap" },
        { id: "eb5", label: "The change of a liquid into a vapour at the boiling point", category: "boil" },
        { id: "eb6", label: "It happens throughout the liquid, because bubbles of vapour form below the surface, rise and burst as they reach it", category: "boil" },
        { id: "eb7", label: "The temperature stays constant while the liquid boils", category: "boil" },
        { id: "eb8", label: "Its temperature depends on the pressure above the liquid", category: "boil" },
      ],
    },
    "thermal-absorption-and-emission-of-radiation": {
      title: "Absorption and Emission of Radiation Factors",
      subtitle: "Sort each factor under Colour and texture, Temperature or Area of the surface.",
      kind: "sort",
      categories: [
        { id: "colour", label: "Colour and texture" },
        { id: "temp", label: "Temperature" },
        { id: "area", label: "Area of the surface" },
      ],
      items: [
        { id: "ae1", label: "A dull black surface is the best absorber, because it reflects almost nothing", category: "colour" },
        { id: "ae2", label: "A shiny, silvered surface is a poor absorber, because it reflects most of the radiation that falls on it", category: "colour" },
        { id: "ae3", label: "White and light surfaces reflect most of the radiation that falls on them and absorb little", category: "colour" },
        { id: "ae4", label: "The hotter an object is, the more radiation it emits each second", category: "temp" },
        { id: "ae5", label: "A hot object loses energy faster than a warm one", category: "temp" },
        { id: "ae6", label: "It becomes equal to the rate at which it absorbs when the object reaches the temperature of its surroundings", category: "temp" },
        { id: "ae7", label: "A large surface area emits and absorbs more radiation each second than a small one at the same temperature", category: "area" },
        { id: "ae8", label: "A car radiator and the elements of a heater are built with a large area", category: "area" },
        { id: "ae9", label: "A thin wire cools faster than a thick one", category: "area" },
      ],
    },
    "thermal-good-absorbers-and-emitters": {
      title: "Good Absorbers and Emitters",
      subtitle: "Drag each surface or device onto what it does with radiation.",
      kind: "match",
      pairs: [
        { id: "ge1", target: "are good absorbers and good emitters of radiation", label: "Dull black surfaces" },
        { id: "ge2", target: "are poor absorbers and poor emitters, because they reflect radiation instead of taking it in", label: "Shiny, silvered or white surfaces" },
        { id: "ge3", target: "is silvered inside so that its walls are poor emitters and poor absorbers of radiation", label: "A vacuum flask" },
        { id: "ge4", target: "is painted matt black so that it absorbs as much of the sun's radiation as possible", label: "The plate of a solar water heater" },
        { id: "ge5", target: "lets the short-wave radiation of the sun in and slows down the escape of the longer-wave radiation given out by the hot plate", label: "Covered by glass" },
        { id: "ge6", target: "reflects the sun's radiation and absorbs little", label: "White clothes" },
      ],
    },
    "thermal-energy-transfer-device-design": {
      title: "Thermal Energy Transfer Device Design",
      subtitle: "Sort each design feature under Vacuum flask, Solar water heater or House insulation.",
      kind: "sort",
      categories: [
        { id: "flask", label: "Vacuum flask" },
        { id: "solar", label: "Solar water heater" },
        { id: "house", label: "House insulation" },
      ],
      items: [
        { id: "dd1", label: "A double wall of glass with the air pumped out of the space between", category: "flask" },
        { id: "dd2", label: "Both glass surfaces are silvered, which makes them poor emitters and poor absorbers of radiation", category: "flask" },
        { id: "dd3", label: "A cork or plastic stopper, because both are poor conductors", category: "flask" },
        { id: "dd4", label: "Its plate is painted matt black so that it absorbs as much of the sun's radiation as possible", category: "solar" },
        { id: "dd5", label: "It is covered by glass, which lets the short-wave radiation of the sun in and slows down the escape of the longer-wave radiation", category: "solar" },
        { id: "dd6", label: "Convection carries the heated water up into the tank and brings cooler water down to be heated, so no pump is needed", category: "solar" },
        { id: "dd7", label: "Fibreglass or rock wool traps air, and trapped air is a poor conductor", category: "house" },
        { id: "dd8", label: "Fills the gap between the two leaves of a brick wall with foam or beads for the same reason, and stops convection in the cavity", category: "house" },
        { id: "dd9", label: "A foil behind a radiator sends radiation back into the room", category: "house" },
      ],
    },

    "reflection-and-total-internal-reflection": {
      title: "Reflection and Total Internal Reflection",
      subtitle: "Sort each statement under Plane mirror, Curved mirrors or Total internal reflection.",
      kind: "sort",
      categories: [
        { id: "plane", label: "Plane mirror" },
        { id: "curved", label: "Concave and convex mirrors" },
        { id: "tir", label: "Total internal reflection" },
      ],
      items: [
        { id: "pi1", label: "The angle of incidence equals the angle of reflection", category: "plane" },
        { id: "pi2", label: "The image in a plane mirror is virtual, upright, laterally inverted and the same size as the object", category: "plane" },
        { id: "pi3", label: "It appears the same distance behind the mirror as the object is in front of it", category: "plane" },
        { id: "pi4", label: "Brings parallel rays to a focus and can form a real image", category: "curved" },
        { id: "pi5", label: "Spreads rays and always forms a virtual, diminished image", category: "curved" },
        { id: "pi6", label: "It speeds up and bends away from the normal", category: "tir" },
        { id: "pi7", label: "Used in optical fibres to carry light and signals along a curved path", category: "tir" },
      ],
    },
    "sound-and-the-em-spectrum": {
      title: "Sound and the Electromagnetic Spectrum",
      subtitle: "Sort each statement under Sound or The electromagnetic spectrum.",
      kind: "sort",
      categories: [
        { id: "sound", label: "Sound" },
        { id: "em", label: "The electromagnetic spectrum" },
      ],
      items: [
        { id: "pi1", label: "A longitudinal wave that needs a medium", category: "sound" },
        { id: "pi2", label: "Sound travels at about 330-340 m/s", category: "sound" },
        { id: "pi3", label: "Cannot travel through a vacuum", category: "sound" },
        { id: "pi4", label: "The pitch of a note is set by its frequency", category: "sound" },
        { id: "pi5", label: "Frequencies above this range are called ultrasound", category: "sound" },
        { id: "pi6", label: "Travel through a vacuum at the speed of light", category: "em" },
        { id: "pi7", label: "Radio waves and microwaves through infrared, visible light, ultraviolet, X-rays and gamma rays", category: "em" },
      ],
    },
    "magnetism-and-electromagnetism": {
      title: "Magnetism and Electromagnetism",
      subtitle: "Drag each term onto the statement that describes it.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "Iron, steel, cobalt and nickel", label: "Magnetic materials" },
        { id: "ph2", target: "A coil wound on a soft iron core that is magnetic only while current flows", label: "Electromagnet" },
        { id: "ph3", target: "Moving a magnet and a coil relative to each other", label: "Electromagnetic induction" },
        { id: "ph4", target: "The ratio of the voltages equals the ratio of the numbers of turns", label: "Transformer" },
        { id: "ph5", target: "Has more turns on the output coil", label: "Step-up transformer" },
        { id: "ph6", target: "Run from north to south outside the magnet", label: "Field lines" },
      ],
    },
    "electrical-power-and-safety": {
      title: "Electrical Power and Safety",
      subtitle: "Sort each statement under Fuse, Earthing or Circuit breaker.",
      kind: "sort",
      categories: [
        { id: "fuse", label: "Fuse" },
        { id: "earth", label: "Earthing" },
        { id: "breaker", label: "Circuit breaker" },
      ],
      items: [
        { id: "pi1", label: "A thin wire that melts and breaks the circuit if the current exceeds its rating", category: "fuse" },
        { id: "pi2", label: "Too small and it blows in normal use", category: "fuse" },
        { id: "pi3", label: "Too large and it fails to protect", category: "fuse" },
        { id: "pi4", label: "Connecting a metal case to earth", category: "earth" },
        { id: "pi5", label: "The current flows safely to earth instead of through the user", category: "earth" },
        { id: "pi6", label: "A switch that can be reset", category: "breaker" },
      ],
    },
    "nuclear-modern-atom": {
      title: "Work in Establishing the Modern Atom",
      subtitle: "Drag each step in the story onto the evidence or the model it belongs with.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "Tiny indivisible particles he called atoms", label: "Democritus" },
        { id: "ph2", target: "Each element is made of identical, indestructible atoms", label: "Dalton's atomic theory" },
        { id: "ph3", target: "A much lighter, negatively charged particle inside the atom", label: "The electron" },
        { id: "ph4", target: "Electrons embedded in a ball of positive charge", label: "Plum-pudding model" },
        { id: "ph5", target: "A tiny, dense centre", label: "The nucleus" },
        { id: "ph6", target: "Electrons in fixed shells", label: "Bohr's model" },
      ],
    },
    "nuclear-geiger-marsden": {
      title: "Geiger-Marsden Experiment and Nuclear Structure",
      subtitle: "Drag each observation onto what it showed about the atom.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "Passed straight through the gold foil", label: "Most alpha particles" },
        { id: "ph2", target: "Came straight back towards the source", label: "A few alpha particles" },
        { id: "ph3", target: "A concentrated positive charge", label: "A deflected alpha particle" },
        { id: "ph4", target: "Empty space", label: "Most of the atom" },
        { id: "ph5", target: "About 10 to the power minus 15 metres across", label: "The nucleus" },
      ],
    },
    "nuclear-atomic-composition": {
      title: "Atomic Composition and Neutrality",
      subtitle: "Sort each statement under Proton, Neutron or Electron.",
      kind: "sort",
      categories: [
        { id: "proton", label: "Proton" },
        { id: "neutron", label: "Neutron" },
        { id: "electron", label: "Electron" },
      ],
      items: [
        { id: "pi1", label: "Carries a positive charge and sits in the nucleus", category: "proton" },
        { id: "pi2", label: "The number of protons decides which element an atom is", category: "proton" },
        { id: "pi3", label: "No charge and about the same mass as a proton", category: "neutron" },
        { id: "pi4", label: "Counted with the protons, the neutrons give the mass number", category: "neutron" },
        { id: "pi5", label: "Carries a negative charge, has almost no mass compared with a proton", category: "electron" },
        { id: "pi6", label: "Occupies the shells around the nucleus", category: "electron" },
      ],
    },
    "nuclear-nuclide-notation": {
      title: "Nuclide Notation and Isotopes",
      subtitle: "Drag each nuclide or term onto the count or the definition it belongs with.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "6 protons and 6 neutrons", label: "Carbon-12" },
        { id: "ph2", target: "6 protons and 8 neutrons", label: "Carbon-14" },
        { id: "ph3", target: "Same number of protons but different numbers of neutrons", label: "Isotopes" },
        { id: "ph4", target: "One proton and one neutron", label: "Deuterium" },
        { id: "ph5", target: "The number of protons plus neutrons", label: "The mass number" },
      ],
    },
    "nuclear-shell-model": {
      title: "Shell Model and the Periodic Table",
      subtitle: "Drag each term onto the statement that describes it.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "The number of electrons in the outer shell", label: "The group number" },
        { id: "ph2", target: "The number of occupied shells", label: "The period number" },
        { id: "ph3", target: "The configuration 2, 8, 1", label: "Sodium" },
        { id: "ph4", target: "Seven outer electrons", label: "Chlorine" },
        { id: "ph5", target: "A full outer shell, so they are unreactive", label: "The noble gases" },
        { id: "ph6", target: "Says nothing about the nucleus", label: "The shell model" },
      ],
    },
    "nuclear-marie-curie": {
      title: "Marie Curie's Work and Radioactivity",
      subtitle: "Drag each name or substance onto what it did in the story.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "Found that uranium salts fogged a photographic plate", label: "Becquerel" },
        { id: "ph2", target: "Far more radioactive than uranium", label: "Polonium and radium" },
        { id: "ph3", target: "Awarded the Nobel Prize in Chemistry in 1911", label: "Marie Curie" },
        { id: "ph4", target: "Used in early cancer treatment", label: "Radium" },
        { id: "ph5", target: "Comes from the atoms themselves, not from a chemical reaction", label: "Radioactivity" },
      ],
    },
    "nuclear-fields-on-emissions": {
      title: "Effects of Electric and Magnetic Fields on Emissions",
      subtitle: "Drag each emission onto the way it behaves in a field.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "Bends towards the negative plate", label: "Alpha particles" },
        { id: "ph2", target: "Bends towards the positive plate", label: "Beta particles" },
        { id: "ph3", target: "Pass through undeflected", label: "Gamma rays" },
        { id: "ph4", target: "Depends on the charge and the mass of the particle", label: "The amount of bending" },
        { id: "ph5", target: "Bends charged particles too", label: "A magnetic field" },
      ],
    },
    "nuclear-reaction-equations": {
      title: "Interpreting Nuclear Reactions",
      subtitle: "Drag each decay or rule onto what it does to the nucleus.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "The mass number falls by 4 and the atomic number falls by 2", label: "Alpha decay" },
        { id: "ph2", target: "The mass number is unchanged and the atomic number rises by 1", label: "Beta decay" },
        { id: "ph3", target: "Decays to nitrogen-14 plus a beta particle", label: "Carbon-14" },
        { id: "ph4", target: "No change to either number", label: "Gamma emission" },
        { id: "ph5", target: "The mass numbers and the atomic numbers must both add up on each side", label: "A balanced nuclear equation" },
        { id: "ph6", target: "Changed into oxygen-17 plus a proton", label: "Nitrogen-14" },
      ],
    },
    "nuclear-radioisotope-applications": {
      title: "Applications of Radio-Isotopes",
      subtitle: "Sort each use under Medicine, Industry or Archaeology.",
      kind: "sort",
      categories: [
        { id: "med", label: "Medicine" },
        { id: "ind", label: "Industry" },
        { id: "arch", label: "Archaeology" },
      ],
      items: [
        { id: "pi1", label: "Is used as a tracer in medical imaging", category: "med" },
        { id: "pi2", label: "Radiotherapy to destroy cancer cells", category: "med" },
        { id: "pi3", label: "The alpha source in a smoke detector", category: "ind" },
        { id: "pi4", label: "A beta or gamma source measures the thickness of paper", category: "ind" },
        { id: "pi5", label: "A tracer added to a pipeline shows up a leak", category: "ind" },
        { id: "pi6", label: "Dating once-living material", category: "arch" },
        { id: "pi7", label: "Uranium-238, with a half-life of about 4500 million years, dates rocks", category: "arch" },
      ],
    },
    "nuclear-energy-from-reactions": {
      title: "Energy from Nuclear Reactions",
      subtitle: "Drag each term onto the statement that describes it.",
      kind: "match",
      pairs: [
        { id: "ph1", target: "The small loss of mass that appears as energy", label: "The mass defect" },
        { id: "ph2", target: "Splits into two lighter nuclei", label: "Fission" },
        { id: "ph3", target: "Can cause further fissions", label: "A chain reaction" },
        { id: "ph4", target: "Hydrogen nuclei join to form helium", label: "Fusion" },
        { id: "ph5", target: "Where c is the speed of light", label: "E = mc squared" },
        { id: "ph6", target: "Needs only a small mass of uranium each year", label: "A nuclear power station" },
      ],
    },
    "nuclear-energy-utilisation": {
      title: "Utilisation of Nuclear Energy",
      subtitle: "Sort each statement under Advantage, Disadvantage or Part of the reactor.",
      kind: "sort",
      categories: [
        { id: "adv", label: "Advantage" },
        { id: "dis", label: "Disadvantage" },
        { id: "part", label: "Part of the reactor" },
      ],
      items: [
        { id: "pi1", label: "A small mass of fuel gives a very large amount of energy", category: "adv" },
        { id: "pi2", label: "Does not produce carbon dioxide", category: "adv" },
        { id: "pi3", label: "Radioactive waste that stays hazardous for thousands of years", category: "dis" },
        { id: "pi4", label: "Expensive to build and to decommission", category: "dis" },
        { id: "pi5", label: "Uranium is a non-renewable fuel", category: "dis" },
        { id: "pi6", label: "A moderator such as graphite or water slows the fast neutrons down", category: "part" },
        { id: "pi7", label: "Control rods of boron or cadmium absorb neutrons", category: "part" },
        { id: "pi8", label: "Thick concrete and steel shielding", category: "part" },
      ],
    },
    // ---- Physics Section C (Waves and Optics) coverage build: five
    //      net-new lessons, each with its own topic-matched set. Physics is
    //      type-keyed, so a lesson without its own set would silently show
    //      another lesson's deck. Section D (em-) and Section E (nuclear-)
    //      sets are added by their own authors above.
    "waves-sources-and-uses-of-electromagnetic-waves": {
      title: "Sources and Uses of Electromagnetic Waves",
      subtitle: "Sort each statement under Sources or Uses.",
      kind: "sort",
      categories: [
        { id: "source", label: "Sources" },
        { id: "use", label: "Uses" },
      ],
      items: [
        { id: "e1", label: "Oscillating charges in an aerial", category: "source" },
        { id: "e2", label: "A magnetron or a dish aerial", category: "source" },
        { id: "e3", label: "Fast electrons are stopped by a metal target", category: "source" },
        { id: "e4", label: "Broadcasting and mobile phones", category: "use" },
        { id: "e5", label: "Radar, satellite links and cooking", category: "use" },
        { id: "e6", label: "Photographing bones and luggage", category: "use" },
      ],
    },
    "waves-theories-of-light": {
      title: "Theories of Light",
      subtitle: "Drag each idea onto the statement that describes it.",
      kind: "match",
      pairs: [
        { id: "e1", target: "Light is a stream of tiny particles that travel in straight lines", label: "Corpuscular theory" },
        { id: "e2", target: "Light is a disturbance that spreads out from its source", label: "Wave theory" },
        { id: "e3", target: "Wave behaviours that particles cannot produce", label: "Diffraction and interference" },
        { id: "e4", target: "Showed that light travels more slowly in water than in air", label: "Jean Foucault" },
        { id: "e5", target: "Light also delivers its energy in small packets", label: "The photoelectric effect" },
      ],
    },
    "waves-youngs-double-slit-experiment": {
      title: "Young's Double Slit Experiment",
      subtitle: "Drag each idea onto the statement that describes it.",
      kind: "match",
      pairs: [
        { id: "e1", target: "Send out light of the same frequency that stays in step", label: "Coherent sources" },
        { id: "e2", target: "The waves reinforce each other and a bright fringe appears", label: "A bright fringe" },
        { id: "e3", target: "The waves cancel each other and a dark fringe appears", label: "A dark fringe" },
        { id: "e4", target: "Widens the fringes", label: "Increasing the distance to the screen" },
        { id: "e5", target: "Widens them as well, because red light has the longer wavelength", label: "Using red light instead of blue light" },
      ],
    },
    "waves-rectilinear-propagation-of-light": {
      title: "Rectilinear Propagation of Light",
      subtitle: "Drag each idea onto the statement that describes it.",
      kind: "match",
      pairs: [
        { id: "e1", target: "Light travels in straight lines through a uniform medium", label: "Rectilinear propagation" },
        { id: "e2", target: "One fully dark region, called the umbra", label: "Umbra" },
        { id: "e3", target: "A dark umbra with a partly lit region around it, called the penumbra", label: "Penumbra" },
        { id: "e4", target: "Forms a real, inverted image because light travels in straight lines", label: "A pin-hole camera" },
        { id: "e5", target: "Lets in more light but blurs the image", label: "Making the hole larger" },
      ],
    },
    "waves-focal-length-determination": {
      title: "Focal Length Determination",
      subtitle: "Drag each method or idea onto the statement that describes it.",
      kind: "match",
      pairs: [
        { id: "e1", target: "The image then forms at the principal focus", label: "The distant object method" },
        { id: "e2", target: "Put into the lens formula 1 / f = 1 / u + 1 / v", label: "The u-v method" },
        { id: "e3", target: "A straight line whose intercepts give 1 / f", label: "A graph of 1 / v against 1 / u" },
        { id: "e4", target: "The pin is moved until it coincides exactly with its own image", label: "The plane mirror method" },
        { id: "e5", target: "Averaging several readings reduces the effect of an error in any one of them", label: "Judging the sharpest image by eye" },
      ],
    },
  },
  chemistry: {
  // ---- Chemistry Section C (Inorganic Chemistry) coverage build: 18 net-new
  //      lessons, each with its own topic-matched set. Sections A (chem-) and
  //      B (org-) add their own keys to this same block. Every id below is a real
  //      lesson id in content/chemistry/modules.json.
    "inorg-metal-properties": {
      title: "Physical and Chemical Properties of Metals",
      subtitle: "Sort each property under Physical property or Chemical property.",
      kind: "sort",
      categories: [
        { id: "physical", label: "Physical property" },
        { id: "chemical", label: "Chemical property" },
      ],
      items: [
        { id: "i1", label: "Metals have a shiny lustre", category: "physical" },
        { id: "i2", label: "Metals are malleable, so they can be hammered into sheets", category: "physical" },
        { id: "i3", label: "Metals are ductile, so they can be drawn into wires", category: "physical" },
        { id: "i4", label: "Metals are good conductors of heat and electricity", category: "physical" },
        { id: "i5", label: "Metals react with oxygen to form basic oxides", category: "chemical" },
        { id: "i6", label: "Metals react with dilute acids to release hydrogen gas", category: "chemical" },
      ],
    },
    "inorg-reactions-of-metallic-compounds": {
      title: "Reactions of Metallic Compounds",
      subtitle: "Sort each statement under Metal carbonate or Metal oxide and metal hydroxide.",
      kind: "sort",
      categories: [
        { id: "carbonate", label: "Metal carbonate" },
        { id: "oxide", label: "Metal oxide and metal hydroxide" },
      ],
      items: [
        { id: "i1", label: "Reacts with dilute acids to form a salt, water and carbon dioxide gas", category: "carbonate" },
        { id: "i2", label: "The gas can be identified by bubbling it through limewater, which turns milky", category: "carbonate" },
        { id: "i3", label: "Copper(II) carbonate decomposes on heating to form copper(II) oxide and carbon dioxide", category: "carbonate" },
        { id: "i4", label: "They react with acids to form a salt and water", category: "oxide" },
        { id: "i5", label: "Sodium hydroxide is an alkali when it dissolves in water", category: "oxide" },
        { id: "i6", label: "Copper(II) oxide is a basic oxide", category: "oxide" },
      ],
    },
    "inorg-reactivity-series": {
      title: "Reactivity Series of Metals",
      subtitle: "Sort each statement under More reactive than hydrogen or Less reactive than hydrogen.",
      kind: "sort",
      categories: [
        { id: "more", label: "More reactive than hydrogen" },
        { id: "less", label: "Less reactive than hydrogen" },
      ],
      items: [
        { id: "i1", label: "Potassium and sodium react violently with cold water", category: "more" },
        { id: "i2", label: "They react with dilute acids but not with cold water", category: "more" },
        { id: "i3", label: "Iron displaces copper from copper(II) sulphate solution", category: "more" },
        { id: "i4", label: "They do not react with dilute acids at all", category: "less" },
        { id: "i5", label: "Silver and gold are found free in the earth", category: "less" },
        { id: "i6", label: "A metal below hydrogen is less reactive than hydrogen and will not", category: "less" },
      ],
    },
    "inorg-extraction-of-aluminium-and-iron": {
      title: "Extraction of Aluminium and Iron",
      subtitle: "Sort each statement under Extraction of aluminium or Extraction of iron.",
      kind: "sort",
      categories: [
        { id: "al", label: "Extraction of aluminium" },
        { id: "fe", label: "Extraction of iron" },
      ],
      items: [
        { id: "i1", label: "The aluminium oxide is dissolved in molten cryolite", category: "al" },
        { id: "i2", label: "Aluminium forms at the negative electrode and is tapped off", category: "al" },
        { id: "i3", label: "Aluminium is too reactive to be reduced by carbon, so it needs electrolysis", category: "al" },
        { id: "i4", label: "The furnace is charged with iron ore, coke and limestone", category: "fe" },
        { id: "i5", label: "Carbon monoxide reduces the iron oxide to molten iron", category: "fe" },
        { id: "i6", label: "The limestone removes the sandy impurities as slag", category: "fe" },
      ],
    },
    "inorg-alloys-and-uses": {
      title: "Metal Alloys and Uses",
      subtitle: "Drag each alloy onto what it is made from and used for.",
      kind: "match",
      pairs: [
        { id: "i1", target: "An alloy of copper and zinc, used for door fittings and musical instruments", label: "Brass" },
        { id: "i2", target: "An alloy of copper and tin, used for statues and coins", label: "Bronze" },
        { id: "i3", target: "An alloy of iron with a little carbon, used for construction", label: "Steel" },
        { id: "i4", target: "Contains chromium and nickel, which resist rusting, so it is used for cutlery and sinks", label: "Stainless steel" },
        { id: "i5", target: "An aluminium alloy used in aircraft because it is light and strong", label: "Duralumin" },
      ],
    },
    "inorg-corrosion-of-metals": {
      title: "Corrosion of Metals",
      subtitle: "Drag each method onto how it prevents rusting.",
      kind: "match",
      pairs: [
        { id: "i1", target: "Coats the iron with a layer of paint to keep out air and water", label: "Painting" },
        { id: "i2", target: "Coats moving parts to keep out air and water", label: "Oiling or greasing" },
        { id: "i3", target: "Coats the iron with zinc", label: "Galvanising" },
        { id: "i4", target: "Zinc is more reactive than iron and corrodes instead", label: "Sacrificial protection" },
      ],
    },
    "inorg-metals-and-living-systems": {
      title: "Impact of Metals on Living Systems",
      subtitle: "Sort each metal under Essential metal or Toxic metal.",
      kind: "sort",
      categories: [
        { id: "essential", label: "Essential metal" },
        { id: "toxic", label: "Toxic metal" },
      ],
      items: [
        { id: "i1", label: "Iron is needed to make haemoglobin, which carries oxygen in the blood", category: "essential" },
        { id: "i2", label: "Calcium builds bones and teeth", category: "essential" },
        { id: "i3", label: "Zinc is needed for growth and for healing wounds", category: "essential" },
        { id: "i4", label: "Lead damages the brain and the nervous system", category: "toxic" },
        { id: "i5", label: "Mercury poisons the kidneys and the brain", category: "toxic" },
        { id: "i6", label: "Lead and mercury build up in the body instead of being removed", category: "toxic" },
      ],
    },
    "inorg-nonmetal-properties": {
      title: "Physical and Chemical Properties of Non-Metals",
      subtitle: "Sort each property under Physical property or Chemical property.",
      kind: "sort",
      categories: [
        { id: "physical", label: "Physical property" },
        { id: "chemical", label: "Chemical property" },
      ],
      items: [
        { id: "i1", label: "Non-metals are usually dull and do not have a shiny lustre", category: "physical" },
        { id: "i2", label: "Non-metals are poor conductors of heat and electricity", category: "physical" },
        { id: "i3", label: "Most non-metals are brittle when solid and have low melting and boiling points", category: "physical" },
        { id: "i4", label: "Non-metals react with metals to form ionic compounds", category: "chemical" },
        { id: "i5", label: "Non-metals react with oxygen to form acidic oxides", category: "chemical" },
        { id: "i6", label: "They gain electrons to form negative ions", category: "chemical" },
      ],
    },
    "inorg-preparation-of-gases": {
      title: "Laboratory Preparation and Uses of Gases",
      subtitle: "Drag each gas onto how it is prepared.",
      kind: "match",
      pairs: [
        { id: "i1", target: "Prepared by decomposing hydrogen peroxide with manganese(IV) oxide", label: "Oxygen" },
        { id: "i2", target: "Prepared by adding zinc to dilute hydrochloric acid", label: "Hydrogen" },
        { id: "i3", target: "Prepared by adding dilute hydrochloric acid to calcium carbonate", label: "Carbon dioxide" },
        { id: "i4", target: "Prepared by oxidising concentrated hydrochloric acid with manganese(IV) oxide", label: "Chlorine" },
      ],
    },
    "inorg-uses-of-nonmetals": {
      title: "Uses of Non-Metals and Compounds",
      subtitle: "Drag each non-metal or compound onto its use.",
      kind: "match",
      pairs: [
        { id: "i1", target: "Fills food packaging to keep food fresh", label: "Nitrogen" },
        { id: "i2", target: "Kills bacteria in drinking water and in swimming pools", label: "Chlorine" },
        { id: "i3", target: "Used to make sulphuric acid and to vulcanise rubber", label: "Sulphur" },
        { id: "i4", target: "Used to make fertilisers, which help crops grow", label: "Ammonia" },
        { id: "i5", target: "Used in pencils and as electrodes", label: "Graphite" },
      ],
    },
    "inorg-environmental-impact-of-nonmetals": {
      title: "Environmental Impact of Non-Metals",
      subtitle: "Drag each gas onto its effect on the environment.",
      kind: "match",
      pairs: [
        { id: "i1", target: "A greenhouse gas that traps heat in the atmosphere", label: "Carbon dioxide" },
        { id: "i2", target: "A poisonous gas that reduces the amount of oxygen the blood can carry", label: "Carbon monoxide" },
        { id: "i3", target: "Dissolves in rain water to form acid rain", label: "Sulphur dioxide" },
        { id: "i4", target: "Form acid rain and smog", label: "The oxides of nitrogen" },
      ],
    },
    "inorg-properties-of-water": {
      title: "Unique Properties of Water",
      subtitle: "Drag each property onto what it causes.",
      kind: "match",
      pairs: [
        { id: "i1", target: "Heats up and cools down slowly", label: "High specific heat capacity" },
        { id: "i2", target: "Dissolves many substances", label: "Excellent solvent" },
        { id: "i3", target: "Ice floats on water", label: "Ice is less dense than liquid water" },
        { id: "i4", target: "Small insects can walk on water", label: "High surface tension" },
      ],
    },
    "inorg-water-hardness": {
      title: "Solvent Properties and Water Hardness",
      subtitle: "Sort each statement under Hard water or Soft water.",
      kind: "sort",
      categories: [
        { id: "hard", label: "Hard water" },
        { id: "soft", label: "Soft water" },
      ],
      items: [
        { id: "i1", label: "Hard water contains dissolved calcium and magnesium salts", category: "hard" },
        { id: "i2", label: "It does not lather easily with soap", category: "hard" },
        { id: "i3", label: "It leaves scale in kettles and pipes when it is heated", category: "hard" },
        { id: "i4", label: "Soft water contains few dissolved minerals", category: "soft" },
        { id: "i5", label: "Soft water lathers easily with soap", category: "soft" },
      ],
    },
    "inorg-water-treatment": {
      title: "Water Treatment for Domestic Use",
      subtitle: "Drag each stage onto what it does.",
      kind: "match",
      pairs: [
        { id: "i1", target: "Removes large debris such as leaves and sticks", label: "Screening" },
        { id: "i2", target: "Lets the heavier particles settle to the bottom", label: "Sedimentation" },
        { id: "i3", target: "Removes solid particles by passing the water through beds of sand and gravel", label: "Filtration" },
        { id: "i4", target: "Kills bacteria and germs", label: "Chlorination" },
      ],
    },
    "inorg-green-chemistry": {
      title: "Green Chemistry Principles",
      subtitle: "Drag each principle onto what it means.",
      kind: "match",
      pairs: [
        { id: "i1", target: "Better to prevent waste than to clean it up afterwards", label: "Prevention" },
        { id: "i2", target: "As many of the reactant atoms as possible end up in the product", label: "Atom economy" },
        { id: "i3", target: "Processes that use and make safer chemicals", label: "Less hazardous chemical synthesis" },
        { id: "i4", target: "Raw materials that can be replaced, such as plant material", label: "Renewable feedstocks" },
        { id: "i5", target: "Runs reactions at room temperature and pressure", label: "Energy efficiency" },
      ],
    },
    "inorg-identification-of-cations": {
      title: "Identification of Cations",
      subtitle: "Sort each result under Flame test or Sodium hydroxide test.",
      kind: "sort",
      categories: [
        { id: "flame", label: "Flame test" },
        { id: "naoh", label: "Sodium hydroxide test" },
      ],
      items: [
        { id: "i1", label: "Sodium gives a yellow flame", category: "flame" },
        { id: "i2", label: "Potassium gives a lilac flame", category: "flame" },
        { id: "i3", label: "Calcium gives a brick-red flame", category: "flame" },
        { id: "i4", label: "Copper(II) gives a blue precipitate with sodium hydroxide", category: "naoh" },
        { id: "i5", label: "Iron(II) gives a green precipitate", category: "naoh" },
        { id: "i6", label: "Iron(III) gives a brown precipitate", category: "naoh" },
      ],
    },
    "inorg-identification-of-anions": {
      title: "Identification of Anions",
      subtitle: "Drag each anion onto its test.",
      kind: "match",
      pairs: [
        { id: "i1", target: "Fizzes with dilute acid, and the gas released turns limewater milky", label: "Carbonate" },
        { id: "i2", target: "Gives a white precipitate with silver nitrate solution", label: "Chloride" },
        { id: "i3", target: "Gives a white precipitate with barium chloride solution", label: "Sulphate" },
        { id: "i4", target: "Identified by the brown ring test", label: "Nitrate" },
      ],
    },
    "inorg-identification-of-gases": {
      title: "Identification of Gases",
      subtitle: "Drag each gas onto its test.",
      kind: "match",
      pairs: [
        { id: "i1", target: "Relights a glowing splint", label: "Oxygen" },
        { id: "i2", target: "Burns with a squeaky pop", label: "Hydrogen" },
        { id: "i3", target: "Turns limewater milky", label: "Carbon dioxide" },
        { id: "i4", target: "Bleaches damp blue litmus paper", label: "Chlorine" },
        { id: "i5", target: "Turns damp red litmus paper blue", label: "Ammonia" },
      ],
    },
    // ---- Chemistry Section A (Principles of Chemistry) coverage build,
    //      19 net-new lessons, each with its own topic-matched set;
    //      the 9 frozen lessons stay type-keyed via subjectTypeSets.chemistry.
    "chem-pure-substances-and-mixtures": {
      title: "Pure Substances and Mixtures",
      subtitle: "Sort each example under Pure substance or Mixture.",
      kind: "sort",
      categories: [
        { id: "pure", label: "Pure substance" },
        { id: "mixture", label: "Mixture" },
      ],
      items: [
        { id: "e1", label: "Cannot be broken down into anything simpler by chemical means", category: "pure" },
        { id: "e2", label: "Water, H₂O", category: "pure" },
        { id: "e3", label: "Made of only one kind of particle, with a fixed composition", category: "pure" },
        { id: "e4", label: "Melts and boils at one fixed temperature", category: "pure" },
        { id: "e5", label: "Air, sea water and crude oil", category: "mixture" },
        { id: "e6", label: "Two or more substances that are not chemically joined", category: "mixture" },
        { id: "e7", label: "The parts of a mixture can be separated by physical means", category: "mixture" },
        { id: "e8", label: "Melts over a range of temperatures", category: "mixture" },
      ],
    },
    "chem-solutions-suspensions-and-colloids": {
      title: "Solutions, Suspensions, and Colloids",
      subtitle: "Sort each mixture under Solution, Suspension or Colloid.",
      kind: "sort",
      categories: [
        { id: "solution", label: "Solution" },
        { id: "suspension", label: "Suspension" },
        { id: "colloid", label: "Colloid" },
      ],
      items: [
        { id: "e1", label: "Dissolved particles are single ions or molecules", category: "solution" },
        { id: "e2", label: "Clear and does not settle on standing", category: "solution" },
        { id: "e3", label: "Too small to see or to be trapped by filter paper", category: "solution" },
        { id: "e4", label: "Chalk powder shaken in water", category: "suspension" },
        { id: "e5", label: "Settle out when the mixture is left to stand", category: "suspension" },
        { id: "e6", label: "Separated by filtration", category: "suspension" },
        { id: "e7", label: "Looks cloudy but stable, as in milk or fog", category: "colloid" },
        { id: "e8", label: "Particles larger than a solution but too small to settle", category: "colloid" },
      ],
    },
    "chem-solubility-and-separation-techniques": {
      title: "Solubility and Separation Techniques",
      subtitle: "Drag each technique onto the mixture it separates.",
      kind: "match",
      pairs: [
        { id: "e1", target: "Separates an insoluble solid from a liquid", label: "Filtration" },
        { id: "e2", target: "Recover a dissolved solid by removing the solvent", label: "Evaporation and crystallisation" },
        { id: "e3", target: "Separates a solvent from a solution by boiling and condensing the vapour", label: "Simple distillation" },
        { id: "e4", target: "Separates two miscible liquids with different boiling points", label: "Fractional distillation" },
        { id: "e5", target: "Separates the different coloured solutes in a mixture", label: "Paper chromatography" },
      ],
    },
    "chem-sucrose-extraction": {
      title: "Sucrose Extraction",
      subtitle: "Drag each stage onto what happens at that stage.",
      kind: "match",
      pairs: [
        { id: "e1", target: "Crush the harvested cane between rollers and press out the juice", label: "Crushing" },
        { id: "e2", target: "Neutralises its acidity and causes impurities to settle out", label: "Clarification" },
        { id: "e3", target: "Heated to evaporate much of the water, concentrating it into a thick syrup", label: "Evaporation" },
        { id: "e4", target: "Boiled until crystals of raw sugar form", label: "Crystallisation" },
        { id: "e5", target: "Spun in a centrifuge to separate the brown crystals from the syrup", label: "Centrifuge" },
      ],
    },
    "chem-metallic-bonding": {
      title: "Metallic Bonding",
      subtitle: "Drag each feature onto the property it explains.",
      kind: "match",
      pairs: [
        { id: "e1", target: "Free to move throughout the structure", label: "A sea of delocalised electrons" },
        { id: "e2", target: "Can slide over one another without the bonding breaking", label: "Layers of positive ions" },
        { id: "e3", target: "The metal can be hammered into shape or drawn into a wire", label: "Malleable and ductile" },
        { id: "e4", target: "Usually harder than the pure metal because the different-sized atoms stop the layers from sliding", label: "An alloy" },
      ],
    },
    "chem-avogadros-law": {
      title: "Avogadro's Law",
      subtitle: "Drag each term onto the statement that describes it.",
      kind: "match",
      pairs: [
        { id: "e1", target: "Equal volumes of all gases, at the same temperature and pressure, contain the same number of molecules", label: "Avogadro's law" },
        { id: "e2", target: "The volume of one mole of a gas", label: "Molar volume" },
        { id: "e3", target: "The molar volume of a gas is about 24 cubic decimetres", label: "Room temperature and pressure" },
        { id: "e4", target: "Equals volume divided by the molar volume", label: "Amount in moles" },
      ],
    },
    "chem-chemical-equations-and-conservation": {
      title: "Chemical Equations and Conservation of Matter",
      subtitle: "Drag each term onto what it means.",
      kind: "match",
      pairs: [
        { id: "e1", target: "In front of the formulae, never change the formulae themselves", label: "Coefficients" },
        { id: "e2", target: "Atoms are neither created nor destroyed, only rearranged", label: "Law of conservation of mass" },
        { id: "e3", target: "The reactants on the left and the products on the right of an arrow", label: "Chemical equation" },
        { id: "e4", target: "Equals the total mass of the products", label: "Total mass of the reactants" },
      ],
    },
    "chem-salt-preparation": {
      title: "Salt Preparation",
      subtitle: "Drag each route or method onto the salt it produces.",
      kind: "match",
      pairs: [
        { id: "e1", target: "A salt and hydrogen gas", label: "Reacting an acid with a metal" },
        { id: "e2", target: "A salt and water", label: "A metal oxide or hydroxide" },
        { id: "e3", target: "A salt, water and carbon dioxide", label: "A carbonate" },
        { id: "e4", target: "The two solutions are mixed until neutral", label: "Titration" },
        { id: "e5", target: "Mixes two soluble salt solutions so that the insoluble salt forms as a solid", label: "Precipitation" },
      ],
    },
    "chem-uses-and-dangers-of-salts": {
      title: "Uses and Dangers of Salts",
      subtitle: "Sort each statement under Uses or Dangers.",
      kind: "sort",
      categories: [
        { id: "use", label: "Uses" },
        { id: "danger", label: "Dangers" },
      ],
      items: [
        { id: "e1", label: "Sodium chloride flavours and preserves food", category: "use" },
        { id: "e2", label: "Ammonium salts supply the nitrogen in fertilisers", category: "use" },
        { id: "e3", label: "Calcium sulphate is used in plaster and plaster of Paris", category: "use" },
        { id: "e4", label: "Sodium hydrogencarbonate is a raising agent in baking", category: "use" },
        { id: "e5", label: "Heavy-metal salts such as those of lead and mercury are poisonous and must be kept out of food and water", category: "danger" },
        { id: "e6", label: "Excessive salt in the diet raises blood pressure", category: "danger" },
        { id: "e7", label: "Corrodes metal and damages plants at high concentration", category: "danger" },
      ],
    },
    "chem-conduction-and-electrolytes": {
      title: "Conduction and Electrolytes",
      subtitle: "Sort each substance under Electrolyte or Non-electrolyte.",
      kind: "sort",
      categories: [
        { id: "electrolyte", label: "Electrolyte" },
        { id: "non", label: "Non-electrolyte" },
      ],
      items: [
        { id: "e1", label: "Molten sodium chloride", category: "electrolyte" },
        { id: "e2", label: "Sodium chloride solution", category: "electrolyte" },
        { id: "e3", label: "Acids and alkalis", category: "electrolyte" },
        { id: "e4", label: "Electrolytic conduction is always accompanied by chemical change", category: "electrolyte" },
        { id: "e5", label: "Sugar solution", category: "non" },
        { id: "e6", label: "Pure water", category: "non" },
        { id: "e7", label: "Covalent liquids such as ethanol", category: "non" },
        { id: "e8", label: "Dissolves without forming ions", category: "non" },
      ],
    },
    "chem-electrolysis-principles": {
      title: "Electrolysis Principles",
      subtitle: "Drag each term onto the statement that describes it.",
      kind: "match",
      pairs: [
        { id: "e1", target: "The decomposition of a molten or dissolved ionic compound by passing an electric current through it", label: "Electrolysis" },
        { id: "e2", target: "The electrode joined to the negative terminal, where cations are reduced", label: "Cathode" },
        { id: "e3", target: "The electrode joined to the positive terminal, where anions are oxidised", label: "Anode" },
        { id: "e4", target: "Move to the cathode and gain electrons", label: "Cations" },
        { id: "e5", target: "Move to the anode and lose electrons", label: "Anions" },
      ],
    },
    "chem-factors-affecting-electrolysis": {
      title: "Factors Affecting Electrolysis",
      subtitle: "Drag each factor onto how it decides the products.",
      kind: "match",
      pairs: [
        { id: "e1", target: "The less reactive a metal, the more easily its ion is discharged at the cathode", label: "Position in the reactivity series" },
        { id: "e2", target: "A more concentrated ion is more likely to be discharged", label: "Concentration" },
        { id: "e3", target: "Some electrodes are inert while others take part in the reaction", label: "The nature of the electrode" },
        { id: "e4", target: "If the metal is above hydrogen in the reactivity series", label: "Hydrogen" },
        { id: "e5", target: "In concentrated sodium chloride solution the chloride ions are discharged", label: "Chlorine" },
      ],
    },
    "chem-faraday-constant-and-calculations": {
      title: "Faraday Constant and Calculations",
      subtitle: "Drag each term onto the statement that describes it.",
      kind: "match",
      pairs: [
        { id: "e1", target: "The product of the current in amperes and the time in seconds", label: "Quantity of electricity" },
        { id: "e2", target: "The charge on one mole of electrons, 96 500 coulombs", label: "Faraday constant" },
        { id: "e3", target: "Equals the charge divided by 96 500", label: "Moles of electrons transferred" },
        { id: "e4", target: "Needs n moles of electrons", label: "Forming one mole of a metal of charge n+" },
      ],
    },
    "chem-industrial-electrolysis": {
      title: "Industrial Electrolysis",
      subtitle: "Drag each process onto its products.",
      kind: "match",
      pairs: [
        { id: "e1", target: "Chlorine at the anode, hydrogen at the cathode and sodium hydroxide in the solution", label: "Chlor-alkali process" },
        { id: "e2", target: "By the electrolysis of molten aluminium oxide", label: "Aluminium is extracted" },
        { id: "e3", target: "The impure copper is the anode and pure copper is deposited on the cathode", label: "Copper purification" },
        { id: "e4", target: "The oxide is dissolved in molten cryolite to lower its melting point", label: "Cryolite" },
      ],
    },
    "chem-reaction-rate-definition-and-factors": {
      title: "Reaction Rate Definition and Factors",
      subtitle: "Drag each factor onto how it changes the rate.",
      kind: "match",
      pairs: [
        { id: "e1", target: "Makes the particles move faster and collide more often and more energetically", label: "Raising the temperature" },
        { id: "e2", target: "Puts more particles in the same space and so increases the frequency of collisions", label: "Increasing the concentration" },
        { id: "e3", target: "Exposes more particles to the reaction", label: "Increasing the surface area" },
        { id: "e4", target: "An alternative pathway of lower activation energy", label: "A catalyst" },
      ],
    },
    "chem-rate-data-and-graphs": {
      title: "Interpreting Rate Data and Graphs",
      subtitle: "Drag each feature onto what it shows.",
      kind: "match",
      pairs: [
        { id: "e1", target: "Means a faster reaction", label: "A steeper gradient" },
        { id: "e2", target: "The rate of reaction at any moment", label: "The gradient of the amount-time graph" },
        { id: "e3", target: "It has stopped", label: "The graph becomes horizontal" },
        { id: "e4", target: "Gives a steeper initial gradient and reaches the same final amount sooner", label: "A higher temperature" },
      ],
    },
    "chem-exothermic-and-endothermic-reactions": {
      title: "Exothermic and Endothermic Reactions",
      subtitle: "Sort each change under Exothermic or Endothermic.",
      kind: "sort",
      categories: [
        { id: "exo", label: "Exothermic" },
        { id: "endo", label: "Endothermic" },
      ],
      items: [
        { id: "e1", label: "Combustion", category: "exo" },
        { id: "e2", label: "The neutralisation of an acid", category: "exo" },
        { id: "e3", label: "The reaction of a metal with an acid", category: "exo" },
        { id: "e4", label: "Releases heat energy to its surroundings", category: "exo" },
        { id: "e5", label: "Thermal decomposition", category: "endo" },
        { id: "e6", label: "Photosynthesis", category: "endo" },
        { id: "e7", label: "Absorbs heat energy from its surroundings", category: "endo" },
      ],
    },
    "chem-energy-profile-diagrams": {
      title: "Energy Profile Diagrams",
      subtitle: "Drag each feature onto what it shows.",
      kind: "match",
      pairs: [
        { id: "e1", target: "The activation energy, the minimum energy that colliding particles must have", label: "The hump in the middle of the profile" },
        { id: "e2", target: "An exothermic reaction", label: "Products lower than the reactants" },
        { id: "e3", target: "An endothermic reaction", label: "Products are at a higher energy" },
        { id: "e4", target: "Lowers the activation energy, so the hump is smaller and the reaction is faster", label: "A catalyst" },
      ],
    },
    "chem-calculating-energy-changes": {
      title: "Calculating Energy Changes",
      subtitle: "Drag each term onto what it means.",
      kind: "match",
      pairs: [
        { id: "e1", target: "The energy needed to break one mole of a bond", label: "Bond energy" },
        { id: "e2", target: "The total energy of bond breaking minus the total energy of bond making", label: "Energy change" },
        { id: "e3", target: "Records the temperature rise or fall of a known mass of water", label: "Calorimetry" },
        { id: "e4", target: "Mass times specific heat capacity times temperature change", label: "Heat transferred" },
      ],
    },
    "org-structural-isomerism": {
      title: "Structural Isomerism",
      subtitle: "Drag each description into the correct isomer.",
      kind: "sort",
      categories: [
        { id: "straight", label: "Butane" },
        { id: "branched", label: "2-Methylpropane" },
      ],
      items: [
        { id: "i1", label: "A straight chain of four carbon atoms", category: "straight" },
        { id: "i2", label: "Boils at a higher temperature", category: "straight" },
        { id: "i3", label: "A branched chain of three carbons with a methyl group attached", category: "branched" },
        { id: "i4", label: "Boils at a lower temperature", category: "branched" },
      ],
    },
    "org-distinguishing-alkanes-and-alkenes": {
      title: "Distinguishing Alkanes and Alkenes",
      subtitle: "Drag each observation into Alkane or Alkene.",
      kind: "sort",
      categories: [
        { id: "alkane", label: "Alkane" },
        { id: "alkene", label: "Alkene" },
      ],
      items: [
        { id: "i1", label: "Has only single bonds", category: "alkane" },
        { id: "i2", label: "Leaves bromine water orange-brown", category: "alkane" },
        { id: "i3", label: "Contains a carbon-carbon double bond", category: "alkene" },
        { id: "i4", label: "Turns bromine water colourless", category: "alkene" },
      ],
    },
    "org-functional-groups": {
      title: "Functional Groups and Their Properties",
      subtitle: "Drag each compound to the functional group it contains.",
      kind: "match",
      pairs: [
        { id: "f1", label: "Ethanol", target: "Contains the -OH hydroxyl group" },
        { id: "f2", label: "Ethanoic acid", target: "Contains the -COOH carboxyl group" },
        { id: "f3", label: "Ethyl ethanoate", target: "Contains the -COO- ester link" },
        { id: "f4", label: "Ethene", target: "Contains a carbon-carbon double bond" },
      ],
    },
    "org-ethanol-and-fermentation": {
      title: "Ethanol and Fermentation",
      subtitle: "Drag each process to what it does to ethanol.",
      kind: "match",
      pairs: [
        { id: "e1", label: "Fermentation", target: "Uses yeast to turn sugars into ethanol" },
        { id: "e2", label: "Hydration of ethene", target: "Reacts ethene with steam over a catalyst" },
        { id: "e3", label: "Combustion", target: "Gives carbon dioxide and water" },
        { id: "e4", label: "Oxidation", target: "Turns ethanol into ethanoic acid" },
      ],
    },
    "org-ethanoic-acid": {
      title: "Ethanoic Acid",
      subtitle: "Drag each property or reaction to its description of ethanoic acid.",
      kind: "match",
      pairs: [
        { id: "a1", label: "A weak acid", target: "Only partly ionises in water" },
        { id: "a2", label: "Vinegar", target: "The acid in vinegar" },
        { id: "a3", label: "With sodium hydroxide", target: "Forms sodium ethanoate and water" },
        { id: "a4", label: "With a carbonate", target: "Gives a salt, water and carbon dioxide" },
      ],
    },
    "org-esters-hydrolysis-and-detergents": {
      title: "Esters, Hydrolysis, and Detergents",
      subtitle: "Drag each statement into Making an ester or Breaking an ester.",
      kind: "sort",
      categories: [
        { id: "make", label: "Making an ester" },
        { id: "break", label: "Breaking an ester" },
      ],
      items: [
        { id: "i1", label: "An alcohol reacts with a carboxylic acid", category: "make" },
        { id: "i2", label: "Produces an ester and water", category: "make" },
        { id: "i3", label: "Water breaks an ester into an alcohol and an acid", category: "break" },
        { id: "i4", label: "Called hydrolysis", category: "break" },
      ],
    },
    "org-polymers": {
      title: "Polymers: Definition and Formation",
      subtitle: "Drag each term to its description.",
      kind: "match",
      pairs: [
        { id: "p1", label: "Polymer", target: "A long chain built from many small molecules" },
        { id: "p2", label: "Monomer", target: "A small molecule that joins up" },
        { id: "p3", label: "Addition polymerisation", target: "Joins monomers without losing any atoms" },
        { id: "p4", label: "Condensation polymerisation", target: "Joins monomers while water is also produced" },
      ],
    },
    "org-polymer-uses": {
      title: "Polymer Uses",
      subtitle: "Drag each use to the polymer it describes.",
      kind: "sort",
      categories: [
        { id: "polythene", label: "Polythene" },
        { id: "pvc", label: "PVC" },
        { id: "nylon", label: "Nylon" },
      ],
      items: [
        { id: "i1", label: "Used to make plastic bags and cling film", category: "polythene" },
        { id: "i2", label: "Used to make pipes and cable insulation", category: "pvc" },
        { id: "i3", label: "Used to make ropes and fishing line", category: "nylon" },
        { id: "i4", label: "Flexible, light and a good insulator", category: "polythene" },
        { id: "i5", label: "Strong and hard-wearing", category: "nylon" },
      ],
    },
  },
};
