# Prehistoric Chronology — Scientific Reference

> **Status:** Revisable editorial synthesis, not a certified scientific database. Primary literature (DOI) remains the reference. English scientific reference for an educational visualisation project — **the editorial source of record** for chronological milestones mirrored into `app/data/events.json`. This document is not a peer-reviewed publication or an authoritative taxonomic database. It is designed to make the evidence, uncertainty and competing interpretations behind the visual application legible to readers and reviewers.
>
> **Review rule:** a claim in this file should be checked against the cited primary publication. Do not strengthen, simplify, translate away, or silently drop its epistemic qualification when adapting it for application data or visual display.
>
> **Maintenance:** keep this filename stable (no year stamp). When new papers appear, update this document in place and record the review date below — then check whether `app/data/events.json` (and embedded mirrors) need a corresponding change. New to this folder? Start at [`README.md`](README.md).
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
> **Date update:** *H. floresiensis* now separates the skeletal remains
> (~100–60 ka) from the attributed stone tools (~190–50 ka), after Sutikna et al.
> (2016) — 26 December 2026.
>
> **Last reviewed:** 25 December 2026 — peer-reviewed literature from 30 July 2026 searched (targeted, not exhaustive); claims from new articles were checked against their abstracts. Previous note (30 August 2026): catalogue `id` / `DebateLevel` / `EvidenceType` tokens added so Markdown and `events.json` can be checked against each other. Citation audit of 29 August 2026 still stands.

## How to read this document

| Field | Meaning |
|---|---|
| **Date** | Best-supported current estimate, usually expressed as a range or with its published uncertainty |
| **Status** | Relationship to the educational timeline: confirmed, revised, new, or actively debated |
| **Evidence** | Main evidential basis: fossil morphology, archaeology, geochronology, ancient DNA, proteomics, or inference |
| **Debate** | Whether competing interpretations affect taxonomy, chronology, phylogeny or behavioural inference |
| **DOI** | Persistent identifier for the primary source; verify title, authors, year and corrigenda before relying on it |
| **id** | Catalogue slug matching `events.json` `@id`. An em dash (—) marks an **editorial-only** row (no application milestone). |
| **DebateLevel / EvidenceType** | Machine-readable tokens copied into JSON. `UNASSESSED` means no editorial synthesis yet; it is **not** consensus and **not** “no debate”. |

**Important distinction:** direct observations and measurements are not equivalent to reconstructions. A well-dated fossil may still have a disputed taxonomic position; a taxon may be accepted while its relationship to later populations remains unresolved.

---

## Deep hominin origins

