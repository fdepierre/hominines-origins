# Hominins — Morphology and Pigmentation Reference

> **Status of this document:** Revisable editorial synthesis, not a certified scientific database. Primary literature (DOI) remains the reference. English-language scientific reference for this project, built from the primary literature, with DOIs independently re-checked on 28–29 August 2026. Known transcription errors corrected here include a non-standard bioRxiv DOI version suffix and the Martinón-Torres et al. DOI (`10.1016/j.jhevol.2023.103464`, not `…103507`). **This file is the editorial source of record** for morphology and pigmentation claims mirrored into `app/data/`. It focuses on the confidence framework, taxa with active scientific debate, and validated references; biometric detail is condensed where that keeps the cross-check auditable. Do not strengthen, simplify, or silently drop epistemic qualifications when adapting claims into application data.
>
> **Maintenance:** keep this filename stable (no year stamp). When new papers appear, update this document in place and record the review date below — then check whether `app/data/` needs a corresponding change. New to this folder? Start at [`README.md`](README.md).
>
> **Citation correction:** the 2026 *Biology & Philosophy* article on the
> *H. naledi* burial claims is by Bedetti & Meneganzin, not Currie & Sterelny
> (checked against Crossref and the publisher page) — 25 December 2026.
>
> **Citation correction:** the *Journal of Human Evolution* reply on the
> *S. tchadensis* femur previously listed as "Macchiarelli et al., 2026, DOI
> pending" is Cazenave et al. (2025), a reply to Daver et al. (2022), not to
> Williams et al. (2026) — 25 December 2026.
>
> **Dates and measurements update:** dates, heights, weights and brain volumes
> aligned with `app/data/species.json` from cited sources for *H. habilis*,
> *H. naledi*, *H. floresiensis*, *H. antecessor*, *H. e. georgicus*,
> *Ardipithecus* and Upper Palaeolithic *H. sapiens*. Some sources were read as
> abstracts only — 26 December 2026.
>
> **Sections added:** the nine catalogue taxa without a narrative section now
> have one (1b, 1c, 5c, 5d, 7b–7f). Debate levels are unchanged. Some sources
> were read as abstracts only — 26 December 2026.
>
> **Heights update:** Mesolithic, Neolithic (female) and Bronze Age heights and the
> Levant brain volume now follow the cited means. The Levant section wrongly said
> that the catalogue height exceeded the published one: the ~177 cm mean covers both
> sexes — 26 December 2026.
>
> **Movements:** the arrows of the map now follow one rule and have their own
> table, with date, articles and levels (section “Movements shown on the map”).
> *H. neanderthalensis* gains the Chagyrskaya Cave site[^MV5] — 27 December 2026.
>
> **Levant:** the section now separates where the fossils were found (Israel) from the
> region where the species lived, and adds the Alathar footprints — 28 December 2026.
>
> **Neolithic:** the section now says where farming began, what it changed in food and
> health, and how farmers moved and mixed with hunter-gatherers. The map no longer
> presents Anatolia as the single cradle of agriculture. Debate levels are
> unchanged — 28 December 2026.
>
> **Section added:** 7c2 covers the first peoples of the Americas (23.5–2 ka), with
> eight sourced movements. The arrow from Siberia to the Americas moves there from the
> Upper Palaeolithic section. Many sources were read as abstracts or through an
> extraction tool (marked in the references) — 28 December 2026.
>
> **Map figures:** the skin colour of a figure follows the date for *H. erectus* (dark from
> ~1.2 Ma) and, for the Bronze and Iron Ages, the most frequent colour in the article
> cited.[^17] The mixing of Neanderthals and *H. sapiens* is shown on the map with its
> exact place given as unknown (section “Meeting shown on the map”). Debate levels are
> unchanged — 28 December 2026.
>
> **Research results added:** food, farming and the body (29 statements), and genetic diversity
> (12 statements), in "Periods shared by all regions". They come from research kept until now
> outside this repository; the application does not show them — 2 January 2027.
>
> **Section added:** 7b3 covers Africa between 45 and 2 ka, a period the catalogue left
> empty, with two sourced movements. Sources were read as abstracts or through an
> extraction tool, not in full (marked in the references) — 28 December 2026.
> **Completed on 30 December 2026:** beginnings of food production, limit of the skin
> colour prediction, dates of the Bantu expansion.
>
> **Section added:** 7b2 covers *H. sapiens* between 100 and 45 ka, a period that the
> catalogue left empty after the Levant section. Several sources were read as abstracts
> only (marked in the references) — 26 December 2026.
>
> **Claims corrected:** *S. tchadensis* is now "possibly" the oldest known pre-human;
> the skin colour of early African *H. sapiens* is an inference, not direct DNA; the
> Upper Palaeolithic skin colours rest on 12 genomes, not 348. Pigmentation levels of
> `sapiens-africa` and `sapiens-upper-paleo` lowered to match — 27 December 2026.
>
> **Citation correction:** the 2021 *PNAS* article on skin pigmentation in West Eurasia
> is by Ju & Mathieson, not Ju & Kelleher; the 2025 one is now cited by its first
> author, Perretti, instead of Ghirotto (checked against Crossref) — 27 December 2026.
>
> **Movements added:** fifteen sourced movements in Africa, Asia and Oceania, two of them
> in active debate. Sources were read as passages through an extraction tool, not line by
> line — 30 December 2026.
>
> **Movements added:** four movements in eastern Asia, all in active debate: Southeast Asia
>
> **Last *H. sapiens* card made worldwide:** section 7f now covers every region.
> European heights stay here and leave the card — 31 December 2026.
to East Asia, the Altai to Mongolia, Korea to Japan, and Taiwan to the Philippines.
Sources were read as passages through an extraction tool — 31 December 2026.

> **References moved here:** three articles that only the former separate bibliography listed
> now sit beside the claim they support: Chen 2019 (Xiahe jaw), Wilde 2014 and Mathieson 2015
> (skin lightening in Europe). Read as passages through an extraction tool — 2 January 2027.

> **Ornaments of Neanderthals and Denisovans:** one paragraph each in sections 5 and 6, from a
> search by Perplexity checked by Claude. No debate level changes — 2 January 2027.

**Last reviewed:** 25 December 2026 — peer-reviewed literature from 30 July 2026 searched (targeted, not exhaustive); claims from new articles were checked against their abstracts. Previous note (30 August 2026): catalogue identifier map added so Markdown footnotes and `species.json` `hominin:references` can be checked against each other. Citation audit of 29 August 2026 still stands.
> **Citation update:** Footnote ^17 promoted from bioRxiv preprint to
> published PNAS article (Perretti S. et al., *PNAS* 2025,
> DOI 10.1073/pnas.2502158122) — 23 September 2026.

Reference table integrating osteological, genomic, and evolutionary-inference data for each key taxon or period. The original columns cover phylogeny, biometrics, morphology, pigmentation, confidence level, active debates, and DOIs.

