# How many OAI-PMH endpoints are there, and how many have we got?

> 2026-12-06. An analysis of the metha endpoint corpus against the question:
> **what is the worldwide population of OAI-PMH endpoints, and what fraction of it
> do we already list — and actually reach?**
>
> Everything below is either measured in this repository (marked **[M]**, with the
> command in the appendix) or quoted from a file in it (marked with its path).
> Estimates are marked **[E]** and carry their arithmetic.

---

## 1. Answer in one paragraph

There is no single number, because "endpoint" is not a stable unit — 88% of our
list is journal contexts on shared installs, and the dedup pass collapses 91,930
harvested URLs into 31,937 canonical endpoints. Split into the units that *are*
stable, the picture is this. The number of distinct web properties
(registrable domains) that serve, or have served, an OAI-PMH endpoint is on the
order of **45,000–60,000** **[E]**; we list **35,630** of them **[M]** and have at
least one working endpoint on **16,143** **[M]**. In endpoint URLs, the world
plausibly holds **250k–400k base URLs** ever published, of which perhaps
**100k–170k answer a request today** **[E]**; we list **245,025** and reach
**94,830** live, of which **91,031** have yielded at least one record **[M]** —
that is, well over half of everything that currently answers, but under half of
everything that *ever* did.
Against anything that is *registered somewhere*, we are effectively saturated: of
the union of 12 registries and DOI dumps (32,771 sites) **97.1% are already in the
roster**, and OpenDOAR's 6,181 repositories are **100%** listed
(`extra/explore.md` §12, §16.3). The gap is therefore not discovery of unknown
repositories; it is (a) reach — only **43% of OpenDOAR's 6,181 registered
repositories** have an endpoint that answers (§15.4), and 4,480 BASE providers
holding 88.6M documents sit on hosts we list but cannot harvest (§16.5); and (b) whole shapes of corpus we have never mined — OJS *site-level*
endpoints (we hold 3,495 of a probable ~25k, each one serving an entire install),
cultural-heritage aggregators (Europeana's ~4,000 providers, DPLA hubs), and the
non-Latin-script web (§6, §8).

---

## 2. What is being counted (the estimand)

Four nested units are in play, and mixing them is the main way to get a wrong
answer. Numbers are from the bundled roster `sweep-post-resolve-2026-09-07.json.zst`
unless stated.

| unit | definition | ours |
|---|---|---:|
| **URL** | one base URL string, the sweep's unit of work | 245,025 **[M]** |
| **canonical endpoint** | URL after collapsing spelling variants and subsets | 31,937 (2026-10-07 export) **[M]** |
| **host** | hostname, the old politeness key | 62,243 **[M]** |
| **site** | registrable domain (eTLD+1), the current politeness key | 35,630 **[M]** |

And four nested states, which is the other main way to get a wrong answer:

| state | meaning | ours | % of listed |
|---|---|---:|---:|
| listed | in the roster / `contrib/sites.tsv` | 245,025 | 100% |
| **live** | last `Identify` was `ok` or `empty` (state `active`) | 94,830 | 38.7% |
| **ever ok** | has answered at least once ever | 98,893 (100,812 in the 09-17 roster) | 40.4% |
| **harvested** | has ≥ 1 record in the local cache | 91,031 | 37.2% |

Records: **242,886,285** in the roster **[M]**, 289,304,075 in the 09-17 sweep
(`extra/sweepstats-2026-09-17.md`), 274,869,615 in the 2026-10-04 export and
160,510,392 after deduplication at primary scope
(`extra/repodata/report-2026-10-0*.md`).

The word "found" in the research question could mean any of the last three rows.
The honest headline uses **live (94,830)**, because "listed" includes 12,948 bare
hostnames that are not endpoints at all (0.2% live) and 61,575 URLs whose host no
longer exists.

---

## 3. What we hold, measured

### 3.1 The roster (2026-09-07 sweep, re-measured with `extra/sweepstats`)

| | |
|---|---:|
| endpoints | 245,025 |
| attempted at least once | 245,019 (100%) |
| live (`active`) | 94,830 (38.7%) |
| probation | 117,322 (47.9%) |
| quarantined | 31,400 (12.8%) — 98% of them `transient`, i.e. *our* reachability, not theirs (§16.8) |
| superseded | 1,467 (0.6%) |
| hosts / sites | 62,243 / 35,630 |
| sites with ≥ 1 live endpoint | **16,143 (45.3% of listed sites)** **[M]** |
| endpoints per listed site / per live site | 6.88 / 5.87 **[M]** |
| sites with exactly one endpoint | 12,390 |
| records | 242,886,285 |

### 3.2 Composition — this is what makes the endpoint count slippery

By URL shape **[M]** (regex over the roster, `extra/explore.md` §11.1 has the
earlier cut):

| shape | URLs | live | live % | sites | live sites |
|---|---:|---:|---:|---:|---:|
| OJS context `…/index.php/CTX/oai` | 183,921 | 84,592 | 46.0% | 29,829 | 13,597 |
| `/oai` (bespoke, OPUS, Pure, …) | 15,294 | 6,655 | 43.5% | 4,854 | 1,395 |
| bare hostname, no path | 12,948 | 24 | **0.2%** | 8,600 | 22 |
| DSpace `/oai/request` | 3,058 | 1,072 | 35.1% | 2,306 | 877 |
| DSpace 7 `/server/oai` | 796 | 640 | **80.4%** | 694 | 595 |
| EPrints `/cgi/oai2` | 1,000 | 492 | 49.2% | 773 | 395 |
| Digital Commons `/do/oai` | 913 | 619 | 67.8% | 563 | 411 |
| DSpace 3/4 `/dspace-oai/request` | 486 | 32 | 6.6% | 409 | 30 |
| Invenio `/oai2d` | 82 | 49 | 59.8% | 65 | 43 |
| other | 26,527 | 655 | 2.5% | 9,855 | 416 |

Two facts follow. **89% of everything we can harvest is one piece of software**
(84,592 of 94,830 live endpoints are OJS journal contexts). Only **2,904** live
endpoints sit on a path that identifies a repository platform (DSpace, EPrints,
Digital Commons, Invenio, and the legacy DSpace paths); the remaining ~7,300 are
bare `/oai` (6,655 — bespoke, OPUS, Pure, digital libraries) and `other` (655).
Any world estimate that does not separate journals from repositories is
meaningless.

### 3.3 Deduplication — 91,930 harvested URLs are 31,937 things

From `extra/repodata/report-2026-10-07-primary.md`:

| role | endpoints | records | records % |
|---|---:|---:|---:|
| primary | 31,937 | 175,783,613 | 63.0 |
| variant (`http`/`https`, `www.`, same records) | 27,013 | 78,029,105 | 28.0 |
| subset (journal inside site-level, HAL portal inside HAL) | 32,960 | 18,162,678 | 6.5 |
| aggregator | 20 | 7,226,850 | 2.6 |

So "91,765 endpoints harvested" is really ~32k repository units. A defensible
*records* figure, comparable with other indices, is **~160M**, not 243M (§16.1).

---

## 4. The enumerable world: what every list we have says

Twenty-one source files in this repo, reduced to registrable domains and joined
to the roster **[M]** (appendix §9.2). "Net-new" = sites the source has that the
roster does not.

| source | sites | listed by us | live | net-new | live % of its sites |
|---|---:|---:|---:|---:|---:|
| `contrib/sites.tsv` (the seed list) | 35,622 | 100% | 16,139 | 0 | 45.3% |
| `contrib/2024-07-16-sitemap-journal.tsv` | 27,976 | 99.99% | 12,929 | 2 | 46.2% |
| `extra/ojsbeacon/` (PKP beacon, 2025-07) | 21,285 | 99.8% | 9,847 | 49 | 46.3% |
| `contrib/oaiscrape-possibly-oai-*` (our own corpus) | 16,307 | 99.9% | 10,745 | 24 | 65.9% |
| `contrib/ojs-global.tsv` | 15,673 | 99.7% | 7,778 | 48 | 49.6% |
| `contrib/crossref-possibly-oai-*` | 12,320 | 99.7% | 8,106 | 36 | 65.8% |
| `contrib/openalex-oai-sample-*` | 10,177 | 99.6% | 6,909 | 36 | 67.9% |
| `extra/random/ojs_candidate_list.tsv` | 9,770 | 99.6% | 6,455 | 38 | 66.1% |
| `extra/base/providers/base-providers-2026-09-07.json` | 8,062 | 99.8% | 5,468 | 20 | 67.8% |
| `extra/zenodo-5903785/…/auto-discovered.urls` | 6,279 | 99.4% | 3,922 | 38 | 62.5% |
| `extra/chocula/candidates.tsv` | 6,232 | 83.1% | 3,017 | **1,050** | 48.4% |
| `extra/opendoar/2026/endpoints.jsonl` | 4,336 | 100% | 2,729 | 0 | 62.9% |
| `contrib/ListFriends_HISTORICAL_2025-10-08.xml` | 4,063 | 99.6% | 2,537 | 15 | 62.4% |
| `contrib/2025-06-01-base-ojs-candidates.txt` | 2,829 | 99.8% | 2,323 | 5 | 82.1% |
| `extra/pkpindex/pkp.ndjson` | 2,439 | 99.5% | 1,645 | 13 | 67.4% |
| `extra/dspace/output.csv` (Lyrasis registry) | 2,120 | 78.6% | 995 | **454** | 46.9% |
| `contrib/sites-roar.tsv` | 1,467 | 100% | 764 | 0 | 52.1% |
| `extra/openaire/openaire.csv` (2,000-row *sample*) | 1,193 | 64.8% | 570 | **420** | 47.8% |
| `extra/etd/2025-09-08-oatd.txt` | 542 | 100% | 464 | 0 | 85.6% |
| `contrib/datacite-possibly-oai.txt` | 461 | 100% | 369 | 0 | 80.0% |
| `contrib/metadaten.community-t-964.txt` | 57 | 100% | 49 | 0 | 86.0% |
| **union of all 21** | **37,608** | **94.7%** | **16,139** | **1,985** | 42.9% |

Read the right-hand columns twice. **Every registry we have ever downloaded is
already in the roster** — 96.7% of the 9-registry union, 97.1% of the
registries+dumps union — and the entire residual of 21 sources is 1,985 sites, of
which the honest ones are `chocula` (journal context homepages, need a path rule),
the Lyrasis DSpace registry (454 sites) and the OpenAIRE *sample* (420).
Conversely, **1,369 of our 16,143 live sites appear in no registry or dump at
all**: that is the corpus's independent value, ~8% of what we can harvest.

Labeled sets, for scale:

| registry | rows | what |
|---|---:|---|
| OpenDOAR 2026 | 6,181 repositories (4,182 with ROR) | institutional repos, declared software |
| BASE providers 2026-09-07 | 11,889 (11,213 on real repository software, 676 aggregators/publisher feeds) | 479,496,866 docs; 157.0M OAI-shaped, 322.5M not (DataCite, CrossRef, PMC) (§16.2) |
| PKP beacon | 30,443 install URLs → 21,285 sites | OJS installs that phone home |
| OAI `ListFriends` registry | 7,103 base URLs | the *official* protocol registry — 2.9% of our list |
| Lyrasis registry | 3,879 rows: DSpace 3,161, Fedora 387, VIVO 157, CollectionSpace 13, ArchivesSpace 11 | declared platform census |
| CORE data providers | 5,346 (5,343 with `oaiPmhUrl`) | per `extra/institutions/README.md` |
| ROAR | 1,959 URLs / 1,467 sites | |
| OpenAIRE datasources | 2,001 rows here — a *sample* of the full dump | 420 sites we do not have |
| OATD/NDLTD | 561 | theses |

Historical anchors in the repo: a 2010 paper in `README.md` says *"more than 1,700
digital library repositories world-wide"*; the authors' WOOC 2025 paper
(`extra/notes/WOOC2025-Paper028.md`) says *"more than 150,000 endpoints across
over 40,000 domains implementing OAI-PMH"*. Our own git history of
`contrib/sites.tsv` **[M]**:

```
2016-04   2,980     2022-10  67,589     2025-05 210,174
2020-01  14,887     2023-10 154,898     2025-09 225,045
2021-03  45,542     2024-04 180,814     2026-07 244,346
2022-01  46,760     2024-12 184,582     2026-09 244,347
```

The curve is a staircase of *source passes*, not a discovery asymptote: +179k
over ten years, but **+1 URL in the last fourteen months**. That flatness is not
evidence that the world is exhausted; it is evidence that the current mix of
sources is (§14.3 of `explore.md` says exactly this, and §16.9 lists what would
move again).

---

## 5. Estimating the worldwide population

### 5.1 Capture–recapture over the discovery sources **[E]**

The repo holds many partially independent instruments over the same population,
which is exactly what a capture–recapture estimator needs. At site level, let
*f₁* be sites seen by exactly one source, *S_obs* the union:

| source family | k | S_obs | f₁ | f₂ | Chao1 = S_obs + f₁²/2f₂ | 2nd-order jackknife |
|---|---:|---:|---:|---:|---:|---:|
| registries only | 8 | 28,140 | 19,901 | 4,154 | **75,811** | 45,553 |
| registries + DOI dumps | 11 | 32,262 | 17,076 | 5,414 | **59,191** | 47,786 |
| everything independent | 16 | 35,511 | 6,092 | 7,419 | 38,012 | 41,222 |
| registries (7, no PKP index) | 7 | 28,042 | — | — | — | 45,622 |
| registries + Lyrasis (9) | 9 | 28,655 | — | — | — | 46,533 |
| + DOI dumps (12) | 12 | 32,771 | — | — | — | 48,634 |

The jackknife is remarkably stable at **42,000–49,000 sites** across family
choices; Chao1 is higher (59k–76k) because it is driven by the huge singleton
mass of the PKP beacon (15,772 sites it alone saw). Positive correlation between
sources (a repository with a good web presence is findable by all of them) biases
both *downward*; heterogeneity in detectability biases Chao1 *upward*. The two
errors are real and opposite, so the defensible band is the union of the runs:

> **Worldwide sites that serve or have served OAI-PMH: ≈ 45,000–60,000, central
> estimate ~50,000.** We list 35,630 → **~70% listed**; the true share is bounded
> below by 35,630/75,811 = 47% and above by 35,630/38,012 = 94%.

Sanity check against the labeled sets: the union of the seven *repository*
registries is 12,140 sites — the "repository world" is therefore ~12k documented
domains, and the remaining ~35k of the universe is journal-publishing infrastructure.

### 5.2 Converting sites to endpoints **[E]**

Measured densities: 6.88 roster URLs per listed site, 5.87 per live site, but
endpoints cluster hard — 278 sites hold >100 endpoints each (63,701 URLs, 26% of
the list), and 12,390 sites hold exactly one. Because endpoints concentrate on
multi-tenant hosts that appear in *many* sources (and so are certainly already
known), the endpoint-level dark figure is **smaller in relative terms** than the
site-level one. Arithmetic, shown so it can be argued with:

| assumption | low | central | high |
|---|---:|---:|---:|
| sites in the world | 42,000 | 50,000 | 76,000 |
| sites already listed | 35,630 | 35,630 | 35,630 |
| unlisted sites | 6,370 | 14,370 | 40,370 |
| endpoints per *unlisted* site (small, single-repo, low-profile) | 1.0 | 2.5 | 5.0 |
| **endpoint URLs in the world** | **251,000** | **~281,000** | **~447,000** |
| of which we list | 98% | 87% | 55% |

For the *live* population, multiply sites × live-site rate × live endpoints per
live site. Our own counts act as a hard constraint — the world cannot contain
fewer than 16,143 live sites or 94,830 live endpoints — which kills the low
corners of the grid:

| sites | live rate | live sites in world | our 16,143 = | × 4–6 endpoints/site | live endpoints in world | our 94,830 = |
|---:|---:|---:|---:|---|---:|---:|
| 42,000 | 0.375 | 15,750 | 102% ⚠ | 63k–95k | 100–150% ⚠ |
| 50,000 | 0.375 | 18,750 | 86% | 75k–113k | 84–126% |
| 50,000 | 0.45 | 22,500 | 72% | 90k–135k | 70–105% |
| 76,000 | 0.375 | 28,500 | 57% | 114k–171k | 55–83% |
| 76,000 | 0.45 | 34,200 | 47% | 137k–205k | 46–69% |

Reading the admissible cells: **~100k–170k live endpoints worldwide, of which we
reach 94,830 → roughly 55–95%, central estimate ~70%.** The parameter corner that
puts us at or above 100% is not impossible — it is what you get if the unlisted
half of the universe is mostly dead sites and single-endpoint repositories — but
it should not be believed. Note the direction of the residual disagreement:
site-level estimators say the unlisted tail is large (14k–40k domains), while our
live counts say that tail is disproportionately dead or unreachable. Both readings
are consistent with §4: everything *documented* is already here, and what is
missing is either unregistered or currently not answering.

### 5.3 Institution-first denominator (independent check)

`extra/institutions/README.md`: ROR holds 134,298 organisations;
`education` 27,055 + `facility` 14,610 + `archive` 3,237 ≈ **40–45k distinct**,
of which "perhaps 30–35k are plausible repository operators". Cross-checks: WHED
~22,000 HEIs, Webometrics ~32,000, OpenAlex ~109,000 institutions. Against that,
our live sites are **4,539 academic-shaped** domains (`.edu`, `.ac.*`, `.edu.*`,
`uni*`) **[M]** — a ~13–15% ceiling on institutional coverage. The two independent
routes agree on the shape of the gap: **the journal world is nearly saturated, the
institutional world is roughly one-tenth covered.**

### 5.4 Software census (a third route)

Sum of the platform censuses that exist, times contexts per install measured in
our own corpus:

| population | basis | implied endpoints |
|---|---|---:|
| OJS journal contexts | beacon 21,285 sites × 6.2 contexts/site (ours) | 130k–200k |
| OJS **site-level** `/index.php/index/oai` | ≤ one per install (21k–30k installs) | 21k–30k |
| DSpace / DSpace-CRIS | Lyrasis 3,161 + OpenDOAR 2,512 + BASE 1,571 (union ~4k) × 1.3 paths | 5k |
| EPrints | OpenDOAR 590, BASE 481 | ~1k |
| Digital Commons | OpenDOAR 401, BASE 516 | ~1.5k |
| WEKO (JP) | BASE 598, OpenDOAR 530 | ~0.8k |
| Islandora/Fedora/Samvera/Invenio/Dataverse/Figshare/CONTENTdm/OPUS/dLibra/Pure/HAL | BASE + OpenDOAR + Lyrasis declared | 3k–5k |
| Aggregators, national portals, GLAM (Europeana ~4k providers, DPLA hubs, ISL/NDL networks) | §6 of `explore.md`, **unmined** | 3k–8k |
| **total repository-shaped** | | **~20k–40k** |
| **total incl. OJS** | | **~180k–270k live-ish**, +stale |

This bottom-up route lands *below* §5.2, which is expected — it can only count
platforms someone has catalogued, and it undercounts bespoke/hand-written
providers (our `/oai` shape alone has 15,294 URLs and 6,655 live, most of them
bespoke). Treat 5.4 as the floor, 5.2 as the working estimate.

### 5.5 Synthesis

| population | world **[E]** | listed **[M]** | live **[M]** | our share of *live* **[E]** |
|---|---:|---:|---:|---:|
| sites serving OAI-PMH | 45k–60k (jackknife 42k–49k, Chao1 to 76k) | 35,630 (≈70%) | 16,143 | 47–100%, central ~75% |
| endpoint URLs incl. stale | 250k–450k | 245,025 (55–98%) | 94,830 | — |
| live endpoint URLs | 100k–170k | — | 94,830 | 55–95%, central ~70% |
| journal-context endpoints | 150k–260k | 183,921 | 84,592 | 65–90% |
| repository endpoints | 20k–40k | ~38k non-OJS URLs, of which 12,948 are bare hostnames | 2,904 on a named platform path; ~7,300 more at bare `/oai` | **10–45%** |
| repositories with ≥1 live endpoint | 12,140 labeled sites; ~25k plausible incl. unregistered | — | 2,656 of OpenDOAR's 6,181 (43%); 6,683 of BASE's 11,213 (60%, host join = upper bound) | **~20–50%** |
| anything in a registry or DOI dump | 32,771 sites | 31,831 | 14,774 | **97.1% listed** |

The one-sentence version of the table: **we have essentially finished the job of
listing, and are maybe two-thirds of the way through the job of reaching.**

---

## 6. Where the missing endpoints actually are

Ranked by yield per unit of work, all of it already diagnosed in
`extra/explore.md` §15–§16 and `extra/institutions/README.md`:

1. **Reach, not discovery.** 150,195 roster URLs are listed and dead-as-far-as-we-know,
   but 32,644 of them are `transient` and 31,400 quarantined endpoints are 98%
   `transient` — those are measurement artifacts of our own concurrency (§15.3,
   §16.8). A clean re-sweep under the site key plus a `throttled` class is worth
   thousands of live endpoints with no new URL at all.
2. **Known-and-unreachable repositories**: 4,480 BASE providers (88.6M documents)
   whose host we list but cannot harvest; 2,670 `unresolved` + 59 `throttled`
   OpenDOAR repositories left from Stage 1 (§16.5, §15.9).
3. **OJS site-level endpoints** — 3,495 listed, ~25k plausible, 17% live today.
   One endpoint replaces hundreds of journal endpoints and turns `ListSets` into a
   discovery mechanism (§3).
4. **12,948 bare hostnames** (0.2% live): already-qualified probe targets, one
   request per sweep wasted each pass; expand them through `families.py`'s
   measured per-software path dictionary (§16.7).
5. **The 454 Lyrasis-registry sites and 420 OpenAIRE-sample sites we do not list** —
   the only genuinely undiscovered-but-documented repositories found in this
   analysis, and they come with declared software, i.e. a path rule for free.
6. **Unmined blocks**: Europeana's ~4,000 GLAM data providers, DPLA hubs, national
   libraries, theses networks (OATD's 561 are only the visible part), J-STAGE /
   CIAN / KoreaScience / eLibrary / CNKI / Garuda-Sinta, and the non-Latin-script
   web (`.ru` 2,379 and `.jp` 1,707 endpoints in the roster, WEKO at 6–16% live
   because of NII throttling, not absence).
7. **Stage 2** — derive endpoints from landing-page *shapes* in the DataCite /
   OpenAlex / Crossref dumps (§13). The current dump passes returned 108,097 OJS
   URLs and **13** repositories: the instrument, not the world, produced the 97:3
   split. This is the only method with a plausible path to >10k net-new
   repository endpoints.

---

## 7. What could make these numbers wrong

* **Independence.** The capture–recapture families are not independent samples —
  BASE ingests what OJS sites publish, Crossref/OpenAlex inherit publisher
  metadata, `oaiscrape` is derived from our own harvest (excluded from the
  estimator families for that reason). Correlation ⇒ underestimates; heterogeneity
  ⇒ overestimates. The band, not the point, is the result.
* **Site ≠ repository.** 13% of resolved endpoints live on a *different* host from
  their repository (HAL portals, `*.scholaris.ca`, platform consolidations like
  `nva.sikt.no`) (§15.4), so any host-joined coverage number, including the ones
  above, mislabels those cases.
* **`transient` means two different things** — "the server is busy" and "we were
  rude". Until they split, every reachability figure here is a floor.
* **Registry staleness.** OpenDOAR's dump carries `last_modified` values from 2023;
  the BASE file is a re-dated July pull (`explore.md` §16.2, byte-identical);
  the beacon copy is 2025-07; `ListFriends` is historical. Registries only
  shrink, so they bound *listed*, never *existing*.
* **Churn.** Sweep-to-sweep movement is ±2,500 endpoints (§15.7): 2,733 became
  live while 2,548 stopped, in one pass. Differences under ~3% are noise.
* **The unit.** The 250k–450k endpoint estimate counts URL strings. The dedup
  result (91,930 → 31,937 canonical) shows URL counts inflate ~3×, and journal
  contexts are not repositories.
* **Zone-file reality.** Roughly a third of the universe estimate is domains that
  may have been live in 2019 and are not now; nothing in the repo measures
  domain-level mortality over the unlisted tail.

---

## 8. To turn the range into a number

1. **Provenance per URL** (source, snapshot, rule id). Three rounds of `explore.md`
   have asked for it; without it no source's yield — and hence no extrapolation —
   can be weighted. This is the single highest-value change to the corpus.
2. **ROR join** (`extra/institutions/` phases 1–3, all offline). Turns "we list
   70% of sites" into "we cover X% of institutions above N works", which is the
   coverage statement the research question actually wants.
3. **A second, independent sweep of the *unlisted* tail.** The only way to replace
   the capture–recapture assumption with a measured detection probability: sample
   500 sites from the residual implied by §5.1, probe with the `families.py`
   dictionary, and read the ratio off the data.
4. **Common Crawl URL-index extraction** (`*/do/oai*`, `*/oai/request*`,
   `*verb=Identify*`) — one query, no dependence on any registry, and the only
   candidate source in the repo's history large enough to falsify §5.2 upward.
5. **Re-pull and diff the beacon, BASE and OpenDOAR on a schedule.** Delta of
   registries per quarter is a direct estimate of the rate at which the world
   grows, which today is unknown (and sets how stale any coverage % can be).

---

## 9. Appendix — how each number was produced

### 9.1 Roster numbers

```sh
# bundled snapshot, 245,025 endpoints
go run ./extra/sweepstats sweep-post-resolve-2026-09-07.json.zst
# states, hosts/sites, TLDs, shapes, errors, schedule

zstdcat sweep-post-resolve-2026-09-07.json.zst \
  | jq -r 'select(.url) | [.url,.state,(.last_class//"-"),(.records//0)] | @tsv'
```

Quoted from the newer snapshot: `extra/sweepstats-2026-09-17.md` (245,025
endpoints, 100,812 ever ok, 289,304,075 records, 62,243 hosts / 35,630 sites).

### 9.2 Source join and estimators

Site = `sweep.Site(url)` (registrable domain via the public suffix list, so
`.ac.id`, `.edu.br` work), computed by a throwaway program against the repo's own
`sweep` package, so the definition matches the scheduler:

```go
u := sweep.Seeds([]string{line})   // same cleaner the sweep uses
fmt.Printf("%s\t%s\t%s\n", sweep.Site(u[0]), sweep.Host(u[0]), u[0])
```

Per source, the URL list was read from the file in §4's table (for JSON/JSONL,
the field named `url` / `repository_url` / `oai` / `website` / `Site URL`; for
`ListFriends`, the `<baseURL>` elements). Sets were intersected with the roster's
site set and its live subset. Estimators, on the site-frequency distribution:

```
Chao1            S_hat = S_obs + f1^2 / (2*f2)
2nd-order JK     S_hat = S_obs + (k-1)/k * Σ_i |S_i \ ∪_{j≠i} S_j|
```

### 9.3 Shape classification

Regexes applied to the roster URLs, in order (first match wins): `/index\.php/[^/]+/oai`
→ OJS context; `/index\.php/index/oai` → OJS site-level; `/server/oai` → DSpace 7;
`/dspace-oai/request`; `/oai/request` → DSpace; `/cgi/oai2` → EPrints; `/do/oai` →
Digital Commons; `/oai2d` → Invenio; `^https?://[^/]+$` → bare host; `/oai/?$`;
else other. `extra/explore.md` §11.1 has the same table on the pre-resolve roster.

### 9.4 Files behind the claims

| claim | file |
|---|---|
| 245,025 roster, states, classes, errors | `sweep-post-resolve-2026-09-07.json.zst`, `extra/sweepstats-2026-09-17.md` |
| 31,937 primary / 27,013 variant / 32,960 subset / 20 aggregator | `extra/repodata/report-2026-10-07-primary.md` |
| BASE 11,889 rows, 67.3% non-OAI documents, 4,480 unreached providers | `extra/base/providers/base-providers-2026-09-07.json`, `extra/explore.md` §16 |
| OpenDOAR 6,181 repositories, 43% live after Stage 1 | `extra/opendoar/2026/endpoints.jsonl`, `extra/explore.md` §12, §15 |
| ROR 134,298 orgs, 40–45k addressable, 4,268 academic live sites | `extra/institutions/README.md` |
| "150,000 endpoints across 40,000 domains" | `extra/notes/WOOC2025-Paper028.md` |
| discovery staircase | `git log --follow contrib/sites.tsv` |
