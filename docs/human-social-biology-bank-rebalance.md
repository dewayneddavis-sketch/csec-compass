# Human and Social Biology bank re-balance (the one pass, 2026-12-28)

The coverage build took Human and Social Biology to **57 lessons** across the owner's five sections
(A 11 · B 20 · C 5 · D 9 · E 12) and froze both banks while it ran. When Section E closed, 94 of 94
topics were taught by name, but the practice bank held 100 items on **23 lessons** (one lesson
carried 11) and **34 lessons had no practice question at all**; its answer positions sat
**A 89 / B 6 / C 5 / D 0**, so a student who always picked the first option scored 89%. The
knowledge check sat on 25 items over **22 lessons** (three lessons carried two each) with positions
**C 9 / B 8 / A 8 / D 0**. No harness had ever looked at HSB's banks.

This pass is that look and that fix. Branch `content/hsb-bank-rebalance`, one PR against `main`
(`974c558`, the E4 merge).

## The rule

The owner's rule (2026-10-22, restated 2026-12-19): a subject keeps the standard **100** practice
questions unless its lesson count leaves fewer than about **1.6 questions a lesson**, in which case
it takes **150**. Measured:

| subject | lessons | bank | questions per lesson |
|---|---|---|---|
| Physics | 61 | 100 | 1.64 (the shipped floor) |
| **Human and Social Biology** | **57** | **100** | **1.75** |
| Principles of Business | 85 | 150 | 1.76 |
| Mathematics (owner exception) | 63 | 150 | 2.38 |
| Integrated Science (owner exception) | 96 | 200 | 2.08 |

**HSB stays at 100 — 20 a paper, five papers — and takes no entry in `PRACTICE_BANK_OVERRIDES`.**
Every size the harness checks is DERIVED through `practiceBankSize("human-social-biology")`,
`knowledgeCheckSize()` and `questionsPerPaper()` in `src/data/bankSizes.js`; the bank, paper and
knowledge-check sizes are not written as literals in any assertion.

## What the 100 places buy

- **100 items on all 57 lessons** (1 to 3 each: 20 lessons hold one, 31 hold two, 6 hold three).
- **No id renumbered, reused or reassigned.** The highest shipped id was `p115`; the 43 newly
  authored items take `p116`–`p158`.
- **The bank's order is the paper split** (`src/data/practicePapers.js` slices consecutive runs of
  20). The bank is interleaved so every one of the five papers spans all five sections.
- **Answer positions rotated** to 25 / 25 / 25 / 25 (no position above 40%).
- **Knowledge check: 25 items on 25 distinct lessons**, all five sections represented.

## Section totals (practice)

| section | lessons | before | after |
|---|---|---|---|
| hsb-sec-a | 11 | 2 | 19 |
| hsb-sec-b | 20 | 63 | 37 |
| hsb-sec-c | 5 | 10 | 10 |
| hsb-sec-d | 9 | 20 | 16 |
| hsb-sec-e | 12 | 5 | 18 |
| **total** | **57** | **100** | **100** |

Before: A 2 · B 63 · C 10 · D 20 · E 5 (23 lessons drilled).
After: A 19 · B 37 · C 10 · D 16 · E 18 (57 lessons drilled).

## Per-paper section spread

The bank order is the split, so each run of 20 is one paper.

| paper | A | B | C | D | E | total |
|---|---|---|---|---|---|---|
| 1 | 4 | 7 | 2 | 3 | 4 | 20 |
| 2 | 4 | 7 | 2 | 3 | 4 | 20 |
| 3 | 4 | 7 | 2 | 3 | 4 | 20 |
| 4 | 4 | 8 | 2 | 3 | 3 | 20 |
| 5 | 3 | 8 | 2 | 4 | 3 | 20 |

Section C keeps 2 items in every paper (its five lessons carry two each), so the cell pair stays
drilled and Section C appears in all five papers.

## Practice bank by lesson