**August 2026 update (scientific audit):** addition of section *6b. Homo longi / Homo juluensis*, documenting the active taxonomic debate over Chinese Middle Pleistocene fossils (Bae & Wu vs. Stringer vs. Ni Xijun's cautious position); integration of the Yunxian 2 skull reconstruction (Feng et al., *Science*, 2025); a nuance added regarding Thomas Quarry I; and two new active scientific conflicts (no. 5 and 6).

## Reading convention
| Symbol | Meaning |
|---|---|
| ✅ Direct DNA | Pigmentation data derived from ancient DNA or sequenced genomes |
| 🔬 Indirect genetics | Inference via molecular selection signal (e.g. MC1R sweep) without a direct sequence |
| ⚠️ Evolutionary inference | Phylogenetic reasoning, no DNA available |
| ❓ Open debate | Contradictory results between research teams, unresolved |

***
## 0a. *Sahelanthropus tchadensis* (Toumaï) — ~7 million years
<!-- catalogue-id: sahelanthropus -->
**Phylogeny:** Possibly the oldest known pre-human (its hominin status is debated), discovered in 2001 at Toros-Menalla (Djourab Desert, Chad) by the French–Chadian MPFT mission led by Michel Brunet.[^T1]

**Biometrics:** cranial volume 320–380 cm³; estimated height ~110–120 cm, sexes not separated; estimated weight ~35 kg, sexes not separated (inferred from femur TM 266-01-063).

**Morphology:** short, flat face (rare for this antiquity), very pronounced brow ridges, canines reduced compared to contemporary great apes. The centred foramen magnum suggests habitual bipedalism, but the position of the later-discovered femur remains contested and is the subject of competing peer-reviewed analyses (2025–2026).[^T1][^T2][^T2b][^T2c]

**Pigmentation ⚠️ Evolutionary inference:** No retrievable DNA at this depth. Population probably fully fur-covered, with lightly pigmented underlying skin, as in living chimpanzees.

**Debate:** Truly bipedal hominin status contested (Wolpoff et al. 2002; Macchiarelli et al. 2020). Exact phylogenetic position undecided — pre-hominin or simple Miocene great ape?

**2026 update — two competing analyses of the same femur (TM 266-01-063):** Williams et al. (*Science Advances*, 2026)[^T2b] applied morphometric analysis to the femur and identified three features — a femoral tubercle at the iliofemoral ligament attachment, strong femoral antetorsion, and a derived gluteal complex morphology — which the authors argue are found exclusively in bipedal hominins. They interpret TM 266-01-063 as consistent with non-obligatory terrestrial bipedalism. An earlier peer-reviewed analysis by Cazenave and co-workers, including Macchiarelli and Wood (*Journal of Human Evolution*, 2025),[^T2c] replying to Daver et al. (2022), concluded that the postcranial evidence does not support habitual bipedalism. It predates Williams et al. and therefore does not answer that study. The two studies examine the same specimen and reach opposing conclusions; no consensus has emerged. Status: ACTIVE_DEBATE / INDIRECT_DATA (tokens unchanged).

***
## 0a2. *Orrorin tugenensis* — ~6 to 5.7 million years
<!-- catalogue-id: orrorin-tugenensis -->
**Phylogeny:** Known from the Lukeino Formation, Tugen Hills, Kenya: three incomplete femora, a curved finger bone, other limb remains, teeth and jaw fragments. Richmond & Jungers read it as a basal hominin, no closer to *Homo* than *Australopithecus*.[^OR1]

**Chronology:** the formation is dated to ~6.0–5.7 Ma.[^OR1]

**Biometrics:** weight ~36 kg (30–42.5) from two specimens, with a human (bipedal) reference sample; an ape reference would give more.[^T3b] Height and brain volume are not documented here.

**Morphology:** the shape of femur BAR 1002'00 resembles *Australopithecus* and *Paranthropus* and supports bipedalism.[^OR1] A later shape analysis places it between Miocene apes and australopiths.[^OR2]

**Pigmentation ⚠️ Evolutionary inference:** No DNA. Same assumption as for Toumaï: fur over lightly pigmented skin.

**Debate:** how often it walked upright, and how it is related to later hominins.

***
## 0b. *Ardipithecus ramidus* — ~4.4 million years
<!-- catalogue-id: ardipithecus -->
**Phylogeny:** Forest-dwelling hominin described in 2009 by Tim White et al. "Ardi" skeleton (ARA-VP-6/500) from Aramis (Middle Awash, Ethiopia). Preceded by *Ardipithecus kadabba* (5.8–5.2 Ma).[^T3]

**Biometrics:** female height ~120 cm; female weight ~50 kg (single skeleton, "Ardi");[^T3] a 2016 study gives ~32 kg for the same skeleton.[^T3b] Male values are not documented. Cranial volume 300–350 cm³.

**Morphology:** remarkable evolutionary mosaic: short, broad pelvis adapted to bipedalism but a divergent, opposable big toe permitting climbing. Long arms, long flexible fingers. Reduced sexual dimorphism in canines (suggesting less competitive sociality than chimpanzees). Lived in a wooded habitat, contradicting the savanna hypothesis for the origin of bipedalism.

**Pigmentation ⚠️ Evolutionary inference:** Same logic as for Toumaï — full pelage, lightly pigmented underlying skin.

**Debate:** Actual degree of bipedalism disputed (Sarmiento 2010); placement within the human lineage not universally accepted.

***
## 1. *Australopithecus afarensis* — 4.1 to 2.7 million years
<!-- catalogue-id: afarensis -->
**Phylogeny:** Pre-*Homo* hominid, probable ancestor of the genus *Homo*. Notably described via the "Lucy" skeleton (AL 288-1, Hadar, Ethiopia).[^1]

**Biometrics:** male height ~150 cm; female height ~105–110 cm; male weight ~42 kg; female weight ~29 kg;[^MH1] brain volume 385–550 cm³; marked sexual dimorphism (~40%).

**Morphology:** habitual biped retaining substantial arboreal capacity. Very prognathic face; conical rib cage as in great apes; arched feet; proportionally long arms. No chin.

**Pigmentation ⚠️ Evolutionary inference:** No retrievable DNA at this depth. Early hominins were probably fur-covered with lightly pigmented underlying skin, as in living chimpanzees whose unexposed skin is light. Selection toward dark skin begins after loss of body hair, estimated between 1.2 and 2 million years ago.[^2][^3]

**Debate:** Bipedalism vs. arboreality (Lovejoy vs. Stern & Susman); timing and mechanism of pelage loss debated.

***
## 1b. *Australopithecus* sp., StW 573 ("Little Foot") — 3.83 to 3.51 million years
<!-- catalogue-id: stw573 -->
**Phylogeny:** Skeleton more than 90% complete from Sterkfontein Member 2 (Silberberg Grotto, South Africa). An assignment to *A. prometheus* has been proposed; Martin et al. (2025) reject it without naming another species.[^LF1]

**Biometrics:** brain volume at least 408 cm³, an uncorrected minimum because the endocast is crushed.[^LF3] Height and weight are not documented here.

**Morphology:** the arms are shorter than the legs: humerus ~290 mm and femur ~335 mm, a humerofemoral index of about 87.[^LF4] The endocast volume falls at the low end of *Australopithecus* variation.[^LF3]

**Pigmentation ⚠️ Evolutionary inference:** No DNA. Pelage over lightly pigmented skin is inferred from phylogenetic position only.

**Debate:** two separate questions, both open. The taxon is disputed, as above. The age is disputed too: 3.67 ± 0.16 Ma from cosmogenic nuclides,[^LF2] against younger readings of Member 2.

***
## 1c. *Australopithecus* sp., Ledi-Geraru (unnamed) — 2.8 to 2.6 million years
<!-- catalogue-id: australopithecus-ledi-geraru -->
**Phylogeny:** Teeth from Ledi-Geraru (Afar, Ethiopia) attributed to an *Australopithecus* species that has not been formally named. They belong to a set of 13 teeth, some of which are attributed to *Homo*.[^LG1]

**Biometrics:** not documented. No cranium or limb bone is associated with these teeth, so height, weight and brain volume cannot be estimated.

**Morphology:** known from teeth only.

**Pigmentation ⚠️ Evolutionary inference:** No DNA. Pelage over lightly pigmented skin is inferred from phylogenetic position only.

**Debate:** the authors conclude that at least three lineages lived in the Afar Region between 3.0 and 2.5 Ma.[^LG1] The placement of this taxon is not settled.

***
## 2. *Homo habilis* — 2.4 to 1.4 million years
<!-- catalogue-id: habilis -->
**Phylogeny:** First recognised member of the genus *Homo*; contemporary with *Australopithecus*. Coherent species status still debated (Wood & Collard 1999).[^4]

**Chronology:** the ~2.4 Ma start follows the A.L. 666-1 maxilla from Hadar (2.33 ± 0.07 Ma), described as *Homo* aff. *H. habilis*.[^HB1] Spoor et al. (2015) separate that maxilla from *H. habilis*, but infer that the *H. habilis* lineage originated before 2.3 Ma.[^HB2] The older *Homo* teeth from Ledi-Geraru (~2.78 Ma) are shown as *Homo* sp., not as *H. habilis*.[^LG1]

**Biometrics:** male height ~130–135 cm; female height ~100–120 cm; male weight ~37 kg and female weight ~32 kg, for *H. habilis* in the strict sense.[^MH1] Brain volume 500–900 cm³.

**Morphology:** rounder skull than australopiths; reduced brow ridge; dentition closer to modern humans. Proportionally long arms; mixed locomotion. Associated with the Oldowan industry (Olduvai Gorge).

**Pigmentation ⚠️ Evolutionary inference:** Transitional period: partial body pelage → emerging dark skin. Loss of pelage exposes skin to African UV, driving strong selection toward melanisation.[^2][^3]

***
## 3. *Homo erectus* — 1.8 million to ~184,000 years
<!-- catalogue-id: erectus -->
**Phylogeny:** First hominin with body proportions genuinely comparable to modern humans. Present in Africa, Europe and Asia. The "Turkana Boy" specimen (KNM-WT 15000) is one of the most complete skeletons in the entire human evolutionary record.[^5]

**Biometrics:** male height 145–185 cm; female height 130–160 cm; male weight 40–68 kg; female weight ~52 kg (early) to ~55 kg (late), a 1994 estimate;[^MH1] no source was found for the 30–50 kg given here earlier. A 2016 study gives a mean of ~49 kg (29–64) for five African specimens, sexes not separated.[^T3b] Brain volume 600–1,100 cm³ (mean ~900 cm³).

**Morphology:** low, elongated skull, very pronounced brow ridge (double supraorbital torus), sloping forehead, no chin. Slender body adapted for running; long lower limbs; barrel-shaped rib cage. Marked geographic variation: more gracile African forms, more robust Asian forms.

**Pigmentation 🔬 Indirect genetics:** The transition to **dark skin** in *Homo erectus* is supported by molecular analysis of the *MC1R* gene: a phylogenetic study dates the **selective sweep** toward strong pigmentation to **~1.2 million years ago**, coinciding with the loss of body pelage documented for the same period.[^3]

**Debate:** *H. erectus sensu lato* is probably a polyphyletic grouping (Rogers et al. 2020); substantial regional variation.

**2026 update — late *H. erectus* in southern China:** nine teeth from the Naxian and Baxian caves (Chongzuo, Guangxi), dated to ~324–184 ka, are attributed to *H. erectus* from morphology and, for four teeth, dental proteins; one tooth (PA1796) differs and may represent Denisovans.[^E1] A companion study of the same sites reports closed rainforest environments.[^E2] The two papers are not independent samples. The catalogue end date was revised from 250 ka to 184 ka, the younger limit of this range (25 December 2026). It is not the youngest age reported for the species: the companion study cites persistence elsewhere to 108 ka, which has not been reviewed here.

***
## 3b. *Homo erectus georgicus* (Dmanisi) — ~1.77 million years
<!-- catalogue-id: georgicus -->
**Phylogeny:** Archaic *Homo erectus* population found at Dmanisi (Georgia). Oldest known hominins outside Africa. Five skulls described by Lordkipanidze et al. (2013) show exceptionally wide morphological variability within a single synchronous population.[^T4]

**Biometrics:** height ~147–153 cm (two individuals, sex not assigned);[^T4b] a 2016 study gives ~139 cm for one Dmanisi individual.[^T3b] The earlier 145–166 cm range could not be confirmed in an accessible source (26 December 2026). Weight ~40–50 kg, sex not assigned; cranial volume 546–775 cm³ (skull D4500: 546 cm³).

**Morphology:** skull D4500 ("Skull 5"): a very small neurocranium combined with a massive, prognathic face — an unmatched combination. Gracile stature, modern-like limb proportions. No chin, brow ridge marked but variable.

**Debate:** The high intra-population variability leads Lordkipanidze to suggest *H. ergaster*, *H. erectus* and *H. habilis* might belong to a single polymorphic species ("single-species hypothesis"). This hypothesis is not widely accepted — most palaeoanthropologists retain the habilis/erectus separation.

***
## 4. *Homo heidelbergensis* — 700,000 to 200,000 years
<!-- catalogue-id: heidelbergensis -->
**Phylogeny:** Probable ancestor of the Neanderthals in Eurasia and possibly of *H. sapiens* in Africa. Coherent species status heavily debated. The Thomas Quarry I fossils (Casablanca, 773,000 years) fit within the African lineage leading to this species.[^T6]

**Biometrics:** male height ~175 cm (Kabwe individuals up to 181 cm); female height ~157 cm; brain volume 1,100–1,400 cm³.

**Pigmentation ⚠️ Evolutionary inference:** No retrievable DNA. Light-skin alleles (*SLC24A5*, *SLC45A2*, *TYRP1*) only appear much later (11,000–19,000 years before present). African evolutionary continuity and UV exposure conditions strongly favour dark skin.[^6]

***
## 5. *Homo neanderthalensis* — 400,000 to 28,000 years
<!-- catalogue-id: neanderthal -->
**Phylogeny:** Sister species of *H. sapiens*; both species evolved from *H. heidelbergensis* / a common African ancestor. 2–4% Neanderthal DNA introgression persists in the genomes of present-day non-African humans.[^7][^8]

**Biometrics:** male height ~164 cm (range 148–177 cm); female height ~155 cm; male weight ~65 kg; brain volume 1,200–1,750 cm³ (slightly greater than average *H. sapiens*).

**Morphology:** elongated skull with a characteristic occipital "bun"; strong continuous brow ridge; very projecting midface; wide nasal aperture. Short limbs (cold adaptation, Allen's rule). Wide rib cage from birth, confirmed by a study on Neanderthal development (*Science Advances*, 2020). Hypertrophied musculature.

**Pigmentation ✅ Direct DNA:** the first species for which pigmentation is **partially documented by DNA**.

*MC1R gene (Lalueza-Fox et al., 2007, *Science*):* sequencing of the MC1R gene in two specimens (El Sidrón, Spain; Monti Lessini, Italy) identified a Neanderthal-specific mutation (R307G) reducing MC1R activity — a mechanism similar to the variants producing pale skin and red hair in modern humans. Estimated to occur in ~1% of individuals.[^9]

*Complete genomes (Vindija, Croatia; 3 females):* analysis of pigmentation loci suggests dark-brown skin, brown eyes, brown-chestnut hair (Cerqueira 2012). Results methodologically disputed.

*OCA2 introgression:* a Neanderthal haplotype carrying an *OCA2* allele associated with blue eyes was introgressed into *H. sapiens* and came under positive selection in some Eurasian populations — implying some Neanderthals carried blue-eye variants.[^10]

**Debate:** Hawks (2023) highlights the methodological limits of phenotypic inference from Neanderthal genomes. Neanderthal → *H. sapiens* pigmentation introgression remains debated (Iasi et al., *Science*, 2024).

**2026 behaviour updates:** iron-oxide residues on three bone smoothers from Salzgitter-Lebenstedt (Germany, >51 ka) are interpreted as ochre-assisted hide processing.[^NE1] A new individual from Shanidar Cave (~75 ka) is interpreted as supporting complex mortuary behaviour; the wooden-spear origin of its scapula injury is indirect evidence only.[^NE2]

**Ornaments and pigments:** Cueva de los Aviones (south-eastern Spain) yielded shells and red and yellow pigments under a flowstone dated to ~115 ka by uranium-thorium, a minimum age.[^NE4] The holes in the shells are natural. The authors argue that Neanderthals chose shells with holes of a suitable size, as ornaments.[^NE3] This use is an interpretation, and the attribution rests on tools and date, with no fossil. The paintings of three Spanish caves and the finger marks of La Roche-Cotard are in the chronology (`art-iberia-red`, `roche-cotard`).

***
## 2b. *Homo rudolfensis* — ~2.03 to 1.78 million years
<!-- catalogue-id: rudolfensis -->
**Phylogeny:** Built around skull KNM-ER 1470 (Koobi Fora, Kenya). Leakey et al. link KNM-ER 62000, 62003 and 60000 to it, but urge caution on the name until OH 7, the type of *H. habilis*, is better understood.[^RU1] Spoor et al. (2015) find the OH 7 jaw incompatible with *H. rudolfensis* (abstract only read).[^HB2] Antón prefers "1470 group".[^RU2]

**Chronology:** KNM-ER 1470 is ~2.03 Ma; KNM-ER 62000 and 62003 are 1.95–1.90 Ma; KNM-ER 60000 is 1.87–1.78 Ma.[^RU1] The Uraha jaw (UR 501, Malawi), attributed to the species by some,[^RU3] would extend it to ~2.5–2.3 Ma; its species is disputed[^RU4] and it may be as young as 1.9 Ma.[^RU2] The timeline bar keeps the Koobi Fora fossils only.

**Biometrics:** brain volume ~750 cm³, from one skull.[^RU2] Height and weight are not documented: no limb bone is definitively associated.[^T3b]

**Morphology:** flat face, cheekbones set forward.[^RU1][^RU2]

**Pigmentation ⚠️ Evolutionary inference:** No DNA. Same assumption as for *H. habilis*, its contemporary.

**Debate:** separate species, or variation within one species of early *Homo*.

***
## 5b. *Homo antecessor* — ~1.2 million to 770,000 years
<!-- catalogue-id: antecessor -->
**Phylogeny:** Discovered 1994–1997 at Atapuerca (Spain; Sima del Elefante and Gran Dolina TD6). Long considered a candidate for the common ancestor of Neanderthals and *Sapiens*. This interpretation is **revised in 2026** by Hublin et al. in light of the Thomas Quarry I fossils (Morocco, 773 ka), which now occupy this basal position.[^T5][^T6]

**Biometrics:** minimum height ~173 cm (male formula) or ~168 cm (female formula). Both come from the same foot bone, not from two individuals.[^T5b] Weight not documented.

**Debate:** phylogenetic status entirely rethought in 2026: a sister population (not an ancestor) to the clade leading to the Thomas Quarry I hominins and beyond. The modern-looking facial traits would represent morphological convergence.

***
## 5c. *Homo naledi* — 335,000 to 241,000 years
<!-- catalogue-id: naledi -->
**Phylogeny:** Described in 2015 from the Dinaledi Chamber of the Rising Star cave system (South Africa).[^T8g] Further remains come from the Lesedi Chamber, with at least three individuals.[^T8h] Its position within *Homo* remains contested.

**Chronology:** first dated to 335–236 ka;[^T8i] the minimum age was later refined to ~241 ka.[^T8d]

**Biometrics:** height ~144 cm (139–156) and weight ~37 kg (34–44), sexes not separated.[^T8e] The 2015 description gave 40–56 kg.[^T8g] Brain volume 465–610 cm³; the upper value is the LES1 cranium.[^T8h]

**Morphology:** a mosaic of a small brain with hands suited to fine manipulation and a body able to walk and climb.[^T8g] No male marker was found in the enamel of at least 20 individuals; the authors do not rule out males that had lost the tested gene.[^T8f]

**Pigmentation ⚠️ Evolutionary inference:** No DNA. Dark skin and brown eyes are inferred from African evolutionary continuity.

**Debate:** deliberate burial, fire use and engravings are claimed,[^T8b] not established. Critics judge the evidence insufficient.[^T8][^T8c] Status: ACTIVE_DEBATE / INDIRECT_DATA.

***
## 5d. *Homo floresiensis* — 100,000 to 60,000 years
<!-- catalogue-id: floresiensis -->
**Phylogeny:** Described in 2004 from Liang Bua (Flores, Indonesia).[^FL4] Older remains from Mata Menge, about 700,000 years old, are described as *H. floresiensis*-like.[^FL2]

**Chronology:** skeletal remains date to ~100–60 ka and the stone tools attributed to the species to ~190–50 ka.[^FL3] Whether it survived after 50 ka is unresolved.

**Biometrics:** height ~106 cm for LB1, described as female;[^FL4] male height is not documented. Weight ~28 kg,[^T3b] with estimates from 16 to 41 kg depending on method.[^FL6] Brain volume ~426 cm³,[^FL5] revised from 380 cm³ in 2004.[^FL4]

**Morphology:** very small body and brain, commonly interpreted in relation to island dwarfism.

**Pigmentation ⚠️ Evolutionary inference:** No DNA. Dark skin and brown eyes are inferred for a tropical island hominin.

**Debate:** the distinct-species reading now dominates over a pathology of *H. sapiens*.[^FL1] The exact ancestor, an insular *H. erectus* or an older lineage, is still discussed.

***
## 5e. *Homo luzonensis* — minimum ages ~134,000 to ~50,000 years
<!-- catalogue-id: homo-luzonensis -->
**Phylogeny:** Named in 2019 from thirteen remains of at least three individuals, Callao Cave, Luzon, Philippines.[^LZ1] Dental and cladistic studies favour descent from Asian *H. erectus*;[^LZ3][^LZ4] a link with *Australopithecus* or early *Homo* is not excluded, as the fossils are too few to conclude.[^LZ4]

**Chronology:** minimum uranium-series ages of 134 ± 14 ka (tooth CCH9), 66.7 ± 1 ka (CCH1) and 49.2 ± 1.8 ka (CCH6a). Grün & Stringer consider that all the remains are probably of similar age.[^LZ2] The timeline bar covers these minimum ages, not the lifespan of the species.

**Biometrics:** height, weight and brain volume are not documented.

**Morphology:** very small molars with simplified crowns; hand and foot bones recall *Australopithecus*.[^LZ4]

**Pigmentation ⚠️ Evolutionary inference:** No DNA. Dark skin and brown eyes are inferred for a tropical island hominin.

**Debate:** its ancestry and its real age.

***
## 6. Denisovans — ~400,000 to ~30,000 years
<!-- catalogue-id: denisovan -->
**Phylogeny:** Sister species of the Neanderthals; 3–5% Denisovan DNA persists in present-day Asian and Oceanian populations. Until 2025, known only from tiny fragments (a finger bone, teeth). In **June 2025**, Fu Qiaomei et al. (*Science* and *Cell*, Beijing) identified the "Dragon Man" skull (Harbin, China, ~146,000 years) as Denisovan via ancient proteomics and mitochondrial DNA.[^11][^12][^13][^14]

**Biometrics:** estimated male height >180 cm; estimated lean mass ~100 kg (Bence Viola, University of Toronto, 2025); brain volume high, estimated ≥ *H. sapiens*.

**Morphology (Dragon Man, 2025):** large, massive skull; prominent brow ridges; rounded nose; flat cheekbones; large mouth; unusually large molars, distinct from Neanderthals. The Xiahe (Tibetan Plateau)[^DV5] and Penghu (Taiwan) jaws: very robust, chinless.

**Pigmentation ✅ Direct DNA:** dark skin, dark eyes, dark hair — all directly supported by ancient DNA.[^12]

**Debate:** Dragon Man = Denisovan identification confirmed by proteomics + mtDNA (2025); nuclear DNA is not yet available — several palaeoanthropologists await this confirmation before concluding definitively.

**2026 updates:** proteins from two Xujiayao specimens (~199–138 ka) support Denisovan affiliation.[^DV1] Bianfu Cave (Yunnan, ~167–134 ka) yielded Denisovan remains, including a partial radius,[^DV2] and an associated archaeological record attributed to Denisovans by parsimony (abstract only, paywalled).[^DV3] In Guangxi, teeth from one cave show Denisovan affinity while another lineage remains an unresolved archaic *Homo*.[^DV4]

**Ornaments:** no ornament or art object can be attributed to the Denisovans so far. Denisova Cave sediments hold DNA of Denisovans, Neanderthals and *H. sapiens*, and who made the ornaments of its Initial Upper Palaeolithic layers is debated.[^DV7] One tooth pendant (~19–25 ka) carries the DNA of a *H. sapiens* woman.[^DV6] Very few Denisovan sites are known: this absence does not show that they created nothing.

***
## 6b. *Homo longi* / *Homo juluensis* — Chinese Middle Pleistocene — ~1 million to ~50,000 years
<!-- catalogue-id: longi -->
> **Taxonomic status: ❓ Open debate (ACTIVE_DEBATE)** — three competing positions, all defended by established research teams. None commands consensus in 2026.

**Phylogeny:** The classification of Middle Pleistocene *Homo* in East Asia is traditionally called "the muddle in the middle." Two rival proposals now structure the debate. In 2021, Ni Xijun et al. described the Harbin skull as *Homo longi*. In November 2024, Bae Christopher J. (University of Hawai'i) and Wu Xiujie (Chinese Academy of Sciences) proposed a distinct taxon, *Homo juluensis* ("big head"), grouping Xujiayao (holotype), Xuchang (paratype), Penghu 1 and possibly the Denisovans.[^HJ1] In September 2025, the digital reconstruction of the Yunxian 2 skull (~1 Ma) placed this fossil as an early member of an Asian *H. longi* clade that includes the Denisovans.[^HJ2]

### The three competing positions
| Position | Proponents | Central argument | What is missing to settle it |
|---|---|---|---|
| *Homo juluensis* = distinct species | Bae C.J. & Wu X. (Univ. of Hawaiʻi / Chinese Academy of Sciences), *Nature Communications*, 2024[^HJ1] | Low, wide skull, brain volume >1,000 cm³, reduced and inward-turned mastoid, parietal depression, Neanderthal-like bony labyrinth, large teeth, shoveled incisors, wide mandibular ramus | No nuclear DNA for the Xujiayao and Xuchang fossils; the article underwent an editorial correction one month after publication[^HJ3] |
| *Homo longi* suffices (lumping) | Stringer C. (Natural History Museum, London), co-author of Feng et al. 2025[^HJ2] | Most of these fossils (Yunxian, Dali, Jinniushan, Hualongdong, Harbin) form a single *H. longi* clade; the name *longi* has nomenclatural priority (2021) | Phylogenetic position rests on morphometrics, not genomics |
| Caution — insufficient data | Ni X. (Chinese Academy of Sciences), author of the original *H. longi* description | Inter-site variability and lack of nuclear DNA do not allow formal validation of an additional taxon | — |

> **Why this conflict is instructive:** the author who named *Homo longi* in 2021 (Ni Xijun) is the same person urging caution about proliferating new species names. Ni and Stringer — from different scientific traditions — co-author the 2025 Yunxian 2 study together.[^HJ2] This is not a "China vs. the West" dispute, contrary to what some popular science content suggests.

### Misconception to flag
Several popularisation sources present *Homo juluensis* as a "newly discovered human species," or even as a newly unearthed fossil. This is inaccurate on two counts: the fossils concerned have been known for decades (Xujiayao was excavated in the 1970s), and this is a taxonomic reclassification proposal, not a field discovery. Likewise, the equivalence "*H. juluensis* = the Denisovans" is a hypothesis by Bae & Wu, not an established result.

**Debate:** active and unresolved. The bottleneck is identical across all three positions: absence of nuclear DNA for the Chinese fossils other than Harbin.

**2026 update — Xujiayao proteome:** Xing et al. identify two Xujiayao specimens as Denisovan and argue from morphology that Harbin, Jinniushan, Dali and Hualongdong also belong to the Denisovan lineage.[^DV1] This bears directly on the *H. juluensis* proposal (Xujiayao is its holotype) but does not by itself settle species naming; the wider attribution rests on morphology, not on nuclear DNA.

**2026 update — Yunxian chronology and attribution:** isochron ²⁶Al/¹⁰Be burial dating places the cranium-bearing layer at 1.77 ± 0.08 Ma (total uncertainty ±0.11 Ma), much older than the ~1 Ma used by Feng et al. to anchor their phylogeny.[^TU1] The authors of the dating study call the crania *H. erectus* and note that the older age may change the phylogenetic position of Yunxian 2. Neither the age (earlier ESR/U-series: 1.10 ± 0.16 Ma) nor the attribution is settled here, and the catalogue start of *H. longi* (~1 Ma) has not been moved.

***
## 7. *Homo sapiens* — Early Africa — 315,000 to 100,000 years
<!-- catalogue-id: sapiens-africa -->
**Phylogeny:** Jebel Irhoud fossils (315,000 years): a mosaic of modern (flat face) and archaic (elongated neurocranium) traits. Omo Kibish (long given as 195,000 years; Omo I now has a minimum age of 233,000 ± 22,000) and Herto (160,000 years) fossils: closer to present-day humans.[^15][^16]

**Pigmentation ⚠️ Evolutionary inference:** skin colour is inferred from adaptation to ultraviolet radiation.[^2] No DNA from this phase (315–100 ka) is cited here. *Nature* (2025, Jakobsson & Schlebusch, Uppsala/Cape Town): 28 ancient genomes from southern Africa (10,200 to 150 years BP) show that alleles for strong pigmentation, brown eyes, and lactose non-persistence are fixed in these much more recent individuals. They support dark skin as the ancestral condition for *H. sapiens*, but do not observe it directly at 315–100 ka.

***
## 7b. *Homo sapiens* — Levant — 130,000 to 90,000 years
<!-- catalogue-id: sapiens-levant -->
**Phylogeny:** Early *H. sapiens* outside Africa, known from Skhul and Qafzeh (Israel). The Skhul burials are dated to ~100–135 ka.[^SL1] The fossils come from Israel, but the species is described as occupying the Levant as a region between 130 and 71 ka.[^SL4] The Levant is the land east of the Mediterranean: today Israel, the Palestinian territories, Lebanon, Syria and Jordan. Further south, seven footprints at Alathar (Nefud Desert, Saudi Arabia), bracketed between 121 ± 11 and 112 ± 10 ka, are attributed to *H. sapiens* by their authors from their size and context; no bone was found with them.[^SL5] This early dispersal does not appear to have contributed to the present-day global population.

**Biometrics:** male height ~185 cm and female height ~170 cm. The published mean for Skhul and Qafzeh, ~177 cm, averages male and female values calculated separately,[^SL2] and the two catalogue values are consistent with it; that study was read as an abstract, which does not print the values by sex. Brain volume 1,363 to 1,524 cm³ for Skhul V, Qafzeh 6 and Qafzeh 9.[^SL3]

**Morphology:** brain size within the present-day range, but a braincase not yet as globular as in living people.[^SL3]

**Pigmentation ⚠️ Evolutionary inference:** No DNA. Very dark skin is inferred from African continuity.[^2]

***
## 7b2. *Homo sapiens* — Africa and Out of Africa — 100,000 to 45,000 years
<!-- catalogue-id: sapiens-dispersal -->
**Phylogeny:** *H. sapiens* did not disappear between the Levant fossils and the Upper Palaeolithic. In Africa, a database of radiometrically dated occupation layers covers the whole 120–14 ka window.[^OA1] A child buried at Panga ya Saidi (Kenya) at 78.3 ± 4.1 ka has a morphology consistent with *H. sapiens*, with some primitive dental features.[^OA2] Outside Africa, *H. sapiens* is reported at Al Wusta (Arabia) before ~85 ka,[^OA3] at Tam Pà Ling (Laos) by 70 ± 3 ka and possibly 77 ± 9 ka,[^OA4] at Lida Ajer (Sumatra) at 73–63 ka[^OA5] and at Manot (Israel) at 54.7 ± 5.5 ka, an age measured on the calcite crust covering the skull.[^OA6]

**Chronology:** the two limits are catalogue conventions, not biological events. 100 ka is the end of the Early Africa section and 45 ka the start of the Upper Palaeolithic section. The end of the African Middle Stone Age is not a single date: the Later Stone Age emerges at ~44 ka at Border Cave (South Africa),[^OA7] and the Middle Stone Age lasts until ~11 ka in Senegal.[^OA8]

**Biometrics:** no mean height or weight was found for this period, so none is given. Most of the limb and trunk bones studied at Klasies River (South Africa) group with small-bodied Later Stone Age people,[^OA9] so the ~185 cm of the Early Africa row must not be extended to this section. Brain volume ~1,460 ± 140 cm³ is a mean for all Pleistocene *H. sapiens*, not for this period alone.[^UP1]

**Pigmentation ⚠️ Evolutionary inference:** No genome from this period. Dark skin is inferred from African continuity.[^2] Two high-coverage *H. sapiens* genomes from Europe, dated to about its end (~45 ka), carry no variant linked to light skin or light hair.[^OA10]

**Debate:** when the main dispersal began. Genetic and ecological work places the expansion ancestral to living non-Africans at ~50 ka,[^OA1] and the shared Neanderthal admixture at 45–49 ka; older remains outside Africa would then belong to other populations.[^OA10] The sites above, and artefacts at Madjedbebe (Australia) dated to ~65 ka,[^OA11] point to earlier arrivals. O’Connell et al. (2018) judge the evidence for *H. sapiens* in Southeast Asia and Sahul before 50 ka not compelling: possible displacement of artefacts at Madjedbebe, uncertain original position of the Lida Ajer teeth, and questions about the first Tam Pà Ling skull.[^OA12] That critique predates the 2023 Tam Pà Ling study. If the early dates hold, these groups left little or no detectable ancestry in living people.[^OA1][^OA4] Status: ACTIVE_DEBATE / INDIRECT_DATA.

***
## 7b3. *Homo sapiens* — Africa after the main dispersal — 45,000 to 2,000 years
<!-- catalogue-id: sapiens-africa-later -->
**Phylogeny:** *H. sapiens* only, in several regional populations. Ancient DNA from eastern and south-central Africa describes three deep ancestries (eastern, central and southern) that had met by about 80–20 ka, then a stable structure with little long-distance gene flow. Individuals from Mlambalasi (Tanzania, ~20–17 ka) and Hora 1 (Malawi, ~17–14 ka) are dated indirectly.[^AF2] Southern Africa was a long-standing refugium: 28 individuals dated 10,200 to 150 years ago show admixture from eastern and western Africa only from about 1.3 ka.[^AF1] At Taforalt (Morocco, ~15 ka) ancestry is about two-thirds related to the Levant and one-third to sub-Saharan Africa; no known African group, ancient or present-day, is a good match for the second part.[^AF4] Four young people of Shum Laka (Cameroon, ~8 and ~3 ka, about 4 to 15 years old) are closest to present-day hunter-gatherers of western Central Africa. Today's western Cameroonians and Bantu speakers do not descend substantially from the population they represent, and the study neither supports nor contradicts a Bantu homeland in that area.[^AF3] The Hofmeyr skull (South Africa, 36.2 ± 3.3 ka, measured on the sediment inside it) is modern with some archaic traits. In shape and measurements it is closest to Upper Palaeolithic Eurasians, a comparison with only four or five skulls; this is a resemblance, not proof of descent.[^AF7]

**Chronology:** the two limits are catalogue conventions. Africa was occupied without interruption; 45 ka is the end of section 7b2 and 2 ka the end of the catalogue.

**Behaviour:** the Later Stone Age appears at Border Cave at 44–42 ka.[^OA7] Some of its organic objects (bone points, digging stick, beads) recall objects used recently by the San, a people of today. d'Errico et al. see in them the origin of San material culture, about 44 ka ago instead of the 20 ka usually proposed.[^AF6] Pargeter et al. accept the objects and their date, but contest the link: groups of other continents used similar items, the bone points do not tell San from non-San collections, and such items are rare for about 30,000 years afterwards.[^AF6b] Ostrich eggshell beads suggest a network between eastern and southern Africa from about 50 to 33 ka, then a break.[^AF5] At Gobero (Niger), about 200 burials record fishers and hunters beside a Saharan lake (~9.7–8.2 ka), then a second population (~7.2–4.5 ka) with some cattle.[^AF8]

**Food production:** it starts at different dates and in different ways. In northern Morocco, the first farmers of Kaf Taht el-Ghar (~7.4 ka) had mostly European Neolithic ancestry, most likely from southern Iberia, mixed with local ancestry (15–27%); at Ifri n'Amr o'Moussa, local groups took up some of these practices without mixing.[^AF17] At Takarkori (Libya), fat residues show that herders processed milk in pottery at ~7.2–5.8 ka;[^AF13] this shows the use of milk, not that it was drunk fresh. At KG23 (eastern Sudan, ~5.7–4.9 ka, perhaps less because the dates are on wood charcoal), about 73% of the identified sorghum spikelets are of the domesticated type, beside wild ones, in 12 sherds.[^AF14] An earlier study of impressions found fewer.[^AF15] The place and date of the first cultivation are unknown, and KG23 is not claimed as the origin.[^AF14] In northern Mali (MK36), domesticated pearl millet is dated to ~5–3.9 ka, probably in the later part, from few sherds and beside wild forms.[^AF16]

**Biometrics:** no mean for the continent. One site is not a mean: the first people of Gobero were tall, approaching two metres.[^AF8]

**Pigmentation 🔬 Genetic prediction:** variants for high skin pigmentation and for brown eyes were fixed in the seven complete ancient genomes of southern Africa.[^AF1] The main text of that study does not say which variants were used; its supplementary data were not read. This prediction is uncertain: a review reports that models built on European populations were entirely ineffective for the present-day southern African populations studied.[^AF18] Hair is not reported. Elsewhere on the continent dark skin is assumed. This does not describe one African colour: skin colour varies more in Africa than on any other continent today, and KhoeSan groups have lighter skin than equatorial Africans.[^AF12] One skin-lightening allele of *SLC24A5* reached them only within the last 2,000 years.[^AF11]

**Debate:** date of the San-like way of life, links between regions, first cultivation of sorghum and millet, route of the Bantu expansion. Ancient DNA is scarce, most of all in western and central Africa. Status: MODERATE_CONSENSUS / INDIRECT_DATA.

***
## 7c. *Homo sapiens* — Upper Palaeolithic — 45,000 to 14,000 years
<!-- catalogue-id: sapiens-upper-paleo -->
**Phylogeny:** Post-dispersal hunter-gatherers of Eurasia. The Ust'-Ishim man (Siberia, ~45 ka) carried about 2.3% Neanderthal ancestry.[^UP2]

**Biometrics:** catalogue male height ~170–185 cm; the mean for early Upper Palaeolithic European men is ~174 cm.[^UP3] Brain volume ~1,460 ± 140 cm³, a mean for all Pleistocene *H. sapiens* and not for this period alone.[^UP1]

**Morphology:** the globular braincase of living people is reached gradually, between about 100 and 35 ka.[^SL3]

**Pigmentation ✅ Direct DNA:** dark skin in almost all of the 12 Palaeolithic individuals studied (one, Kostenki 14, is intermediate). The study covers 348 genomes, all periods included. Light eyes become more common at ~14–4 ka.[^17] An earlier study with another method finds few light-skin alleles in Early Upper Palaeolithic individuals, but its authors state that this does not allow confident statements about the skin colour of ancient populations.[^UP4]

*Artists of Chauvet and Lascaux:* no DNA of the artists is cited here. Their probably dark skin is inferred from the Palaeolithic individuals above (about 45–13 ka), none of whom is identified in that study as coming from either cave. Kostenki 14 (Russia, 38.7–36.2 ka), the one individual with intermediate skin, is close in time to the first phase of Chauvet.[^17]

**Debate:** light eyes precede light skin by several millennia. The mechanism is unexplained. Colours are predicted from variants known in present-day populations, which limits certainty for such old genomes.[^UP4]

***
## 7c2. *Homo sapiens* — First peoples of the Americas — 23,500 to 2,000 years
<!-- catalogue-id: sapiens-americas -->
**Phylogeny:** *H. sapiens* only. Ancient genomes link the first Americans to a population that left Siberia and stayed in Beringia before moving south.[^MV10][^MV21] The Anzick child (Montana, 12.9–12.7 ka[^AM12]) and early individuals from Brazil and Chile share related ancestry.[^MV21][^MV22]

**Chronology:** the two limits are catalogue conventions. 23.5 ka is the oldest footprint level proposed at White Sands,[^MV11] not an agreed date of arrival; 2 ka is the end of the catalogue, not an event. Indigenous peoples of the Americas descend from these populations today.

**Entry:** DNA indicates an entry no earlier than 23 ka.[^MV10] The White Sands dates[^MV11] were first contested[^AM5] and fit poorly with a late entry. The oldest camp known in Alaska, Swan Point, is dated to 14.2–13.9 ka.[^MV15] Unequivocal, widespread occupation south of the ice begins after ~13.5 ka;[^MV18] Clovis is dated to 13,050–12,750 cal BP.[^AM4]

**Route:** the interior corridor opened fully at about 13.8 ka,[^MV19] after the ~16 ka proposed for Cooper's Ferry.[^MV16] A coastal route may have been practicable by 17–16 ka,[^MV17] but no secure site older than ~12.6–13.3 ka is known on the northwest coast.[^MV18][^AM11] Potter et al. (2018) consider both routes viable.[^MV18]

**South America:** a radiocarbon study places the first presence at about 15.5 ka (16.6–15.1 ka), with the earliest signal in the Andes and the Pampas.[^MV20] Human presence at Huaca Prieta (Peru) starts at ~15 ka.[^AM8] Genomes describe a very rapid movement at ~14 ka, then ancestry related to Mesoamerica after ~8.7 ka (wide interval, 13.9–0.4 ka).[^MV21] A 2026 study of 128 genomes finds at least three dispersals into South America.[^AM3]

**Contested older sites:** Chiquihuite (Mexico, 26.5–19 ka)[^AM9] and Santa Elina (Brazil, worked giant sloth bones around the Last Glacial Maximum).[^AM10] Prates et al. (2020) do not retain Santa Elina or Pilauco as evidence of human presence.[^MV20] Monte Verde II is dated to ~14.5 ka by its excavators[^AM7] and to the mid-Holocene by Surovell et al. (2026).[^AM6]

**Later arrivals:** Paleo-Inuit from Siberia settled the American Arctic at about 5 ka, separately from the first Americans.[^MV25][^MV26] People lived in the Caribbean from about 6 ka; a farming and pottery-making population related to northeastern South America arrived from 2.5–2.3 ka.[^MV27]

**Biometrics:** no mean was found. The girl of Hoyo Negro, aged 15–16, was 149 ± 4 cm tall;[^AM2] one adolescent does not represent a population.

**Pigmentation 🔬 Genetic prediction:** intermediate or brown eyes, black hair, intermediate or darker skin, predicted for 29 of 42 ancient and present-day samples.[^AM1] The abstract does not separate the ancient individuals, and the methods are calibrated on present-day populations.

**Debate:** date of arrival, route, and age of several sites. Status: ACTIVE_DEBATE / INDIRECT_DATA.

***
## 7d. *Homo sapiens* — Mesolithic — 14,000 to 7,000 years
<!-- catalogue-id: sapiens-mesolithic -->
**Phylogeny:** Post-glacial hunter-gatherers of Europe. Scandinavian groups mix western and eastern hunter-gatherer ancestry.[^ME1]

**Biometrics:** mean male height ~164 cm.[^UP3] No female mean was found for the Mesolithic alone: ~157 cm is the mean of a small sample that also includes the Upper Palaeolithic, and in that sample the male mean is higher, ~169 cm.[^NL2]

**Pigmentation ✅ Direct DNA:** not uniform across Europe. La Braña 1 (Spain, ~7.9–7.7 ka) probably had dark skin and non-brown eyes, though the authors note that the exact effect of these variants is uncertain.[^ME2] Scandinavian hunter-gatherers, including the group of SF12, combined light skin with blue to light-brown eyes.[^ME1]

**Debate:** why light eyes spread before light skin in western Europe is unexplained.

***
## 7e. *Homo sapiens* — Neolithic — 10,000 to 5,000 years
<!-- catalogue-id: sapiens-neolithic -->
**Phylogeny:** First farmers. In Europe, they largely descend from Anatolian farmers. The Iceman (Ötzi, 3350–3120 BCE) has an unusually high share of that ancestry.[^NL1]

**Origins of farming:** plant and animal domestication began about 12,000–11,000 years ago, and at least 11 regions of the world are described as independent centres.[^NL3] In southwest Asia, wild cereals were already cultivated in the southern and central Levant about 11.7–10.7 ka; domesticated-type cereals appear in southern Syria about 10.7–10.2 ka and 400–1,000 years later in the other regions.[^NL4] The earliest farming zone runs from the southern Levant through eastern Anatolia and northern Mesopotamia to the Zagros (Iran), and several genetically distinct hunter-gatherer groups took up farming there.[^NL5]

**Food and health:** hunter-gatherers relied on wild resources; farming brought a shift from broad dietary diversity to a few staple foods of limited nutritional value.[^NL6] At Çatalhöyük (about 7100–5950 BCE), cereals were the core of the diet and nearly everyone shows enamel growth defects, but bone signs of infection fall from 33% to 19% over time.[^NL7] In five cemeteries of the first farmers of central Europe (LBK), porotic lesions of the skull are frequent and differ by region. They may point to nutritional or immune stress, iron deficiency among the possible causes; the study has no hunter-gatherer sample for comparison.[^NL8] These marks do not identify one deficiency: infection or chronic disease can also cause them.[^NL2] A decline in health is therefore not a universal rule.

**Movements of farmers:** farmers of Aegean and Anatolian descent reached central Europe (see “Movements shown on the map”). They then mixed with local hunter-gatherers over many centuries: hunter-gatherer ancestry is about 4–5% in the first farmers of Germany and about 17% in the Middle Neolithic.[^NL9] The meeting did not end the older way of life at once: at Blätterhöhle (Germany), a group of hunter-gatherers who ate freshwater fish lived close to farmers, with marriage or cultural boundaries kept for about 2,000 years, although some of their women may have joined the farmers.[^NL11] Towards South Asia, the picture is disputed: one study sees the Zagros as the source of an eastward expansion,[^NL5] another finds that farming began there without a large migration of farmers from western Iran.[^NL10] No arrow is drawn for it.

**Biometrics:** male height ~163–168 cm (published mean ~165 cm) and mean female height ~151 cm.[^NL2] After accounting for genetic height scores, early farmers were ~3.8 cm shorter than earlier groups; after correction for ancestry the gap falls to ~2.8 cm and is no longer statistically significant.[^NL2]

**Pigmentation ✅ Direct DNA:** variable, with skin lightening under way. Ötzi probably had darker skin than present-day Europeans, with alleles linked to black hair.[^NL1]

**Debate:** whether farming itself reduced height is unresolved. Another study finds similar mean heights in Mesolithic and Neolithic groups.[^UP3]

***
## 7f. *Homo sapiens* — Bronze and Iron Age — 5,000 to 2,000 years
<!-- catalogue-id: sapiens-bronze -->
**Phylogeny:** A period of large migrations and population replacements in Eurasia, documented by 101 ancient genomes.[^BR1] The card covers all regions of the world, not Eurasia alone; movements in Africa and the Pacific are in "Movements shown on the map".

**Ways of life, by region:** the card shows one point per region where a place could be sourced. Dates are rounded and no region is "ahead" of another.

- *Writing:* proto-cuneiform signs on clay at Uruk, southern Iraq, ~3350–3000 BC;[^BR2] inscribed bones at Yinxu, China, ~3.2 ka;[^BR3] painted signs at San Bartolo, Guatemala, 300–200 BC.[^BR4] These are not presented as the only or the first places of writing: the last article says that no single place of Mesoamerica can claim its origin.
- *Metals:* gold beads at Jiskairumoko, Peru, ~4 ka;[^BR5] bronze in the graves of Ban Chiang, Thailand, ~3 ka, or ~4 ka for another team (chronology, `ban-chiang`, active debate).[^BR6]
- *Cities and monuments:* Lothagam North, Kenya;[^PE12] Ur, Iraq;[^PE13] Mohenjo-daro, Pakistan;[^PE15] Caballete, Peru;[^PE19] Stonehenge, England (chronology, `stonehenge`). Limits: "Periods shared by all regions" and the chronology.
- *Sea journeys:* arrival at Teouma, Vanuatu, ~3 ka.[^PE18]
- *Trade:* proteins in dental tartar from Megiddo, southern Levant, 17th–15th centuries BC, point to turmeric and soya, foods from South or East Asia. One individual carries both; the banana from Tel Erani rests on two peptides.[^BR7]
- *Herding, hunting and fishing:* wheat and millet of mobile herders in Kazakhstan;[^PE14] foragers of Lake Baikal until ~4 ka or later;[^PE3] possible reindeer harness at Ust'-Polui, Siberia (chronology, `ust-polui`). No coordinates were found for the Kazakh sites, so Central Asia has a region and no point.

**Biometrics:** the card gives no height or weight, because no worldwide mean exists and the application does not compare regions. A study of 18,457 statures from 783 sites covers Europe and Asia only; it links better technology with denser populations, not with taller people (abstract read).[^BR8] Regional trends differ, and in some regions height fell before farming.[^BR9] For Europe alone, Bronze Age means are ~167 cm for men[^UP3][^NL2] and ~156 cm for women.[^NL2] The Iron Age sample in the same study has only seven individuals (~166 and ~158 cm).[^NL2] These figures concern Europe and are not shown in the application. The weight formerly shown (~65–70 kg) had no source and was removed.

**Pigmentation ✅ Direct DNA:** in Europe, the light-skin variant of *SLC24A5* was close to fixation by the Bronze Age. The blue-eye variant was at intermediate frequency there and absent from the Pontic-Caspian steppe groups studied.[^BR1] These results concern Europe and the steppe, not the whole world. A 2025 study with another method predicts dark skin more often: of 43 Bronze Age individuals from Europe and Asia, 22 are dark, 15 intermediate and 6 light; of 11 Iron Age individuals, 6, 3 and 2.[^17] In the same study, eyes are dark in 39 of 55 Bronze Age individuals and light in 16; hair is dark in 49 of 64.[^17] The two results are not reconciled here. The figure on the map uses dark, the most frequent colour in that study; its authors note that their category boundaries are partly arbitrary and that skin is predicted less surely than eyes or hair.

**Debate:** the respective roles of selection, drift and migration in skin lightening are still discussed. The 2025 study gives gene flow the main role and sees a possible adaptive value.[^17]

***
## First known presence of *Homo sapiens* by region

The Homo sapiens view of the timeline has one row per region (`REGIONAL_LANES` in `app/index.html`, copied by hand from this table). Regions are geographic zones, not countries. In the application they follow the alphabetical order of their names, not a ranking of dates or importance: Türkiye, Cyprus, the Caucasus and Iran are in West Asia, Mongolia in East Asia, and the whole island of New Guinea in Oceania. This choice is practical and takes no political position.

A date shows that humans were there. It does not show that they are the ancestors of the people who live there now. "Uncertain" (paler on the timeline) means that the date is still discussed, or that the makers of the tools are not known for certain.

| Region | Uncertain | Known from | Basis and limits | DebateLevel | EvidenceType | Sources |
|---|---|---|---|---|---|---|
| Africa | — | 315 ka | Jebel Irhoud, Morocco (section 7). | See section 7 | See section 7 | Section 7 |
| West Asia | 55–43 ka | 130–90 ka, then 43 ka | Skhul and Qafzeh (section 7b). Manot, Israel: one skull, 54.7 ± 5.5 ka from its calcite crust. This is a minimum age: the skull may be older. It lay on the cave surface, with no artefacts.[^RP8][^RP9] Ksâr ‘Akil, Lebanon: the "Egbert" skeleton, modern human, 43.2–42.9 ka from shells of its layer; the fossil is lost. An older maxilla there ("Ethelruda") would be above 45.9 ka. Another team finds ages 3,000 to 4,000 years younger for these layers. No trace is kept here between 90 and 55 ka. | ACTIVE_DEBATE | INDIRECT_DATA | [^OA6][^RP1][^RP8][^RP9] |
| Southeast Asia | 86–50 ka | 50 ka | Tam Pà Ling and Lida Ajer. A critique finds the evidence before 50 ka not compelling (section 7b2). | ACTIVE_DEBATE | INDIRECT_DATA | [^OA4][^OA5][^OA12] |
| South Asia | 80–48 ka | 48 ka | Dhaba, India: tools from ~80 ka, no human remains; "likely" *H. sapiens* for the authors. Fa-Hien Lena, Sri Lanka: occupation from ~48 ka; the human remains found there are more recent (~30.6 ka, uncalibrated radiocarbon) and dated indirectly. | Not evaluated: one study for each date | INDIRECT_DATA | [^RP2][^RP3] |
| Oceania | 65–50 ka | 50 ka | Madjedbebe, Australia, ~65 ka, contested (section 7b2). | ACTIVE_DEBATE | INDIRECT_DATA | [^OA11][^OA12] |
| Europe | — | 47.5 ka | Ranis, Germany: chronology row `sapiens-europe`. | See chronology | See chronology | Chronology, `sapiens-europe` |
| Central Asia | 45–11 ka | 11 ka | Ushbulak, Kazakhstan: Initial Upper Palaeolithic tools, ~45–35 ka in the 2017 report, since dated to ~45–39 ka (chronology: `ushbulak`), no human remains reported and no species named. Obishir-5, Kyrgyzstan: a child's milk tooth in layer 2, placed at ~13–7 ka by comparison with other sites; 11 ka is a rounded value within that range. | Not evaluated: short field reports | INDIRECT_DATA | [^RP4][^RP5] |
| East Asia | 45–40 ka | 40 ka | Tolbor-16, Mongolia: tools at 45.6–42.5 ka, no human remains; *H. sapiens* is the more likely maker for the authors, who do not exclude others. Tianyuan, China: skeleton, bone dated directly to 40.3 ± 0.8 ka (~42–39 ka for the layer). | MODERATE_CONSENSUS from 40 ka | DIRECT_DATA from 40 ka | [^RP6][^RP7] |
| North Asia (Siberia) | — | 45 ka | Ust'-Ishim: femur dated directly, genome read. | MODERATE_CONSENSUS | DIRECT_DATA | [^UP2] |
| Americas | 23.5–13.5 ka | 13.5 ka | Section 7c2. | See section 7c2 | See section 7c2 | Section 7c2 |

### Skin colour of the region figures

A figure stands for each inhabited region of the Homo sapiens view. Where no species card gives its colours, it takes the colour below (`skin` in `REGIONAL_LANES`). There are only two tones: dark, and intermediate. "Dark" is drawn in the same colour everywhere, on the cards as on the map, whether it is known or inferred: no source read here says that one region was darker than another. A tone is a drawing choice, not a measurement, and one figure cannot show the diversity of a region. The colour describes past people; it says nothing about the ancestry of the people who live there now. No debate level is given: these inferences are ours, and no synthesis evaluates them region by region.

| Region | Dates | Tone | Basis | Known or inferred | Sources |
|---|---|---|---|---|---|
| West Asia | from 55 ka | Dark | Neolithic individuals of Iran and Türkiye: only dark phenotypes predicted. | Predicted from DNA for these; inferred for other places and dates | [^17] |
| Europe | 47.5–45 ka | Dark | Before the first card of the region. Almost all the 12 Palaeolithic individuals with a skin estimate (about 45–13 ka) are predicted dark. | Inferred | [^17] |
| Europe | from 5 ka | Dark | The last card is worldwide and no longer stands for Europe. Dark is the most frequent of the predicted colours in 54 individuals of Europe and Asia; intermediate and light are present. The other study read gives a different picture (section 7f). | Predicted from DNA for these; inferred elsewhere | [^17] |
| Central Asia | 45–6 ka | Dark | No ancient genome used. Almost all the 12 Palaeolithic individuals with a skin estimate, from Europe and Siberia, are predicted dark. | Inferred | [^17] |
| Central Asia | from 6 ka | Intermediate | Kazakhstan: intermediate skin in the Copper Age, dark and intermediate in the Iron Age, in a few individuals. | Predicted from DNA for these; inferred elsewhere | [^17] |
| North Asia (Siberia) | from 45 ka | Dark | Ust'-Ishim, one individual: dark to black. | Predicted from DNA for him; inferred afterwards | [^17] |
| South Asia | from 80 ka | Dark | Alleles associated with dark skin in South Asians today lie on haplotypes closely related or identical to those of Africa. The authors also consider that selection kept them. | Inferred | [^SK1] |
| East Asia | 45–15 ka | Dark | The start of selection for the *OCA2* His615Arg variant, which lightens skin, is estimated at 15.2 ka (95% CI 12.8–18.8 ka). Another method gives 10.7 ka (8.1–15.8 ka). Both use the DNA of living people. | Inferred | [^SK2] |
| East Asia | from 15 ka | Intermediate | The same variant then becomes more frequent. The change was gradual and its pace is not known. | Inferred | [^SK2] |
| Southeast Asia | from 86 ka | Dark | The same variant is much rarer in Austro-Asiatic groups (21.3% in a sample from Cambodia). The authors suggest that their skin type may be that of the first modern humans of eastern Asia. Among the least certain rows. | Inferred | [^SK2] |
| Oceania | from 65 ka | Dark | Same finding as for South Asia, in Australo-Melanesian populations. Another study finds high frequencies of ancestral alleles in Island Melanesians, but draws no strong conclusion about dark pigmentation. | Inferred | [^SK1][^SK3] |

**Older claims not drawn:** fossils from Misliya (West Asia) and Fuyan (East Asia) have been presented as older and their age is contested. They are not evaluated here.

***
## Periods shared by all regions

The Homo sapiens view tells one story in four periods, for all regions together (`SAPIENS_PERIODS` in `app/index.html`, copied by hand from these tables). The periods are a reading aid chosen for this application, not an established scientific division. Only a beginning is given: the earliest date kept here, in any region. They overlap, and farming began at very different dates. No region or way of life is "ahead" of another, and the names of European periods are not used.

Each text names a subregion with some of today's countries, then the site and its country. These subregions are plain landmarks, without strict limits: Ranis and Blätterhöhle are placed in Western Europe, though Ranis is often said to be in Central Europe. "Etc." means that the list is not complete. For finds in the Levant, the texts of the application name the site and "the Levant", with the full list of today's countries and territories of the region, instead of a single country; this document keeps the precise location given by the articles. A region without a source kept here says so. Living in a place does not make people the ancestors of those who live there now. "Living in larger communities" describes the growth of settlements; it is not an estimate of population. The articles below were read in the relevant passages of the full text, not in full, unless stated.

The common text says "we, *Homo sapiens*" and recalls the hominin species born before us. "We" means the species as a whole: it does not make the people of a site the ancestors of a reader. The species named and their dates are those of their own sections: *H. habilis* and *H. erectus* appear long before us, *H. naledi* (335–241 ka) and the Neanderthals (from 400 ka) live when the story begins, and the last other species known here disappear before the third period. "We had children with them" rests on ancient DNA (Neanderthal and Denisovan sections, and "Movements shown on the map").

Sentences that go with an arrow rest on the row of that movement in "Movements shown on the map": its date, level and reservation apply. The order of the scenes is in `docs/STORY_SEQUENCE.md`.

**1. Born in Africa (from 315 ka).** Jebel Irhoud, then Omo Kibish and Herto (section 7). No trace is kept here for the other regions; Misliya and Fuyan are contested (see above).

**2. Settling the whole Earth (from 130 ka).** Dates, limits and levels are those of the table above. Africa: Blombos beads (chronology, `blombos-beads`).

**3. Farming and herding (from 11.7 ka).** At least 11 independent centres of domestication are recognised; the number varies with authors.[^NL3]

| Region | Statement and limits | DebateLevel | EvidenceType | Sources |
|---|---|---|---|---|
| Africa | Takarkori, Libya: milk used by herders in the fifth millennium BC, processed in pots; not proof that it was drunk. KG23, Sudan, ~5.7–4.9 ka: domestic and wild sorghum together; not proof of a place of origin. | MODERATE_CONSENSUS | INDIRECT_DATA | [^AF13][^AF14][^AF15] |
| West Asia | Still-wild cereals grown at 11.7–10.7 ka; goats and sheep managed at Aşıklı Höyük from ~10.4 ka. | See chronology | See chronology | Chronology, `first-farming`, `domestication` |
| Europe | Farmers related to those of Anatolia arrive from ~9 ka; hunter-gatherers and farmers share Blätterhöhle ~6–5 ka. | See chronology | See chronology | Chronology, `blatterhohle`; section "Movements shown on the map" |
| Central Asia | Botai, Kazakhstan, ~5.5 ka: an economy based on horses. Whether they were herded or hunted is debated. | ACTIVE_DEBATE | INDIRECT_DATA | [^PE1][^PE2] |
| North Asia (Siberia) | Lake Baikal, ~8–4 ka: foragers live on deer, fish and seal; no agriculture. Dates on humans and dogs may be too old, because of old carbon in the fish. | MODERATE_CONSENSUS | INDIRECT_DATA | [^PE3] |
| South Asia | Mehrgarh, Pakistan: the cemetery begins at 5200–4900 BC, not ~8000 BC. The date is that of a cemetery, not of all South Asia; a local invention is not excluded. | ACTIVE_DEBATE | DIRECT_DATA | [^PE4] |
| East Asia | Millet grown in northern China from at least 8300 BC, before full domestication. Rice in the lower Yangtze: ~9.4 ka for this team; other teams give ~11 ka or ~6 ka. | ACTIVE_DEBATE | INDIRECT_DATA | [^PE5][^PE6] |
| Southeast Asia | Timor and Alor: diets move from the coast to the forest after ~20 ka. 26 individuals, only one for the earliest date. A correction to this article concerns a supplementary figure. | MODERATE_CONSENSUS | INDIRECT_DATA | [^PE7] |
| Oceania | Kuk, New Guinea: growing on mounds is unequivocal from ~7–6.4 ka;[^PE8] yams and bananas are grown there from ~6.8 ka.[^PE9] An older phase, ~10 ka, is debated and not used. | MODERATE_CONSENSUS | INDIRECT_DATA | [^PE8][^PE9] |
| Americas | Llanos de Moxos, Bolivia: phytoliths of manioc (~10.35 ka) and squash (~10.25 ka); local domestication is not shown. Balsas valley, Mexico: maize ~8.7 ka, from starch and phytoliths, not cobs. | MODERATE_CONSENSUS | INDIRECT_DATA | [^PE10][^PE11] |

**4. Living in larger communities (from 5 ka).** Cities may begin earlier in Mesopotamia (6–5 ka, debated); 5 ka is a rounded reading aid.

| Region | Statement and limits | DebateLevel | EvidenceType | Sources |
|---|---|---|---|---|
| Africa | Lothagam North, Kenya, ~5 ka: a large cemetery built by herders, without signs of hierarchy (one main study). Northern Mali, ~4.5 ka, approximate: pearl millet becomes domestic. | Not evaluated (Lothagam); MODERATE_CONSENSUS (millet) | DIRECT_DATA | [^PE12][^AF16] |
| West Asia | Ur, Iraq: suburbs from ~5 ka, widest at ~4–3.8 ka. Areas come mostly from sherds collected on the surface (read in full). | Not evaluated: one main study | INDIRECT_DATA | [^PE13] |
| Europe | Stonehenge. | See chronology | See chronology | Chronology, `stonehenge` |
| Central Asia | Tasbas and Begash, Kazakhstan, 2840–2100 BC: wheat and millet used by mobile herders. Few grains; use is shown, local growing is not certain. | MODERATE_CONSENSUS | DIRECT_DATA | [^PE14] |
| North Asia (Siberia) | Lake Baikal: foragers until ~4 ka or later; pastoralists arrive ~3.4 ka. | MODERATE_CONSENSUS | INDIRECT_DATA | [^PE3] |
| South Asia | Indus cities, ~4.6–3.9 ka: no palace or royal tomb is known. Absence of discovery is not proof of absence. | MODERATE_CONSENSUS | DIRECT_DATA | [^PE15] |
| East Asia | Liangzhu, ~5.3–4.3 ka: dams and levees near a rice-growing city. | MODERATE_CONSENSUS | DIRECT_DATA | [^PE16] |
| Southeast Asia | Man Bac, Vietnam, ~4.1–3.6 ka: farmers related to southern China, mixed with local hunter-gatherers. Mixing is inferred from ancient DNA; where it took place is not settled. | MODERATE_CONSENSUS | INDIRECT_DATA | [^PE17] |
| Oceania | Teouma, Vanuatu, ~3–2.9 ka: marine foods, wild animals and some husbandry. One cemetery, 49 adults; grown plants are hard to see with this method. | MODERATE_CONSENSUS | INDIRECT_DATA | [^PE18] |
| Americas | Caral and the Norte Chico, Peru, ~4.6–3.9 ka: large monuments. The role of maize is debated. | MODERATE_CONSENSUS | INDIRECT_DATA | [^PE19] |

### Food, farming and the body

Results of the research that the application does not show. They were found by an AI (Perplexity) on 30 December 2026 and searched for again in the articles by another AI (Claude) on 31 December 2026. No specialist has reviewed them. Read the article again before using one in the application.

**In short:** bodies changed in several regions, but not in the same way everywhere, and farming is not the only cause. "Not evaluated" means that one study, or one main study, was read: it is neither a consensus nor a debate. Height is estimated from bones, with methods that can differ by several centimetres. Neither height, health nor skin colour says anything about the worth or the abilities of a person, and no way of life is "ahead" of another.

| Region | Statement and limits | DebateLevel | EvidenceType | Sources |
|---|---|---|---|---|
| Several regions | Milk was consumed before the variant that helps adults digest it was common: one person in Kenya, ~3.35–3.18 ka, and groups of Mongolia, the Tarim Basin and Europe. Fermentation or gut bacteria may explain it; this is not proven. The variant may also look absent because ancient DNA is badly preserved. | MODERATE_CONSENSUS | DIRECT_DATA | [^FB1][^FB2][^FB3][^FB4] |
| Several regions | Across 1,959 people, from the Palaeolithic to today, way of life alone does not explain the decline in the strength of the thigh bone. The categories of way of life are very general. A publisher correction exists (`10.1038/s41598-022-10446-y`, not read). See Europe for another reading. | ACTIVE_DEBATE | DIRECT_DATA | [^FB5] |
| Several regions | In eleven recent populations (295 jaws), the shape of the jaw follows the way of life more than the rest of the skull does. A link with chewing is not proven. These are not skeletons of the change to farming. | Not evaluated: one main study | INDIRECT_DATA | [^FB6] |
| Several regions | Effect of diet on the genes that help digest starch, since ~12 ka, mostly in Europe and western Asia. One team finds selection; another sees no significant difference between the Mesolithic and later periods; a third already finds 4 to 8 copies of the gene before farming. | ACTIVE_DEBATE | DIRECT_DATA | [^FB7][^FB8][^FB9] |
| Several regions | Microbes that came from animals become more visible in ancient DNA from ~6.5 ka (1,266 samples, mostly from Eurasia). DNA detects only some infections: no detection does not mean no disease. | Not evaluated: one main study | DIRECT_DATA | [^FB10] |
| Several regions | Role of vitamin D in the lightening of skin: some authors defend a role for sunlight and vitamin D, others contest it. | ACTIVE_DEBATE | EVOLUTIONARY_INFERENCE | [^FB11][^FB12] |
| Africa | Taforalt, Morocco, ~15–13 ka: hunter-gatherers ate many plants, about half of their diet by one estimate, and also meat. One site. | Not evaluated: one main study | INDIRECT_DATA | [^FB13] |
| Africa | Taforalt, Morocco, ~15–13.7 ka: many teeth were decayed without any farming (52 adults). Acorns and pine nuts are a likely cause; bacteria may also matter. | Not evaluated: one main study | DIRECT_DATA | [^FB14] |
| Africa | East Africa: hunter-gatherers lived in contact with herders and farmers until at least ~400 years ago. The exchanges were very unequal. Few genomes. | Not evaluated: one main study | DIRECT_DATA | [^FB15] |
| Africa | Lake Turkana, Kenya, ~4.85 ka: mean estimated height of herders ~169 cm for men and ~163 cm for women. Only nine men and three women, one site, no comparison with earlier people. Do not compare it with other sites: methods differ. | Not evaluated: one main study | INDIRECT_DATA | [^FB16] |
| Africa | Nubia, ~13–2 ka: the jaw is smaller after the time of the hunter-gatherers. One team links it to the way of life, another to the arrival of other populations. | ACTIVE_DEBATE | DIRECT_DATA | [^FB17][^FB18] |
| West Asia | Ohalo II, Sea of Galilee, ~23 ka: people already ate wild cereals. The authors do not know whether this was widespread. | Not evaluated: one main study | DIRECT_DATA | [^FB19] |
| West Asia | ~12–8 ka: the first farmers descend mostly from people who already lived there, in several distinct populations. In central Anatolia, continuity is estimated at about 90%, with a contribution close to Iran. | MODERATE_CONSENSUS | DIRECT_DATA | [^FB20][^FB21] |
| Europe | Leg bones become less strong little by little (1,842 people). The authors explain it by reduced mobility and place the decline with the beginnings of farming, ~7–4 ka. The worldwide study above does not confirm an effect of way of life alone. | ACTIVE_DEBATE | DIRECT_DATA | [^FB22][^FB5] |
| Europe | Central Europe, from ~7.25 ka: most farming women had arm bones under more load than those of sportswomen today. 29 Neolithic left arms, one team. It shows intense manual work. | Not evaluated: one main study | DIRECT_DATA | [^FB23] |
| Europe | Near the Rhine and the Meuse, a large share of hunter-gatherer ancestry lasted ~1,500 years, ~6.35–4.5 ka. Elsewhere in the western Mediterranean, succession without visible contact is most common. | Not evaluated: one main study | DIRECT_DATA | [^FB24][^FB25] |
| Central Asia | Eastern Kazakhstan, ~4.65 ka: domestic sheep and goats, the oldest of this study and area. A much older date is proposed in Kyrgyzstan; that article was read as an abstract only. | Not evaluated: one main study | DIRECT_DATA | [^FB26][^FB27] |
| Central Asia | Tarim Basin, China, ~3.95–3.65 ka: milk without the variant that helps digest it. DNA of 13 people, milk proteins of 7. | Not evaluated: one main study | DIRECT_DATA | [^FB3] |
| East Asia | Northern Mongolia, ~3.5–2.9 ka: local people mostly took up dairy herding and were not replaced (22 people). Other groups of Mongolia show arrivals. | Not evaluated: one main study | DIRECT_DATA | [^FB2][^FB28] |
| North Asia (Siberia) | Plague also affected people who did not farm: two people out of 40, ~4.4 and ~3.8 ka, then a 2026 study that describes deadly epidemics among hunter-gatherers of Lake Baikal from ~5.5 ka. Farming and dense settlement were therefore not required. | MODERATE_CONSENSUS | DIRECT_DATA | [^FB29][^FB30] |
| South Asia | Harappa, Pakistan, ~4.5–3.65 ka: signs of infection increase over time. 66, 26 and 23 people in three cemeteries; burial practices may bias the comparison. This is the end of a city, not the beginning of farming. | Not evaluated: one main study | DIRECT_DATA | [^FB31] |
| East Asia | Central Plains of China, ~6.95–2.17 ka: women’s leg bones get shorter, men’s do not. In the late period, women and men did not eat the same foods; the link with bone length is indirect. | Not evaluated: one main study | INDIRECT_DATA | [^FB32] |
| East Asia | China: tooth decay becomes more frequent after ~4 ka, when other cereals are added to millet (2,934 people). Counting methods differ between sites; median rates stay modest, 2.8 to 8.4% depending on the area. | Not evaluated: one main study | DIRECT_DATA | [^FB33] |
| East Asia | Tibetan Plateau, ~3.45–3.26 ka: milk was consumed where crops cannot grow. One person for the oldest date. | Not evaluated: one main study | DIRECT_DATA | [^FB34] |
| Southeast Asia | Vietnam, ~6.7–6.2 ka: thalassaemia, a blood disease linked to malaria, existed before farming. Three cases under the microscope, one team. Farming probably increased both afterwards. | Not evaluated: one main study | DIRECT_DATA | [^FB35] |
| Oceania | Vanuatu, ~2.88–2.74 ka: the first inhabitants brought taro. Chemical traces in a single sediment core. | Not evaluated: one main study | INDIRECT_DATA | [^FB36] |
| Americas | Andes, 9–6.5 ka: hunter-gatherers ate mostly plants (24 people, two high-altitude sites). Elsewhere, mammoth could matter a lot; that result rests mainly on one person. | Not evaluated: one main study | INDIRECT_DATA | [^FB37][^FB38] |
| Americas | Belize: maize is about 30% of the diet of some people at ~4.7–4 ka, and a staple (more than 70%) only afterwards. 52 dated skeletons. It is unknown whether newcomers or local people brought the change. | Not evaluated: one main study | INDIRECT_DATA | [^FB39] |
| Americas | Andes, after ~10 ka: one study supports a genetic adaptation to starchy foods; another, on five ancient people, does not find a high number of copies of the gene. | ACTIVE_DEBATE | EVOLUTIONARY_INFERENCE | [^FB40][^FB41] |

### What we share, and why genetic diversity varies

Results of the research that the application does not show, found by an AI (Perplexity) on 29 and 30 December 2026 and not reviewed by a specialist. The levels are proposals. The African origin of our species is in section 7.

Genetic diversity measures the differences in DNA between the members of a group. It depends mostly on the number of ancestors who passed on their DNA, on time and on mixing. **It does not rank peoples and measures neither their worth nor their abilities.** Similar gestures found far apart, such as burials, images and music, are in the chronology. They do not prove a shared tradition, and some are not unique to our species.

| Statement and limits | DebateLevel | EvidenceType | Sources |
|---|---|---|---|
| Several connected populations of Africa may have contributed to our origin, rather than one birthplace. Their number and links are debated. One model proposes two populations that separated ~1.5 million years ago and met again ~300 ka, for about 80% and 20%. | ACTIVE_DEBATE | EVOLUTIONARY_INFERENCE | [^GD1][^GD2][^GD3][^GD4] |
| The first separations between populations living today took place in Africa: at least ~150 ka and perhaps up to ~285 ka for one team, ~135–120 ka for another. | ACTIVE_DEBATE | EVOLUTIONARY_INFERENCE | [^GD5][^GD2] |
| Most genetic differences are between individuals of the same population: 93 to 95% of the variation, against 3 to 5% between major groups, for the markers studied in 2002. Among 929 genomes, no variant was found that everyone in a major region carries and that is absent elsewhere. | STRONG_CONSENSUS | INDIRECT_DATA | [^GD6][^GD7] |
| Regional differences do exist. They mostly change little by little with distance, with small steps across barriers such as seas. The authors state that their results do not support any particular concept of "biological race". The most common variants are shared around the world; most variants are rare, and seen in one continental group only. | MODERATE_CONSENSUS | INDIRECT_DATA | [^GD8][^GD9] |
| Populations separated, moved and mixed. Traces of Neanderthal DNA are found in all the living populations studied, in smaller quantity in Africa. Hesitation with a strong consensus. | MODERATE_CONSENSUS | EVOLUTIONARY_INFERENCE | [^GD10][^GD7][^GD11] |
| Genetic diversity is highest in Africa, where our species has lived longest and where some ancestral populations were large. | MODERATE_CONSENSUS | INDIRECT_DATA | [^GD5][^GD12] |
| Genetic diversity falls with distance from East Africa (about 76% of the differences between 53 populations). Small founding groups may explain it. Recent mixing can produce the same curve, and the model does not hold inside regions. | ACTIVE_DEBATE | EVOLUTIONARY_INFERENCE | [^GD12][^GD10][^GD13] |
| The same effect of small founding groups is proposed inside other histories: island after island in Polynesia, communities that separated ~35–26 ka in Australia, and the first peoples of the Americas (about 250 founders who passed on their DNA, with a very wide range, 100 to 3,700). | Not evaluated: one main study for each | EVOLUTIONARY_INFERENCE | [^GD14][^GD15][^GD16] |
| Less diversity does not mean nothing unique: 34% of the variants found in the Indigenous Australian communities studied were absent from two large world databases. | Not evaluated: one main study | DIRECT_DATA | [^GD15] |
| Marriage customs matter too. In South Asia, 81 of 263 groups studied descend from a small number of founders: a region can be very diverse while each of its groups is less so. | Not evaluated: one main study | INDIRECT_DATA | [^GD17] |
| In Oceania, at least 35% of the common variants specific to the region are shared with the Denisovans. | Not evaluated: one main study | INDIRECT_DATA | [^GD7] |
| These databases are incomplete. In 2021, 86.3% of the participants in genomic studies were of European descent and 1.1% of African descent. | Not evaluated: one main study | DIRECT_DATA | [^GD18] |

***
## Homo sapiens cards

Two kinds of card describe our species, copied by hand from this section into `app/index.html`. The catalogue entries `sapiens-*` keep their sites, movements, measurements and articles: they feed the map and the stories.

**No region stands for all of us.** The common card never uses a height, a skin colour or a date that comes from one region only. A region card never compares the region with another. A card says what this application lacks, so that a gap in our research is not read as an absence of people.

### Common card

Shown in the Discovery and Hominins views (`COMMON_SAPIENS_CARD`). Its text is that of "Periods shared by all regions", at the current date.

| Period | Statement and limits | DebateLevel | EvidenceType | Sources |
|---|---|---|---|---|
| Born in Africa | The oldest known fossils are at Jebel Irhoud and Omo Kibish (section 7). | STRONG_CONSENSUS | INDIRECT_DATA | [^15][^16] |
| Born in Africa | Very dark skin, inferred from ultraviolet radiation, without DNA. | MODERATE_CONSENSUS | EVOLUTIONARY_INFERENCE | [^2] |
| Peopling the Earth | Date of the main journey out of Africa: ~50 ka from genetics, with older traces whose age is debated (section 7b2). | ACTIVE_DEBATE | INDIRECT_DATA | [^OA1][^OA11][^OA12] |
| Growing and herding | At least 11 independent centres of domestication; the number varies with authors. | MODERATE_CONSENSUS | INDIRECT_DATA | [^NL3] |
| Growing and herding | Skin colours vary throughout the species, most of all in Africa today. Ancient DNA used here comes mostly from Europe and Asia and does not describe the world. The three figures are a drawing choice, not a measured distribution. | MODERATE_CONSENSUS | DIRECT_DATA | [^AF12][^SK1][^17] |
| Living in larger groups | Large cities or monuments in several regions: Ur, Mohenjo-daro, Liangzhu, Caral. | MODERATE_CONSENSUS | DIRECT_DATA | [^PE13][^PE15][^PE16][^PE19] |
| Living in larger groups | Height changed over time in several regions; farming is not the only cause (section 7f). No height is given, because no worldwide mean exists. | ACTIVE_DEBATE | INDIRECT_DATA | [^BR8][^BR9] |

### Region cards

Shown in the Homo sapiens view (`REGION_CARDS`), all with the same parts: first traces, life in the four shared periods, what is known and what is debated, what is missing. The ten regions have a card.

Levels come from the chronology, from the tables above and from the catalogue entries `sapiens-*`. "Not evaluated" is kept where a statement rests mostly on one study, as in the chronology. The cards replace those of the phases of *Homo sapiens* on screen, so their statements, limits and articles were shared out between the regions. Left out on purpose: heights, weights and brain volumes (Carretero et al. 2012, Cameron et al. 2021, Cox et al. 2019, DeSilva et al. 2023). They were measured in a few places, mostly in Europe, and would invite a comparison between regions. They stay in the sections above. For the same reason, the card of a map figure gives no height or weight for *Homo sapiens*.

**Africa.**

| Statement and limits | DebateLevel | EvidenceType | Sources |
|---|---|---|---|
| The oldest known fossils of our species come from Africa. Researchers still debate the exact role of each region of the continent. | MODERATE_CONSENSUS | DIRECT_DATA | [^15][^16], chronology: `jebel-irhoud` |
| The forest site of Bété I rests mostly on one study. Researchers link this site to our species because of its age and tools. | Not evaluated | Not evaluated | chronology: `bete-i` |
| A group buried the child of Panga ya Saidi, Kenya, about 78,000 years ago. The bones are like ours, but some features of the teeth are older. | Not evaluated | Not evaluated | [^OA2] |
| We wore pierced shells, probably as beads, at Blombos, South Africa, and at Taforalt, Morocco. Researchers do not know what these shells meant. | MODERATE_CONSENSUS | DIRECT_DATA | chronology: `blombos-beads`, `beads-nassarius` |
| At Border Cave, some objects, such as bone points about 44,000 years old, are like objects that the San, a people of southern Africa, used recently. One team sees the origin of San culture in these objects. Other researchers contest this link, because peoples of other continents made similar objects. | ACTIVE_DEBATE | INDIRECT_DATA | [^AF6][^AF6b][^OA7] |
| DNA shows several regional groups, with few long journeys at the end of the last ice age. Beads suggest links between the east and the south, about 50,000 to 33,000 years ago. Ancient DNA remains rare, mostly in the west and the centre. | MODERATE_CONSENSUS | INDIRECT_DATA | [^AF2][^AF5][^AF1][^AF4] |
| The Hofmeyr skull, South Africa, is about 36,000 years old. This skull is like some ancient skulls from Europe and Asia. The comparison uses only four or five skulls, so it does not prove a family link. | MODERATE_CONSENSUS | INDIRECT_DATA | [^AF7] |
| Ways of life changed at different dates. In Senegal, old ways of making stone tools lasted until about 11,000 years ago. At Gobero, Niger, two groups lived beside the lake, one after the other. | MODERATE_CONSENSUS | INDIRECT_DATA | [^OA8][^AF8] |
| At Shum Laka, Cameroon, the DNA of four young people does not tell the story of a whole region. Most inhabitants today have mainly other ancestors. | Not evaluated | Not evaluated | [^AF3] |
| Herding and farming began at different dates and in different ways. Researchers do not know where or when people first grew sorghum and pearl millet. | MODERATE_CONSENSUS | INDIRECT_DATA | [^AF13][^AF14][^AF15][^AF16] |
| In northern Morocco, DNA shows farmers from the Iberian Peninsula, then people with links to the Levant. Researchers studied few people. At Ifri n’Amr o’Moussa, the local inhabitants began to farm without mixing with these farmers. | MODERATE_CONSENSUS | DIRECT_DATA | [^AF17] |
| Herders, and groups who spoke Bantu languages, moved east and south, in several steps. Researchers still debate their exact routes. | MODERATE_CONSENSUS | INDIRECT_DATA | [^AF9][^AF10][^MV28][^MV29] |
| At Giza, a branch of the Nile probably helped to bring materials by boat. This branch no longer exists. | MODERATE_CONSENSUS | INDIRECT_DATA | chronology: `giza` |
| At Lothagam North, Kenya, researchers see no sign of leaders. At Hierakonpolis, Egypt, researchers see a centre of power. These are interpretations of the remains, from few studies. | Not evaluated | Not evaluated | [^PE12], chronology: `hierakonpolis` |
| Very dark skin is an assumption for the first Homo sapiens, because researchers do not have their DNA. Later, the DNA of seven people from southern Africa suggests dark skin and brown eyes. This prediction is uncertain. There is no single African colour: skin colours vary widely on the continent. | MODERATE_CONSENSUS | INDIRECT_DATA | [^2][^AF1][^AF12][^AF11][^AF18] |

**West Asia.**

| Statement and limits | DebateLevel | EvidenceType | Sources |
|---|---|---|---|
| Homo sapiens lived in the region about 130,000 to 90,000 years ago. They do not seem to be the ancestors of people today. In Saudi Arabia, researchers link the footprints to us from their size and place, without bones. | MODERATE_CONSENSUS | INDIRECT_DATA | [^SL1][^SL3][^SL4][^MV6][^SL5][^OA3] |
| Researchers think that a group buried the dead of Tinshemet on purpose. Researchers do not know for certain which human group these dead belonged to. | MODERATE_CONSENSUS | DIRECT_DATA | chronology: `burial-tinshemet` |
| Between 90,000 and 55,000 years ago, this application shows no trace. The age of the Manot skull is a minimum. The dates of Ksar Akil differ by 3,000 to 4,000 years between teams. | ACTIVE_DEBATE | INDIRECT_DATA | [^OA6][^RP1][^RP8][^RP9] |
| After the journey out of Africa, groups perhaps stayed for a long time on the Persian plateau, in present-day Iran. This is one proposal among others. | ACTIVE_DEBATE | INDIRECT_DATA | [^MV7] |
| Farming and herding began slowly, in several parts of the region and in several groups. Researchers still debate the reasons for this change. | MODERATE_CONSENSUS | INDIRECT_DATA | [^NL4][^NL5], chronology: `domestication` |
| At Göbekli Tepe, Turkey, researchers accept the general age. Researchers still debate the use of the buildings. The place was perhaps for ceremonies, or a village, or both. | ACTIVE_DEBATE | INDIRECT_DATA | chronology: `gobekli-tepe` |
| At Çatalhöyük, Turkey, cereals were the main food. The teeth of almost all inhabitants show marks of difficult growth, but signs of infection became less common over time. So health did not decline everywhere. | MODERATE_CONSENSUS | INDIRECT_DATA | [^NL7][^NL6] |
| Researchers still debate the roles of northern and southern Mesopotamia in the beginning of cities. | ACTIVE_DEBATE | INDIRECT_DATA | chronology: `tell-brak` |
| At Ur, Iraq, researchers estimate the size of the city mostly from pottery on the surface. | Not evaluated | Not evaluated | [^PE13] |
| The signs of Uruk are about 5,350 to 5,000 years old. At Megiddo, in the Levant, traces on teeth suggest turmeric and soya. Only one person carries both traces. | MODERATE_CONSENSUS | INDIRECT_DATA | [^BR2][^BR7] |
| Very dark skin is an assumption for the inhabitants of Skhul and Qafzeh, because researchers do not have their DNA. | MODERATE_CONSENSUS | EVOLUTIONARY_INFERENCE | [^2] |

**Europe.**

| Statement and limits | DebateLevel | EvidenceType | Sources |
|---|---|---|---|
| The bones of Ranis show that we lived north of the Alps before the Neanderthals disappeared. | MODERATE_CONSENSUS | DIRECT_DATA | chronology: `sapiens-europe` |
| Researchers propose at least two waves of arrival. Researchers do not know exactly where these waves began. Similar objects, called Aurignacian, do not mean one single people. | MODERATE_CONSENSUS | INDIRECT_DATA | [^MV9], chronology: `aurignacian` |
| At Altamira, Spain, a painted sign is at least 35,600 years old. The bison paintings are much more recent. | MODERATE_CONSENSUS | DIRECT_DATA | chronology: `art-altamira` |
| Researchers still debate the age of the paintings of Chauvet and Lascaux, France. Researchers also debate which groups made these paintings. | ACTIVE_DEBATE | INDIRECT_DATA | chronology: `art-chauvet`, `art-lascaux` |
| DNA links the first farmers of Europe to Anatolia and the shores of the Aegean Sea. | STRONG_CONSENSUS | DIRECT_DATA | [^MV12][^MV13] |
| In Germany, hunter-gatherers and farmers lived side by side for a long time. Four people from one cave do not tell the story of all Europe. | MODERATE_CONSENSUS | DIRECT_DATA | [^NL11][^NL9] |
| In central Europe, the skulls of many early farmers have marks. A poor diet or illness may explain these marks. The marks differ from one village to another. | MODERATE_CONSENSUS | INDIRECT_DATA | [^NL8][^NL2] |
| Farmers built Stonehenge, England, in several stages. Researchers still debate the order of the work and the role of cereals. | MODERATE_CONSENSUS | INDIRECT_DATA | chronology: `stonehenge` |
| About 4,500 years ago, DNA shows a large arrival from the steppe. The link between this arrival and languages is a separate question. | STRONG_CONSENSUS | DIRECT_DATA | [^MV13][^BR1] |
| During the last ice age, DNA predicts dark skin in almost all the people studied. Later, colours varied. One man in Spain had dark skin and light eyes, and some people in Scandinavia had light skin. A colour prediction from such old DNA remains uncertain. | MODERATE_CONSENSUS | DIRECT_DATA | [^17][^ME2][^ME1][^UP4][^OA10] |
| Two studies give different pictures of when light skin became common. Researchers still debate the causes. Ötzi, the Iceman, probably had darker skin than Europeans today. | ACTIVE_DEBATE | DIRECT_DATA | [^BR1][^17][^NL1][^6] |

**Central Asia.**

| Statement and limits | DebateLevel | EvidenceType | Sources |
|---|---|---|---|
| Only one team has published the dates of Ushbulak. This team reported no human remains there. | Not evaluated | Not evaluated | [^RP4], chronology: `ushbulak` |
| Researchers dated the Obishir tooth by comparison with other sites. The tooth is between 13,000 and 7,000 years old. | Not evaluated | Not evaluated | [^RP5] |
| Some teams think that the people of Botai raised horses. Other teams think that these people hunted horses. These horses are not the direct ancestors of domestic horses today. | ACTIVE_DEBATE | INDIRECT_DATA | [^PE1][^PE2], chronology: `botai` |
| At Tasbas and Begash, Kazakhstan, herders used wheat and millet. Researchers found few grains, and do not know whether people grew these cereals there. | MODERATE_CONSENSUS | DIRECT_DATA | [^PE14] |
| In the oases of Turkmenistan and Uzbekistan, a few people had ancestors from the steppe about 4,100 years ago. Most inhabitants did not have these ancestors. | MODERATE_CONSENSUS | DIRECT_DATA | [^MV33] |

**North Asia (Siberia).**

| Statement and limits | DebateLevel | EvidenceType | Sources |
|---|---|---|---|
| The man of Ust’-Ishim is a Homo sapiens who lived about 45,000 years ago. Researchers did not find his camp. | MODERATE_CONSENSUS | DIRECT_DATA | [^UP2] |
| At Yana, the DNA comes from milk teeth. Only traces of the DNA of these inhabitants remain in people today. | MODERATE_CONSENSUS | DIRECT_DATA | chronology: `yana` |
| At Mal’ta, a group carefully buried a child. Researchers do not know the purpose of the figurines. | MODERATE_CONSENSUS | DIRECT_DATA | chronology: `malta` |
| People used the pottery of the Amur River to prepare fish, probably often salmon. Other groups also made pottery, in China and Japan. | MODERATE_CONSENSUS | DIRECT_DATA | chronology: `amur-pottery` |
| At Zhokhov, dogs probably pulled the sledges. Researchers infer this from the objects and the bones. | MODERATE_CONSENSUS | INDIRECT_DATA | chronology: `zhokhov` |
| Near Lake Baikal, we lived by hunting and fishing for a long time. Some dates may be too old. Researchers do not know whether new groups brought herding, or whether the inhabitants adopted it. | MODERATE_CONSENSUS | INDIRECT_DATA | [^PE3], chronology: `baikal-seals` |
| Researchers do not know why the inhabitants of Amnya built ditches and wooden walls around their village. | MODERATE_CONSENSUS | DIRECT_DATA | chronology: `amnya` |
| DNA links the herders who reached the Altai Mountains about 5,000 years ago to the steppe, further west. Researchers know little about their exchanges with the inhabitants. | MODERATE_CONSENSUS | DIRECT_DATA | [^BR1][^MV31] |
| A DNA study shows a movement from Yakutia to the west, about 4,200 to 4,000 years ago. This is the only study used here. | MODERATE_CONSENSUS | DIRECT_DATA | [^MV32] |
| At Ust’-Polui, some objects look like parts of a harness. Researchers do not know when or where people first trained reindeer. | Not evaluated | Not evaluated | chronology: `ust-polui` |

**South Asia.**

| Statement and limits | DebateLevel | EvidenceType | Sources |
|---|---|---|---|
| Researchers still debate the date and the route of our arrival. One team argues for a journey along the coasts about 60,000 to 50,000 years ago. Researchers know of no human remains from this time in India. | ACTIVE_DEBATE | INDIRECT_DATA | [^MV40][^RP2] |
| At Fa-Hien, Sri Lanka, we perhaps used the bone points to hunt with a bow. Researchers did not find a bow. | Not evaluated | Not evaluated | [^RP3], chronology: `fa-hien-lena` |
| Researchers still debate whether the rice of Lahuradewa, India, was wild or grown by people. Researchers found very few grains. | ACTIVE_DEBATE | INDIRECT_DATA | chronology: `lahuradewa` |
| Researchers still debate the age of Mehrgarh, Pakistan. The new date is the date of a cemetery. Farming may have come from other regions nearby, or may have begun partly in the region. | ACTIVE_DEBATE | DIRECT_DATA | [^PE4][^NL5][^NL10] |
| At Masudpur, India, domesticated forms of rice gradually replaced wild forms. Researchers found few remains. | Not evaluated | Not evaluated | chronology: `masudpur` |
| Researchers know of no palace or royal tomb in the Indus cities. This does not prove that there were none. Researchers do not know who led these cities. | MODERATE_CONSENSUS | DIRECT_DATA | [^PE15] |
| In the Swat valley, DNA dates the mixing with groups from the steppe to about 3,900 to 3,500 years ago. The link with languages is an interpretation. | MODERATE_CONSENSUS | DIRECT_DATA | [^MV33] |
| In eastern India, researchers estimate an arrival from Southeast Asia from the DNA of people today. Another team contests this sequence of events. | ACTIVE_DEBATE | EVOLUTIONARY_INFERENCE | [^MV41][^MV42] |

**East Asia.** Statements already in "Periods shared by all regions", "Movements shown on the map" and the chronology (`shangshan`, `cishan`, `liangzhu`, `shimao`, `yinxu`) keep their levels and limits. Five of the seven milestones of the region are in China; three statements were added so that Japan, Korea and Mongolia are told too.

| Statement and limits | DebateLevel | EvidenceType | Sources |
|---|---|---|---|
| Tianyuan, China: skeleton dated directly to ~40 ka. | MODERATE_CONSENSUS | DIRECT_DATA | [^RP7] |
| Route of arrival, from the south or the north; both may have been used. | ACTIVE_DEBATE | INDIRECT_DATA | [^MV43][^MV44][^RP6][^MV45] |
| Arrival in Japan at ~38 ka; the starting point is debated. | ACTIVE_DEBATE | INDIRECT_DATA | [^MV46][^MV47] |
| Japan: pottery of hunter-gatherers from ~14.5 ka, strongly associated with aquatic foods; use broadly unchanged when the climate warmed. The share of aquatic residues is a minimum, and plants cannot be ruled out. | MODERATE_CONSENSUS | INDIRECT_DATA | [^EA1] |
| Beginnings of rice and millet growing in China. | ACTIVE_DEBATE | INDIRECT_DATA | [^PE5][^PE6] |
| Korea: millet by the fourth millennium BC, beside hunting, gathering and fishing. Farming reached Kyushu, Japan, more than 2,500 years later. The level concerns how millet arrived, brought by farmers or adopted by the inhabitants. The language hypothesis of this article is not used. | ACTIVE_DEBATE | INDIRECT_DATA | [^EA2] |
| Mongolia: milk proteins on the teeth of a person of Shatar Chuluu, 3316–2918 cal BC. One study; nobody older was analysed, so the beginning may be earlier. Hesitation with a less affirmative level. | MODERATE_CONSENSUS | DIRECT_DATA | [^EA3] |
| Ages of Liangzhu, Shimao and the carved bones of Yinxu. | MODERATE_CONSENSUS | DIRECT_DATA | [^PE16][^EA4][^BR3] |
| Arrival from Korea in western Japan, ~3–2.3 ka. | MODERATE_CONSENSUS | DIRECT_DATA | [^MV34][^MV35] |

**Southeast Asia.**

| Statement and limits | DebateLevel | EvidenceType | Sources |
|---|---|---|---|
| Researchers still debate our presence before 50,000 years ago. A 2018 study finds the evidence weak. This study is older than the new dates from Laos, published in 2023. | ACTIVE_DEBATE | INDIRECT_DATA | [^OA4][^OA5][^OA12] |
| The ages of the hand and of the painting in Indonesia are minimum ages. The idea that the painting tells a story is an interpretation. | MODERATE_CONSENSUS | DIRECT_DATA | chronology: `art-sulawesi-old`, `art-sulawesi-fig` |
| On Timor and Alor, food came less from the coast and more from the forest after about 20,000 years ago. Only one person represents the oldest date. | MODERATE_CONSENSUS | INDIRECT_DATA | [^PE7] |
| Researchers still debate the arrival of farmers from Taiwan in the Philippines. Pottery and jade support this arrival. DNA also suggests older arrivals. | ACTIVE_DEBATE | INDIRECT_DATA | [^MV48][^MV49] |
| At Man Bac, Vietnam, DNA shows that farmers and hunter-gatherers had children together. Researchers studied few people. | MODERATE_CONSENSUS | INDIRECT_DATA | [^MV36] |
| The bones of Ban Non Wat, Thailand, are not enough to separate chickens from wild birds. | Not evaluated | Not evaluated | chronology: `ban-non-wat` |
| Researchers still debate the date of bronze at Ban Chiang, Thailand. The date is about 3,000 years ago, or 4,000 years ago for another team. | ACTIVE_DEBATE | INDIRECT_DATA | [^BR6] |
| Researchers do not know who made the jars of Laos, or why. At Co Loa, Vietnam, the role of political centre is an interpretation. | Not evaluated | Not evaluated | chronology: `plain-of-jars`, `co-loa` |

**Oceania.**

| Statement and limits | DebateLevel | EvidenceType | Sources |
|---|---|---|---|
| Researchers still debate the date of our arrival in Australia. One site suggests about 65,000 years ago, and DNA suggests about 60,000 years ago. Another team argues for less than 50,000 years ago. DNA suggests at least two routes. | ACTIVE_DEBATE | INDIRECT_DATA | [^OA11][^OA12][^MV8] |
| In the Ivane valley, no fossil shows which species lived there. The oldest date comes from one site, and is not precise. | MODERATE_CONSENSUS | INDIRECT_DATA | chronology: `ivane-valley` |
| At Lake Mungo, a group burned one body before the burial, and buried another body with ochre. An older study gave about 62,000 years. New measurements give about 40,000 years. | MODERATE_CONSENSUS | DIRECT_DATA | chronology: `lake-mungo` |
| At Kuk, farming is well established about 7,000 to 6,400 years ago. Researchers still debate older traces, from about 10,000 years ago. | MODERATE_CONSENSUS | INDIRECT_DATA | [^PE8][^PE9] |
| At Waim, people crushed plants. Researchers do not know whether these plants were wild or grown by people. The site rests mostly on one study. | Not evaluated | Not evaluated | [^PE9] |
| DNA links the arrival in Guam to the Philippines. This DNA comes from two people who lived much later. Researchers have proposed other starting points. | MODERATE_CONSENSUS | INDIRECT_DATA | [^MV37] |
| In Vanuatu, the DNA of a few people shows an arrival from the region of Taiwan and the Philippines. DNA then shows another arrival from the Bismarck Archipelago, Papua New Guinea. | MODERATE_CONSENSUS | DIRECT_DATA | [^MV38][^MV39] |
| At Teouma, Vanuatu, food came mostly from the sea and from wild animals. This method does not detect grown plants well. | MODERATE_CONSENSUS | INDIRECT_DATA | [^PE18] |
| Giant tortoises disappeared from the island of Teouma in less than 300 years. Hunting and pigs are probable causes, but this is not proven. | Not evaluated | Not evaluated | chronology: `teouma` |

**Americas.**

| Statement and limits | DebateLevel | EvidenceType | Sources |
|---|---|---|---|
| Researchers still debate the date of our arrival. A DNA study dates the entry to 23,000 years ago at the earliest. This does not fit well with the footprints of White Sands. | ACTIVE_DEBATE | INDIRECT_DATA | [^MV10][^MV11][^AM5][^MV15], chronology: `white-sands` |
| Researchers still debate the route. We went along the Pacific coast, through the interior between the glaciers, or by both routes. | ACTIVE_DEBATE | INDIRECT_DATA | [^MV16][^MV17][^MV19][^MV18][^AM11], chronology: `coopers-ferry` |
| Some researchers propose older sites in Mexico, Brazil and Chile. Other researchers contest their age, or the human origin of their traces. | ACTIVE_DEBATE | INDIRECT_DATA | [^AM9][^AM10][^AM6][^AM7], chronology: `chiquihuite`, `pedra-furada`, `pilauco-footprint` |
| We reached South America about 15,500 years ago, according to the sites, or about 14,000 years ago, according to DNA. DNA shows at least three arrivals. | ACTIVE_DEBATE | INDIRECT_DATA | [^MV20][^MV21][^AM3][^AM8][^MV22][^MV23][^MV24] |
| DNA links the Anzick child and the girl of Hoyo Negro to the Indigenous peoples of the Americas today. | MODERATE_CONSENSUS | DIRECT_DATA | [^AM2][^AM12][^AM4], chronology: `anzick` |
| Researchers know early manioc, squash and maize from very small plant remains, not from cobs. Researchers do not know whether maize changed in one valley only. | MODERATE_CONSENSUS | INDIRECT_DATA | [^PE10][^PE11] |
| The cobs of El Gigante, Honduras, do not prove that all the inhabitants lived mostly on maize. | Not evaluated | Not evaluated | chronology: `el-gigante` |
| In the Caribbean, people who made pottery and farmed arrived from northeastern South America about 2,500 to 2,300 years ago. Other groups already lived there. | MODERATE_CONSENSUS | DIRECT_DATA | [^MV27], chronology: `banwari-trace` |
| In the far north, DNA shows that the Paleo-Inuit arrived much later than the first inhabitants, and separately. | MODERATE_CONSENSUS | DIRECT_DATA | [^MV25][^MV26] |
| In Peru, researchers still debate the role of maize for the builders of the large platforms. At Chavín, the role of the ceremonies is an interpretation. | MODERATE_CONSENSUS | INDIRECT_DATA | [^PE19], chronology: `chavin` |
| The gold beads come from Jiskairumoko, Peru. This application does not present the signs of San Bartolo as the first writing of the region. | MODERATE_CONSENSUS | INDIRECT_DATA | [^BR5][^BR4] |
| A DNA study predicts intermediate to darker skin, brown eyes and black hair. Its summary does not separate ancient people from people today. | MODERATE_CONSENSUS | INDIRECT_DATA | [^AM1] |

***
## Movements shown on the map

The map uses three signs, with the same rule for every species. A **point** is a place where remains or traces were found. The **halo** around a point suggests probable presence nearby; it is a drawing convention, not a measured range. An **arrow** is drawn only when a peer-reviewed article with a DOI supports its departure, its arrival and its date. The line is solid for `STRONG_CONSENSUS` and `MODERATE_CONSENSUS`, dashed for `ACTIVE_DEBATE` and `SPECULATIVE_HYPOTHESIS`. A species without a row below has no documented movement in this catalogue.

Arrows join two regions with a schematic curve: they are not routes, and the bend of a curve is a drawing choice. Coordinates are `[latitude, longitude]`; a regional departure point is a drawing choice. DebateLevel and EvidenceType apply to the movement alone, not to the species. `scripts/check_md_json.py` compares this table with `hominin:migrations` in `species.json`. Husson et al. (2022), Matsu’ura et al. (2020), Ferring et al. (2011), Gandini et al. (2025), Hofmanová et al. (2016), Timmermann et al. (2022), Clark et al. (2022), Flegontov et al. (2019) and Raghavan et al. (2014) were not read in full for this table. The other articles on the Americas were consulted with an extraction tool, not read line by line.

| id | Departure | Arrival | Date | DebateLevel | EvidenceType | Articles | Reservation |
|---|---|---|---|---|---|---|---|
| georgicus | Africa [2, 38] | Dmanisi [41.33, 44.35] | 1.85–1.78 Ma | MODERATE_CONSENSUS | INDIRECT_DATA | [^MV1] | Dmanisi was occupied from 1.85 to 1.78 million years ago. The ancestors are thought to have left Africa earlier; the route is not known. |
| erectus | mainland Southeast Asia [16, 101] | Sangiran, Java [-7.46, 110.83] | 1.8–1.3 Ma | ACTIVE_DEBATE | INDIRECT_DATA | [^MV2][^MV3] | One team places the arrival in Java about 1.8 million years ago, another about 1.3 million. The point of departure on the mainland is not known. |
| heidelbergensis | East Africa [5, 36] | Europe [46, 12] | 700–600 ka | SPECULATIVE_HYPOTHESIS | EVOLUTIONARY_INFERENCE | [^MV4] | This movement comes from a model of past climates and habitats, not from fossils that trace a route. |
| neanderthal | eastern Europe [48, 38] | Chagyrskaya Cave, Altai [51.44, 83.15] | 59–49 ka | MODERATE_CONSENSUS | INDIRECT_DATA | [^MV5][^MV14] | The stone tools of Chagyrskaya Cave resemble those of eastern Europe. A genome from the cave is also closer to those of western Neanderthals than to an older one from the Altai. The dates are those of the occupation of the cave; the genetic study places the move earlier, about 120,000 to 80,000 years ago. |
| sapiens-levant | northeast Africa [16, 34] | Skhul, Levant [32.67, 34.97] | 130–75 ka | MODERATE_CONSENSUS | INDIRECT_DATA | [^MV6][^SL1] | Several dispersals into Southwest Asia are possible in this period. The route is schematic. |
| sapiens-dispersal | Africa [12, 38] | Persian plateau [32, 53] | 70–50 ka | ACTIVE_DEBATE | INDIRECT_DATA | [^MV7][^OA1] | The date is debated: about 70,000 to 60,000 years ago for some studies, about 50,000 for others. The Persian plateau is one proposed place of stay. |
| sapiens-dispersal | Southeast Asia [5, 102] | Madjedbebe, Australia [-12.55, 132.97] | 65–47 ka | ACTIVE_DEBATE | INDIRECT_DATA | [^MV8][^OA11][^OA12] | The date is debated: about 65,000 years ago at Madjedbebe, about 60,000 from DNA, and less than 50,000 for critics. DNA suggests at least two routes; only one is drawn. |
| sapiens-dispersal | East Africa [6, 44] | South Asia [15, 75] | 60–50 ka | ACTIVE_DEBATE | INDIRECT_DATA | [^MV40][^RP2] | The date and the route are debated. Mellars et al. argue for a coastal movement 60,000 to 50,000 years ago; tools at Dhaba (India) suggest an occupation from about 80,000 years ago, by makers who are not known for certain. No human remains of this period are known in India. |
| sapiens-dispersal | mainland Southeast Asia [19, 103] | central China [30, 112] | 60–40 ka | ACTIVE_DEBATE | EVOLUTIONARY_INFERENCE | [^MV43][^MV44][^RP6] | The date is the weakest point. The start comes from Y-chromosome lineages of present-day men (northward expansion ~60 ka); the end is a rounded value, the age of Tianyuan, which does not prove this route. The genome of one person from Japan, ~2.5 ka, supports a southern route without dating it. A northern route is also argued; both may have been used. |
| sapiens-africa-later | northeast Africa [16, 33] | Lake Turkana, Kenya [3.5, 36] | 5–3.3 ka | MODERATE_CONSENSUS | INDIRECT_DATA | [^AF9] | DNA shows mixing, in several steps, between groups related to northeastern Africa and eastern foragers. Herding reached Lake Turkana about 5,000 years ago, then Kenya and Tanzania after 3,300 years ago. The route along the White Nile is likely, not certain. |
| sapiens-africa-later | west-central Africa [6, 11] | Zambia [-14, 27] | 6–2 ka | MODERATE_CONSENSUS | INDIRECT_DATA | [^AF10][^AF1] | Groups speaking Bantu languages left west-central Africa about 6,000 to 4,000 years ago. The DNA of their descendants supports a movement in steps, through the Congo rainforest, then to the east and south. Farmers are known in southern Africa from about 2,000 years ago. The exact route is still debated. |
| sapiens-africa-later | Iberian Peninsula [38, -4] | Kaf Taht el-Ghar, Morocco [35.5, -5.35] | 7.4–7 ka | MODERATE_CONSENSUS | DIRECT_DATA | [^AF17] | DNA of the first farmers of the site is mostly of European Neolithic origin, with a local share. At Ifri n’Amr o’Moussa, local people farm without such ancestry. Few individuals. The departure point is schematic. |
| sapiens-africa-later | the Levant [33, 36] | Skhirat-Rouazi, Morocco [33.85, -7.05] | 6.7–6.1 ka | MODERATE_CONSENSUS | DIRECT_DATA | [^AF17] | One study, three individuals, with about three quarters of Levantine and one quarter of local ancestry. The stages between the Levant and Morocco are not known. Level chosen with hesitation. |
| sapiens-africa-later | East Africa [-3, 36] | southern Africa [-29, 21] | 2 ka | MODERATE_CONSENSUS | INDIRECT_DATA | [^MV28][^MV29] | DNA links herders of southern Africa to eastern Africa, but the genetic dates are younger than the first livestock. One author argues for several small arrivals on two fronts, not one large movement. Level chosen with hesitation about the scale. |
| sapiens-upper-paleo | Southwest Asia [32, 53] | Ust’-Ishim, Siberia [57.72, 71.17] | 45 ka | MODERATE_CONSENSUS | INDIRECT_DATA | [^MV9][^UP2] | The man of Ust’-Ishim lived about 45,000 years ago, so the movement took place at that time or before. |
| sapiens-upper-paleo | Southwest Asia [32, 53] | Europe [47, 14] | 45–38 ka | MODERATE_CONSENSUS | INDIRECT_DATA | [^MV9] | At least two successive waves are proposed from DNA and stone tools. The place of departure is not located precisely. |
| sapiens-upper-paleo | Altai, Siberia [51, 86] | Tolbor-16, Mongolia [49.23, 102.92] | 45–42.5 ka | ACTIVE_DEBATE | INDIRECT_DATA | [^RP6][^MV45] | Inferred from similar stone tools. No human remains at Tolbor-16; the authors find *H. sapiens* more likely and do not exclude others. The same techniques may have been invented separately. Tools of the Altai are dated from ~47–45 ka; the arrow starts at 45 ka, the date of the arrival in Siberia shown on the map. It does not exclude the southern route. |
| sapiens-upper-paleo | Korean Peninsula [36.5, 128] | Kyushu, Japan [33, 131] | 38 ka | ACTIVE_DEBATE | INDIRECT_DATA | [^MV46][^MV47] | The arrival at ~38 ka is well dated; the departure is debated. Korea is judged likely, eastern China possible. The tools differ from those of Korea, and no human remains are known at these sites. Hesitation with a moderate consensus. |
| sapiens-americas | Siberia [60, 105] | Swan Point, Alaska [64.3, -146] | 23–14.2 ka | ACTIVE_DEBATE | INDIRECT_DATA | [^MV10][^MV11][^MV15] | DNA points to an entry no earlier than 23,000 years ago, after a stay in Beringia, the land then exposed between Siberia and Alaska. The oldest known camp in Alaska, Swan Point, is about 14,200 years old. Footprints at White Sands (New Mexico), dated to 23,500 to 21,700 years ago, fit poorly with a late entry. |
| sapiens-americas | Gulf of Alaska [59, -152] | Cooper’s Ferry, Idaho [45.9, -116.4] | 16–13.5 ka | ACTIVE_DEBATE | INDIRECT_DATA | [^MV16][^MV17][^MV18] | A proposed route along the coast. Tools at Cooper’s Ferry (Idaho) are dated to about 16,000 years ago, when ice still closed the interior of Canada. But no secure site older than about 13,300 years has been found on the northwest coast, part of which is now under the sea. |
| sapiens-americas | interior Alaska [64.3, -146] | Montana [46, -110.7] | 13.8–13 ka | ACTIVE_DEBATE | INDIRECT_DATA | [^MV19][^MV18] | A passage opened through the interior of Canada as the ice melted. A 2022 study dates its full opening to about 13,800 years ago, too late for the first arrivals. A 2018 study considers that both routes, interior and coast, remain possible. |
| sapiens-americas | western North America [42, -116] | Huaca Prieta, Peru [-7.92, -79.31] | 15.5–14 ka | ACTIVE_DEBATE | INDIRECT_DATA | [^MV20][^MV21] | Radiocarbon dates place the arrival in South America about 15,500 years ago; DNA points to a very rapid movement about 14,000 years ago. The age of Monte Verde (Chile), one of the sites used, has been contested since 2026. |
| sapiens-americas | Peruvian coast [-7.92, -79.31] | Lagoa Santa, Brazil [-19.6, -43.9] | 14–10.4 ka | MODERATE_CONSENSUS | INDIRECT_DATA | [^MV21][^MV22] | Two DNA studies link the early inhabitants of Lagoa Santa (Brazil), about 10,400 to 9,600 years ago, to the Anzick child, buried in North America. The route across the continent is not known. |
| sapiens-americas | Peruvian coast [-7.92, -79.31] | Cueva del Medio, southern Patagonia [-51.57, -72.6] | 13.2–12.8 ka | MODERATE_CONSENSUS | INDIRECT_DATA | [^MV23][^MV24][^MV20] | The first secure traces in southern Patagonia are about 13,200 to 12,800 years old, later than in the Andes and the plains of Argentina. The route is schematic. |
| sapiens-americas | Bering Strait [66, -172] | Canadian Arctic [72, -85] | 5 ka | MODERATE_CONSENSUS | DIRECT_DATA | [^MV25][^MV26] | Much later, another group from Siberia, the Paleo-Inuit, settled the far north about 5,000 years ago. DNA shows an arrival separate from that of the first Americans. |
| sapiens-americas | northeastern South America [8.5, -62] | Puerto Rico [18.2, -66.5] | 2.5–2.3 ka | MODERATE_CONSENSUS | DIRECT_DATA | [^MV27] | DNA links these potters and farmers to northeastern South America. People had already lived on the islands since about 6,000 years ago; whether they came from Central or South America is not known, so no arrow shows them. |
| sapiens-neolithic | Aegean and Anatolia [39, 30] | central Europe [48, 16] | 9–7 ka | STRONG_CONSENSUS | DIRECT_DATA | [^MV12][^MV13] | The DNA of the first farmers of Europe links them to the Aegean and Anatolia. The route is schematic. |
| sapiens-neolithic | Wei River valley [35, 105.8] | north-west Sichuan [32, 102.5] | 6–5 ka | MODERATE_CONSENSUS | INDIRECT_DATA | [^MV30] | Inferred from pottery and residues, not from DNA. Mixing with local hunter-gatherers is only possible. The link with languages proposed by the authors is not shown. One main study: level chosen with hesitation. |
| sapiens-bronze | Pontic steppe [48, 40] | central Europe [51, 12] | 4.5 ka | STRONG_CONSENSUS | DIRECT_DATA | [^MV13][^BR1] | DNA shows a large arrival from the steppe. Its link with the spread of languages is a separate question. |
| sapiens-bronze | Pontic steppe [48, 40] | Altai, Siberia [50.8, 87] | 5 ka | MODERATE_CONSENSUS | DIRECT_DATA | [^BR1][^MV31] | The DNA of the Afanasievo people of the Altai cannot be told apart from that of Yamnaya herders. Hunter-gatherers lived in the Altai before them. Hesitation with a strong consensus. |
| sapiens-bronze | Lena basin, Yakutia [63, 125] | Krasnoyarsk area, Siberia [56, 93] | 4.2–4 ka | MODERATE_CONSENSUS | DIRECT_DATA | [^MV32] | A single recent study, based on ancient DNA. The authors link this movement to languages, tentatively; the map does not. Level chosen with hesitation. |
| sapiens-bronze | Central Asian steppe [49, 68] | oases of Turkmenistan and Uzbekistan [38.2, 62] | 4.1–3.7 ka | MODERATE_CONSENSUS | DIRECT_DATA | [^MV33] | Steppe ancestry appears in a few individuals from about 2100 BC; the main population of the oases carries none. It may be a stage of the movement towards Swat. |
| sapiens-bronze | Central Asian steppe [49, 68] | Swat valley, Pakistan [34.8, 72.4] | 3.9–3.5 ka | MODERATE_CONSENSUS | DIRECT_DATA | [^MV33] | The date is that of the mixing, estimated from DNA (about 1900–1500 BC). The link with the spread of languages is an interpretation and is not shown. |
| sapiens-bronze | Korean Peninsula [36.5, 128] | Doigahama, western Japan [34.3, 130.9] | 3–2.3 ka | MODERATE_CONSENSUS | DIRECT_DATA | [^MV34][^MV35] | The Korean origin rests on one ancient individual, about 2.3 ka old. Another team proposes two arrivals, the first from north-eastern Asia, the second later. The number of arrivals is discussed. |
| sapiens-bronze | southern China [24, 110] | Man Bac, Vietnam [20.1, 106] | 4.5–4 ka | MODERATE_CONSENSUS | DIRECT_DATA | [^MV36] | The date is that of the start of rice farming in the region; the people of Man Bac lived about 4,100 to 3,600 years ago. The departure point is not located precisely. |
| sapiens-bronze | mainland Southeast Asia [18, 104] | eastern India [21, 85] | 4.5–3.2 ka | ACTIVE_DEBATE | EVOLUTIONARY_INFERENCE | [^MV41][^MV42] | Estimated from the DNA of present-day people (midpoint 3,846 years, 3,235–4,457). Another team disputes the model of an expansion of farmers. No ancient DNA; departure and route are not known precisely. |
| sapiens-bronze | Philippines [14, 122] | Guam, Mariana Islands [13.4, 144.8] | 3.5 ka | MODERATE_CONSENSUS | INDIRECT_DATA | [^MV37] | The DNA comes from two people about 2,200 years old, long after the first arrival. Other departures have been proposed: Indonesia, New Guinea or the Bismarck Archipelago. |
| sapiens-bronze | Taiwan and Philippines region [18, 121.5] | Teouma, Vanuatu [-17.8, 168.4] | 3.1–2.7 ka | MODERATE_CONSENSUS | DIRECT_DATA | [^MV38] | Four ancient individuals, three of them from Vanuatu. DNA fits a route from Taiwan to the Philippines and on to the Pacific, which the authors call speculative in its details. |
| sapiens-bronze | Bismarck Archipelago [-4.5, 151.5] | Vanuatu [-17.8, 168.4] | 2.5–2.3 ka | MODERATE_CONSENSUS | DIRECT_DATA | [^MV39] | A person of almost entirely Papuan ancestry lived in Vanuatu about 2,300 years ago; the authors place the movement a few centuries earlier. One or several arrivals: not settled. |
| sapiens-bronze | south-eastern Taiwan [22.7, 121.1] | northern Luzon, Philippines [18.2, 121.7] | 4.2–4 ka | ACTIVE_DEBATE | INDIRECT_DATA | [^MV48][^MV49] | Supported by pottery, Taiwan jade and dates. DNA of present-day people points to arrivals at least ~8–7 ka, from the area of southern China and Taiwan, and contradicts a single movement of farmers out of Taiwan. It is not the first arrival in the Philippines. |

Removed for lack of a source for the departure or direction: *H. erectus* to China at ~0.78 Ma (older remains are known there[^TU1]), Neanderthals to the Near East, and Denisovans to Xiahe and Harbin (find places only).

### Meeting shown on the map

Two figures stand side by side while the needle is in the dates below. The place is a drawing choice, not a finding.

| ids | Drawn at | Date | DebateLevel | EvidenceType | Articles | Reservation |
|---|---|---|---|---|---|---|
| neanderthal, sapiens-dispersal | Zagros [35, 47] | 49–45 ka | MODERATE_CONSENSUS | DIRECT_DATA | [^OA10][^10][^MT1] | DNA dates the mixing shared by all non-Africans to about 49,000 to 45,000 years ago.[^OA10] The exact place is unknown. A habitat model proposes the Zagros, but for an earlier mixing, about 120,000 to 80,000 years ago.[^MT1] The level applies to the mixing and its date, not to the place. |

Not drawn: the first settlement of the Caribbean, about 6,000 years ago. DNA does not tell a Central American origin from a South American one, so its departure is unknown.[^MV27] The later dispersals from Mesoamerica into South America are described in section 7c2; their dates are too broad for an arrow.

***
## Consolidated summary table
| id | Taxon | Period | Height M/F (cm) | Weight M/F (kg) | Brain (cm³) | Skin | Eyes | Hair | Confidence |
|---|---|---|---|---|---|---|---|---|---|
| sahelanthropus | *S. tchadensis* (Toumaï) | ~7 Ma | ~110–120, sexes not separated | ~35, sexes not separated | 320–380 | Under fur: lightly pigmented | Brown | Dense fur | ⚠️ |
| orrorin-tugenensis | *Orrorin tugenensis* | 6–5.7 Ma | Not documented | ~36 (30–42.5), sexes not separated | Not documented | Under fur: lightly pigmented | Brown | Fur | ⚠️ |
| ardipithecus | *Ardipithecus ramidus* | 5.8–4.4 Ma | Not documented / ~120 | Not documented / ~50 (~32 in a 2016 study) | 300–350 | Under fur: lightly pigmented | Brown | Fur | ⚠️ |
| afarensis | *A. afarensis* | 4.1–2.7 Ma | 150 / 105 | 42 / 29 | 385–550 | Fur + lightly pigmented skin | Brown | Fur | ⚠️ |
| stw573 | *Australopithecus* sp., StW 573 ("Little Foot") | 3.83–3.51 Ma | Not documented | Not documented | ≥ 408 (minimum; endocast crushed) | Fur + lightly pigmented skin | Brown | Dark fur | ❓ Taxonomy and chronology both disputed |
| australopithecus-ledi-geraru | *Australopithecus* sp., Ledi-Geraru (unnamed) | 2.8–2.6 Ma | Not documented (13 teeth only) | Not documented | Not documented — no associated cranium | Fur + lightly pigmented skin | Brown | Dark fur | ❓ Taxon not formally named |
| habilis | *H. habilis* | 2.4–1.4 Ma | 130–135 / 100–120 | 37 / 32 | 500–900 | Pelage → dark transition | Brown | Transitional | ⚠️ |
| rudolfensis | *H. rudolfensis* | 2.03–1.78 Ma | Not documented | Not documented | ~750 (one skull) | Pelage → dark transition | Brown | Transitional | ⚠️ |
| erectus | *H. erectus* | 1.8 Ma–184 ka | 145–185 / 130–160 | 40–68 / 52–55 | 600–1,100 | **Very dark** since ~1.2 Ma | Brown | Black (assumed); shape unknown | 🔬 MC1R |
| georgicus | *H. e. georgicus* (Dmanisi) | ~1.77 Ma | ~147–153 (sex not assigned) | 40–50, sex not assigned | 546–775 | Dark | Brown | Dark (assumed); shape unknown | ⚠️ |
| antecessor | *H. antecessor* | 1.2 Ma–770 ka | ~173 / ~168 (minimum; two formulas, same bone) | Not documented | ~1,000 | Dark | Brown | Dark | ⚠️ |
| heidelbergensis | *H. heidelbergensis* | 700–200 ka | 175 / 157 | 62 / Not documented (51 earlier, no source found) | 1,100–1,400 | Dark | Brown | Dark | ⚠️ |
| naledi | *H. naledi* | 335–241 ka | ~144 (139–156), sexes not separated | ~37 (34–44), sexes not separated | 465–610 | Dark | Brown | Dark | ⚠️ |
| floresiensis | *H. floresiensis* | 100–60 ka (attributed stone tools: 190–50 ka) | Not documented / ~106 | ~28 (16–41 depending on method), sexes not separated | ~426 | Dark | Brown | Dark | ⚠️ |
| homo-luzonensis | *H. luzonensis* | 134–50 ka (minimum ages of the fossils) | Not documented | Not documented | Not documented | Dark | Brown | Dark | ⚠️ |
| neanderthal | *H. neanderthalensis* | 400–28 ka | ~164 / ~155 | ~65 / Not documented (~54 earlier, no source found) | 1,200–1,750 | **Variable**: dark majority; pale/red ~1% | Brown; blue possible (minority) | Brown-chestnut; red (minority) | ✅ DNA + ❓ debate |
| denisovan | Denisovans | ~400–30 ka | >180 / n/a | ~100 / n/a | ≥ *H. sap.* (estimated) | **Dark** | **Dark** | **Dark** | ✅ DNA |
| longi | *H. longi* / *H. juluensis* (debated) | ~1 Ma–50 ka | n/a | n/a | >1,000 (Xujiayao) | Unknown — dark by inference | Brown (probable) | Dark (probable) | ❓ Taxonomy unresolved |
| sapiens-africa | *H. sapiens* Africa | 315–100 ka | ~185 / ~170 | ~70 / Not documented (~60 earlier, no source found) | 1,200–1,600 | **Very dark** | **Dark brown** | Black (assumed); shape unknown | ⚠️ Evolutionary inference |
| sapiens-levant | *H. sapiens* Levant — first documented Out-of-Africa | 130–90 ka | ~185 / ~170 | ~70 / n/a | 1,363–1,524 (three crania) | Very dark (African continuity) | Dark brown | Black | ⚠️ Inference from genomic continuity |
| sapiens-dispersal | *H. sapiens* Africa and Out of Africa | 100–45 ka | Not documented | Not documented | ~1,460 ± 140 (Pleistocene *H. sapiens* mean) | Very dark (African continuity) | Dark brown | Black | ⚠️ Inference from African continuity |
| sapiens-africa-later | *H. sapiens* Africa after the main dispersal | 45–2 ka | Not documented | Not documented | Not documented | Dark (predicted in southern Africa, assumed elsewhere) | Brown (predicted in southern Africa) | Black (assumed) | 🔬 Genetic prediction, uncertain (seven genomes) |
| sapiens-upper-paleo | *H. sapiens* Upper Palaeolithic | 45–14 ka | ~170–185 / ~158–168 | ~70 / Not documented (~57 earlier, no source found) | ~1,460 ± 140 (Pleistocene *H. sapiens* mean) | **Dark** in almost all of 12 individuals | Dark; light-eye peak ~14–4 ka | Dark | ✅ Direct DNA (12 Palaeolithic genomes) |
| sapiens-americas | *H. sapiens* — first peoples of the Americas | 23.5–2 ka | Not documented / ~149 (one skeleton, Hoyo Negro) | Not documented | Not documented | Intermediate to darker (predicted) | Brown or intermediate (predicted) | Black (predicted) | 🔬 Genetic prediction |
| sapiens-mesolithic | *H. sapiens* Mesolithic — Europe, dark skin and light eyes | 14–7 ka | ~164 / ~157 (mean including the Upper Palaeolithic) | ~65 / n/a | ~1,400 | Dark to intermediate (transition under way); light in Scandinavian hunter-gatherers (Günther et al. 2018) | Light-eye peak: 11/35 individuals | Dark (near-unanimous) | ✅ Direct DNA |
| sapiens-neolithic | *H. sapiens* Neolithic | 10–5 ka | ~163–168 / ~151 | ~60–65 / Not documented (~50–55 earlier, no source found) | ~1,400 | Intermediate → lightening | Variable | Ötzi: alleles linked to black hair (direct DNA) | ✅ Direct DNA |
| sapiens-bronze | *H. sapiens* Bronze/Iron Age | 5–2 ka | Not documented / Not documented (no worldwide mean) | Not documented | ~1,400 | Europe and Asia, 54 individuals: dark 28, intermediate 18, light 8 | Dark in most, light in some | Dark in most, light in some | ✅ Direct DNA |
| — | *H. sapiens* Present (global) | 0 ka | Highly variable (≈155–185 / ≈145–175) | Highly variable (≈50–90 / ≈40–80) | ~1,200–1,500 | Continuous spectrum, very dark to very light; dark skin is the ancestral state and remains the global majority; light skin = recent regional adaptations | Brown dominant globally; light eyes common mainly in Europe and parts of West Asia | Highly diverse (black, brown, blond, red; straight to curly), polygenic architecture | ✅ Modern genomics + multi-regional ancient DNA |

The Present (global) row has no counterpart in `app/data/` (timeline ends at 2 ka). Treat its `id` of — as editorial-only.

## Catalogue identifier map

Each catalogue `@id` is listed once. Footnotes named here are the only DOIs that may appear in that species' `hominin:references` and movement `hominin:sources` in `species.json` (`scripts/check_md_json.py`). DebateLevel / EvidenceType tokens must match the six `hominin:*` fields on that JSON entry.

| id | Footnotes | TaxonomyDebateLevel | TaxonomyEvidenceType | BehaviorDebateLevel | BehaviorEvidenceType | PigmentationDebateLevel | PigmentationEvidenceType |
|---|---|---|---|---|---|---|---|
| sahelanthropus | T1, T2, T2b, T2c | ACTIVE_DEBATE | INDIRECT_DATA | ACTIVE_DEBATE | INDIRECT_DATA | ACTIVE_DEBATE | EVOLUTIONARY_INFERENCE |
| orrorin-tugenensis | OR1, OR2, T3b | ACTIVE_DEBATE | INDIRECT_DATA | ACTIVE_DEBATE | INDIRECT_DATA | SPECULATIVE_HYPOTHESIS | EVOLUTIONARY_INFERENCE |
| ardipithecus | T3, T3b | MODERATE_CONSENSUS | INDIRECT_DATA | ACTIVE_DEBATE | INDIRECT_DATA | ACTIVE_DEBATE | EVOLUTIONARY_INFERENCE |
| afarensis | 1, 2, 3, MH1 | MODERATE_CONSENSUS | INDIRECT_DATA | ACTIVE_DEBATE | INDIRECT_DATA | ACTIVE_DEBATE | EVOLUTIONARY_INFERENCE |
| stw573 | LF1, LF2, LF3, LF4 | ACTIVE_DEBATE | INDIRECT_DATA | SPECULATIVE_HYPOTHESIS | EVOLUTIONARY_INFERENCE | SPECULATIVE_HYPOTHESIS | EVOLUTIONARY_INFERENCE |
| australopithecus-ledi-geraru | LG1 | ACTIVE_DEBATE | INDIRECT_DATA | SPECULATIVE_HYPOTHESIS | EVOLUTIONARY_INFERENCE | SPECULATIVE_HYPOTHESIS | EVOLUTIONARY_INFERENCE |
| habilis | 4, 2, 3, HB1, HB2, LG1, MH1 | ACTIVE_DEBATE | INDIRECT_DATA | MODERATE_CONSENSUS | INDIRECT_DATA | ACTIVE_DEBATE | EVOLUTIONARY_INFERENCE |
| rudolfensis | RU1, RU2, RU3, RU4, HB2, T3b | ACTIVE_DEBATE | INDIRECT_DATA | SPECULATIVE_HYPOTHESIS | EVOLUTIONARY_INFERENCE | SPECULATIVE_HYPOTHESIS | EVOLUTIONARY_INFERENCE |
| erectus | 5, 3, E1, E2, MV2, MV3, MH1 | ACTIVE_DEBATE | INDIRECT_DATA | ACTIVE_DEBATE | INDIRECT_DATA | MODERATE_CONSENSUS | INDIRECT_DATA |
| georgicus | T4, T4b, T3b, MV1 | ACTIVE_DEBATE | DIRECT_DATA | MODERATE_CONSENSUS | INDIRECT_DATA | MODERATE_CONSENSUS | EVOLUTIONARY_INFERENCE |
| antecessor | T5, T6, T5b | ACTIVE_DEBATE | DIRECT_DATA | MODERATE_CONSENSUS | INDIRECT_DATA | MODERATE_CONSENSUS | EVOLUTIONARY_INFERENCE |
| heidelbergensis | T6, 6, MV4 | ACTIVE_DEBATE | INDIRECT_DATA | MODERATE_CONSENSUS | INDIRECT_DATA | MODERATE_CONSENSUS | EVOLUTIONARY_INFERENCE |
| neanderthal | 7, 8, 9, 10, NE1, NE2, NE3, NE4, MV5, MV14, OA10, MT1 | STRONG_CONSENSUS | INDIRECT_DATA | MODERATE_CONSENSUS | INDIRECT_DATA | STRONG_CONSENSUS | DIRECT_DATA |
| denisovan | 11, 12, 13, 14, DV1, DV2, DV3, DV4, DV5, DV6, DV7 | MODERATE_CONSENSUS | DIRECT_DATA | ACTIVE_DEBATE | INDIRECT_DATA | MODERATE_CONSENSUS | DIRECT_DATA |
| longi | HJ1, HJ2, HJ3, DV1, TU1 | ACTIVE_DEBATE | INDIRECT_DATA | ACTIVE_DEBATE | INDIRECT_DATA | SPECULATIVE_HYPOTHESIS | EVOLUTIONARY_INFERENCE |
| naledi | T8, T8b, T8c, T8d, T8e, T8f, T8g, T8h, T8i | MODERATE_CONSENSUS | INDIRECT_DATA | ACTIVE_DEBATE | INDIRECT_DATA | ACTIVE_DEBATE | EVOLUTIONARY_INFERENCE |
| floresiensis | FL1, FL2, FL3, FL4, FL5, FL6, T3b | ACTIVE_DEBATE | INDIRECT_DATA | MODERATE_CONSENSUS | INDIRECT_DATA | MODERATE_CONSENSUS | EVOLUTIONARY_INFERENCE |
| homo-luzonensis | LZ1, LZ2, LZ3, LZ4 | ACTIVE_DEBATE | INDIRECT_DATA | SPECULATIVE_HYPOTHESIS | EVOLUTIONARY_INFERENCE | SPECULATIVE_HYPOTHESIS | EVOLUTIONARY_INFERENCE |
| sapiens-africa | 15, 16, 2 | STRONG_CONSENSUS | INDIRECT_DATA | MODERATE_CONSENSUS | INDIRECT_DATA | MODERATE_CONSENSUS | EVOLUTIONARY_INFERENCE |
| sapiens-levant | 2, SL1, SL2, SL3, SL4, SL5, MV6 | STRONG_CONSENSUS | INDIRECT_DATA | MODERATE_CONSENSUS | INDIRECT_DATA | MODERATE_CONSENSUS | EVOLUTIONARY_INFERENCE |
| sapiens-dispersal | 2, UP1, OA1, OA2, OA3, OA4, OA5, OA6, OA7, OA8, OA9, OA10, OA11, OA12, MV7, MV8, MV40, RP2, MV43, MV44, RP6 | STRONG_CONSENSUS | DIRECT_DATA | ACTIVE_DEBATE | INDIRECT_DATA | MODERATE_CONSENSUS | EVOLUTIONARY_INFERENCE |
| sapiens-africa-later | AF1, AF2, AF3, AF4, AF5, AF6, AF6b, AF7, AF8, AF9, AF10, AF11, AF12, AF13, AF14, AF15, AF16, AF17, AF18, OA7, MV28, MV29 | STRONG_CONSENSUS | DIRECT_DATA | MODERATE_CONSENSUS | INDIRECT_DATA | MODERATE_CONSENSUS | INDIRECT_DATA |
| sapiens-upper-paleo | 17, UP1, UP2, UP3, UP4, SL3, MV9, RP6, MV45, MV46, MV47 | STRONG_CONSENSUS | INDIRECT_DATA | MODERATE_CONSENSUS | INDIRECT_DATA | MODERATE_CONSENSUS | DIRECT_DATA |
| sapiens-americas | AM1, AM2, AM3, AM4, AM5, AM6, AM7, AM8, AM9, AM10, AM11, AM12, MV10, MV11, MV15, MV16, MV17, MV18, MV19, MV20, MV21, MV22, MV23, MV24, MV25, MV26, MV27 | STRONG_CONSENSUS | DIRECT_DATA | ACTIVE_DEBATE | INDIRECT_DATA | MODERATE_CONSENSUS | INDIRECT_DATA |
| sapiens-mesolithic | 6, ME1, ME2, UP3, NL2 | STRONG_CONSENSUS | INDIRECT_DATA | MODERATE_CONSENSUS | INDIRECT_DATA | STRONG_CONSENSUS | DIRECT_DATA |
| sapiens-neolithic | 6, NL1, NL2, NL3, NL4, NL5, NL6, NL7, NL8, NL9, NL10, NL11, UP3, MV12, MV13, MV30 | STRONG_CONSENSUS | INDIRECT_DATA | MODERATE_CONSENSUS | INDIRECT_DATA | STRONG_CONSENSUS | DIRECT_DATA |
| sapiens-bronze | 6, 17, BR1, BR2, BR3, BR4, BR5, BR6, BR7, BR8, BR9, PE3, PE12, PE13, PE14, PE15, PE18, PE19, UP3, NL2, MV13, MV31, MV32, MV33, MV34, MV35, MV36, MV41, MV42, MV37, MV38, MV39, MV48, MV49 | STRONG_CONSENSUS | INDIRECT_DATA | MODERATE_CONSENSUS | INDIRECT_DATA | MODERATE_CONSENSUS | DIRECT_DATA |

***
## Main active scientific conflicts (2026)

**1. Neanderthal pigmentation.** Lalueza-Fox (*Science*, 2007) found a unique MC1R mutation implying possible pale skin and red hair in ~1% of individuals. Cerqueira (2012), using complete genomes, found a majority with dark-brown skin and brown eyes. Hawks (2023) notes both analyses have limitations; the question is not definitively settled. Iasi et al. (*Science*, 2024) confirm Neanderthal-to-*H. sapiens* introgression of pigmentation alleles, but the frequencies involved remain debated.

**2. Decoupling of light eyes and light skin in Europe.** Light eyes appear several millennia **before** light skin. The mechanism (sexual selection? genetic drift? pleiotropy with another adaptive trait?) remains unresolved.

**3. Is Dragon Man a Denisovan?** Proteomics and mtDNA confirm Denisovan affiliation (Fu Qiaomei et al., 2025). Several teams are awaiting nuclear DNA before concluding definitively.

**4. Timing of skin lightening in Europe.** Perretti et al. (*PNAS*, 2025)[^17] and Ju & Mathieson (*PNAS*, 2021)[^UP4] agree the process is recent (~3,000 years) but disagree on the precise tempo of positive selection vs. drift vs. migration. Two earlier ancient-DNA studies show why these causes are hard to separate. Wilde et al. (2014) reject drift alone for variants of *SLC45A2*, *TYR* and *HERC2*, but their test assumes population continuity around present-day Ukraine.[^UP5] Mathieson et al. (2015) also find selection at *SLC45A2*, but attribute the rapid rise of *SLC24A5* in Early Neolithic Europe mostly to migration.[^UP6]

**5. Is *Homo juluensis* a valid species or an over-split grouping?** Bae & Wu (*Nature Communications*, 2024) defend a new taxon on morphological grounds. Stringer prefers to lump most of these fossils under the earlier name *H. longi*. Ni Xijun — himself the author of the original *H. longi* description — considers the data insufficient to validate an additional taxon. The Yunxian 2 reconstruction (Feng et al., *Science*, 2025, co-signed by Stringer and Ni) strengthens the case for a single, deep *H. longi* clade without closing the debate. A 2026 proteomic study places Xujiayao, the *H. juluensis* holotype, in the Denisovan lineage;[^DV1] species naming remains unsettled. See section 6b.

**6. Thomas Quarry I: basal population or diverging *H. erectus*?** Hublin et al. (*Nature*, 2026) describe the ~773,000-year-old Moroccan hominins as basal to the *H. sapiens* lineage. The Brunhes/Matuyama dating is solid. The phylogenetic interpretation, however, allows an alternative: this could be an *Homo erectus* population undergoing isolation and divergence rather than a strictly basal population for the three lineages. This nuance is rarely reflected in press summaries, which often present the result as definitive. Status to retain: moderate consensus on interpretation, strong consensus on dating.

***
## Validation notes (English synthesis, 28–29 August 2026)

- Core DOIs re-checked resolve correctly (`nature00879`, `jhevol.2020.102898`, `science.1175802` [format valid, publisher blocks automated access], `s41467-024-53918-7`, `s41467-024-55313-8`).
- **Corrected during validation:** the bioRxiv preprint DOI on ancient-DNA pigmentation inference carried a non-standard version suffix (`10.1101/2025.01.29.635495v2`); the base DOI `10.1101/2025.01.29.635495` should be used, since bioRxiv DOIs should not carry a version tag.
- **Corrected during validation:** the Martinón-Torres et al. (2024) DOI (`10.1016/j.jhevol.2023.103507`) does not resolve. The correct DOI, confirmed via PubMed and the publisher's page, is `10.1016/j.jhevol.2023.103464` (*Journal of Human Evolution* 195:103464, 2024).[^T8] This is the same correction applied in the chronology file, since the reference is shared.
- All `ACTIVE_DEBATE`, `STRONG_CONSENSUS`, `MODERATE_CONSENSUS`, `SPECULATIVE_HYPOTHESIS` and `EVOLUTIONARY_INFERENCE` status tags are kept as English machine-readable enum values rather than free prose.

***
## References

Every superscript marker in this document resolves to an entry below, and every
DOI below has been resolved against Crossref. `scripts/check_dois.py` re-runs
that verification over the whole repository.

[^1]: Johanson D.C. & Taieb M., "Plio-Pleistocene hominid discoveries in Hadar, Ethiopia", *Nature* 260:293–297 (1976). DOI [10.1038/260293a0](https://doi.org/10.1038/260293a0)
[^2]: Jablonski N.G. & Chaplin G., "The evolution of human skin coloration", *Journal of Human Evolution* 39:57–106 (2000). DOI [10.1006/jhev.2000.0403](https://doi.org/10.1006/jhev.2000.0403)
[^3]: Rogers A.R., Iltis D. & Wooding S., "Genetic Variation at the MC1R Locus and the Time since Loss of Human Body Hair", *Current Anthropology* 45:105–108 (2004). DOI [10.1086/381006](https://doi.org/10.1086/381006)
[^4]: Wood B. & Collard M., "The Human Genus", *Science* 284:65–71 (1999). DOI [10.1126/science.284.5411.65](https://doi.org/10.1126/science.284.5411.65)
[^5]: Brown F., Harris J., Leakey R. & Walker A., "Early *Homo erectus* skeleton from west Lake Turkana, Kenya", *Nature* 316:788–792 (1985). DOI [10.1038/316788a0](https://doi.org/10.1038/316788a0)
[^6]: Beleza S., Santos A.M., McEvoy B. et al., "The Timing of Pigmentation Lightening in Europeans", *Molecular Biology and Evolution* 30:24–35 (2013). DOI [10.1093/molbev/mss207](https://doi.org/10.1093/molbev/mss207)
[^7]: Green R.E., Krause J., Briggs A.W. et al., "A Draft Sequence of the Neandertal Genome", *Science* 328:710–722 (2010). DOI [10.1126/science.1188021](https://doi.org/10.1126/science.1188021)
[^8]: Prüfer K., Racimo F., Patterson N. et al., "The complete genome sequence of a Neanderthal from the Altai Mountains", *Nature* 505:43–49 (2014). DOI [10.1038/nature12886](https://doi.org/10.1038/nature12886)
[^9]: Lalueza-Fox C., Römpler H., Caramelli D. et al., "A Melanocortin 1 Receptor Allele Suggests Varying Pigmentation Among Neanderthals", *Science* 318:1453–1455 (2007). DOI [10.1126/science.1147417](https://doi.org/10.1126/science.1147417)
[^10]: Iasi L.N.M. et al., "Neanderthal ancestry through time: Insights from genomes of ancient and present-day humans", *Science* 386 (2024). DOI [10.1126/science.adq3010](https://doi.org/10.1126/science.adq3010)
[^11]: Reich D., Green R.E., Kircher M. et al., "Genetic history of an archaic hominin group from Denisova Cave in Siberia", *Nature* 468:1053–1060 (2010). DOI [10.1038/nature09710](https://doi.org/10.1038/nature09710)
[^12]: Meyer M., Kircher M., Gansauge M.-T. et al., "A High-Coverage Genome Sequence from an Archaic Denisovan Individual", *Science* 338:222–226 (2012). DOI [10.1126/science.1224344](https://doi.org/10.1126/science.1224344)
[^13]: Fu Q. et al., "The proteome of the late Middle Pleistocene Harbin individual", *Science* 389:704–707 (2025). DOI [10.1126/science.adu9677](https://doi.org/10.1126/science.adu9677)
[^14]: Fu Q. et al., "Denisovan mitochondrial DNA from dental calculus of the >146,000-year-old Harbin cranium", *Cell* 188:3919–3926.e9 (2025). DOI [10.1016/j.cell.2025.05.040](https://doi.org/10.1016/j.cell.2025.05.040)
[^15]: Hublin J.-J., Ben-Ncer A., Bailey S.E. et al., "New fossils from Jebel Irhoud, Morocco and the pan-African origin of *Homo sapiens*", *Nature* 546:289–292 (2017). DOI [10.1038/nature22336](https://doi.org/10.1038/nature22336)
[^16]: Vidal C.M., Lane C.S., Asrat A. et al., "Age of the oldest known *Homo sapiens* from eastern Africa", *Nature* 601:579–583 (2022). DOI [10.1038/s41586-021-04275-8](https://doi.org/10.1038/s41586-021-04275-8)
[^T1]: Brunet M., Guy F., Pilbeam D. et al., "A new hominid from the Upper Miocene of Chad, Central Africa", *Nature* 418:145–151 (2002). DOI [10.1038/nature00879](https://doi.org/10.1038/nature00879)
[^T2]: Macchiarelli R., Bergeret-Medina A., Marchi D., Wood B., "Nature and relationships of *Sahelanthropus tchadensis*", *Journal of Human Evolution* 149:102898 (2020). DOI [10.1016/j.jhevol.2020.102898](https://doi.org/10.1016/j.jhevol.2020.102898)
[^T2b]: Williams S.A. et al., "Earliest evidence of hominin bipedalism in *Sahelanthropus tchadensis*", *Science Advances* 12 (2026). DOI [10.1126/sciadv.adv0130](https://doi.org/10.1126/sciadv.adv0130)
[^T2c]: Cazenave M., Pina M., Hammond A.S. et al., "Postcranial evidence does not support habitual bipedalism in *Sahelanthropus tchadensis*: A reply to Daver et al. (2022)", *Journal of Human Evolution* 198:103557 (2025). DOI [10.1016/j.jhevol.2024.103557](https://doi.org/10.1016/j.jhevol.2024.103557)
[^T3]: White T.D., Asfaw B., Beyene Y. et al., "*Ardipithecus ramidus* and the Paleobiology of Early Hominids", *Science* 326:64–86 (2009). DOI [10.1126/science.1175802](https://doi.org/10.1126/science.1175802)
[^T4]: Lordkipanidze D. et al., "A Complete Skull from Dmanisi, Georgia, and the Evolutionary Biology of Early *Homo*", *Science* 342:326–331 (2013). DOI [10.1126/science.1238484](https://doi.org/10.1126/science.1238484)
[^T5]: Carbonell E., Bermúdez de Castro J.M. et al., "The first hominin of Europe", *Nature* 452:465–469 (2008). DOI [10.1038/nature06815](https://doi.org/10.1038/nature06815)
[^T6]: Hublin J.-J. et al., work on the phylogenetic reassessment of *H. antecessor* in light of Thomas Quarry I, *Nature* (2026). DOI [10.1038/s41586-025-09914-y](https://doi.org/10.1038/s41586-025-09914-y)
[^T8]: Martinón-Torres M. et al., "No scientific evidence that *Homo naledi* buried their dead and produced rock art", *Journal of Human Evolution* 195:103464 (2024). DOI [10.1016/j.jhevol.2023.103464](https://doi.org/10.1016/j.jhevol.2023.103464)
[^T8b]: Berger L.R. et al., "Evidence for deliberate burial of the dead by *Homo naledi*", *eLife* 12: RP89106 (1 September 2025). PMC12401548. DOI [10.7554/eLife.89106](https://doi.org/10.7554/eLife.89106). Note: the *eLife* reviewed-preprint process produced diverging assessments — at least one reviewer updated to a supportive position in March 2025; a second reviewer retained substantial reservations. The methodological critique by Martinón-Torres et al. 2024[^T8] stands in the literature unrebutted. Claim status: ACTIVE_DEBATE / INDIRECT_DATA (tokens unchanged).
[^T8c]: Bedetti M. & Meneganzin A., "Buried, or maybe not: adherence to evidential standards in paleoanthropology", *Biology & Philosophy* 41: 24 (published online 23 July 2026). DOI [10.1007/s10539-026-10026-8](https://doi.org/10.1007/s10539-026-10026-8). A philosophy-of-science analysis of whether the burial evidence meets field standards. Does not resolve the empirical debate.
[^HJ1]: Bae C.J. & Wu X., "Making sense of eastern Asian Late Quaternary hominin variability", *Nature Communications* 15:9479 (2 November 2024). DOI [10.1038/s41467-024-53918-7](https://doi.org/10.1038/s41467-024-53918-7)
[^HJ2]: Feng X., Yin Q., Gao F., Lu D. et al., with Stringer C. & Ni X., "The phylogenetic position of the Yunxian cranium elucidates the origin of *Homo longi* and the Denisovans", *Science* 389(6767):1320–1324 (25 September 2025). DOI [10.1126/science.ado9202](https://doi.org/10.1126/science.ado9202)
[^HJ3]: Author correction to Bae & Wu 2024, *Nature Communications* 15:10697 (19 December 2024). DOI [10.1038/s41467-024-55313-8](https://doi.org/10.1038/s41467-024-55313-8)
[^LF1]: Martin J.M. et al., "The StW 573 Little Foot fossil should not be attributed to *Australopithecus prometheus*", *American Journal of Biological Anthropology* 188:e70177 (2025). DOI [10.1002/ajpa.70177](https://doi.org/10.1002/ajpa.70177)
[^LF2]: Granger D.E. et al., "New cosmogenic burial ages for Sterkfontein Member 2", *Nature* 522:85–88 (2015). DOI [10.1038/nature14268](https://doi.org/10.1038/nature14268)
[^LG1]: Villmoare B. et al., "New discoveries of *Australopithecus* and *Homo* from Ledi-Geraru", *Nature* 650:374–380 (2025). DOI [10.1038/s41586-025-09390-4](https://doi.org/10.1038/s41586-025-09390-4)
[^FL1]: Gordon et al., *PNAS* 105, 1342–1347 (2008). DOI [10.1073/pnas.0710041105](https://doi.org/10.1073/pnas.0710041105)
[^FL2]: van den Bergh G.D. et al., "*Homo floresiensis*-like fossils from the early Middle Pleistocene of Flores", *Nature* 534:245–248 (2016). DOI [10.1038/nature17999](https://doi.org/10.1038/nature17999)
[^17]: Perretti S. et al., "Inference of human pigmentation from ancient DNA by genotype likelihoods", *Proceedings of the National Academy of Sciences* 122(29): e2502158122 (2025). DOI [10.1073/pnas.2502158122](https://doi.org/10.1073/pnas.2502158122). [PubMed](https://pubmed.ncbi.nlm.nih.gov/40663601/)
[^E1]: Liao W. et al., "Evidence for late Middle Pleistocene *Homo erectus* in mainland East Asia", *Nature* (2026). DOI [10.1038/s41586-026-11271-3](https://doi.org/10.1038/s41586-026-11271-3)
[^E2]: Westaway K.E. et al., "Rainforest adaptation in late *Homo erectus* from southern China", *Nature* (2026). DOI [10.1038/s41586-026-11155-6](https://doi.org/10.1038/s41586-026-11155-6)
[^NE1]: Robitaille J. et al., "Direct evidence for ochre-assisted hide processing by northern Neanderthals", *Science Advances* (2026). DOI [10.1126/sciadv.aej0132](https://doi.org/10.1126/sciadv.aej0132)
[^NE2]: Pomeroy E. et al., "Evidence for funerary behaviour and lethal trauma in a new Neanderthal individual from Shanidar Cave", *Scientific Reports* (2026). DOI [10.1038/s41598-026-69193-z](https://doi.org/10.1038/s41598-026-69193-z)
[^NE3]: Zilhão J. et al., "Symbolic use of marine shells and mineral pigments by Iberian Neandertals", *Proceedings of the National Academy of Sciences* 107:1023–1028 (2010). DOI [10.1073/pnas.0914088107](https://doi.org/10.1073/pnas.0914088107) (relevant passages read through an extraction tool)
[^NE4]: Hoffmann D.L. et al., "Symbolic use of marine shells and mineral pigments by Iberian Neandertals 115,000 years ago", *Science Advances* 4(2) (2018). DOI [10.1126/sciadv.aar5255](https://doi.org/10.1126/sciadv.aar5255) (relevant passages read through an extraction tool)
[^DV1]: Xing S. et al., "The proteome of Middle Pleistocene Xujiayao and common Denisovan morphology", *Nature* (2026). DOI [10.1038/s41586-026-11132-z](https://doi.org/10.1038/s41586-026-11132-z)
[^DV2]: Rao H. et al., "Ancient proteins identify various Denisovan remains from Southwest China", *Nature* (2026). DOI [10.1038/s41586-026-10976-9](https://doi.org/10.1038/s41586-026-10976-9)
[^DV3]: Ruan Q.-J. et al., "Denisovans from southwestern China and their subsistence strategies", *Nature* (2026). DOI [10.1038/s41586-026-10997-4](https://doi.org/10.1038/s41586-026-10997-4)
[^DV4]: Xing S. et al., "Middle–Late Pleistocene Denisovans and unresolved *Homo* in southern China", *Nature* (2026). DOI [10.1038/s41586-026-11341-6](https://doi.org/10.1038/s41586-026-11341-6)
[^DV5]: Chen F. et al., "A late Middle Pleistocene Denisovan mandible from the Tibetan Plateau", *Nature* 569:409–412 (2019). DOI [10.1038/s41586-019-1139-x](https://doi.org/10.1038/s41586-019-1139-x) (relevant passages read through an extraction tool)
[^DV6]: Essel E. et al., "Ancient human DNA recovered from a Palaeolithic pendant", *Nature* 618:328–332 (2023). DOI [10.1038/s41586-023-06035-2](https://doi.org/10.1038/s41586-023-06035-2) (relevant passages read through an extraction tool)
[^DV7]: Zavala E.I. et al., "Pleistocene sediment DNA reveals hominin and faunal turnovers at Denisova Cave", *Nature* 595:399–403 (2021). DOI [10.1038/s41586-021-03675-0](https://doi.org/10.1038/s41586-021-03675-0) (relevant passages read through an extraction tool)
[^TU1]: Tu H. et al., "The oldest in situ *Homo erectus* crania in eastern Asia: The Yunxian site dates to ~1.77 Ma", *Science Advances* 12(8) (2026). DOI [10.1126/sciadv.ady2270](https://doi.org/10.1126/sciadv.ady2270)
[^HB1]: Kimbel W.H., Johanson D.C. & Rak Y., "Systematic assessment of a maxilla of *Homo* from Hadar, Ethiopia", *American Journal of Physical Anthropology* 103:235–262 (1997). PMID [9209580](https://pubmed.ncbi.nlm.nih.gov/9209580/). Its DOI, `10.1002/(SICI)1096-8644(199706)103:2<235::AID-AJPA8>3.0.CO;2-S`, uses an old format that `scripts/check_dois.py` cannot parse; it was checked by hand on Crossref on 26 December 2026.
[^HB2]: Spoor F. et al., "Reconstructed *Homo habilis* type OH 7 suggests deep-rooted species diversity in early *Homo*", *Nature* 519:83–86 (2015). DOI [10.1038/nature14224](https://doi.org/10.1038/nature14224)
[^T3b]: Jungers W.L. et al., "The evolution of body size and shape in the human career", *Philosophical Transactions of the Royal Society B* (2016). DOI [10.1098/rstb.2015.0247](https://doi.org/10.1098/rstb.2015.0247)
[^MH1]: McHenry H.M., "Tempo and mode in human evolution", *Proceedings of the National Academy of Sciences* 91:6780–6786 (1994). DOI [10.1073/pnas.91.15.6780](https://doi.org/10.1073/pnas.91.15.6780) (Table 1 and its notes read in the 1995 National Academies reprint, through an extraction tool). The author says that these weights are inexact; the article does not say how the sexes were separated.
[^T4b]: Will M. & Stock J.T., "Spatial and temporal variation of body size among early *Homo*", *Journal of Human Evolution* 82:15–33 (2015). DOI [10.1016/j.jhevol.2015.02.009](https://doi.org/10.1016/j.jhevol.2015.02.009)
[^T5b]: Pablos A. et al., "New foot remains from the Gran Dolina-TD6 Early Pleistocene site (Sierra de Atapuerca, Burgos, Spain)", *Journal of Human Evolution* (2012). DOI [10.1016/j.jhevol.2012.06.008](https://doi.org/10.1016/j.jhevol.2012.06.008)
[^T8d]: Robbins J.L. et al., "Providing context to the *Homo naledi* fossils", *Chemical Geology* (2021). DOI [10.1016/j.chemgeo.2021.120108](https://doi.org/10.1016/j.chemgeo.2021.120108)
[^T8e]: Garvin H.M. et al., "Body size, brain size, and sexual dimorphism in *Homo naledi* from the Dinaledi Chamber", *Journal of Human Evolution* (2017). DOI [10.1016/j.jhevol.2017.06.010](https://doi.org/10.1016/j.jhevol.2017.06.010)
[^T8f]: Madupe P.P. et al., "Proteomic analysis of dental enamel from 20 *Homo naledi* individuals shows no male markers", *Cell* 189:4415–4424 (2026). DOI [10.1016/j.cell.2026.05.044](https://doi.org/10.1016/j.cell.2026.05.044). The authors do not rule out males that had lost the tested gene.
[^FL3]: Sutikna T. et al., "Revised stratigraphy and chronology for *Homo floresiensis* at Liang Bua in Indonesia", *Nature* 532:366–369 (2016). DOI [10.1038/nature17179](https://doi.org/10.1038/nature17179)
[^FL4]: Brown P. et al., "A new small-bodied hominin from the Late Pleistocene of Flores, Indonesia", *Nature* (2004). DOI [10.1038/nature02999](https://doi.org/10.1038/nature02999)
[^FL5]: Kubo D. et al., "Brain size of *Homo floresiensis* and its evolutionary implications", *Proceedings of the Royal Society B* (2013). DOI [10.1098/rspb.2013.0338](https://doi.org/10.1098/rspb.2013.0338)
[^FL6]: Montgomery S.H., "Primate brains, the 'island rule' and the evolution of *Homo floresiensis*", *Journal of Human Evolution* (2013). DOI [10.1016/j.jhevol.2013.08.006](https://doi.org/10.1016/j.jhevol.2013.08.006)
[^OR1]: Richmond B.G. & Jungers W.L., "*Orrorin tugenensis* femoral morphology and the evolution of hominin bipedalism", *Science* 319 (2008). DOI [10.1126/science.1154197](https://doi.org/10.1126/science.1154197)
[^OR2]: Almécija S. et al., "The femur of *Orrorin tugenensis* exhibits morphometric affinities with both Miocene apes and later hominins", *Nature Communications* 4 (2013). DOI [10.1038/ncomms3888](https://doi.org/10.1038/ncomms3888)
[^RU1]: Leakey M.G. et al., "New fossils from Koobi Fora in northern Kenya confirm taxonomic diversity in early *Homo*", *Nature* 488:201–204 (2012). DOI [10.1038/nature11322](https://doi.org/10.1038/nature11322)
[^RU2]: Antón S.C., "Early *Homo*: Who, When, and Where", *Current Anthropology* 53 (2012). DOI [10.1086/667695](https://doi.org/10.1086/667695)
[^RU3]: Lüdecke T. et al., *PNAS* 115 (2018). DOI [10.1073/pnas.1809439115](https://doi.org/10.1073/pnas.1809439115)
[^RU4]: Zanolli C. et al., *Frontiers in Ecology and Evolution* 8 (2020). DOI [10.3389/fevo.2020.00042](https://doi.org/10.3389/fevo.2020.00042)
[^LZ1]: Détroit F. et al., "A new species of *Homo* from the Late Pleistocene of the Philippines", *Nature* 568 (2019). DOI [10.1038/s41586-019-1067-9](https://doi.org/10.1038/s41586-019-1067-9)
[^LZ2]: Grün R. & Stringer C., *Quaternary Science Reviews* 322 (2023). DOI [10.1016/j.quascirev.2023.108379](https://doi.org/10.1016/j.quascirev.2023.108379)
[^LZ3]: Zanolli C. et al., *Journal of Human Evolution* (2022). DOI [10.1016/j.jhevol.2021.103124](https://doi.org/10.1016/j.jhevol.2021.103124)
[^LZ4]: Gousset et al., *Cladistics* (2026). DOI [10.1111/cla.70027](https://doi.org/10.1111/cla.70027)
[^UP1]: DeSilva J. et al., "Human brains have shrunk: the questions are when and why", *Frontiers in Ecology and Evolution* (2023). DOI [10.3389/fevo.2023.1191274](https://doi.org/10.3389/fevo.2023.1191274)
[^ME1]: Günther T. et al., "Population genomics of Mesolithic Scandinavia: Investigating early postglacial migration routes and high-latitude adaptation", *PLOS Biology* (2018). DOI [10.1371/journal.pbio.2003703](https://doi.org/10.1371/journal.pbio.2003703)
[^LF3]: Beaudet A. et al., "The endocast of StW 573 ('Little Foot') and hominin brain evolution", *Journal of Human Evolution* 126 (2019). DOI [10.1016/j.jhevol.2018.11.009](https://doi.org/10.1016/j.jhevol.2018.11.009)
[^LF4]: Heaton J.L. et al., "The long limb bones of the StW 573 *Australopithecus* skeleton from Sterkfontein Member 2: Descriptions and proportions", *Journal of Human Evolution* (2019). DOI [10.1016/j.jhevol.2019.05.015](https://doi.org/10.1016/j.jhevol.2019.05.015)
[^T8g]: Berger L.R. et al., "*Homo naledi*, a new species of the genus *Homo* from the Dinaledi Chamber, South Africa", *eLife* 4 (2015). DOI [10.7554/eLife.09560](https://doi.org/10.7554/eLife.09560)
[^T8h]: Hawks J. et al., "New fossil remains of *Homo naledi* from the Lesedi Chamber, South Africa", *eLife* 6 (2017). DOI [10.7554/eLife.24232](https://doi.org/10.7554/eLife.24232)
[^T8i]: Dirks P.H.G.M. et al., "The age of *Homo naledi* and associated sediments in the Rising Star Cave, South Africa", *eLife* 6 (2017). DOI [10.7554/eLife.24231](https://doi.org/10.7554/eLife.24231)
[^SL1]: Grün R. et al., "U-series and ESR analyses of bones and teeth relating to the human burials from Skhul", *Journal of Human Evolution* 49 (2005). DOI [10.1016/j.jhevol.2005.04.006](https://doi.org/10.1016/j.jhevol.2005.04.006)
[^SL2]: Carretero J.-M. et al., "Stature estimation from complete long bones in the Middle Pleistocene humans from the Sima de los Huesos, Sierra de Atapuerca (Spain)", *Journal of Human Evolution* (2012). DOI [10.1016/j.jhevol.2011.11.004](https://doi.org/10.1016/j.jhevol.2011.11.004)
[^SL3]: Neubauer S., Hublin J.-J. & Gunz P., "The evolution of modern human brain shape", *Science Advances* 4(1) (2018). DOI [10.1126/sciadv.aao5961](https://doi.org/10.1126/sciadv.aao5961)
[^SL4]: Blinkhorn J. et al., "Nubian Levallois technology associated with southernmost Neanderthals", *Scientific Reports* 11 (2021). DOI [10.1038/s41598-021-82257-6](https://doi.org/10.1038/s41598-021-82257-6)
[^SL5]: Stewart M. et al., "Human footprints provide snapshot of last interglacial ecology in the Arabian interior", *Science Advances* 6(38) (2020). DOI [10.1126/sciadv.aba8940](https://doi.org/10.1126/sciadv.aba8940)
[^UP2]: Fu Q. et al., "Genome sequence of a 45,000-year-old modern human from western Siberia", *Nature* 514:445–449 (2014). DOI [10.1038/nature13810](https://doi.org/10.1038/nature13810)
[^UP3]: Cox S.L. et al., "Genetic contributions to variation in human stature in prehistoric Europe", *Proceedings of the National Academy of Sciences* 116:21484–21492 (2019). DOI [10.1073/pnas.1910606116](https://doi.org/10.1073/pnas.1910606116)
[^UP4]: Ju D. & Mathieson I., "The evolution of skin pigmentation-associated variation in West Eurasia", *Proceedings of the National Academy of Sciences* 118(1): e2009227118 (2021). DOI [10.1073/pnas.2009227118](https://doi.org/10.1073/pnas.2009227118)
[^UP5]: Wilde S. et al., "Direct evidence for positive selection of skin, hair, and eye pigmentation in Europeans during the last 5,000 y", *Proceedings of the National Academy of Sciences* 111:4832–4837 (2014). DOI [10.1073/pnas.1316513111](https://doi.org/10.1073/pnas.1316513111) (relevant passages read through an extraction tool)
[^UP6]: Mathieson I. et al., "Genome-wide patterns of selection in 230 ancient Eurasians", *Nature* 528:499–503 (2015). DOI [10.1038/nature16152](https://doi.org/10.1038/nature16152) (relevant passages read through an extraction tool)
[^ME2]: Olalde I. et al., "Derived immune and ancestral pigmentation alleles in a 7,000-year-old Mesolithic European", *Nature* 507:225–228 (2014). DOI [10.1038/nature12960](https://doi.org/10.1038/nature12960)
[^NL1]: Wang K. et al., "High-coverage genome of the Tyrolean Iceman reveals unusually high Anatolian farmer ancestry", *Cell Genomics* (2023). DOI [10.1016/j.xgen.2023.100377](https://doi.org/10.1016/j.xgen.2023.100377)
[^NL2]: Marciniak S. et al., "An integrative skeletal and paleogenomic analysis of stature variation suggests relatively reduced health for early European farmers", *Proceedings of the National Academy of Sciences* 119(15) (2022). DOI [10.1073/pnas.2106743119](https://doi.org/10.1073/pnas.2106743119)
[^NL3]: Larson G. et al., "Current perspectives and the future of domestication studies", *Proceedings of the National Academy of Sciences* 111(17):6139–6146 (2014). DOI [10.1073/pnas.1323964111](https://doi.org/10.1073/pnas.1323964111)
[^NL4]: Arranz-Otaegui A. et al., "Regional diversity on the timing for the initial appearance of cereal cultivation and domestication in southwest Asia", *Proceedings of the National Academy of Sciences* 113(49):14001–14006 (2016). DOI [10.1073/pnas.1612797113](https://doi.org/10.1073/pnas.1612797113)
[^NL5]: Broushaki F. et al., "Early Neolithic genomes from the eastern Fertile Crescent", *Science* 353:499–503 (2016). DOI [10.1126/science.aaf7943](https://doi.org/10.1126/science.aaf7943)
[^NL6]: Larsen C. S., "The past 12,000 years of behavior, adaptation, population, and evolution shaped who we are today", *Proceedings of the National Academy of Sciences* 120(4) (2023). DOI [10.1073/pnas.2209613120](https://doi.org/10.1073/pnas.2209613120)
[^NL7]: Larsen C. S. et al., "Bioarchaeology of Neolithic Çatalhöyük reveals fundamental transitions in health, mobility, and lifestyle in early farmers", *Proceedings of the National Academy of Sciences* 116(26):12615–12623 (2019). DOI [10.1073/pnas.1904345116](https://doi.org/10.1073/pnas.1904345116)
[^NL8]: Ash A. et al., "Regional differences in health, diet and weaning patterns amongst the first Neolithic farmers of central Europe", *Scientific Reports* 6:29458 (2016). DOI [10.1038/srep29458](https://doi.org/10.1038/srep29458)
[^NL9]: Lipson M. et al., "Parallel palaeogenomic transects reveal complex genetic history of early European farmers", *Nature* 551:368–372 (2017). DOI [10.1038/nature24476](https://doi.org/10.1038/nature24476)
[^NL10]: Shinde V. et al., "An Ancient Harappan Genome Lacks Ancestry from Steppe Pastoralists or Iranian Farmers", *Cell* 179(3):729–735 (2019). DOI [10.1016/j.cell.2019.08.048](https://doi.org/10.1016/j.cell.2019.08.048)
[^NL11]: Bollongino R. et al., "2000 Years of Parallel Societies in Stone Age Central Europe", *Science* 342:479–481 (2013), abstract only. DOI [10.1126/science.1245049](https://doi.org/10.1126/science.1245049)
[^BR1]: Allentoft M.E. et al., "Population genomics of Bronze Age Eurasia", *Nature* 522 (2015). DOI [10.1038/nature14507](https://doi.org/10.1038/nature14507)
[^BR2]: Kelley K. et al., "Seals and signs: tracing the origins of writing in ancient South-west Asia", *Antiquity* 99(403):64–82 (2025). DOI [10.15184/aqy.2024.165](https://doi.org/10.15184/aqy.2024.165) (relevant passages read through an extraction tool)
[^BR3]: Liu K. et al., "Radiocarbon dating of oracle bones of Late Shang period in ancient China", *Radiocarbon* 63(1):155–175 (2021, online 2020). DOI [10.1017/RDC.2020.90](https://doi.org/10.1017/RDC.2020.90)
[^BR4]: Stuart D. et al., "An early Maya calendar record from San Bartolo, Guatemala", *Science Advances* 8(15): eabl9290 (2022). DOI [10.1126/sciadv.abl9290](https://doi.org/10.1126/sciadv.abl9290) (relevant passages of the full text read)
[^BR5]: Aldenderfer M. et al., "Four-thousand-year-old gold artifacts from the Lake Titicaca basin, southern Peru", *PNAS* 105(13):5002–5005 (2008). DOI [10.1073/pnas.0710937105](https://doi.org/10.1073/pnas.0710937105)
[^BR6]: Higham C.F.W. et al., "A new chronology for the Bronze Age of northeastern Thailand and its implications for Southeast Asian prehistory", *PLoS ONE* 10(9): e0137542 (2015). DOI [10.1371/journal.pone.0137542](https://doi.org/10.1371/journal.pone.0137542)
[^BR7]: Scott A. et al., "Exotic foods reveal contact between South Asia and the Near East during the second millennium BCE", *PNAS* 118(2): e2014956117 (2021). DOI [10.1073/pnas.2014956117](https://doi.org/10.1073/pnas.2014956117) (relevant passages read through an extraction tool)
[^BR8]: Baten J. et al., "Stature reveals changing patterns of the biological standard of living in Europe and Asia over the past 7,000 y", *PNAS* 123(47): e2606828123 (2026). DOI [10.1073/pnas.2606828123](https://doi.org/10.1073/pnas.2606828123) (abstract only)
[^BR9]: Stock J.T. et al., "Long-term trends in human body size track regional variation in subsistence transitions and growth acceleration linked to dairying", *PNAS* 120(4): e2209482119 (2023). DOI [10.1073/pnas.2209482119](https://doi.org/10.1073/pnas.2209482119) (relevant passages read through an extraction tool)
[^OA1]: Hallett E.Y. et al., "Major expansion in the human niche preceded out of Africa dispersal", *Nature* 644:115–121 (2025). DOI [10.1038/s41586-025-09154-0](https://doi.org/10.1038/s41586-025-09154-0)
[^OA2]: Martinón-Torres M. et al., "Earliest known human burial in Africa", *Nature* 593:95–100 (2021). DOI [10.1038/s41586-021-03457-8](https://doi.org/10.1038/s41586-021-03457-8)
[^OA3]: Groucutt H.S. et al., "*Homo sapiens* in Arabia by 85,000 years ago", *Nature Ecology & Evolution* 2:800–809 (2018). DOI [10.1038/s41559-018-0518-2](https://doi.org/10.1038/s41559-018-0518-2) (abstract read)
[^OA4]: Freidline S.E. et al., "Early presence of *Homo sapiens* in Southeast Asia by 86–68 kyr at Tam Pà Ling, Northern Laos", *Nature Communications* 14:3193 (2023). DOI [10.1038/s41467-023-38715-y](https://doi.org/10.1038/s41467-023-38715-y)
[^OA5]: Westaway K.E. et al., "An early modern human presence in Sumatra 73,000–63,000 years ago", *Nature* 548:322–325 (2017). DOI [10.1038/nature23452](https://doi.org/10.1038/nature23452) (relevant passages read through an extraction tool)
[^OA6]: Hershkovitz I. et al., "Levantine cranium from Manot Cave (Israel) foreshadows the first European modern humans", *Nature* 520:216–219 (2015). DOI [10.1038/nature14134](https://doi.org/10.1038/nature14134) (abstract and figure captions read; its dating is discussed in RP8 and RP9, read in the full text)
[^OA7]: Villa P. et al., "Border Cave and the beginning of the Later Stone Age in South Africa", *Proceedings of the National Academy of Sciences* 109:13208–13213 (2012). DOI [10.1073/pnas.1202629109](https://doi.org/10.1073/pnas.1202629109)
[^OA8]: Scerri E.M.L. et al., "Continuity of the Middle Stone Age into the Holocene", *Scientific Reports* 11:70 (2021). DOI [10.1038/s41598-020-79418-4](https://doi.org/10.1038/s41598-020-79418-4)
[^OA9]: Cameron M.E., Pfeiffer S. & Stock J., "Small body size phenotypes among Middle and Later Stone Age Southern Africans", *Journal of Human Evolution* 152:102943 (2021). DOI [10.1016/j.jhevol.2020.102943](https://doi.org/10.1016/j.jhevol.2020.102943) (abstract read)
[^OA10]: Sümer A.P. et al., "Earliest modern human genomes constrain timing of Neanderthal admixture", *Nature* 638:711–717 (2025). DOI [10.1038/s41586-024-08420-x](https://doi.org/10.1038/s41586-024-08420-x)
[^OA11]: Clarkson C. et al., "Human occupation of northern Australia by 65,000 years ago", *Nature* 547:306–310 (2017). DOI [10.1038/nature22968](https://doi.org/10.1038/nature22968) (cited from the chronology file)
[^OA12]: O’Connell J.F. et al., "When did *Homo sapiens* first reach Southeast Asia and Sahul?", *Proceedings of the National Academy of Sciences* 115:8482–8490 (2018). DOI [10.1073/pnas.1808385115](https://doi.org/10.1073/pnas.1808385115)
[^MT1]: Guran S.H. et al., "Reconstructing contact and a potential interbreeding geographical zone between Neanderthals and anatomically modern humans", *Scientific Reports* 14:20475 (2024). DOI [10.1038/s41598-024-70206-y](https://doi.org/10.1038/s41598-024-70206-y) (consulted with an extraction tool)
[^MV1]: Ferring R., Oms O., Agustí J. et al., "Earliest human occupations at Dmanisi (Georgian Caucasus) dated to 1.85–1.78 Ma", *Proceedings of the National Academy of Sciences* 108:10432–10436 (2011). DOI [10.1073/pnas.1106638108](https://doi.org/10.1073/pnas.1106638108)
[^MV2]: Husson L. et al., "Javanese *Homo erectus* on the move in SE Asia circa 1.8 Ma", *Scientific Reports* 12:19012 (2022). DOI [10.1038/s41598-022-23206-9](https://doi.org/10.1038/s41598-022-23206-9)
[^MV3]: Matsu’ura S. et al., "Age control of the first appearance datum for Javanese *Homo erectus* in the Sangiran area", *Science* 367:210–214 (2020). DOI [10.1126/science.aau8556](https://doi.org/10.1126/science.aau8556)
[^MV4]: Timmermann A. et al., "Climate effects on archaic human habitats and species successions", *Nature* 604:495–501 (2022). DOI [10.1038/s41586-022-04600-9](https://doi.org/10.1038/s41586-022-04600-9)
[^MV5]: Kolobova K.A. et al., "Archaeological evidence for two separate dispersals of Neanderthals into southern Siberia", *Proceedings of the National Academy of Sciences* 117:2879–2885 (2020). DOI [10.1073/pnas.1918047117](https://doi.org/10.1073/pnas.1918047117)
[^MV6]: Groucutt H.S. et al., "Multiple hominin dispersals into Southwest Asia over the past 400,000 years", *Nature* 597:376–380 (2021). DOI [10.1038/s41586-021-03863-y](https://doi.org/10.1038/s41586-021-03863-y)
[^MV7]: Vallini L. et al., "The Persian plateau served as hub for *Homo sapiens* after the main out of Africa dispersal", *Nature Communications* 15 (2024). DOI [10.1038/s41467-024-46161-7](https://doi.org/10.1038/s41467-024-46161-7)
[^MV8]: Gandini F. et al., "Genomic evidence supports the “long chronology” for the peopling of Sahul", *Science Advances* 11(48) (2025). DOI [10.1126/sciadv.ady9493](https://doi.org/10.1126/sciadv.ady9493)
[^MV9]: Vallini L. et al., "Genetics and Material Culture Support Repeated Expansions into Paleolithic Eurasia from a Population Hub Out of Africa", *Genome Biology and Evolution* 14(4):evac045 (2022). DOI [10.1093/gbe/evac045](https://doi.org/10.1093/gbe/evac045)
[^MV10]: Raghavan M. et al., "Genomic evidence for the Pleistocene and recent population history of Native Americans", *Science* 349 (2015). DOI [10.1126/science.aab3884](https://doi.org/10.1126/science.aab3884)
[^MV11]: Springer K.B. et al., "Humans experienced abrupt environmental changes at White Sands during the Last Glacial Maximum", *Science Advances* (2026). DOI [10.1126/sciadv.aeh0707](https://doi.org/10.1126/sciadv.aeh0707)
[^MV12]: Hofmanová Z. et al., "Early farmers from across Europe directly descended from Neolithic Aegeans", *Proceedings of the National Academy of Sciences* 113:6886–6891 (2016). DOI [10.1073/pnas.1523951113](https://doi.org/10.1073/pnas.1523951113)
[^MV13]: Haak W. et al., "Massive migration from the steppe was a source for Indo-European languages in Europe", *Nature* 522:207–211 (2015). DOI [10.1038/nature14317](https://doi.org/10.1038/nature14317)
[^MV14]: Mafessoni F. et al., "A high-coverage Neandertal genome from Chagyrskaya Cave", *Proceedings of the National Academy of Sciences* 117:15132–15136 (2020). DOI [10.1073/pnas.2004944117](https://doi.org/10.1073/pnas.2004944117)
[^AM1]: Carratto T.M.T. et al., "Insights on hair, skin and eye color of ancient and contemporary Native Americans", *Forensic Science International: Genetics* 48:102335 (2020). DOI [10.1016/j.fsigen.2020.102335](https://doi.org/10.1016/j.fsigen.2020.102335) (abstract read)
[^AM2]: Chatters J.C. et al., "Late Pleistocene human skeleton and mtDNA link Paleoamericans and modern Native Americans", *Science* 344:750–754 (2014). DOI [10.1126/science.1252619](https://doi.org/10.1126/science.1252619)
[^AM3]: Castro e Silva M.A. et al., "The evolutionary history and unique genetic diversity of Indigenous Americans", *Nature* 653:134–145 (2026). DOI [10.1038/s41586-026-10406-w](https://doi.org/10.1038/s41586-026-10406-w) (excerpts of the abstract read)
[^AM4]: Waters M.R. et al., "The age of Clovis: 13,050 to 12,750 cal yr B.P.", *Science Advances* 6:eaaz0455 (2020). DOI [10.1126/sciadv.aaz0455](https://doi.org/10.1126/sciadv.aaz0455) (abstract read)
[^AM5]: Oviatt C.G. et al., "A critical assessment of claims that human footprints in the Lake Otero basin, New Mexico date to the Last Glacial Maximum", *Quaternary Research* 111:138–147 (2022). DOI [10.1017/qua.2022.38](https://doi.org/10.1017/qua.2022.38) (record only)
[^AM6]: Surovell T.A. et al., "A mid-Holocene age for Monte Verde challenges the timeline of human colonization of South America", *Science* 391:1283 (2026). DOI [10.1126/science.adw9217](https://doi.org/10.1126/science.adw9217) (cited from the chronology file)
[^AM7]: Dillehay T.D. et al., "Archaeological and Geological Evidence at Monte Verde II, Chile, Supports a Human Occupation at ∼14,500 Years Ago", *PaleoAmerica* 12:132–143 (2026). DOI [10.1080/20555563.2026.2699017](https://doi.org/10.1080/20555563.2026.2699017)
[^AM8]: Dillehay T.D. et al., "Simple technologies and diverse food strategies of the Late Pleistocene and Early Holocene at Huaca Prieta, Coastal Peru", *Science Advances* 3:e1602778 (2017). DOI [10.1126/sciadv.1602778](https://doi.org/10.1126/sciadv.1602778) (abstract read)
[^AM9]: Ardelean C.F. et al., "Evidence of human occupation in Mexico around the Last Glacial Maximum", *Nature* 584:87–92 (2020). DOI [10.1038/s41586-020-2509-0](https://doi.org/10.1038/s41586-020-2509-0) (abstract read)
[^AM10]: Pansani T.R. et al., "Evidence of artefacts made of giant sloth bones in central Brazil around the last glacial maximum", *Proceedings of the Royal Society B* 290 (2023). DOI [10.1098/rspb.2023.0316](https://doi.org/10.1098/rspb.2023.0316) (abstract read)
[^AM11]: McLaren D. et al., "Terminal Pleistocene epoch human footprints from the Pacific coast of Canada", *PLOS ONE* 13:e0193522 (2018). DOI [10.1371/journal.pone.0193522](https://doi.org/10.1371/journal.pone.0193522)
[^AM12]: Becerra-Valdivia L. et al., "Reassessing the chronology of the archaeological site of Anzick", *Proceedings of the National Academy of Sciences* 115:7000–7003 (2018). DOI [10.1073/pnas.1803624115](https://doi.org/10.1073/pnas.1803624115)
[^MV15]: Rowe A.G. et al., "A female woolly mammoth's lifetime movements end in an ancient Alaskan hunter-gatherer camp", *Science Advances* 10 (2024). DOI [10.1126/sciadv.adk0818](https://doi.org/10.1126/sciadv.adk0818)
[^MV16]: Davis L.G. et al., "Dating of a large tool assemblage at the Cooper’s Ferry site (Idaho, USA) to ~15,785 cal yr B.P. extends the age of stemmed points in the Americas", *Science Advances* 8:eade1248 (2022). DOI [10.1126/sciadv.ade1248](https://doi.org/10.1126/sciadv.ade1248)
[^MV17]: Braje T.J. et al., "Fladmark + 40: What Have We Learned about a Potential Pacific Coast Peopling of the Americas?", *American Antiquity* 85:1–21 (2020). DOI [10.1017/aaq.2019.80](https://doi.org/10.1017/aaq.2019.80)
[^MV18]: Potter B.A. et al., "Current evidence allows multiple models for the peopling of the Americas", *Science Advances* 4:eaat5473 (2018). DOI [10.1126/sciadv.aat5473](https://doi.org/10.1126/sciadv.aat5473)
[^MV19]: Clark J. et al., "The age of the opening of the Ice-Free Corridor and implications for the peopling of the Americas", *Proceedings of the National Academy of Sciences* 119:e2118558119 (2022). DOI [10.1073/pnas.2118558119](https://doi.org/10.1073/pnas.2118558119) (abstract and a university summary read)
[^MV20]: Prates L. et al., "Rapid radiation of humans in South America after the last glacial maximum: A radiocarbon-based study", *PLOS ONE* 15:e0236023 (2020). DOI [10.1371/journal.pone.0236023](https://doi.org/10.1371/journal.pone.0236023)
[^MV21]: Moreno-Mayar J.V. et al., "Early human dispersals within the Americas", *Science* 362:eaav2621 (2018). DOI [10.1126/science.aav2621](https://doi.org/10.1126/science.aav2621)
[^MV22]: Posth C. et al., "Reconstructing the Deep Population History of Central and South America", *Cell* 175 (2018). DOI [10.1016/j.cell.2018.10.027](https://doi.org/10.1016/j.cell.2018.10.027)
[^MV23]: Metcalf J.L. et al., "Synergistic roles of climate warming and human occupation in Patagonian megafaunal extinctions during the Last Deglaciation", *Science Advances* (2016). DOI [10.1126/sciadv.1501682](https://doi.org/10.1126/sciadv.1501682)
[^MV24]: McCulloch R.D. et al., "The nature and timing of landscape change at Cerro Benítez, Última Esperanza, southern Patagonia (52°S)", *Quaternary International* 601:116–129 (2021). DOI [10.1016/j.quaint.2021.07.018](https://doi.org/10.1016/j.quaint.2021.07.018)
[^MV25]: Flegontov P. et al., "Palaeo-Eskimo genetic ancestry and the peopling of Chukotka and North America", *Nature* 570:236–240 (2019). DOI [10.1038/s41586-019-1251-y](https://doi.org/10.1038/s41586-019-1251-y) (abstract read)
[^MV26]: Raghavan M. et al., "The genetic prehistory of the New World Arctic", *Science* 345 (2014). DOI [10.1126/science.1255832](https://doi.org/10.1126/science.1255832) (abstract read)
[^MV27]: Fernandes D.M. et al., "A genetic history of the pre-contact Caribbean", *Nature* 590:103–110 (2021). DOI [10.1038/s41586-020-03053-2](https://doi.org/10.1038/s41586-020-03053-2)
[^MV28]: Vicente M. et al., "Male-biased migration from East Africa introduced pastoralism into southern Africa", *BMC Biology* 19:259 (2021). DOI [10.1186/s12915-021-01193-z](https://doi.org/10.1186/s12915-021-01193-z) (relevant passages read through an extraction tool)
[^MV29]: Sadr K., "Livestock First Reached Southern Africa in Two Separate Events", *PLOS ONE* 10:e0134215 (2015). DOI [10.1371/journal.pone.0134215](https://doi.org/10.1371/journal.pone.0134215) (relevant passages read through an extraction tool)
[^MV30]: Liu L. et al., "Archaeological evidence for initial migration of Neolithic Proto Sino-Tibetan speakers from Yellow River valley to Tibetan Plateau", *PNAS* 119 (2022). DOI [10.1073/pnas.2212006119](https://doi.org/10.1073/pnas.2212006119) (relevant passages read through an extraction tool)
[^MV31]: Wang K. et al., "Middle Holocene Siberian genomes reveal highly connected gene pools throughout North Asia", *Current Biology* 33:423–433 (2023). DOI [10.1016/j.cub.2022.11.062](https://doi.org/10.1016/j.cub.2022.11.062) (relevant passages read through an extraction tool)
[^MV32]: Zeng T.C. et al., "Ancient DNA reveals the prehistory of the Uralic and Yeniseian peoples", *Nature* 644 (2025). DOI [10.1038/s41586-025-09189-3](https://doi.org/10.1038/s41586-025-09189-3) (relevant passages read through an extraction tool)
[^MV33]: Narasimhan V.M. et al., "The formation of human populations in South and Central Asia", *Science* 365 (2019). DOI [10.1126/science.aat7487](https://doi.org/10.1126/science.aat7487) (relevant passages read through an extraction tool)
[^MV34]: Kim J. et al., "Genetic analysis of a Yayoi individual from the Doigahama site provides insights into the origins of immigrants to the Japanese Archipelago", *Journal of Human Genetics* (2025). DOI [10.1038/s10038-024-01295-w](https://doi.org/10.1038/s10038-024-01295-w) (relevant passages read through an extraction tool)
[^MV35]: Cooke N.P. et al., "Ancient genomics reveals tripartite origins of Japanese populations", *Science Advances* 7 (2021). DOI [10.1126/sciadv.abh2419](https://doi.org/10.1126/sciadv.abh2419) (relevant passages read through an extraction tool)
[^MV36]: Lipson M. et al., "Ancient genomes document multiple waves of migration in Southeast Asian prehistory", *Science* 361 (2018). DOI [10.1126/science.aat3188](https://doi.org/10.1126/science.aat3188) (relevant passages read through an extraction tool)
[^MV37]: Pugach I. et al., "Ancient DNA from Guam and the peopling of the Pacific", *PNAS* 118 (2021). DOI [10.1073/pnas.2022112118](https://doi.org/10.1073/pnas.2022112118) (relevant passages read through an extraction tool)
[^MV38]: Skoglund P. et al., "Genomic insights into the peopling of the Southwest Pacific", *Nature* 538 (2016). DOI [10.1038/nature19844](https://doi.org/10.1038/nature19844) (relevant passages read through an extraction tool)
[^MV39]: Lipson M. et al., "Population Turnover in Remote Oceania Shortly after Initial Settlement", *Current Biology* 28 (2018). DOI [10.1016/j.cub.2018.02.051](https://doi.org/10.1016/j.cub.2018.02.051) (relevant passages read through an extraction tool)
[^MV40]: Mellars P. et al., "Genetic and archaeological perspectives on the initial modern human colonization of southern Asia", *PNAS* 110 (2013). DOI [10.1073/pnas.1306043110](https://doi.org/10.1073/pnas.1306043110) (relevant passages read through an extraction tool)
[^MV41]: Tätte K. et al., "The genetic legacy of continental scale admixture in Indian Austroasiatic speakers", *Scientific Reports* 9 (2019). DOI [10.1038/s41598-019-40399-8](https://doi.org/10.1038/s41598-019-40399-8) (relevant passages read through an extraction tool)
[^MV42]: Tagore D. et al., "Insights into the demographic history of Asia from common ancestry and admixture in the genomic landscape of present-day Austroasiatic speakers", *BMC Biology* 19 (2021). DOI [10.1186/s12915-021-00981-x](https://doi.org/10.1186/s12915-021-00981-x) (relevant passages read through an extraction tool)
[^MV43]: Shi H. et al., "Y chromosome evidence of earliest modern human settlement in East Asia and multiple origins of Tibetan and Japanese populations", *BMC Biology* 6 (2008). DOI [10.1186/1741-7007-6-45](https://doi.org/10.1186/1741-7007-6-45) (relevant passages read through an extraction tool)
[^MV44]: Gakuhari T. et al., "Ancient Jomon genome sequence analysis sheds light on migration patterns of early East Asian populations", *Communications Biology* 3 (2020). DOI [10.1038/s42003-020-01162-2](https://doi.org/10.1038/s42003-020-01162-2) (relevant passages read through an extraction tool)
[^MV45]: Zwyns N. et al., "The Initial Upper Paleolithic from Tolbor-16, Mongolia: Characteristics of the Lithic Assemblage and Their Evolutionary Implications", *Journal of Paleolithic Archaeology* 7 (2024). DOI [10.1007/s41982-024-00182-2](https://doi.org/10.1007/s41982-024-00182-2) (relevant passages read through an extraction tool)
[^MV46]: Totsuka S. et al., "Population expansion of early Upper Palaeolithic hunter-gatherers triggered cultural complexity on Paleo-Honshu Island, Japan", *Nature Communications* (2026). DOI [10.1038/s41467-026-73880-w](https://doi.org/10.1038/s41467-026-73880-w) (relevant passages read through an extraction tool)
[^MV47]: Nakazawa Y., "On the Pleistocene Population History in the Japanese Archipelago", *Current Anthropology* 58 (2017). DOI [10.1086/694447](https://doi.org/10.1086/694447) (relevant passages read through an extraction tool)
[^MV48]: Hung H.-c. et al., "Preceramic riverside hunter-gatherers and the arrival of Neolithic farmers in northern Luzon", *Antiquity* 96:848–867 (2022). DOI [10.15184/aqy.2022.65](https://doi.org/10.15184/aqy.2022.65) (relevant passages read through an extraction tool)
[^MV49]: Larena M. et al., "Multiple migrations to the Philippines during the last 50,000 years", *PNAS* 118 (2021). DOI [10.1073/pnas.2026132118](https://doi.org/10.1073/pnas.2026132118) (relevant passages read through an extraction tool)
[^AF1]: Jakobsson M. et al., "Homo sapiens-specific evolution unveiled by ancient southern African genomes", *Nature* 650:156–163 (2025). DOI [10.1038/s41586-025-09811-4](https://doi.org/10.1038/s41586-025-09811-4) (read through an extraction tool, not in full)
[^AF2]: Lipson M. et al., "Ancient DNA and deep population structure in sub-Saharan African foragers", *Nature* (2022). DOI [10.1038/s41586-022-04430-9](https://doi.org/10.1038/s41586-022-04430-9) (read through an extraction tool, not in full)
[^AF3]: Lipson M. et al., "Ancient West African foragers in the context of African population history", *Nature* (2020). DOI [10.1038/s41586-020-1929-1](https://doi.org/10.1038/s41586-020-1929-1) (relevant passages read through an extraction tool)
[^AF4]: van de Loosdrecht M. et al., "Pleistocene North African genomes link Near Eastern and sub-Saharan African human populations", *Science* 360:548 (2018). DOI [10.1126/science.aar8380](https://doi.org/10.1126/science.aar8380) (relevant passages read through an extraction tool)
[^AF5]: Miller J.M. & Wang Y.V., "Ostrich eggshell beads reveal 50,000-year-old social network in Africa", *Nature* 601 (2022). DOI [10.1038/s41586-021-04227-2](https://doi.org/10.1038/s41586-021-04227-2) (read through an extraction tool, not in full)
[^AF6]: d'Errico F. et al., "Early evidence of San material culture represented by organic artifacts from Border Cave, South Africa", *Proceedings of the National Academy of Sciences* 109:13214–13219 (2012). DOI [10.1073/pnas.1204213109](https://doi.org/10.1073/pnas.1204213109) (read through an extraction tool, not in full)
[^AF6b]: Pargeter J. et al., "Primordialism and the 'Pleistocene San' of southern Africa", *Antiquity* 90:1072–1079 (2016). DOI [10.15184/aqy.2016.100](https://doi.org/10.15184/aqy.2016.100) (accepted manuscript read through an extraction tool, not in full)
[^AF7]: Grine F.E. et al., "Late Pleistocene human skull from Hofmeyr, South Africa, and modern human origins", *Science* (2007). DOI [10.1126/science.1136294](https://doi.org/10.1126/science.1136294) (abstract, and supplementary material with the dating and the comparisons, read in full; main text not read)
[^AF8]: Sereno P.C. et al., "Lakeside cemeteries in the Sahara: 5000 years of Holocene population and environmental change", *PLoS ONE* (2008). DOI [10.1371/journal.pone.0002995](https://doi.org/10.1371/journal.pone.0002995) (read through an extraction tool, not in full)
[^AF9]: Prendergast M.E. et al., "Ancient DNA reveals a multistep spread of the first herders into sub-Saharan Africa", *Science* 365 (2019). DOI [10.1126/science.aaw6275](https://doi.org/10.1126/science.aaw6275) (read through an extraction tool, not in full)
[^AF10]: Fortes-Lima C.A. et al., "The genetic legacy of the expansion of Bantu-speaking peoples in Africa", *Nature* 625 (2024). DOI [10.1038/s41586-023-06770-6](https://doi.org/10.1038/s41586-023-06770-6) (read through an extraction tool, not in full)
[^AF11]: Lin M. et al., "Rapid evolution of a skin-lightening allele in southern African KhoeSan", *Proceedings of the National Academy of Sciences* 115:13324–13329 (2018). DOI [10.1073/pnas.1801948115](https://doi.org/10.1073/pnas.1801948115) (read through an extraction tool, not in full)
[^AF12]: Martin A.R. et al., "An unexpectedly complex architecture for skin pigmentation in Africans", *Cell* 171 (2017). DOI [10.1016/j.cell.2017.11.015](https://doi.org/10.1016/j.cell.2017.11.015) (read through an extraction tool, not in full)
[^AF13]: Dunne J. et al., "First dairying in green Saharan Africa in the fifth millennium BC", *Nature* 486:390–394 (2012). DOI [10.1038/nature11186](https://doi.org/10.1038/nature11186) (main text read)
[^AF14]: Barron A. et al., "Snapshots in time: MicroCT scanning of pottery sherds determines early domestication of sorghum (Sorghum bicolor) in East Africa", *Journal of Archaeological Science* 123:105259 (2020). DOI [10.1016/j.jas.2020.105259](https://doi.org/10.1016/j.jas.2020.105259) (accepted manuscript, read through an extraction tool, not in full)
[^AF15]: Winchell F. et al., "Evidence for sorghum domestication in fourth millennium BC eastern Sudan: spikelet morphology from ceramic impressions of the Butana Group", *Current Anthropology* 58(5):673–683 (2017). DOI [10.1086/693898](https://doi.org/10.1086/693898) (read through an extraction tool, not in full)
[^AF16]: Fuller D.Q. et al., "Transition from wild to domesticated pearl millet (Pennisetum glaucum) revealed in ceramic temper at three Middle Holocene sites in northern Mali", *African Archaeological Review* 38 (2021). DOI [10.1007/s10437-021-09428-8](https://doi.org/10.1007/s10437-021-09428-8) (read through an extraction tool, not in full)
[^AF17]: Simões L.G. et al., "Northwest African Neolithic initiated by migrants from Iberia and Levant", *Nature* 618 (2023). DOI [10.1038/s41586-023-06166-6](https://doi.org/10.1038/s41586-023-06166-6) (main text read)
[^AF18]: Quillen E.E. et al., "Shades of complexity: New perspectives on the evolution and genetic architecture of human skin", *American Journal of Physical Anthropology* (2018). DOI [10.1002/ajpa.23737](https://doi.org/10.1002/ajpa.23737) (main text read)
[^RP1]: Bosch M.D. et al., "New chronology for Ksâr ‘Akil (Lebanon) supports Levantine route of modern human dispersal into Europe", *PNAS* 112 (2015). DOI [10.1073/pnas.1501529112](https://doi.org/10.1073/pnas.1501529112) (relevant passages read through an extraction tool)
[^RP2]: Clarkson C. et al., "Human occupation of northern India spans the Toba super-eruption ~74,000 years ago", *Nature Communications* 11 (2020). DOI [10.1038/s41467-020-14668-4](https://doi.org/10.1038/s41467-020-14668-4) (relevant passages read through an extraction tool)
[^RP3]: Wedage O. et al., "Specialized rainforest hunting by *Homo sapiens* ~45,000 years ago", *Nature Communications* 10 (2019). DOI [10.1038/s41467-019-08623-1](https://doi.org/10.1038/s41467-019-08623-1) (relevant passages read through an extraction tool)
[^RP4]: Shunkov M. et al., "Ushbulak-1: new Initial Upper Palaeolithic evidence from Central Asia", *Antiquity* 91(360):e1 (2017). DOI [10.15184/aqy.2017.208](https://doi.org/10.15184/aqy.2017.208) (short field report, read through an extraction tool)
[^RP5]: Shnaider S.V. et al., "New investigations of the Epipalaeolithic in western Central Asia: Obishir-5", *Antiquity* 91(360) (2017). DOI [10.15184/aqy.2017.213](https://doi.org/10.15184/aqy.2017.213) (short field report, read through an extraction tool)
[^RP6]: Zwyns N. et al., "The Northern Route for Human dispersal in Central and Northeast Asia: New evidence from the site of Tolbor-16, Mongolia", *Scientific Reports* 9 (2019). DOI [10.1038/s41598-019-47972-1](https://doi.org/10.1038/s41598-019-47972-1) (relevant passages read through an extraction tool)
[^SK1]: Crawford N.G. et al., "Loci associated with skin pigmentation identified in African populations", *Science* 358: eaan8433 (2017). DOI [10.1126/science.aan8433](https://doi.org/10.1126/science.aan8433) (relevant passages read through an extraction tool)
[^SK2]: Yang Z. et al., "A Genetic Mechanism for Convergent Skin Lightening during Recent Human Evolution", *Molecular Biology and Evolution* 33(5): 1177–1187 (2016). DOI [10.1093/molbev/msw003](https://doi.org/10.1093/molbev/msw003) (relevant passages read through an extraction tool)
[^SK3]: Norton H.L. et al., "Genetic Evidence for the Convergent Evolution of Light Skin in Europeans and East Asians", *Molecular Biology and Evolution* 24(3): 710–722 (2007). DOI [10.1093/molbev/msl203](https://doi.org/10.1093/molbev/msl203) (relevant passages read through an extraction tool)
[^RP7]: Shang H. et al., "An early modern human from Tianyuan Cave, Zhoukoudian, China", *PNAS* 104 (2007). DOI [10.1073/pnas.0702169104](https://doi.org/10.1073/pnas.0702169104) (relevant passages read through an extraction tool)
[^RP8]: Groucutt H.S. et al., "Rethinking the dispersal of *Homo sapiens* out of Africa", *Evolutionary Anthropology* 24:149–164 (2015). DOI [10.1002/evan.21455](https://doi.org/10.1002/evan.21455) (accepted manuscript, relevant passages read through an extraction tool)
[^RP9]: Alex B. et al., "Radiocarbon chronology of Manot Cave, Israel and Upper Paleolithic dispersals", *Science Advances* 3:e1701450 (2017). DOI [10.1126/sciadv.1701450](https://doi.org/10.1126/sciadv.1701450) (relevant passages read through an extraction tool)
[^PE1]: Gaunitz C. et al., "Ancient genomes revisit the ancestry of domestic and Przewalski's horses", *Science* 360:111–114 (2018). DOI [10.1126/science.aao3297](https://doi.org/10.1126/science.aao3297)
[^PE2]: Taylor W.T.T. & Barrón-Ortiz C.I., "Rethinking the evidence for early horse domestication at Botai", *Scientific Reports* 11:7440 (2021). DOI [10.1038/s41598-021-86832-9](https://doi.org/10.1038/s41598-021-86832-9)
[^PE3]: Losey R.J. et al., "Burying dogs in ancient Cis-Baikal, Siberia: temporal trends and relationships with human diet and subsistence practices", *PLoS ONE* 8(5):e63740 (2013). DOI [10.1371/journal.pone.0063740](https://doi.org/10.1371/journal.pone.0063740)
[^PE4]: Mutin B. et al., "New radiocarbon dates of human tooth enamel reveal a late appearance of farming life in the Indus Valley", *Scientific Reports* 15:11345 (2025). DOI [10.1038/s41598-025-92621-5](https://doi.org/10.1038/s41598-025-92621-5)
[^PE5]: Stevens C.J. et al., "Millets, dogs, pigs and permanent settlement: productivity transitions in Neolithic northern China", *Evolutionary Human Sciences* (2024). DOI [10.1017/ehs.2024.31](https://doi.org/10.1017/ehs.2024.31)
[^PE6]: Zuo X. et al., "Dating rice remains through phytolith carbon-14 study reveals domestication at the beginning of the Holocene", *PNAS* 114(25):6486–6491 (2017). DOI [10.1073/pnas.1704304114](https://doi.org/10.1073/pnas.1704304114)
[^PE7]: Roberts P. et al., "Isotopic evidence for initial coastal colonization and subsequent diversification in the human occupation of Wallacea", *Nature Communications* 11:2068 (2020). DOI [10.1038/s41467-020-15969-4](https://doi.org/10.1038/s41467-020-15969-4)
[^PE8]: Denham T. et al., "Clarifying ambiguity: a reassessment of the multi-disciplinary evidence for a 10,000 year-old palaeosurface at Kuk Swamp, highlands of Papua New Guinea", *Frontiers in Environmental Archaeology* 5:1818722 (2026). DOI [10.3389/fearc.2026.1818722](https://doi.org/10.3389/fearc.2026.1818722)
[^PE9]: Shaw B. et al., "Emergence of a Neolithic in highland New Guinea by 5000 to 4000 years ago", *Science Advances* 6(13):eaay4573 (2020). DOI [10.1126/sciadv.aay4573](https://doi.org/10.1126/sciadv.aay4573)
[^PE10]: Lombardo U. et al., "Early Holocene crop cultivation and landscape modification in Amazonia", *Nature* 581 (2020). DOI [10.1038/s41586-020-2162-7](https://doi.org/10.1038/s41586-020-2162-7)
[^PE11]: Piperno D.R. et al., "Starch grain and phytolith evidence for early ninth millennium B.P. maize from the Central Balsas River Valley, Mexico", *PNAS* 106(13):5019–5024 (2009). DOI [10.1073/pnas.0812525106](https://doi.org/10.1073/pnas.0812525106)
[^PE12]: Hildebrand E.A. et al., "A monumental cemetery built by eastern Africa's first herders near Lake Turkana, Kenya", *PNAS* 115(36):8942–8947 (2018). DOI [10.1073/pnas.1721975115](https://doi.org/10.1073/pnas.1721975115)
[^PE13]: Hammer E. & Di Michele A., "The suburbs of the early Mesopotamian city of Ur (Tell al-Muqayyar, Iraq)", *American Journal of Archaeology* 127(4):449–479 (2023). DOI [10.1086/725907](https://doi.org/10.1086/725907)
[^PE14]: Spengler R. et al., "Early agriculture and crop transmission among Bronze Age mobile pastoralists of Central Eurasia", *Proceedings of the Royal Society B* 281 (2014). DOI [10.1098/rspb.2013.3382](https://doi.org/10.1098/rspb.2013.3382)
[^PE15]: Green A.S., "Killing the Priest-King: addressing egalitarianism in the Indus civilization", *Journal of Archaeological Research* 29(2):153–202 (2021). DOI [10.1007/s10814-020-09147-9](https://doi.org/10.1007/s10814-020-09147-9)
[^PE16]: Liu B. et al., "Earliest hydraulic enterprise in China, 5,100 years ago", *PNAS* 114(52):13637–13642 (2017). DOI [10.1073/pnas.1710516114](https://doi.org/10.1073/pnas.1710516114)
[^PE17]: Lipson M. et al., "Ancient genomes document multiple waves of migration in Southeast Asian prehistory", *Science* 361:92 (2018). DOI [10.1126/science.aat3188](https://doi.org/10.1126/science.aat3188)
[^PE18]: Kinaston R. et al., "Lapita diet in Remote Oceania: new stable isotope evidence from the 3000-year-old Teouma site, Efate Island, Vanuatu", *PLoS ONE* 9(3):e90376 (2014). DOI [10.1371/journal.pone.0090376](https://doi.org/10.1371/journal.pone.0090376)
[^PE19]: Haas J. et al., "Evidence for maize (*Zea mays*) in the Late Archaic (3000–1800 B.C.) in the Norte Chico region of Peru", *PNAS* 110(13):4945–4949 (2013). DOI [10.1073/pnas.1219425110](https://doi.org/10.1073/pnas.1219425110)
[^EA1]: Lucquin A. et al., "The impact of environmental change on the use of early pottery by East Asian hunter-gatherers", *PNAS* 115 (2018). DOI [10.1073/pnas.1803782115](https://doi.org/10.1073/pnas.1803782115) (relevant passages read through an extraction tool)
[^EA2]: Hudson M.J. & Robbeets M., "Archaeolinguistic evidence for the farming/language dispersal of Koreanic", *Evolutionary Human Sciences* 2:e52 (2020). DOI [10.1017/ehs.2020.49](https://doi.org/10.1017/ehs.2020.49) (relevant passages read, not in full)
[^EA3]: Wilkin S. et al., "Dairy pastoralism sustained eastern Eurasian steppe populations for 5,000 years", *Nature Ecology & Evolution* 4 (2020). DOI [10.1038/s41559-020-1120-y](https://doi.org/10.1038/s41559-020-1120-y) (relevant passages of the author manuscript read, not in full)
[^EA4]: Fung et al., *Journal of World Prehistory* 38 (2025). DOI [10.1007/s10963-025-09195-3](https://doi.org/10.1007/s10963-025-09195-3) (cited from the chronology file)
[^FB1]: Bleasdale et al., "Ancient proteins provide evidence of dairy consumption in eastern Africa", *Nature Communications* (2021). DOI [10.1038/s41467-020-20682-3](https://doi.org/10.1038/s41467-020-20682-3) (relevant passages read, not in full)
[^FB2]: Jeong et al., "Bronze Age population dynamics and the rise of dairy pastoralism on the eastern Eurasian steppe", *PNAS* (2018). DOI [10.1073/pnas.1813608115](https://doi.org/10.1073/pnas.1813608115) (relevant passages read, not in full)
[^FB3]: Zhang et al., "The genomic origins of the Bronze Age Tarim Basin mummies", *Nature* (2021). DOI [10.1038/s41586-021-04052-7](https://doi.org/10.1038/s41586-021-04052-7) (relevant passages read, not in full)
[^FB4]: Evershed et al., "Dairying, diseases and the evolution of lactase persistence in Europe", *Nature* (2022). DOI [10.1038/s41586-022-05010-7](https://doi.org/10.1038/s41586-022-05010-7) (relevant passages read, not in full; a correction exists and was not read)
[^FB5]: Kubicka et al., "Variation in cross-sectional indicator of femoral robusticity in Homo sapiens and Neandertals", *Scientific Reports* (2022). DOI [10.1038/s41598-022-08405-8](https://doi.org/10.1038/s41598-022-08405-8) (relevant passages read, not in full; a correction exists and was not read)
[^FB6]: von Cramon-Taubadel, "Global human mandibular variation reflects differences in agricultural and hunter-gatherer subsistence strategies", *PNAS* (2011). DOI [10.1073/pnas.1113050108](https://doi.org/10.1073/pnas.1113050108) (relevant passages read, not in full)
[^FB7]: Bolognini et al., "Recurrent evolution and selection shape structural diversity at the amylase locus", *Nature* (2024). DOI [10.1038/s41586-024-07911-1](https://doi.org/10.1038/s41586-024-07911-1) (relevant passages read, not in full)
[^FB8]: Mathieson et al., "FADS1 and the Timing of Human Adaptation to Agriculture", *Molecular Biology and Evolution* (2018). DOI [10.1093/molbev/msy180](https://doi.org/10.1093/molbev/msy180) (relevant passages read, not in full)
[^FB9]: Yilmaz et al., "Reconstruction of the human amylase locus reveals ancient duplications seeding modern-day variation", *Science* (2024). DOI [10.1126/science.adn0609](https://doi.org/10.1126/science.adn0609) (relevant passages read, not in full)
[^FB10]: Sikora et al., "The spatiotemporal distribution of human pathogens in ancient Eurasia", *Nature* (2025). DOI [10.1038/s41586-025-09192-8](https://doi.org/10.1038/s41586-025-09192-8) (relevant passages read, not in full)
[^FB11]: Elias et al., "The vitamin D hypothesis: Dead or alive?", *American Journal of Physical Anthropology* (2016). DOI [10.1002/ajpa.23078](https://doi.org/10.1002/ajpa.23078) (relevant passages read, not in full)
[^FB12]: Jablonski et al., "Human skin pigmentation as an adaptation to UV radiation", *PNAS* (2010). DOI [10.1073/pnas.0914628107](https://doi.org/10.1073/pnas.0914628107) (relevant passages read, not in full)
[^FB13]: Moubtahij et al., "Isotopic evidence of high reliance on plant food among Later Stone Age hunter-gatherers at Taforalt, Morocco", *Nature Ecology & Evolution* (2024). DOI [10.1038/s41559-024-02382-z](https://doi.org/10.1038/s41559-024-02382-z) (relevant passages read, not in full)
[^FB14]: Humphrey et al., "Earliest evidence for caries and exploitation of starchy plant foods in Pleistocene hunter-gatherers from Morocco", *PNAS* (2014). DOI [10.1073/pnas.1318176111](https://doi.org/10.1073/pnas.1318176111) (relevant passages read, not in full)
[^FB15]: Wang et al., "Ancient genomes reveal complex patterns of population movement, interaction, and replacement in sub-Saharan Africa", *Science Advances* (2020). DOI [10.1126/sciadv.aaz0183](https://doi.org/10.1126/sciadv.aaz0183) (relevant passages read, not in full)
[^FB16]: Sawchuk et al., "The bioarchaeology of mid-Holocene pastoralist cemeteries west of Lake Turkana, Kenya", *Archaeological and Anthropological Sciences* (2019). DOI [10.1007/s12520-019-00914-4](https://doi.org/10.1007/s12520-019-00914-4) (relevant passages read, not in full)
[^FB17]: Galland et al., "11,000 years of craniofacial and mandibular variation in Lower Nubia", *Scientific Reports* (2016). DOI [10.1038/srep31040](https://doi.org/10.1038/srep31040) (relevant passages read, not in full)
[^FB18]: Irish et al., "The transition from hunting–gathering to agriculture in Nubia: dental evidence for and against selection, population continuity and discontinuity", *Proceedings of the Royal Society B* (2021). DOI [10.1098/rspb.2021.0969](https://doi.org/10.1098/rspb.2021.0969) (relevant passages read, not in full)
[^FB19]: Weiss et al., "The broad spectrum revisited: Evidence from plant remains", *PNAS* (2004). DOI [10.1073/pnas.0402362101](https://doi.org/10.1073/pnas.0402362101) (relevant passages read, not in full)
[^FB20]: Lazaridis et al., "Genomic insights into the origin of farming in the ancient Near East", *Nature* (2016). DOI [10.1038/nature19310](https://doi.org/10.1038/nature19310) (relevant passages read, not in full)
[^FB21]: Feldman et al., "Late Pleistocene human genome suggests a local origin for the first farmers of central Anatolia", *Nature Communications* (2019). DOI [10.1038/s41467-019-09209-7](https://doi.org/10.1038/s41467-019-09209-7) (relevant passages read, not in full)
[^FB22]: Ruff et al., "Gradual decline in mobility with the adoption of food production in Europe", *PNAS* (2015). DOI [10.1073/pnas.1502932112](https://doi.org/10.1073/pnas.1502932112) (relevant passages read, not in full)
[^FB23]: Macintosh et al., "Prehistoric women’s manual labor exceeded that of athletes through the first 5500 years of farming in Central Europe", *Science Advances* (2017). DOI [10.1126/sciadv.aao3893](https://doi.org/10.1126/sciadv.aao3893) (relevant passages read, not in full)
[^FB24]: Olalde et al., "Lasting Lower Rhine–Meuse forager ancestry shaped Bell Beaker expansion", *Nature* (2026). DOI [10.1038/s41586-026-10111-8](https://doi.org/10.1038/s41586-026-10111-8) (relevant passages read, not in full)
[^FB25]: Perrin et al., "Potential interactions between Mesolithic hunter-gatherers and Neolithic farmers in the Western Mediterranean: The geochronological data revisited", *PLoS ONE* (2021). DOI [10.1371/journal.pone.0246964](https://doi.org/10.1371/journal.pone.0246964) (relevant passages read, not in full)
[^FB26]: Hermes et al., "Early integration of pastoralism and millet cultivation in Bronze Age Eurasia", *Proceedings of the Royal Society B* (2019). DOI [10.1098/rspb.2019.1273](https://doi.org/10.1098/rspb.2019.1273) (relevant passages read, not in full)
[^FB27]: Taylor et al., "Evidence for early dispersal of domestic sheep into Central Asia", *Nature Human Behaviour* (2021). DOI [10.1038/s41562-021-01083-y](https://doi.org/10.1038/s41562-021-01083-y) (abstract read)
[^FB28]: Jeong et al., "A Dynamic 6,000-Year Genetic History of Eurasia’s Eastern Steppe", *Cell* (2020). DOI [10.1016/j.cell.2020.10.015](https://doi.org/10.1016/j.cell.2020.10.015) (relevant passages read, not in full)
[^FB29]: Kılınç et al., "Human population dynamics and Yersinia pestis in ancient northeast Asia", *Science Advances* (2021). DOI [10.1126/sciadv.abc4587](https://doi.org/10.1126/sciadv.abc4587) (relevant passages read, not in full)
[^FB30]: Macleod et al., "Lethal plague outbreaks in Lake Baikal hunter-gatherers 5,500 years ago", *Nature* (2026). DOI [10.1038/s41586-026-10540-5](https://doi.org/10.1038/s41586-026-10540-5) (relevant passages read, not in full)
[^FB31]: Robbins Schug et al., "Infection, Disease, and Biosocial Processes at the End of the Indus Civilization", *PLoS ONE* (2013). DOI [10.1371/journal.pone.0084814](https://doi.org/10.1371/journal.pone.0084814) (relevant passages read, not in full)
[^FB32]: Dong et al., "Shifting diets and the rise of male-biased inequality on the Central Plains of China during Eastern Zhou", *PNAS* (2017). DOI [10.1073/pnas.1611742114](https://doi.org/10.1073/pnas.1611742114) (relevant passages read, not in full)
[^FB33]: Cheung et al., "Stable isotope and dental caries data reveal abrupt changes in subsistence economy in ancient China in response to global climate change", *PLoS ONE* (2019). DOI [10.1371/journal.pone.0218943](https://doi.org/10.1371/journal.pone.0218943) (relevant passages read, not in full)
[^FB34]: Tang et al., "Paleoproteomic evidence reveals dairying supported prehistoric occupation of the highland Tibetan Plateau", *Science Advances* (2023). DOI [10.1126/sciadv.adf0345](https://doi.org/10.1126/sciadv.adf0345) (relevant passages read, not in full)
[^FB35]: Vlok et al., "Forager and farmer evolutionary adaptations to malaria evidenced by 7000 years of thalassemia in Southeast Asia", *Scientific Reports* (2021). DOI [10.1038/s41598-021-83978-4](https://doi.org/10.1038/s41598-021-83978-4) (relevant passages read, not in full)
[^FB36]: Camperio et al., "Sedimentary biomarkers of human presence and taro cultivation reveal early horticulture in Remote Oceania", *Communications Earth & Environment* (2024). DOI [10.1038/s43247-024-01831-8](https://doi.org/10.1038/s43247-024-01831-8) (relevant passages read, not in full)
[^FB37]: Chen et al., "Stable isotope chemistry reveals plant-dominant diet among early foragers on the Andean Altiplano, 9.0–6.5 cal. ka", *PLoS ONE* (2024). DOI [10.1371/journal.pone.0296420](https://doi.org/10.1371/journal.pone.0296420) (relevant passages read, not in full)
[^FB38]: Chatters et al., "Mammoth featured heavily in Western Clovis diet", *Science Advances* (2024). DOI [10.1126/sciadv.adr3814](https://doi.org/10.1126/sciadv.adr3814) (relevant passages read, not in full)
[^FB39]: Kennett et al., "Early isotopic evidence for maize as a staple grain in the Americas", *Science Advances* (2020). DOI [10.1126/sciadv.aba3245](https://doi.org/10.1126/sciadv.aba3245) (relevant passages read, not in full)
[^FB40]: Scheer et al., "Rapid adaptive increase of amylase gene copy number in Indigenous Andeans", *Nature Communications* (2026). DOI [10.1038/s41467-026-71450-8](https://doi.org/10.1038/s41467-026-71450-8) (relevant passages read, not in full)
[^FB41]: Lindo et al., "The genetic prehistory of the Andean highlands 7000 years BP though European contact", *Science Advances* (2018). DOI [10.1126/sciadv.aau4921](https://doi.org/10.1126/sciadv.aau4921) (relevant passages read, not in full)
[^GD1]: Scerri et al., "Did Our Species Evolve in Subdivided Populations across Africa, and Why Does It Matter?", *Trends in Ecology & Evolution* (2018). DOI [10.1016/j.tree.2018.05.005](https://doi.org/10.1016/j.tree.2018.05.005) (relevant passages read, not in full)
[^GD2]: Ragsdale et al., "A weakly structured stem for human origins in Africa", *Nature* (2023). DOI [10.1038/s41586-023-06055-y](https://doi.org/10.1038/s41586-023-06055-y) (relevant passages read, not in full; a correction exists and was not read)
[^GD3]: Bergström et al., "Origins of modern human ancestry", *Nature* (2021). DOI [10.1038/s41586-021-03244-5](https://doi.org/10.1038/s41586-021-03244-5) (abstract read)
[^GD4]: Cousins et al., "A structured coalescent model reveals deep ancestral structure shared by all modern humans", *Nature Genetics* (2025). DOI [10.1038/s41588-025-02117-1](https://doi.org/10.1038/s41588-025-02117-1) (abstract read)
[^GD5]: Fan et al., "Whole-genome sequencing reveals a complex African population demographic history and signatures of local adaptation", *Cell* (2023). DOI [10.1016/j.cell.2023.01.042](https://doi.org/10.1016/j.cell.2023.01.042) (relevant passages read, not in full)
[^GD6]: Rosenberg et al., "Genetic Structure of Human Populations", *Science* (2002). DOI [10.1126/science.1078311](https://doi.org/10.1126/science.1078311) (relevant passages read, not in full)
[^GD7]: Bergström et al., "Insights into human genetic variation and population history from 929 diverse genomes", *Science* (2020). DOI [10.1126/science.aay5012](https://doi.org/10.1126/science.aay5012) (relevant passages read, not in full)
[^GD8]: Rosenberg et al., "Clines, Clusters, and the Effect of Study Design on the Inference of Human Population Structure", *PLoS Genetics* (2005). DOI [10.1371/journal.pgen.0010070](https://doi.org/10.1371/journal.pgen.0010070) (relevant passages read, not in full)
[^GD9]: The 1000 Genomes Project Consortium, "A global reference for human genetic variation", *Nature* (2015). DOI [10.1038/nature15393](https://doi.org/10.1038/nature15393) (relevant passages read, not in full)
[^GD10]: Pickrell et al., "Toward a new history and geography of human genes informed by ancient DNA", *Trends in Genetics* (2014). DOI [10.1016/j.tig.2014.07.007](https://doi.org/10.1016/j.tig.2014.07.007) (relevant passages read, not in full)
[^GD11]: Chen et al., "Identifying and Interpreting Apparent Neanderthal Ancestry in African Individuals", *Cell* (2020). DOI [10.1016/j.cell.2020.01.012](https://doi.org/10.1016/j.cell.2020.01.012) (relevant passages read, not in full)
[^GD12]: Ramachandran et al., "Support from the relationship of genetic and geographic distance in human populations for a serial founder effect originating in Africa", *PNAS* (2005). DOI [10.1073/pnas.0507611102](https://doi.org/10.1073/pnas.0507611102) (relevant passages read, not in full)
[^GD13]: Keith L. Hunley et al., "Beyond Serial Founder Effects: The Impact of Admixture and Localized Gene Flow on Patterns of Regional Genetic Diversity", *Human Biology* (2016). DOI [10.13110/humanbiology.88.3.0219](https://doi.org/10.13110/humanbiology.88.3.0219) (relevant passages read, not in full)
[^GD14]: Ioannidis et al., "Paths and timings of the peopling of Polynesia inferred from genomic networks", *Nature* (2021). DOI [10.1038/s41586-021-03902-8](https://doi.org/10.1038/s41586-021-03902-8) (relevant passages read, not in full)
[^GD15]: Silcocks et al., "Indigenous Australian genomes show deep structure and rich novel variation", *Nature* (2023). DOI [10.1038/s41586-023-06831-w](https://doi.org/10.1038/s41586-023-06831-w) (relevant passages read, not in full)
[^GD16]: Fagundes et al., "How strong was the bottleneck associated to the peopling of the Americas? New insights from multilocus sequence data", *Genetics and Molecular Biology* (2018). DOI [10.1590/1678-4685-gmb-2017-0087](https://doi.org/10.1590/1678-4685-gmb-2017-0087) (relevant passages read, not in full)
[^GD17]: Nakatsuka et al., "The promise of discovering population-specific disease-associated genes in South Asia", *Nature Genetics* (2017). DOI [10.1038/ng.3917](https://doi.org/10.1038/ng.3917) (relevant passages read, not in full)
[^GD18]: Fatumo et al., "A roadmap to increase diversity in genomic studies", *Nature Medicine* (2022). DOI [10.1038/s41591-021-01672-4](https://doi.org/10.1038/s41591-021-01672-4) (relevant passages read, not in full)
