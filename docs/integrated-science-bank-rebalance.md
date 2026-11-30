# Integrated Science — the practice and knowledge-check re-balance

**This is an owner ruling, not a preference: Integrated Science practice is 200 questions.**
It is an exception to *banks are re-balanced, never grown*, alongside Mathematics's 150.
At 100 questions across 96 lessons every lesson would carry a single question; at 200 every
lesson is drilled and the heavier chapters carry a second. Do not "correct" this back to 100
— `src/data/bankSizes.js` holds the number and `tools/check-integrated-science-bank-balance.mjs`
asserts it.

Starting point: `origin/main` at `d9de495` — practice 100, knowledge check 25, paper2 6 (paper2 untouched).

## The arithmetic

* kept in place 81 | re-tagged 19 | retired 0 | newly authored 100
* practice retirements: 0
* knowledge-check retirements: 12

So `81 + 19 + 0 = 100` (the old bank) and `81 + 19 + 100 = 200` (the new one).

The bank is ordered by the syllabus (module order, then lesson order), not by id, because
the five practice papers are slices of it: ordered this way each paper spans the whole course.
Question ids are untouched — no id was renumbered, and no retired id is ever reused.

## Practice retirements

None. All 100 questions still fit a lesson once the ones whose topic now has its own
lesson are re-tagged below.


## Practice re-tags

| id | from | to |
|---|---|---|
| `p29` | `is-l2-2` | `is-l10-2` |
| `p30` | `is-l2-2` | `is-l10-2` |
| `p36` | `is-l2-3` | `is-l8-5` |
| `p38` | `is-l2-3` | `is-l23-19` |
| `p61` | `is-l4-1` | `is-l23-24` |
| `p62` | `is-l4-1` | `is-l15-1` |
| `p67` | `is-l4-2` | `is-l23-25` |
| `p70` | `is-l4-3` | `is-l18-1` |
| `p71` | `is-l4-3` | `is-l18-2` |
| `p72` | `is-l4-3` | `is-l18-3` |
| `p76` | `is-l5-1` | `is-l16-2` |
| `p77` | `is-l5-1` | `is-l16-4` |
| `p86` | `is-l5-3` | `is-l16-1` |
| `p90` | `is-l6-1` | `is-l23-13` |
| `p98` | `is-l6-2` | `is-l23-7` |
| `p101` | `is-l6-3` | `is-l13-3` |
| `p102` | `is-l6-3` | `is-l13-3` |
| `p103` | `is-l6-3` | `is-l13-3` |
| `p104` | `is-l6-3` | `is-l13-3` |

## Knowledge-check retirements

| id | lesson | reason |
|---|---|---|
| `kc5` | `is-l1-3` | is-a1 already carries kc7; the dependent variable is still practised in p13 and p16 |
| `kc6` | `is-l1-3` | second question on is-l1-3 in a module that can hold one; graph choice is still practised in p14 |
| `kc8` | `is-l2-1` | second question on is-l2-1 in a module that can hold one; the wilting cell is still practised in p22 |
| `kc13` | `is-l3-1` | is-a1 already carries kc7; gas particles are still practised in p39 and p41 |
| `kc23` | `is-l5-3` | is-b1 already carries kc3; heat transfer is still practised in p84, p85 and p87 |
| `kc10` | `is-l2-2` | is-a3 already carries kc9; aerobic respiration is still practised in p27 |
| `kc12` | `is-l2-3` | is-c3 already carries kc11; human impact is still practised in p37 |
| `kc15` | `is-l3-3` | is-b8 already carries kc14; the pH scale is still practised in p51 |
| `kc16` | `is-l3-3` | second question on is-l3-3 in a module that can hold one; neutralisation is still practised in p52 |
| `kc19` | `is-l4-2` | is-c8 already carries kc18; pressure under a wide base is still practised in p66 |
| `kc22` | `is-l5-2` | is-b3 already carries kc21; the motor effect is still practised in p82 |
| `kc27` | `is-l6-3` | is-c5 already carries kc26; home water conservation is still practised in p105 |

## Practice questions per lesson

96 lessons, 200 questions, 40 per paper. Every lesson is drilled: 0 lessons with no question.