| lesson | section | title | questions |
|---|---|---|---|
| `hsb-s1-1` | A | Characteristics of Living Organisms | `p116`, `p117` |
| `hsb-s1-2` | A | Unspecialised Cells and Microbes | `p118`, `p119` |
| `hsb-l2-1` | A | Cell Structure and Function | `p101`, `p102` |
| `hsb-s1-3` | A | Passive and Active Transport | `p120`, `p121` |
| `hsb-s1-4` | A | Osmosis and Diffusion Investigations | `p122` |
| `hsb-s1-5` | A | Photosynthesis Process | `p123`, `p124` |
| `hsb-s1-6` | A | Starch Production Investigation | `p125` |
| `hsb-s1-7` | A | Organism Dependence on Plants | `p126` |
| `hsb-s1-8` | A | Food Chains and Food Webs | `p127`, `p128` |
| `hsb-s1-9` | A | Constructing Food Chains and Webs | `p129`, `p130` |
| `hsb-s1-10` | A | Carbon Cycle and Global Warming | `p131`, `p132` |
| `hsb-l1-1` | B | Skeletal and Muscular Systems | `p1`, `p2` |
| `hsb-l1-2` | B | Circulatory and Respiratory Systems | `p3`, `p4`, `p27` |
| `hsb-l1-3` | B | Excretion and the Kidney | `p36`, `p37` |
| `hsb-l1-4` | B | The Eye and the Ear | `p47`, `p49` |
| `hsb-l1-5` | B | The Endocrine System | `p42`, `p43` |
| `hsb-l1-6` | B | Respiration and Energy Release | `p33`, `p35` |
| `hsb-l3-1` | B | Nutrients and a Balanced Diet | `p72`, `p73` |
| `hsb-l3-2` | B | Digestion and Absorption | `p5`, `p81`, `p83` |
| `hsb-l3-3` | B | Teeth and Dental Health | `p88`, `p89` |
| `hsb-l3-4` | B | Vitamins, Minerals and Malnutrition | `p74`, `p76`, `p77` |
| `hsb-l6-2` | B | Family Planning and STIs | `p12`, `p62` |
| `hsb-l6-3` | B | Human Reproduction and Development | `p90`, `p91` |
| `hsb-s2-1` | B | Nutritional Data Representation | `p133` |
| `hsb-s2-2` | B | Respiratory Health and Data Analysis | `p53`, `p134` |
| `hsb-s2-3` | B | Blood Groups and Clotting | `p135` |
| `hsb-s2-4` | B | Heart Diseases and Lymphatic System | `p69`, `p70` |
| `hsb-s2-5` | B | Skeletal System Adverse Factors | `p75` |
| `hsb-s2-6` | B | Nervous System Fundamentals | `p136` |
| `hsb-s2-7` | B | Reflex and Voluntary Actions | `p137` |
| `hsb-s2-8` | B | Reproduction Types and Systems | `p138` |
| `hsb-l2-2` | C | Cell Division | `p103`, `p104` |
| `hsb-l7-1` | C | DNA, Genes and Chromosomes | `p108`, `p109` |
| `hsb-l7-2` | C | Monohybrid Inheritance and Genetic Diagrams | `p110`, `p111` |
| `hsb-l7-3` | C | Sex Determination and Sex-Linked Inheritance | `p112`, `p113` |
| `hsb-l7-4` | C | Variation, Mutation and Genetic Engineering | `p114`, `p115` |
| `hsb-l4-1` | D | Communicable and Non-communicable Diseases | `p7`, `p56`, `p60` |
| `hsb-l4-2` | D | Immunity and Vaccination | `p8`, `p64`, `p99` |
| `hsb-l6-1` | D | Substance Abuse | `p11`, `p52`, `p55` |
| `hsb-s4-1` | D | Respiratory Diseases | `p139`, `p140` |
| `hsb-s4-2` | D | Sexually Transmitted Infections | `p141` |
| `hsb-s4-3` | D | STIs and Pregnancy | `p142` |
| `hsb-s4-4` | D | Disease Impact on Population | `p143` |
| `hsb-s4-5` | D | Vector Control Methods | `p144` |
| `hsb-s4-6` | D | Antibiotics and Antifungal Agents | `p145` |
| `hsb-l5-1` | E | Water Supply and Pollution | `p9`, `p106` |
| `hsb-l5-2` | E | Waste Management | `p107` |
| `hsb-s5-1` | E | Pollution Control Methods | `p146` |
| `hsb-s5-2` | E | Domestic Water Purification | `p147` |
| `hsb-s5-3` | E | Water Testing for Bacteria | `p148` |
| `hsb-s5-4` | E | Large-Scale Water Purification | `p105`, `p149` |
| `hsb-s5-5` | E | Domestic Refuse Disposal | `p150` |
| `hsb-s5-6` | E | Landfills: Types and Operations | `p10`, `p151` |
| `hsb-s5-7` | E | Impact of Solid Waste | `p152`, `p153` |
| `hsb-s5-8` | E | Controlling Solid Waste Volume | `p154`, `p155` |
| `hsb-s5-9` | E | Impact of Environmental Issues on Humans | `p156` |
| `hsb-s5-10` | E | Environmental Data Representation | `p157`, `p158` |