| Milestone | Date | Status | Taxon / material | Site and region | Evidence and synthesis | Debate / uncertainty | Primary reference | id | DebateLevel | EvidenceType |
|---|---:|---|---|---|---|---|---|---|---|---|
| Toumaï | ~7 Ma | New milestone | *Sahelanthropus tchadensis*, TM 266 | Toros-Menalla, Djourab, Chad | The cranium has a relatively anterior foramen magnum, commonly interpreted as compatible with bipedal posture. It is among the oldest candidates for the hominin lineage. | Both hominin status and the inference of bipedalism remain in active peer-reviewed dispute. Williams et al. (*Science Advances*, 2026, DOI [10.1126/sciadv.adv0130](https://doi.org/10.1126/sciadv.adv0130)) present femoral morphometry supporting non-obligatory bipedalism. Earlier, Cazenave et al. (*Journal of Human Evolution*, 2025, DOI [10.1016/j.jhevol.2024.103557](https://doi.org/10.1016/j.jhevol.2024.103557)), replying to Daver et al. (2022), concluded that the postcranial evidence does not support habitual bipedalism; that reply does not address Williams et al. Two published analyses of the single specimen reach opposing conclusions. `ACTIVE_DEBATE / INDIRECT_DATA` unchanged. | Brunet et al., *Nature* 418, 145–151 (2002). [10.1038/nature00879](https://doi.org/10.1038/nature00879) | — | ACTIVE_DEBATE | INDIRECT_DATA |
| *Ardipithecus ramidus* | ~4.4 Ma | Confirmed | ARA-VP-6/500 (“Ardi”) | Aramis, Middle Awash, Ethiopia | The skeleton combines a pelvis with bipedal features and a divergent hallux adapted to climbing. It demonstrates that early hominin bipedalism developed in a wooded setting rather than requiring open savanna. | The extent of habitual bipedalism and details of locomotor ecology remain debated. | White et al., *Science* 326, 64–86 (2009). [10.1126/science.1175802](https://doi.org/10.1126/science.1175802) | — | ACTIVE_DEBATE | DIRECT_DATA |
| *Australopithecus afarensis* | ~3.2 Ma for Lucy; 3.7 Ma for Laetoli footprints | Confirmed historical milestone | AL 288-1 (“Lucy”) and contemporaries | Hadar and Laetoli, East Africa | Lucy preserves approximately 40% of a skeleton. The Laetoli trackway independently documents bipedal locomotion. | The species combined terrestrial bipedalism with retained arboreal anatomy; it must not be represented as simply “fully modern” in locomotion. | Johanson & Taieb, *Nature* 260, 293–297 (1976). [10.1038/260293a0](https://doi.org/10.1038/260293a0) | lucy | MODERATE_CONSENSUS | DIRECT_DATA |
| At least three Afar hominin lineages | 3.0–2.5 Ma; Ledi-Geraru teeth 2.6–2.8 Ma | New milestone | *Homo* sp.; *Australopithecus garhi*; unnamed *Australopithecus* | Ledi-Geraru, Afar, Ethiopia | Villmoare and colleagues describe 13 teeth attributed to *Homo* and a new, not formally named, *Australopithecus* species. They conclude that at least three lineages occurred in the Afar region between 3.0 and 2.5 Ma. | Stratigraphic coexistence is well supported. The unnamed *Australopithecus* taxon and its phylogenetic placement remain open. The study does **not** report *Paranthropus* from the Afar. | Villmoare et al., *Nature* 650, 374–380 (2025). [10.1038/s41586-025-09390-4](https://doi.org/10.1038/s41586-025-09390-4) | ledi-geraru | ACTIVE_DEBATE | DIRECT_DATA |
| “Little Foot” StW 573 | Cosmogenic age: 3.67 ± 0.16 Ma; competing estimates exist | Actively debated | *Australopithecus* sp., StW 573 | Silberberg Grotto, Member 2, Sterkfontein, South Africa | Near-complete australopith skeleton. Cosmogenic burial dating provides a 3.67 ± 0.16 Ma estimate. | Two **independent** debates must remain separated: (1) taxonomy — Clarke & Kuman proposed *A. prometheus*, whereas Martin et al. reject attribution of StW 573 to that taxon; (2) chronology — cosmogenic and biochronological interpretations differ, with arguments varying by sedimentary context. | Martin et al., *American Journal of Biological Anthropology* 188, e70177 (2025). [10.1002/ajpa.70177](https://doi.org/10.1002/ajpa.70177); Granger et al., *Nature* 522, 85–88 (2015). [10.1038/nature14268](https://doi.org/10.1038/nature14268) | little-foot | ACTIVE_DEBATE | DIRECT_DATA |

---

## Lithic technology

| Milestone | Date | Status | Material / site | Evidence and synthesis | Debate / uncertainty | Primary reference | id | DebateLevel | EvidenceType |
|---|---:|---|---|---|---|---|---|---|---|
| Lomekwian tools | ~3.3 Ma | Confirmed | Lomekwi 3, West Turkana, Kenya | Earliest widely discussed assemblage of intentionally modified stone objects, predating the Oldowan by roughly 700,000 years. | The degree and nature of intentionality have been debated. Do not equate an early stone assemblage automatically with a known species or with later Oldowan technical systems. | Harmand et al., *Nature* 521, 310–315 (2015). [10.1038/nature14464](https://doi.org/10.1038/nature14464) | lomekwi | ACTIVE_DEBATE | INDIRECT_DATA |
| Continuous Oldowan sequence | 2.75–2.44 Ma | New milestone | Namorotukunan, Koobi Fora, Kenya | A long sequence indicates persistence of early Oldowan technological practice through major environmental change. Separately, the Ali Toyta 2 site (Ledi-Geraru, Ethiopia, 2.6 Ma) preserves an elephant carcass with hundreds of stone tools, interpreted as butchery by several individuals. | Attribution to a particular hominin taxon is not established by the lithic evidence alone. The abstract of the Ali Toyta 2 study does not attribute the tools to a taxon. | Braun et al., *Nature Communications* 16, 9401 (2025). [10.1038/s41467-025-64244-x](https://doi.org/10.1038/s41467-025-64244-x) ; Braun et al., *Nature* (2026). [10.1038/s41586-026-11386-7](https://doi.org/10.1038/s41586-026-11386-7) | oldowayen | MODERATE_CONSENSUS | INDIRECT_DATA |
| Early Acheulean handaxes | ~1.76 Ma | Confirmed | Kokiselei 4, West Turkana, Kenya | Early bifacial shaping documents an important technological transition relative to the Oldowan. | Taxonomic attribution at the site should remain cautious. | Lepre et al., *Nature* 477, 82–85 (2011). [10.1038/nature10372](https://doi.org/10.1038/nature10372) | acheulean | MODERATE_CONSENSUS | DIRECT_DATA |

---

## Migrations and geographic dispersals

| Milestone | Date | Status | Taxon / site | Evidence and synthesis | Debate / uncertainty | Primary reference | id | DebateLevel | EvidenceType |
|---|---:|---|---|---|---|---|---|---|---|
| Dmanisi hominins | ~1.77 Ma | Confirmed | D2280, D2282, D3444, D4500 and D2700 | Dmanisi documents one of the earliest secure hominin occurrences outside Africa. The five crania show extensive variation in one population. | The proposed collapse of *H. habilis*, *H. ergaster* and *H. erectus* into one highly variable species is influential but not consensus taxonomy. | Lordkipanidze et al., *Science* 342, 326–331 (2013). [10.1126/science.1238484](https://doi.org/10.1126/science.1238484) | out-of-africa-1 | MODERATE_CONSENSUS | DIRECT_DATA |
| Shangchen occupation | ~2.1 Ma; often summarised as 2.0–1.8 Ma | Confirmed, dating discussed | Shangchen, Loess Plateau, China | Stone artefacts imply an early hominin presence in East Asia and challenge simple later-dispersal narratives. | Dates and taxonomic attribution remain subjects of discussion. | Zhu et al., *Nature* 559, 608–612 (2018). [10.1038/s41586-018-0299-4](https://doi.org/10.1038/s41586-018-0299-4) | shangchen | ACTIVE_DEBATE | INDIRECT_DATA |
| Early European hominins | ~1.2 Ma | Confirmed | Sima del Elefante, Atapuerca, Spain | ATE9-1 and later Atapuerca material establish early Western Eurasian occupation. | The phylogenetic position of *Homo antecessor* is revisited in light of later material, including Thomas Quarry I; it should not automatically be labelled the direct common ancestor of later human groups. | Carbonell et al., *Nature* 452, 465–469 (2008). [10.1038/nature06815](https://doi.org/10.1038/nature06815) | — | MODERATE_CONSENSUS | DIRECT_DATA |
| Settlement of Sahul | ~65 ka archaeology; ~60 ka genomic models | Revised | Madjedbebe, Northern Territory, Australia | OSL dating supports occupation around 65 ka. Genomic modelling can yield estimates nearer 60 ka. | Archaeological and genomic estimates are not identical; their difference should be displayed as methodological uncertainty, not framed as a contradiction resolved by one discipline alone. | Clarkson et al., *Nature* 547, 306–310 (2017). [10.1038/nature22968](https://doi.org/10.1038/nature22968) | peuplement-australie | ACTIVE_DEBATE | INDIRECT_DATA |
| *Homo floresiensis* | ~100–60 ka (skeletal remains); ~190–50 ka (attributed stone tools) | Confirmed | Liang Bua, Flores, Indonesia | Small-bodied hominins with a persistent lithic record are commonly interpreted in relation to island evolution and insular dwarfism. | Exact ancestry remains debated. Pathological-modern-human explanations have been substantially challenged by comparative morphology, but are still sometimes repeated in popular accounts. Whether the species survived after 50 ka is unresolved. | Gordon et al., *PNAS* 105, 1342–1347 (2008). [10.1073/pnas.0710041105](https://doi.org/10.1073/pnas.0710041105); van den Bergh et al., *Nature* 534, 245–248 (2016). [10.1038/nature17999](https://doi.org/10.1038/nature17999); Sutikna et al., *Nature* 532, 366–369 (2016). [10.1038/nature17179](https://doi.org/10.1038/nature17179) | floresiensis-endemic | STRONG_CONSENSUS | DIRECT_DATA |
| Peopling of the Americas | >20 ka to ~13 ka, depending on site and model | Actively debated | Multiple sites | No single site or date should be presented as a final answer for the initial peopling of the Americas. At White Sands, 20 footprint-bearing horizons are now dated to 23.5–21.7 ka. | Chronological anchors and site interpretations are actively reassessed. A 2026 reassessment of Monte Verde challenges a long-standing chronology for its MV-II component. The White Sands chronology is one site's result and does not settle the wider debate. | Surovell et al., *Science* (2026). [10.1126/science.adw9217](https://doi.org/10.1126/science.adw9217) ; Springer et al., *Science Advances* (2026). [10.1126/sciadv.aeh0707](https://doi.org/10.1126/sciadv.aeh0707) | americas | ACTIVE_DEBATE | INDIRECT_DATA |

---

## Biological evolution and phylogeny

| Milestone | Date | Status | Taxon / site | Evidence and synthesis | Debate / uncertainty | Primary reference | id | DebateLevel | EvidenceType |
|---|---:|---|---|---|---|---|---|---|---|
| Thomas Quarry I hominins | ~773 ka | New milestone | African *Homo* sp., Casablanca, Morocco | The fossils are dated close to the Brunhes–Matuyama magnetic reversal, supporting a robust age estimate. Their morphology has been interpreted as informative for the emergence of later lineages. | Keep two claims separate: dating is `STRONG_CONSENSUS`; phylogenetic interpretation is `MODERATE_CONSENSUS`. A possible alternative is an *H. erectus* population undergoing isolation and divergence, rather than a population demonstrably basal to *H. sapiens*, Neanderthals and Denisovans. The catalogue event is phylogenetic, so the JSON token follows the phylogenetic claim. | Hublin et al., *Nature* (2026). [10.1038/s41586-025-09914-y](https://doi.org/10.1038/s41586-025-09914-y) | thomas-quarry | MODERATE_CONSENSUS | INDIRECT_DATA |
| Yunxian crania: age and attribution debated | ~1.77 Ma (burial dating); previously ~1 Ma | New milestone | Yunxian 2, Hubei, China | Digital reconstruction of a deformed cranium and morphometric/phylogenetic analysis place Yunxian 2 as an early member of a proposed Asian *H. longi* clade including Denisovans. Isochron ²⁶Al/¹⁰Be burial dating (2026) gives 1.77 ± 0.11 Ma (total uncertainty) for the cranium-bearing layer; its authors call the crania *H. erectus*. | `ACTIVE_DEBATE`. Fossil grouping, species names and relationships rely largely on morphology because nuclear DNA is unavailable for most relevant fossils. A competing proposal recognises *Homo juluensis*. The 1.77 Ma age conflicts with earlier estimates (ESR/U-series 1.10 ± 0.16 Ma) and with the ~1 Ma anchor of the Feng et al. phylogeny, which has not been re-run with it here. | Feng et al., *Science* 389, 1320–1324 (2025). [10.1126/science.ado9202](https://doi.org/10.1126/science.ado9202) ; Tu et al., *Science Advances* (2026). [10.1126/sciadv.ady2270](https://doi.org/10.1126/sciadv.ady2270) | yunxian-longi | ACTIVE_DEBATE | INDIRECT_DATA |
| *Homo juluensis* proposal | Late Middle to Late Pleistocene material | Active taxonomic debate | Xujiayao, Xuchang, Penghu 1 and possibly Denisovan material | Bae & Wu propose *H. juluensis* as a taxonomic grouping for several East Asian fossils. | It is a proposal of taxonomic reclassification, not a newly discovered fossil. A 2026 proteomic study (Xing et al., DOI [10.1038/s41586-026-11132-z](https://doi.org/10.1038/s41586-026-11132-z)) places Xujiayao, the holotype, in the Denisovan lineage, without settling species naming. The equivalence “*H. juluensis* = Denisovans” is a hypothesis, not a settled result. Ni Xijun urges caution; Stringer favours grouping many fossils under the earlier name *H. longi*. | Bae & Wu, *Nature Communications* 15, 9479 (2024). [10.1038/s41467-024-53918-7](https://doi.org/10.1038/s41467-024-53918-7); author correction, *Nature Communications* 15, 10697 (2024). [10.1038/s41467-024-55313-8](https://doi.org/10.1038/s41467-024-55313-8) | — | ACTIVE_DEBATE | INDIRECT_DATA |
| Jebel Irhoud | ~315 ± 34 ka | Slightly revised | *Homo sapiens* | Fossils combine a relatively modern facial configuration with more archaic neurocranial morphology. Their dating argues against a simple, geographically restricted East African origin narrative. | “Anatomically modern” is not a single all-or-nothing package; different anatomical regions have different evolutionary histories. | Hublin et al., *Nature* 546, 289–292 (2017). [10.1038/nature22336](https://doi.org/10.1038/nature22336); Richter et al., *Nature* 546, 293–296 (2017). [10.1038/nature22335](https://doi.org/10.1038/nature22335) | jebel-irhoud | MODERATE_CONSENSUS | DIRECT_DATA |
| Omo Kibish | ~233 ± 22 ka minimum constraint | Revised | *Homo sapiens* | Tephra correlation revised the age of Omo I upward from the commonly repeated ~195 ka estimate. | The date is a minimum constraint associated with volcanic deposits and should be explained with its method and uncertainty. | Vidal et al., *Nature* 601, 579–583 (2022). [10.1038/s41586-021-04275-8](https://doi.org/10.1038/s41586-021-04275-8) | omo-kibish | MODERATE_CONSENSUS | DIRECT_DATA |

---

## Fire, symbolic behaviour and mortuary practices

| Milestone | Date | Status | Taxon / site | Evidence and synthesis | Debate / uncertainty | Primary reference | id | DebateLevel | EvidenceType |
|---|---:|---|---|---|---|---|---|---|---|
| Fire use at Wonderwerk Cave | >1 Ma | Revised upward | *Homo erectus* association, Wonderwerk Cave, South Africa | Combustion evidence is commonly discussed as early controlled fire use. | Use of fire must remain distinct from **intentional fire-making**. Neither should be rendered as an uncomplicated universal behavioural trait of all contemporary populations. | Berna et al., *PNAS* 109, E1215–E1220 (2012). [10.1073/pnas.1117620109](https://doi.org/10.1073/pnas.1117620109) | fire-use | MODERATE_CONSENSUS | INDIRECT_DATA |
| Intentional fire-making at Barnham | ~400 ka | Revised | Hominin attribution unresolved, Barnham, Suffolk, England | Pyrite fragments, heated materials and repeated burning have been interpreted as evidence for deliberate fire-making. | No diagnostic human fossils occur directly at the site. The taxon should remain cautious: early Neanderthal/proto-Neanderthal is an inference from regional chronology, not a directly observed association. | Davis et al., *Nature* (2025). [10.1038/s41586-025-09855-6](https://doi.org/10.1038/s41586-025-09855-6) | fire-make | MODERATE_CONSENSUS | INDIRECT_DATA |
| Bruniquel Cave structures | ~176.5 ka | Confirmed, interpretation debated | *Homo neanderthalensis*, Bruniquel Cave, France | Broken stalagmite structures far inside the cave demonstrate intentional use of deep subterranean space. | The behavioural interpretation as “ritual” is plausible but not directly observable; present it as interpretation rather than fact. | Jaubert et al., *Nature* 534, 111–114 (2016). [10.1038/nature18291](https://doi.org/10.1038/nature18291) | bruniquel | MODERATE_CONSENSUS | DIRECT_DATA |
| Shell ornaments | ~140–100 ka in the Levant; ~82 ka at Taforalt | Confirmed | *Homo sapiens* | Perforated *Nassarius* shells form evidence for personal ornamentation at several sites. | Natural perforation, intentional selection and use-wear must be distinguished rather than collapsed into “jewellery” in the modern sense. | Bouzouggar et al., *PNAS* 104, 9964–9969 (2007). [10.1073/pnas.0703877104](https://doi.org/10.1073/pnas.0703877104) | beads-nassarius | MODERATE_CONSENSUS | DIRECT_DATA |
| Tinshemet Cave burials | mid-Middle Palaeolithic, ~130–80 ka occupational context | Revised | *Homo* groups in the Levant, Israel | The site preserves multiple burials, ochre and lithic assemblages. The study argues for behavioural uniformity across coexisting human groups in the Levant. | Do not treat this evidence as resolving separate claims about *Homo naledi*. Burial evidence and species attribution require their own site-specific context. | Zaidner et al., *Nature Human Behaviour* (2025). [10.1038/s41562-025-02110-y](https://doi.org/10.1038/s41562-025-02110-y) | burial-tinshemet | MODERATE_CONSENSUS | DIRECT_DATA |
| Claimed burials and engravings of *Homo naledi* | ~335–241 ka | Highly debated | Rising Star Cave system, South Africa | Proposals include deliberate body disposal/burial, fire use and engraving by a small-brained hominin. | `ACTIVE_DEBATE`. Critiques concern sedimentology, taphonomy, experimental support, chronology and attribution of the engravings and fire evidence. Do not describe the claims as established symbolic behaviour. A revised version of the Berger et al. burial paper was formally published in *eLife* (1 September 2025, DOI [10.7554/eLife.89106](https://doi.org/10.7554/eLife.89106), PMC12401548); *eLife*-published reviewer assessments (March 2025) diverged — one reviewer became supportive, the other retained substantial reservations. The methodological critique by Martinón-Torres et al. (2024, DOI [10.1016/j.jhevol.2023.103464](https://doi.org/10.1016/j.jhevol.2023.103464)) has not been withdrawn. Bedetti & Meneganzin (*Biology & Philosophy*, 2026, DOI [10.1007/s10539-026-10026-8](https://doi.org/10.1007/s10539-026-10026-8)) examine whether the evidence meets the evidentiary standards of the field; their analysis does not resolve the empirical question. | Berger et al., *eLife* reviewed preprints (2025). [10.7554/eLife.89106](https://doi.org/10.7554/eLife.89106); Martinón-Torres et al., *Journal of Human Evolution* 195, 103464 (2024). [10.1016/j.jhevol.2023.103464](https://doi.org/10.1016/j.jhevol.2023.103464) | naledi-burial | ACTIVE_DEBATE | INDIRECT_DATA |

---

## Parietal and figurative art

| Milestone | Date | Status | Taxon / site | Evidence and synthesis | Debate / uncertainty | Primary reference | id | DebateLevel | EvidenceType |
|---|---:|---|---|---|---|---|---|---|---|
| Oldest currently reported parietal art | ≥67.8 ka | Revised | *Homo sapiens*, Liang Metanduno, Muna Island, Sulawesi | Uranium-series dating of mineral deposits provides a minimum age for painted imagery. | The date constrains the art to be at least this old; it does not establish an exact painting date. | Oktaviana et al., *Nature* (2026). [10.1038/s41586-025-09968-y](https://doi.org/10.1038/s41586-025-09968-y) | art-sulawesi-old | MODERATE_CONSENSUS | DIRECT_DATA |
| Figurative narrative scene | ~51.2 ka | Revised | *Homo sapiens*, Leang Karampuang, Sulawesi | The scene includes anthropomorphic figures and a wild pig; uranium-series dating provides the age constraint. | “First narrative scene” is an interpretive label and may change with new discoveries or revised definitions of narrative imagery. | Oktaviana et al., *Nature* 631 (2024). [10.1038/s41586-024-07541-7](https://doi.org/10.1038/s41586-024-07541-7) | art-sulawesi-fig | MODERATE_CONSENSUS | DIRECT_DATA |
| Chauvet-Pont d’Arc Cave art | 37–33.5 ka; later phase 31–28 ka | Revised | *Homo sapiens*, Ardèche, France | Bayesian modelling of 259 radiocarbon determinations supports multiple phases of activity. | Cultural attribution remains contested: Aurignacian versus later Gravettian/Solutrean interpretations. | Quiles et al., *PNAS* 113, 4670–4675 (2016). [10.1073/pnas.1523158113](https://doi.org/10.1073/pnas.1523158113) | art-chauvet | ACTIVE_DEBATE | DIRECT_DATA |
| Aurignacian | ~43–28 ka | Confirmed | *Homo sapiens*, western and central Europe | Major early Upper Palaeolithic cultural complex associated with the dispersal and diversification of modern humans in Europe. | Cultural labels do not map perfectly onto single biological populations; genomic and archaeological histories must not be conflated. Early Gravettian genomes (2026) reveal previously undetected east–west gene flow and challenge models of regional genetic continuity from the Aurignacian to the Solutrean. | Shao et al., *Nature Communications* (2024). [10.1038/s41467-024-51349-y](https://doi.org/10.1038/s41467-024-51349-y) ; Gelabert et al., *Science Advances* (2026). [10.1126/sciadv.aeh6128](https://doi.org/10.1126/sciadv.aeh6128) | aurignacian | MODERATE_CONSENSUS | INDIRECT_DATA |

---

## Animal domestication

| Milestone | Date | Status | Taxon / site | Evidence and synthesis | Debate / uncertainty | Primary reference | id | DebateLevel | EvidenceType |
|---|---:|---|---|---|---|---|---|---|---|
| Goat and sheep domestication | ~10.4 ka BP | Confirmed | *Homo sapiens*, *Capra hircus*, *Ovis aries*; central Anatolia | A gradual transition from capture-and-management to sustained breeding is documented in early Neolithic contexts. | Anatolia is a major centre in current models, but domestication trajectories and the relative role of multiple regions remain debated. | Stiner et al., *PNAS* 119, e2110930119 (2022). [10.1073/pnas.2110930119](https://doi.org/10.1073/pnas.2110930119) | domestication | MODERATE_CONSENSUS | DIRECT_DATA |

---

## Catalogue milestones not yet synthesised

These `@id` values exist in `events.json` but have no primary-literature row in the tables above. Tokens are `UNASSESSED`: that is **not** consensus and **not** an assertion that debate is absent. Do not invent a DOI.

| Milestone | Date | Status | Notes | Primary reference | id | DebateLevel | EvidenceType |
|---|---:|---|---|---|---|---|---|
| Blombos Cave beads | ~75 ka | In catalogue; journal citation only | *Nassarius* beads at Blombos. JSON records *J. Hum. Evol.* 48:3 (2005) without a DOI in this file. | J. Hum. Evol. 48:3 (2005) | blombos-beads | UNASSESSED | UNASSESSED |
| *H. sapiens* in Europe (Ranis) | ~47.5 ka | In catalogue; journal citation only | Ranis Cave, LRJ industry. JSON records *Nature* 626:341 (2024) without a DOI in this file. | Nature 626:341 (2024) | sapiens-europe | UNASSESSED | UNASSESSED |
| Altamira bison paintings | ~35 ka | In catalogue | No DOI in JSON or in this file. | — | art-altamira | UNASSESSED | UNASSESSED |
| Lascaux | ~17 ka | In catalogue | No DOI in JSON or in this file. | — | art-lascaux | UNASSESSED | UNASSESSED |

---

## Misconceptions the visual application should correct

| Misconception | Correct framing |
|---|---|
| “Human evolution was a ladder.” | Hominin evolution is branching, with coexistence, extinction, incomplete sampling and unresolved relationships. A chronological sequence is not a direct ancestor–descendant sequence. |
| “A fossil taxon is automatically a settled species.” | The validity of a taxon, the attribution of a specimen and the taxon’s phylogenetic position are separate questions. |
| “Four hominin lineages were identified at Ledi-Geraru.” | The 2025 study concludes at least three lineages in the wider Afar region between 3.0 and 2.5 Ma. The Ledi-Geraru dental sample documents two taxa. |
| “*Paranthropus* was found in the Afar.” | Villmoare et al. explicitly report no *Paranthropus* fossils from the Afar region to date. |
| “Little Foot is a third established *Australopithecus* species.” | Martin et al. reject attribution of StW 573 to *A. prometheus*; that negative conclusion does not formally name a new species. Taxonomy and dating remain separate debates. |
| “*Homo juluensis* is a newly discovered human species.” | It is a recent taxonomic proposal for fossils known for decades, not a new field discovery. Its relation to Denisovans is hypothetical. |
| “The Chinese-fossil debate is China versus the West.” | Researchers from Chinese institutions hold different views, and international co-authorship crosses national lines. The disagreement is scientific, not geopolitical. |
| “Thomas Quarry I proves the common ancestor of all later human lineages.” | The date is robust; the precise phylogenetic interpretation remains more tentative and has alternatives. |
| “A reconstructed silhouette shows known skin, hair and eye colour.” | Fossils, genetics and graphic reconstruction provide different kinds of evidence. Unknown or indirectly inferred traits should be visually and textually marked as such. |

---

## Editorial review checklist

Before changing a public-facing scientific claim in the application:

1. Read the relevant entry in this document and the corresponding primary publication.
2. Check the DOI, title, authors, journal, publication year and any correction or editorial notice.
3. State the evidence type: fossil observation, osteological estimate, geochronology, ancient DNA, proteomics, comparative morphology, phylogenetic inference or visual reconstruction.
4. Separate direct evidence from inference and distinguish uncertainty from absence of evidence.
5. Record competing interpretations separately from the factual observation.
6. Update the human-readable scientific reference first.
7. Update the corresponding structured data in `app/data/` without dropping DOI, evidence or uncertainty information.
8. Run `python scripts/sync_embedded.py`, `python scripts/check_md_json.py`, and `python scripts/check_dois.py`, then verify the public interface.
9. Open a reviewable pull request that identifies the changed claim, source, evidence type, alternatives and confidence level.

## Reference note

This file is intended to be maintained alongside the application. It should not be cited as a substitute for the primary literature. It is a traceable editorial aid for an educational visualisation whose central goal is to show that the evidence for human evolution is rich, cumulative and often disputed—not a finished, linear story.