| lesson | module | title | questions |
|---|---|---|---|
| `is-l1-3` | `is-a1` | The Scientific Method and Data | 5 |
| `is-l2-1` | `is-a1` | Cell Structure and Function, and Cell Transport | 5 |
| `is-l3-1` | `is-a1` | Properties of States of Matter | 6 |
| `is-l7-1` | `is-a1` | Microbes and Their Impact | 2 |
| `is-l8-1` | `is-a2` | Asexual and Sexual Reproduction | 2 |
| `is-l8-2` | `is-a2` | Sexual Reproduction in Plants and Humans | 2 |
| `is-l8-3` | `is-a2` | Human Reproductive Cycles and Development | 1 |
| `is-l8-4` | `is-a2` | Reproductive Health and STIs | 1 |
| `is-l8-5` | `is-a2` | Growth Patterns and Population | 1 |
| `is-l2-2` | `is-a3` | Photosynthesis, the Importance of Food and Diet, and Transport in Plants and Animals | 4 |
| `is-l9-1` | `is-a3` | Crop Production and Food Chains | 2 |
| `is-l9-2` | `is-a3` | Microorganisms, Food Contamination and Preservation | 1 |
| `is-l9-3` | `is-a3` | Human Digestion | 2 |
| `is-l10-1` | `is-a4` | Need for Transport Systems | 2 |
| `is-l10-2` | `is-a4` | Structure and Function of Transport Systems | 2 |
| `is-l10-3` | `is-a4` | Blood Groups | 1 |
| `is-l10-4` | `is-a4` | Cardiovascular Health | 2 |
| `is-l11-1` | `is-a5` | Effects of Drug Use and Exercise | 2 |
| `is-l11-2` | `is-a5` | The Human Skeletal System | 1 |
| `is-l11-3` | `is-a5` | Respiration: The Human Respiratory System and Gas Exchange | 2 |
| `is-l11-4` | `is-a5` | Air Quality and Respiratory Health: Pollution, Asthma and Prevention | 1 |
| `is-l12-1` | `is-a6` | Excretion: The Kidneys, the Skin and the Lungs | 2 |
| `is-l12-2` | `is-a6` | Sense Organs and Sight: How the Eye Focuses and Sees | 2 |
| `is-l12-3` | `is-a6` | Hearing and Control Systems: The Ear, Nerves and Hormones | 1 |
| `is-l13-1` | `is-a7` | Personal and Community Hygiene: Clean Hands, Water and Sanitation | 2 |
| `is-l13-2` | `is-a7` | Pest and Food Contamination Control: Keeping Pests Out of Food | 1 |
| `is-l13-3` | `is-a7` | Waste Management and Environmental Impact: Landfill, Burning and Recycling | 4 |
| `is-l1-2` | `is-b1` | Measurement, Units and Accuracy | 5 |
| `is-l5-3` | `is-b1` | Heat Transfer Methods and Temperature Control | 4 |
| `is-l14-1` | `is-b1` | Thermostatic Control | 2 |
| `is-l14-2` | `is-b1` | Thermometers and Temperature Measurement | 1 |
| `is-l14-3` | `is-b1` | Evaporative Cooling Effects | 2 |
| `is-l14-4` | `is-b1` | Ventilation Principles | 1 |
| `is-l4-1` | `is-b2` | The Concept and Unit of Energy, and Energy Inter-conversion and Conservation | 4 |
| `is-l15-1` | `is-b2` | Energy Transport and Transfer | 1 |
| `is-l15-2` | `is-b2` | Momentum Conservation | 2 |
| `is-l5-1` | `is-b3` | Ohm's Law and Circuit Components in the Home | 4 |
| `is-l5-2` | `is-b3` | Magnetism and Its Applications | 5 |
| `is-l16-1` | `is-b3` | Electrical Conductors and Insulators | 1 |
| `is-l16-2` | `is-b3` | Fuses and Electrical Safety | 1 |
| `is-l16-3` | `is-b3` | Appliance Power and Wiring Calculations | 2 |
| `is-l16-4` | `is-b3` | Electricity Costs and Consumption | 1 |
| `is-l16-5` | `is-b3` | Energy Efficient Lighting | 1 |
| `is-l1-1` | `is-b4` | Laboratory Safety and Apparatus | 5 |
| `is-l17-1` | `is-b4` | First Aid for Accidents | 2 |
| `is-l17-2` | `is-b4` | Fire Extinguishing Methods | 2 |
| `is-l17-3` | `is-b4` | Appliance and Equipment Hazards | 1 |
| `is-l17-4` | `is-b4` | Protective Gear | 1 |
| `is-l4-3` | `is-b5` | Functions of Simple Machines, Work and Efficiency | 2 |
| `is-l18-1` | `is-b5` | Types of Levers | 1 |
| `is-l18-2` | `is-b5` | Mechanical Advantage and Energy Conversion | 1 |
| `is-l18-3` | `is-b5` | Machine Inefficiencies | 1 |
| `is-l19-1` | `is-b6` | Properties of Materials | 2 |
| `is-l19-2` | `is-b6` | Plastics: Pros and Cons | 1 |
| `is-l20-1` | `is-b7` | Metal Reactivity | 2 |
| `is-l20-2` | `is-b7` | Aluminum Utensils | 1 |
| `is-l20-3` | `is-b7` | Benefits of Alloys | 1 |
| `is-l20-4` | `is-b7` | Rusting: Causes, Factors, Prevention | 2 |
| `is-l3-2` | `is-b8` | Mixtures and Chemical Separation Techniques | 6 |
| `is-l3-3` | `is-b8` | Common Household Chemicals: Acids, Bases, and Salts | 6 |
| `is-l21-1` | `is-b8` | Solutions, Suspensions, and Colloids | 2 |
| `is-l22-1` | `is-b9` | Safe Use of Cleaning Chemicals | 2 |
| `is-l22-2` | `is-b9` | Cleaning Action of Detergents | 2 |
| `is-l22-3` | `is-b9` | Hard and Soft Water | 1 |
| `is-l22-4` | `is-b9` | Soaps and Detergents | 1 |
| `is-l23-1` | `is-c1` | Earth's Location in the Universe | 2 |
| `is-l23-2` | `is-c1` | Orbital Mechanics | 1 |
| `is-l23-3` | `is-c1` | The Solar System | 2 |
| `is-l23-4` | `is-c1` | Earth's Interactions with Celestial Bodies | 2 |
| `is-l23-5` | `is-c1` | Human Exploration of the Universe | 1 |
| `is-l6-1` | `is-c2` | Earth Structure, Rocks, Soil Formation, Soil Fertility and Soil Erosion and Prevention | 5 |
| `is-l23-6` | `is-c2` | Soil Types and Functions | 2 |
| `is-l2-3` | `is-c3` | Ecology, Populations and Human Impact | 4 |
| `is-l23-7` | `is-c3` | Biogeochemical Cycles | 1 |
| `is-l6-2` | `is-c4` | Weather, Climate and the Water Cycle | 5 |
| `is-l23-8` | `is-c4` | Air Masses and Pollution Spread | 1 |
| `is-l23-9` | `is-c4` | Local Fronts and Weather | 2 |
| `is-l23-10` | `is-c4` | Cyclonic Storms | 2 |
| `is-l23-11` | `is-c4` | Tidal Waves | 1 |
| `is-l23-12` | `is-c4` | Volcanic Eruptions | 2 |
| `is-l23-13` | `is-c4` | Earthquakes and Volcanoes | 1 |
| `is-l23-14` | `is-c4` | Tidal Formation | 1 |
| `is-l6-3` | `is-c5` | Water Purification, Waste and Sustainable Living | 2 |
| `is-l23-15` | `is-c5` | Uses of Water | 1 |
| `is-l23-16` | `is-c5` | Water Properties | 2 |
| `is-l23-17` | `is-c5` | Flotation Principles | 2 |
| `is-l23-18` | `is-c5` | Water Pollution and Aquatic Life | 1 |
| `is-l23-19` | `is-c6` | Fishing Methods | 1 |
| `is-l23-20` | `is-c6` | Navigational Devices | 2 |
| `is-l23-21` | `is-c6` | Water Safety Devices | 2 |
| `is-l23-22` | `is-c6` | Scuba Diving Hazards | 1 |
| `is-l23-23` | `is-c7` | Fossil Fuels | 2 |
| `is-l23-24` | `is-c7` | Alternative Energy Sources | 1 |
| `is-l4-2` | `is-c8` | Principles of Forces, Motion and Pressure | 4 |
| `is-l23-25` | `is-c8` | Gravity and Stability | 1 |
| `is-l23-26` | `is-c8` | Centre of Gravity and Equilibrium | 2 |