Every one of the 57 lessons carries at least one practice question (1 question: 20 lessons; 2: 31; 3: 6).

## Practice re-tags (7)

Re-tagged first, as the owner's rule asks: an item whose ground now has its own lesson moved there,
and only where that lesson's body teaches the point.

| id | from | to | the lesson's own words |
|---|---|---|---|
| `p53` | hsb-l6-1 | hsb-s2-2 | "tar is linked to bronchitis ... and to lung cancer" |
| `p69` | hsb-l4-1 | hsb-s2-4 | "reduce the risk by ... taking regular exercise" |
| `p70` | hsb-l4-1 | hsb-s2-4 | "High blood pressure, also called hypertension" |
| `p75` | hsb-l3-4 | hsb-s2-5 | "In children a shortage of vitamin D causes rickets" |
| `p77` | hsb-l3-1 | hsb-l3-4 | iron deficiency anaemia is the minerals lesson's ground |
| `p105` | hsb-l5-1 | hsb-s5-4 | "In disinfection chlorine is added ... to kill the germs" |
| `p10` | hsb-l5-2 | hsb-s5-6 | "the sanitary landfill ... lined with a layer of compacted clay" |

One kept item was clarified without changing its meaning or its id: `p111`'s options `All RR` and
`All Rr` fold to the same string, so the four options were not unambiguously distinct. They now read
`All homozygous dominant (RR)` and `All heterozygous (Rr)`.

## Practice retirements (43)

The bank may not grow (owner 2026-10-22): every authored question needs a retired one. The surplus
sat on the 23 legacy lessons (one held 11 items) while 34 lessons held none. A retired id is never
shipped again.