## Knowledge-check coverage per module

| module | title | questions |
|---|---|---|
| `is-a1` | Foundations of Life and Matter | 1 |
| `is-a2` | Reproduction and Growth | 1 |
| `is-a3` | Nutrition and Digestion | 1 |
| `is-a4` | Transport and Circulation | 1 |
| `is-a5` | Health and Body Systems | 1 |
| `is-a6` | Excretion and Sensory Systems | 1 |
| `is-a7` | Environmental Health and Waste Management | 1 |
| `is-b1` | Heat and Temperature | 1 |
| `is-b2` | Energy and Momentum | 1 |
| `is-b3` | Electrical Circuits and Power | 1 |
| `is-b4` | Safety and Hazard Management | 1 |
| `is-b5` | Simple Machines | 1 |
| `is-b6` | Material Properties and Applications | 1 |
| `is-b7` | Metals and Corrosion | 1 |
| `is-b8` | Household Chemicals and Mixtures | 1 |
| `is-b9` | Cleaning Agents and Water Chemistry | 1 |
| `is-c1` | Earth and the Universe | 2 |
| `is-c2` | Soil Science | 1 |
| `is-c3` | Biogeochemical Cycles | 1 |
| `is-c4` | Atmospheric and Geological Processes | 1 |
| `is-c5` | Water Resources | 1 |
| `is-c6` | Maritime Activities | 1 |
| `is-c7` | Energy Resources | 1 |
| `is-c8` | Forces and Stability | 1 |

25 questions on 25 distinct lessons, one in each of the 24 modules and a second in `is-c1`.
The knowledge check cannot drill every lesson — it never could at 25 — so this is coverage of
the modules, not of the lessons.


## What a reader should check by hand

* the science of the 100 newly authored practice questions and 12 new knowledge-check questions;
  no harness can prove a question is true, only that it is well formed and reachable;

* the re-tag rows above: each says the new lesson teaches what the question asks;

* that the twelve knowledge-check retirements really are the surplus, not the only coverage
  of their module.