| id | reason |
|---|---|
| `p15` | Surplus on hsb-l1-1 (five items): the lesson keeps p1 (functions of the skeleton) and p2 (the antagonistic pair), so this ligament item is retired to free a place for a lesson with no practice question. |
| `p16` | Surplus on hsb-l1-1: the lesson keeps p1 and p2; a tendon item adds nothing the ligament ground does not already cover, so the place goes to a lesson with no practice question. |
| `p17` | Surplus on hsb-l1-1: the lesson keeps p1 and p2; cardiac muscle is named in the body but not asked again, so the place goes to a lesson with no practice question. |
| `p20` | Surplus on hsb-l1-2 (eleven items, the heaviest lesson in the bank): the lesson keeps p3 (the deoxygenated pathway), p4 (the alveoli) and p27 (haemoglobin), so this bone-marrow item is retired. |
| `p21` | Surplus on hsb-l1-2: the lesson keeps p3, p4 and p27; veins having valves is not asked again, so the place goes to a lesson with no practice question. |
| `p23` | Surplus on hsb-l1-2: the lesson keeps p3, p4 and p27, and the heart's one-way valves are already the subject of p3's pathway, so this item is retired. |
| `p24` | Surplus on hsb-l1-2: the lesson keeps p3, p4 and p27; plasma carrying carbon dioxide is not asked again, so the place goes to a lesson with no practice question. |
| `p25` | Surplus on hsb-l1-2: the lesson keeps p3, p4 and p27; the pulse is not asked again, so the place goes to a lesson with no practice question. |
| `p28` | Surplus on hsb-l1-2: the lesson keeps p3, p4 and p27; capillaries having walls one cell thick is not asked again, so the place goes to a lesson with no practice question. |
| `p29` | Surplus on hsb-l1-2: the lesson keeps p3, p4 and p27; the names of breathing in and out are not asked again, so the place goes to a lesson with no practice question. |
| `p30` | Surplus on hsb-l1-2: the lesson keeps p3, p4 and p27; the diaphragm is named in the body but not asked again, so the place goes to a lesson with no practice question. |
| `p38` | Surplus on hsb-l1-3 (six items): the lesson keeps p36 (the kidney removes urea) and p37 (the liver makes urea), so this item on what is not excreted is retired. |
| `p39` | Surplus on hsb-l1-3: the lesson keeps p36 and p37; the ureter is named in the body but not asked again, so the place goes to a lesson with no practice question. |
| `p40` | Surplus on hsb-l1-3: the lesson keeps p36 and p37; the urethra is not asked again, so the place goes to a lesson with no practice question. |
| `p41` | Surplus on hsb-l1-3: the lesson keeps p36 and p37; sweating and temperature control is not asked again, so the place goes to a lesson with no practice question. |
| `p46` | Surplus on hsb-l1-4 (five items): the lesson keeps p47 (the retina) and p49 (the cochlea), so this item asking which organ is a sense organ is retired. |
| `p48` | Surplus on hsb-l1-4: the lesson keeps p47 and p49; the lens focusing light on the retina is not asked again, so the place goes to a lesson with no practice question. |
| `p50` | Surplus on hsb-l1-4: the lesson keeps p47 and p49; taste buds are not asked again, so the place goes to a lesson with no practice question. |
| `p44` | Surplus on hsb-l1-5 (four items): the lesson keeps p42 (the pancreas makes insulin) and p43 (insulin stores glucose as glycogen), so this thyroxine item is retired. |
| `p45` | Surplus on hsb-l1-5: the lesson keeps p42 and p43; the pituitary is already asked by the knowledge check (q26, the master gland), so the place goes to a lesson with no practice question. |
| `p31` | Surplus on hsb-l1-6 (five items): the lesson keeps p33 (lactic acid) and p35 (the aerobic equation), so this item on exercise raising the breathing rate is retired. |
| `p32` | Surplus on hsb-l1-6: the lesson keeps p33 and p35; gaseous exchange by diffusion is not asked again, so the place goes to a lesson with no practice question. |
| `p34` | Surplus on hsb-l1-6: the lesson keeps p33 and p35, and p35's equation already states that aerobic respiration uses oxygen, so this item is retired. |
| `p6` | Repeats the vitamin C question the knowledge check already asks on this lesson (q5, scurvy); hsb-l3-1 keeps p72 and p73 for its own nutrient ground, so this practice item is retired. |
| `p71` | Surplus on hsb-l3-1 (five items): the lesson keeps p72 (carbohydrates as the main energy source) and p73 (proteins for growth and repair), so this item on a balanced diet is retired. |
| `p80` | Surplus on hsb-l3-2 (seven items): the lesson keeps p5 (villi), p81 (salivary amylase) and p83 (bile), so this item defining digestion is retired. |
| `p82` | Surplus on hsb-l3-2: the lesson keeps p5, p81 and p83; pepsin digesting protein is not asked again, so the place goes to a lesson with no practice question. |
| `p85` | Surplus on hsb-l3-2: the lesson keeps p5, p81 and p83; glucose absorbed into the blood is not asked again, so the place goes to a lesson with no practice question. |
| `p86` | Surplus on hsb-l3-2: the lesson keeps p5, p81 and p83; water absorbed in the large intestine is not asked again, so the place goes to a lesson with no practice question. |
| `p78` | Surplus on hsb-l3-4 (six items before the pass): the lesson keeps p74 (vitamin A), p76 (iodine) and p77 (iron, retagged in), so this kwashiorkor item is retired. |
| `p79` | Surplus on hsb-l3-4: the lesson keeps p74, p76 and p77; marasmus is named in the body but not asked again, so the place goes to a lesson with no practice question. |
| `p57` | Surplus on hsb-l4-1 (nine items): the lesson keeps p7 (non-communicable), p56 (communicable) and p60 (malaria), so this tuberculosis item is retired; hsb-s4-1 now asks tuberculosis in its own right. |
| `p58` | Surplus on hsb-l4-1: the lesson keeps p7, p56 and p60; cholera spread by contaminated water is not asked again, so the place goes to a lesson with no practice question. |
| `p59` | Surplus on hsb-l4-1: the lesson keeps p7, p56 and p60; dengue carried by the Aedes mosquito is not asked again, so the place goes to a lesson with no practice question. |
| `p100` | Surplus on hsb-l4-1: the lesson keeps p7, p56 and p60, and the vector question is already the knowledge check's item on this lesson (q23), so this practice item is retired. |
| `p65` | Surplus on hsb-l4-2 (six items): the lesson keeps p8 (active immunity), p64 (HIV attacks lymphocytes) and p99 (herd immunity), so this item on how HIV is transmitted is retired. |
| `p66` | Surplus on hsb-l4-2: the lesson keeps p8, p64 and p99; what AIDS means is not asked again, so the place goes to a lesson with no practice question. |
| `p97` | Surplus on hsb-l4-2: the lesson keeps p8, p64 and p99; vaccination programmes as a public health measure is not asked again, so the place goes to a lesson with no practice question. |
| `p54` | Surplus on hsb-l6-1 (five items): the lesson keeps p11 (a stimulant drug), p52 (alcohol and the liver) and p55 (addiction), so this aspirin item is retired. |
| `p61` | Repeats the barrier-method ground of p12 (which is kept for hsb-l6-2 because it also asks about STI protection), so this second condom item is retired. |
| `p92` | Surplus on hsb-l6-3 (five items): the lesson keeps p90 (fertilisation) and p91 (the placenta), so this item on puberty in girls is retired. |
| `p93` | Surplus on hsb-l6-3: the lesson keeps p90 and p91; the hormones that control the menstrual cycle are not asked again, so the place goes to a lesson with no practice question. |
| `p94` | Surplus on hsb-l6-3: the lesson keeps p90 and p91; the 28-day cycle is not asked again, so the place goes to a lesson with no practice question. |

## Authored practice items (43, `p116`–`p158`)

| id | lesson | question |
|---|---|---|
| `p116` | hsb-s1-1 | Which of the following lists only characteristics of living organisms? |
| `p117` | hsb-s1-1 | Which of the following is NOT one of the seven characteristics of living organisms? |
| `p118` | hsb-s1-2 | A virus is not counted as a living thing by most biologists because: |
| `p119` | hsb-s1-2 | Which of the following is true of an unspecialised cell? |
| `p120` | hsb-s1-3 | Root hair cells take in mineral ions from the soil even though the soil solution is more dilute than the sap inside the cell. This is an example of: |
| `p121` | hsb-s1-3 | Which statement about passive transport is correct? |
| `p122` | hsb-s1-4 | In the potato osmosis investigation, a cylinder placed in concentrated sugar solution: |
| `p123` | hsb-s1-5 | Which of the following is the word equation for photosynthesis? |
| `p124` | hsb-s1-5 | Which three factors limit the rate of photosynthesis? |
| `p125` | hsb-s1-6 | Why is a potted plant kept in complete darkness for two days before the starch test? |
| `p126` | hsb-s1-7 | Which medicine comes from the bark of the cinchona tree? |
| `p127` | hsb-s1-8 | In the food chain red mangrove leaves -> mangrove snail -> mullet -> heron, the arrow from the leaves to the snail shows that: |
| `p128` | hsb-s1-8 | Why are most food chains only four or five levels long? |
| `p129` | hsb-s1-9 | From these facts - mangrove leaves are eaten by snails and crabs; snails are eaten by mullet; mullet are eaten by herons and snook; crabs are eaten by herons - how many food chains are there? |
| `p130` | hsb-s1-9 | When you build a food web from a list of what eats what, every arrow must: |
| `p131` | hsb-s1-10 | Which two gases are named as the main greenhouse gases? |
| `p132` | hsb-s1-10 | Which of the following removes carbon dioxide from the air? |
| `p133` | hsb-s2-1 | A food label gives figures both per 100 g and per serving. Which column lets you compare two different foods fairly? |
| `p134` | hsb-s2-2 | Carbon monoxide in tobacco smoke harms the blood because it: |
| `p135` | hsb-s2-3 | Which blood group is called the universal donor? |
| `p136` | hsb-s2-6 | Which part of a neurone carries the impulse away from the cell body towards the next cell? |
| `p137` | hsb-s2-7 | Which of these is the correct order of a reflex arc? |
| `p138` | hsb-s2-8 | In which type of reproduction are the offspring clones, identical to the parent? |
| `p139` | hsb-s4-1 | Which respiratory disease is caused by a bacterium and treated with a long course of antibiotics? |
| `p140` | hsb-s4-1 | Which of these conditions of the respiratory tract is NOT infectious? |
| `p141` | hsb-s4-2 | Which of these sexually transmitted infections is caused by a bacterium? |
| `p142` | hsb-s4-3 | How do syphilis and HIV reach a baby before birth? |
| `p143` | hsb-s4-4 | A disease that spreads across many countries or the whole world is called: |
| `p144` | hsb-s4-5 | Certain fish that eat mosquito larvae are placed in ponds, tanks and drains. This is which method of vector control? |
| `p145` | hsb-s4-6 | Why must the full course of an antibiotic always be finished? |
| `p146` | hsb-s5-1 | A scrubber fitted in a factory chimney removes which gas from the smoke before it is released? |
| `p147` | hsb-s5-2 | Which method of domestic water purification is the most reliable at killing pathogens? |
| `p148` | hsb-s5-3 | Why is a water sample tested for E. coli and other coliform bacteria instead of for every germ? |
| `p149` | hsb-s5-4 | In large-scale water purification, which chemical is added during coagulation to make the tiny particles clump together? |
| `p150` | hsb-s5-5 | Which of the following should NOT be put on a compost heap? |
| `p151` | hsb-s5-6 | What is the liquid called that seeps through the waste in a landfill? |
| `p152` | hsb-s5-7 | Refuse left in heaps breeds rats. Which disease is spread by rats living in uncovered refuse? |
| `p153` | hsb-s5-7 | What happens when plastic bags and bottles choke the gullies that carry rainwater off the streets? |
| `p154` | hsb-s5-8 | Which is the FIRST and best way to control the volume of solid waste? |
| `p155` | hsb-s5-8 | Why does incineration come last in controlling the volume of solid waste? |
| `p156` | hsb-s5-9 | When trees are cut from a hillside, which of the following follows? |
| `p157` | hsb-s5-10 | Which representation is best for showing a trend over time? |
| `p158` | hsb-s5-10 | Which representation shows whether two measurements are related, with each point marking one pair of readings? |

Digits are allowed in HSB items (46 chromosomes, 28 days, 25%), so this pass copies none of PoB's
no-digit assertions.

**What no harness can prove: that the science is true.** Each authored item was written against the
body of the lesson it is tagged to, but only a reader can confirm that the fact is right and that the
lesson teaches it.

## The knowledge check

25 items on 25 distinct lessons, one each. Before: 25 items on 22 lessons (A 1 · B 12 · C 5 · D 4 · E 3).
After: **A 3 · B 11 · C 5 · D 3 · E 3**.

### Why the spread is not the plain largest-remainder map

Largest remainder of 25 places by section lesson count (11 / 20 / 5 / 9 / 12) gives floors
4 / 8 / 2 / 3 / 5 = 22 and three extras to the largest remainders — D, A, B — so **A 5 · B 9 · C 2 ·
D 4 · E 5**. That map is **unreachable without breaking the two harnesses this pass reconciles**:

- `check-human-social-biology-heredity.mjs` pins every pre-existing lesson except `hsb-l3-2` to a
  knowledge-check item (18 lessons) and pins each of `hsb-l7-1`–`hsb-l7-4` to exactly one (4 more);
- `check-human-social-biology-gap.mjs` pins each of its seven new lessons to a knowledge-check item
  (all seven sit inside the eighteen above).

That commits **B 11 and C 5** before a single free place is given out. A 5 / B 9 / C 2 would mean
retiring items on eleven Section B lessons and three of the four heredity lessons — a pin weakened
to make the data fit, which the brief forbids.

So the harness DERIVES the spread the other way: every pinned lesson keeps its place (22 lessons),
and the three free places go one at a time to the section with the most lessons per knowledge-check
place. A 11/1 = 11.0 → **A** (now 11/2 = 5.5); E 12/2 = 6.0 → **E** (12/3 = 4.0); A 5.5 → **A**
(11/3 = 3.67). Result **A 3 · B 11 · C 5 · D 3 · E 3**, and the harness brute-forces all 56 ways of
giving out the three free places to assert this is the minimax choice (heaviest load 4.00 lessons per
place; no other split does better).

### The KC map

| id | lesson | section |
|---|---|---|
| `q1` | `hsb-l1-1` | B |
| `q2` | `hsb-l1-2` | B |
| `q3` | `hsb-l2-1` | A |
| `q4` | `hsb-l2-2` | C |
| `q5` | `hsb-l3-1` | B |
| `q8` | `hsb-l4-2` | D |
| `q11` | `hsb-s5-4` | E |
| `q12` | `hsb-l6-1` | D |
| `q14` | `hsb-l6-2` | B |
| `q17` | `hsb-l1-3` | B |
| `q19` | `hsb-l6-3` | B |
| `q20` | `hsb-l1-6` | B |
| `q21` | `hsb-l5-2` | E |
| `q22` | `hsb-l1-4` | B |
| `q23` | `hsb-l4-1` | D |
| `q25` | `hsb-l5-1` | E |
| `q26` | `hsb-l1-5` | B |
| `q27` | `hsb-l3-3` | B |
| `q28` | `hsb-l3-4` | B |
| `q29` | `hsb-l7-1` | C |
| `q30` | `hsb-l7-2` | C |
| `q31` | `hsb-l7-3` | C |
| `q32` | `hsb-l7-4` | C |
| `q33` | `hsb-s1-5` | A |
| `q34` | `hsb-s1-10` | A |

### KC changes

- **Retagged (1):** `q11` — "the first step in large-scale water purification" (screening) — moves
  from `hsb-l5-1` to `hsb-s5-4` (Large-Scale Water Purification), which teaches the step in order.
  `hsb-l5-1` keeps `q25` (the greenhouse effect), which its own body teaches.
- **Retired (2):**
  - `q7` — A second item on hsb-l4-1 (an example of a communicable disease), repeating p56 in the practice bank; the lesson's single place is kept by q23 (what a vector is), which no practice item asks.
  - `q15` — A second item on hsb-l6-2 (which STI attacks the immune system); that ground is now taught by hsb-s4-2, which carries no knowledge-check place in the derived spread, so the lesson's place is kept by q14 (tubal ligation), its own family-planning material.
- **Authored (2):**
  - `q33` — `hsb-s1-5`: In which part of a plant cell does photosynthesis take place?
  - `q34` — `hsb-s1-10`: Which of the following is a consequence of global warming?

The three free places: `hsb-s1-5` (`q33`), `hsb-s1-10` (`q34`) and `hsb-s5-4` (`q11`, retagged).

## Answer positions

| bank | before | after |
|---|---|---|
| practice (100) | A 89 / B 6 / C 5 / D 0 | A 25 / B 25 / C 25 / D 25 |
| knowledge check (25) | A 8 / B 8 / C 9 / D 0 | A 7 / B 6 / C 6 / D 6 |

The lead's rule (2026-12-19): all four positions used, none holding more than 40% of the items.
Rotation moves the correct option and its distractors together and keeps `answer` as the TEXT of the
correct option, so no question's meaning changes.

## The arithmetic

| bank | kept | + retired | = promised | kept | + authored | = promised |
|---|---|---|---|---|---|---|
| practice | 57 | 43 | 100 | 57 | 43 | 100 |
| knowledge check | 23 | 2 | 25 | 23 | 2 | 25 |

Every practice id above `p115` is authored (43 of them, `p116`–`p158`) and every KC id above `q32` is
authored (`q33`, `q34`). The 57 kept practice items and 23 kept KC items are the base bank minus the
retired ids; no id was renumbered.

## The harness: `tools/check-hsb-bank-balance.mjs`

47 checks, 0 failed, **22 red controls, 0 not caught**. Sizes come from `src/data/bankSizes.js`.
It asserts:

1. practice === `practiceBankSize("human-social-biology")` and clears the 1.6-per-lesson floor;
   KC === `knowledgeCheckSize()`; the bank splits into `PRACTICE_PAPER_COUNT` papers of
   `questionsPerPaper()` with none left over;
2. every practice topic is a real lesson id and **all 57 lessons are drilled**; the KC sits on 25
   distinct real lessons, every section represented, on the declared spread, on the DERIVED spread,
   and on exactly the pinned lessons plus the free places;
3. six fields in order; answer among four distinct non-empty options; a real-sentence explanation;
   unique ids;
4. all four answer positions used, none above 40%, in both banks;
5. the order splits into five papers of 20, each spanning all five sections;
6. `content/` and `public/content/` byte-identical for both files;
7. no prompt repeated inside a bank, none shared between the banks;
8. the ledger closes: every retirement carries a written reason (≥30 chars), no retired id is
   shipped, every retag and every authored item sits on its declared lesson, the authored practice
   ids are `p116` upward exactly 43, and kept + retired = promised = kept + authored.

Red controls (all on the bare path; `--no-red-control` is the only opt-out; one exit code covers
both halves; a mutation that does not apply prints `BROKEN`): practice-count-drifted,
kc-count-drifted, lesson-undrilled, answer-not-an-option, options-not-distinct, field-order-wrong,
explanation-not-a-sentence, kc-lesson-repeated, kc-section-missing, practice-answer-position-skewed,
kc-answer-position-skewed, paper-missing-section, mirror-drifted, duplicate-prompt,
prompt-shared-with-kc, kc-slot-moved-off-its-lesson, retirement-reason-blanked, retired-still-shipped,
retag-wrong-lesson, authored-kc-wrong-lesson, authored-practice-id-gap, ledger-arithmetic-broken.

## The two harnesses reconciled

### `tools/check-human-social-biology-gap.mjs` — 425/425 green

- `BUILT_NOT_YET_DRILLED` shrinks to **empty**: every lesson is now drilled, and the pin still runs in
  both directions (any lesson left without a question reds).
- `practice.length === 100` / `kc.length === 25` now DERIVE from `practiceBankSize()` and
  `knowledgeCheckSize()`.
- The gap PR's ledger sets are updated to the new state, not deleted: `RETAGGED` keeps the 20 ids
  still shipped on their home; `MOVED_ON` holds `p75` (moved on to `hsb-s2-5`, which teaches
  rickets); `RETIRED` grows from 10 ids to 31 (the 21 surplus items this pass retired); a new
  assertion accounts for **every** one of the 42 ids the gap PR retagged — still shipped on its home,
  moved on, or retired — so none can vanish silently.
- The "appended practice rows are present" check is re-derived: the seven ids `p101`–`p107` this PR
  appended must all be in the bank (not merely seven ids starting `p10`).
- The cell-pair check (`hsb-l2-1`, `hsb-l2-2` ≥ 2 questions each) still holds.
- The mock-paper reachability check is re-derived, because 57 drilled lessons cannot fit in a
  40-question paper: each sampled paper must hold the MOST distinct topics a paper can hold
  (40 of 57), every drilled lesson must be able to appear in some paper across 200 seeds, and no
  question may be stranded.

### `tools/check-human-social-biology-heredity.mjs` — 291/291 green

- `BUILT_NOT_YET_DRILLED` shrinks to **empty**.
- Its mock-paper check is re-derived the same way as the gap harness's (57 lessons > 40 slots).
- **Everything else is untouched**: the 18 pre-existing lessons keep their KC items, `hsb-l3-2` is
  still the only pre-existing lesson without one, each of `hsb-l7-1`–`hsb-l7-4` keeps exactly two
  practice questions and one KC item, `p108`–`p115` and `q29`–`q32` all still ship, the cell module
  keeps ≥2 drills, and the Paper 2 heredity question still points at `hsb-l7-2`.

### `tools/check-hsb-coverage.mjs` — untouched (coverage only).

### Not touched

`modules.json`, lesson ids, lesson bodies, `lessonSets.js`, figures, `bankSizes.js` (no HSB override),
`paper2.json`, `sba.json`.

