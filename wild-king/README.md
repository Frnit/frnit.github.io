# Wild King – why are casts getting cancelled?

**Goal:** find out why the Wild King boss (unit *Valdrus Blackthorne*) cancels spell mechanics. In the logs these show up as `Begin Cast … Canceled` rows that never complete.

**Status:** open – root cause **strongly supported**, not confirmed from the boss script. Last updated 2026-12-13. Contributions welcome (see [How to help](#how-to-help)).

Labels used on this page:

- **Confirmed** – read directly from the log data.
- **Strongly supported** – consistent across both reports, with no counter-examples found.
- **Hypothesis** – plausible, not yet tested.
- **Unresolved** – open question.

---

## Update 2026-12-13 (b): 15 public reports, 179 pulls

Thirteen more public reports were added from the Warcraft Logs rankings for this boss, all read through the API. The full list is under [Sources](#sources).

**Confirmed across all 15 reports:**

| Period (report date, UTC) | Reports | Pulls (kills) | Dreamfall / Convoke | Dreamfall or Convoke interrupted by a form change | Pulls where a mechanic was lost |
|---|---|---|---|---|---|
| 2026-12-09 – 2026-12-10 | 10 | 127 (10) | 3-second casts in every report | **22 times**: Dreamfall 12, Convoke 10. All 22 were lost for the rest of the pull; In 21 of them the form change started within 0–2 ms, and in one 10 ms later. | 19 of 127 (15 %) |
| 2026-12-11 – 2026-12-13 | 5 | 52 (4) | instant in every report | **0** | 0 |

- **Confirmed:** the change from cast to instant happened between 2026-12-10 and 2026-12-11. It is seen in every report on both sides of that date.
- **Confirmed:** in the cast-time period, **7 of the 10 kills** were pulls where Dreamfall or Convoke was lost. Of all 127 pulls in that period, only 19 lost a mechanic.
  - Kills that lost a mechanic: `fWdXQPJrxnjbTy8G` #108, `kGFMpLTQfNHrj6D9` #130, `r6KTLdhcAPHMYGaw` #73, `93gRjXxPW8LfGma4` #16, `KNaZWfHy6v4hkxbm` #4, `NMntKfXWzQbT9mgZ` #46 and `vrW3bwcFGM4q2KnH` #28.
  - **Hypothesis:** a lost Dreamfall or Convoke makes the fight easier. Whether this caused those kills is not proven.
- **Confirmed:** 0 player interrupts in all 179 pulls.
- **Unresolved:** two pulls of about two minutes have no Dreamfall and no cancel (`fWdXQPJrxnjbTy8G` #90, 1:59; `NMntKfXWzQbT9mgZ` #35, 2:10).
- **Not found:** the eight original screenshots do not match any pull in any of the 15 reports, even with a looser search (two matching events within ±3 ms). They come from a report not listed here.

## 1. Executive summary

- **Strongly supported:** the boss has one cast slot, and its timed abilities are not queued. When an ability's timer comes due while the boss is casting, the current cast is interrupted.
- **Confirmed:** the interrupted ability is not retried. For Dreamfall and Convoke the Spirits this means the mechanic does nothing at all for the rest of the pull: no damage, no debuffs and no boss buff.
- **Confirmed:** the boss's behaviour differs between the two reports.

  | | Report 1 (2026-12-09) | Report 2 (2026-12-11) |
  |---|---|---|
  | Dreamfall and Convoke | 3-second casts | instant casts |
  | What gets interrupted | a form change that starts in the same millisecond can interrupt Dreamfall or Convoke, and the mechanic is lost | when the Dreamfall or Convoke timer comes due, the boss cancels its current cast, fires the instant on its next update (about 1.2 s or 2.4 s later) and starts another cast in the same millisecond |
  | Dreamfall / Convoke lost | yes, in 3 and 2 pulls | Dreamfall never; Convoke unresolved for one pull |

  The second pattern in report 2 is exactly what screenshots 6 and 8 show.
- **Confirmed:** the cancels are not caused by players. There are 0 player interrupts in 44 pulls, no stuns or other crowd control on the boss in report 1, and the boss is not moving when the cast starts.

---

## 2. Reports and sample size

| | Report 1 | Report 2 |
|---|---|---|
| Warcraft Logs code | `fWdXQPJrxnjbTy8G` | `nhpmVxyHBG2WNPk6` |
| Report title / date (UTC) | "Dungeons", 2026-12-09 | "Hyjal Summit", 2026-12-11 |
| Difficulty / size | 3 / 20 | 3 / 20 |
| Wild King encounter pulls | 24 (fights 84–108 except 89): 23 wipes, 1 kill | 20 (fights 21–41 except 32): 20 wipes |
| Not counted | fight 89: a 6-second segment with no encounter result | – |
| Boss casts not completed | 40 (see 5.1) | 18 |

Both reports were read through the Warcraft Logs API (v2). The original eight screenshots are kept in section 11.

---

## 3. Confirmed observations

### 3.1 Report 1: Dreamfall and Convoke lost to a form change

In all five cases, a form change begins in the **same millisecond** and completes about 3 s later. The lost mechanic **never happens later in that pull**. There is no Dreamfall damage (1269185), no per-player Dreamfall events (1327341) and no Dreamfall buff on the boss (1269045).

| Pull | Time | Cancelled | Form that started instead | Effect |
|---|---|---|---|---|
| 84 | 00:58.281 | Dreamfall | Thunder Lizard Form | no Dreamfall in the pull (pull lasted 5:22) |
| 84 | 02:20.032 | Convoke the Spirits | Thunder Lizard Form | no Convoke in the pull |
| 85 | 00:57.106 | Dreamfall | Thunder Lizard Form | no Dreamfall in the pull (pull lasted 6:40) |
| 103 | 00:56.603 | Dreamfall | Thunder Lizard Form | no Dreamfall in the pull (pull lasted 11:42) |
| 108 | 03:37.524 | Convoke the Spirits | Spider Form | no Convoke in the pull |

Dreamfall happens exactly once in each of the other 20 Report 1 encounter pulls except pull 90. Pull 90 (1:59) has no Dreamfall at all and no Dreamfall Begin Cast, with no cancel to explain it (**unresolved**).

### 3.2 Report 2: the current cast is cancelled before an instant Dreamfall or Convoke

- In report 2, Dreamfall (1269045) and Convoke (1269047) **never have a Begin Cast row**: 20 of 20 Dreamfalls and 18 of 18 Convokes are instant.
- In 10 of the 16 cancels where the boss acts again before the fight ends, the boss's next action is an instant Dreamfall or Convoke, 1.2–1.6 s (8) or about 2.4 s (2) later. The boss usually begins a new cast in the same millisecond (+1–3 ms).

Example, pull 24:

```text
00:54.674  Begin Cast  Cosmic Wrath        – not completed
00:55.880  Cast        Dreamfall            (instant, +1.206 s)
00:55.882  Begin Cast  Cosmic Wrath
```

- Dreamfall happens in **all 20 pulls** of report 2.

### 3.3 Form changes are skipped, not delayed

A form change cancelled this way is not retried. The next form change comes about 35–38 s after the cancel. When the ~00:57 form change completes normally, the next one comes about 45 s later.

Cases:

- Report 1: pulls 85, 87, 88, 91, 99 (twice), 100 and 102.
- Report 2: pulls 31, 36 and 40.

### 3.4 Not every interrupted spell is lost for the whole pull

Cosmic Wrath (filler) is simply cast again. In report 1, pull 105, Savage Slam is cancelled at 01:27.890 but cast normally at 03:22.776. "Lost" in this page means **that one use** of the ability is lost. Only Dreamfall and Convoke (one use per pull) are lost for the rest of the pull.

---

## 4. Spell ID mapping

| Spell ID | Name | What it is (from the events) | Report 1 | Report 2 |
|---|---|---|---|---|
| 1269045 | Dreamfall | boss cast; applies a buff on the boss | Begin Cast 23, Cast 20 (cast time 2 991–3 014 ms) | Begin Cast 0, Cast 20 (instant) |
| 1327341 | Dreamfall | per-player Cast rows, plus apply/remove debuff and some damage | Cast 601 | Cast 609 |
| 1269185 | Dreamfall | repeated damage on players; first hit about 2.0 s after the boss's cast | 38 753 damage events | 31 726 damage events |
| 1269047 | Convoke the Spirits | boss cast; applies a buff on the boss | Begin Cast 23, Cast 21 | Begin Cast 0, Cast 18 (instant) |
| 1269510 | Convoke the Spirits | related effect (not analysed yet) | | |
| 1270643, 1270810 / 1270648 | Unstable Dream / Dreamless Waking | related effects (not analysed yet) | | |

Notes:

- **Confirmed:** 1327341 and 1269185 never appear in a pull without a completed 1269045 cast earlier in the same pull.
- In report 1, 289 of the 601 per-player 1327341 rows come within 80 ms of the boss's cast. The rest are spread out, and 100 come more than 10 s later, so the effect keeps producing rows while it lasts.
- In report 2, the delay depends on what the boss does next. When the boss begins another cast in the same millisecond as the instant Dreamfall (12 pulls), the first 1327341 row comes 2.0–3.2 s later. Otherwise (8 pulls) it comes within about 50 ms.
- The single Dreamfall rows in screenshots 6 and 8 most likely show the boss's own instant cast (1269045), as in report 2. The spell ID could not be verified because those screenshots were not found in either report (see 6.2).

---

## 5. Cancellation timeline

### 5.1 Counts (report 1)

| | Count |
|---|---|
| Begin Casts not completed | 40 |
| – fight ended before the boss acted again (uncertain) | 2 (fight 89 Cosmic Wrath 00:04.607; fight 91 Dread Raven Form 03:43.046) |
| – real cancels (boss acted again) | **38** |

The 38 real cancels by spell: Cosmic Wrath 24, Dread Raven Form 4, Dreamfall 3, Spider Form 3, Convoke 2, Thunder Lizard Form 1, Savage Slam 1.

Report 2: 18 not completed, 2 at fight end, **16 real cancels**: Cosmic Wrath 13, Thunder Lizard Form 2, Spider Form 1.

### 5.2 When collisions happen

The timers seen in both reports:

| Time from pull | Event |
|---|---|
| ~00:20 | 1st form change |
| ~00:52–01:04 | Dreamfall (in some pulls a late variant at ~01:30–01:40 instead) and the 2nd form change at ~00:57 |
| ~01:42 | 3rd form change |
| ~02:05–02:35 | Convoke and the 4th form change at ~02:17–02:20 |
| ~03:00–03:45 | more form changes; Convoke later in some pulls |

Almost every mechanic cancel is in the ~00:57 or ~02:17 window, or at report 1 pull 108's 03:37.

### 5.3 Gap from the cancel to the boss's next action

The time measured is from the cancelled **Begin Cast** to the next boss event. The exact moment of the interrupt is not in the log.

| Gap | Report 1 (n=38) | Report 2 (n=16) |
|---|---|---|
| 0 ms (same millisecond) | 5 | 0 |
| 1 198–1 226 ms | 13 | 10 |
| 1 386–1 609 ms | 0 | 2 |
| 2 409–2 445 ms | 11 | 4 |
| other (805, 2 032, 2 037, 2 144, 2 828, 2 983, 3 633, 3 648, 7 299 ms) | 9 | 0 |

**Hypothesis:** the boss AI updates about every 1.2 s, and a new cast can start only on an update. This fits most, but not all, gaps.

---

## 6. Cross-report validation

### 6.1 What repeats in report 2

- **Repeats:** the boss cancels its cast when a timed ability comes due; the cancelled form change is skipped; the gaps of about 1.2 s and 2.4 s; the collision windows at ~00:57 and ~02:17.
- **Differs:** Dreamfall and Convoke are instant in report 2, so a form change cannot interrupt them, and Dreamfall is never lost. The change happened between 2026-12-09 and 2026-12-11. Whether it was a server change is **unresolved**.

### 6.2 Where the screenshots come from

All eight screenshots were compared with every Wild King pull in both reports, matching each event's spell, type and time to within ±3 ms. **None of them match.** They come from some other report or reports.

- Screenshots 1–5 and 7 show the report 1 pattern: Dreamfall or Convoke as a 3-second cast that a form change interrupts.
- Screenshots 6 and 8 show the report 2 pattern: a cast is cancelled, then about 1.2–2.0 s later an instant Dreamfall appears together with another spell.

The raw report link for the screenshots would let us check this directly.

---

## 7. Competing hypotheses

| ID | Hypothesis | Status |
|---|---|---|
| H1 | Form changes take priority over other mechanics. | **Not supported as stated.** In report 1 a form change replaced Dreamfall or Convoke 5 times. In both reports Dreamfall or Convoke also cancelled a form change (report 1: 8 times; report 2: 3 times). Whichever timer comes due *second* seems to win. |
| H2 | Timers that come due together overwrite each other; the boss has one cast slot and no queue. | **Strongly supported.** |
| H3 | Dreamfall has a separate instant version or trigger. | **Partly confirmed.** In report 2 the same spell ID (1269045) is instant; in report 1 it has a 3-second cast. No separate instant spell ID exists for the boss's cast. |
| H4 | Something external causes the cancel. | **Ruled out for the checks made.** 0 player interrupts (44 pulls). No stuns, silences or other crowd control on the boss in report 1; Taunt and Challenging Shout appear, but none near a cancel. Report 1: no boss movement in −50…+600 ms around the Begin Cast (35 of 38 cancels had position data). Three Cosmic Wrath cases show some movement before the next cast (report 1 pulls 96 01:34.415, 99 00:02.279 and 99 04:08.551). **Not yet checked:** target or threat changes, line of sight, and crowd control in report 2. |
| H5 | It is only how Warcraft Logs shows the events. | **Ruled out for Dreamfall and Convoke.** The lost casts have no damage, debuffs or buffs afterwards. |
| H6 | The boss's form or phase, or an earlier mechanic, changes which timed spell runs. | **Unresolved.** Dreamfall comes either at ~57 s or at ~91 s, so something decides between the two timings. |

---

## 8. Remaining uncertainties

- Why Dreamfall and Convoke were 3-second casts on 2026-12-09 and instant on 2026-12-11.
- Report 2, pull 35: no Convoke before the wipe at 2:37. Convoke times in report 2 range from 2:05 to 2:35, so it is unclear whether it was due.
- What decides the early (~57 s) or late (~91 s) Dreamfall timing.
- Report 1, pull 90: no Dreamfall at all, with no cancel to explain it.
- The 9 Report 1 gaps that do not fit the ~1.2 s pattern.
- The source report of the eight screenshots.

---

## 9. Potential script fixes (for whoever maintains the boss)

1. Do not let a timed ability interrupt a cast in progress. Queue it and start it when the current cast ends.
2. Or, if an ability's cast is interrupted, reschedule it (for example 1–2 s later) instead of dropping it.
3. At minimum, never let a form-change timer interrupt Dreamfall or Convoke. These are one-use-per-pull mechanics.

---

## 10. Reproduction instructions

1. Create a Warcraft Logs API client (client-credentials flow) and get a token from `https://www.warcraftlogs.com/oauth/token`.
2. Query `https://www.warcraftlogs.com/api/v2/client`:
   - `reportData.report(code).fights` to find the Wild King fights;
   - `events(dataType: Casts, hostilityType: Enemies)` for the boss's Begin Cast and Cast rows;
   - `Interrupts`, `Debuffs`, `DamageTaken` and `Buffs` for the checks in sections 3 and 7.
3. A Begin Cast counts as **cancelled** if no Cast of the same spell from the boss follows before the boss's next Begin Cast. Cases where the fight ends first are counted separately.
4. Boss positions come from `DamageTaken` events on the boss with `includeResources: true` (`resourceActor = 2`).

---

## 11. Original screenshots

Timestamps are relative to the start of each pull. These eight screenshots started the investigation. Section 6.2 explains why they are not from reports 1 or 2.

| # | Time | Event | Note |
|---|------|-------|------|
| **1** | 00:57.027 | Begin Cast **Dreamfall** – *Canceled* | |
| | 00:57.028 | Begin Cast **Dread Raven Form** (3.00 s) | +1 ms after the cancel |
| | 01:00.032 | Cast Dread Raven Form | completes |
| **2** | 02:17.163 | Cast Cosmic Wrath (1.99 s) | |
| | 02:18.240 | Begin Cast **Convoke the Spirits** – *Canceled* | +1.077 s after Cosmic Wrath |
| | 02:18.241 | Begin Cast **Spider Form** (3.00 s) | +1 ms after the cancel |
| | 02:21.243 | Cast Spider Form | completes |
| **3** | 00:45.869 | Cast Malignancy | |
| | 00:55.569 | Begin Cast **Dreamfall** – *Canceled* | |
| | 00:55.569 | Begin Cast **Thunder Lizard Form** (3.01 s) | same millisecond |
| | 00:58.580 | Cast Thunder Lizard Form | completes |
| **4** | 02:16.521 | Cast Cosmic Wrath (2.00 s) | |
| | 02:16.954 | Begin Cast **Thunder Lizard Form** – *Canceled* | +0.433 s after Cosmic Wrath |
| | 02:19.393 | Begin Cast **Convoke the Spirits** (3.00 s) | +2.439 s gap, nothing in between |
| | 02:22.395 | Cast Convoke the Spirits | completes |
| **5** | 02:19.035 | Begin Cast **Convoke the Spirits** – *Canceled* | |
| | 02:19.036 | Begin Cast **Spider Form** (3.01 s) | +1 ms after the cancel |
| | 02:22.045 | Cast Spider Form | completes |
| **6** | 00:33.211 | Begin Cast Savage Slam (3.00 s) | |
| | 00:36.212 | Cast Savage Slam | completes normally |
| | 00:37.287 | Cast Chain Lightning | |
| | 00:44.999 | Begin Cast **Savage Slam** – *Canceled* | |
| | 00:46.971 | Cast **Dreamfall** | no Begin Cast row → instant; +1.972 s gap |
| | 00:46.971 | Cast Chain Lightning | same millisecond as Dreamfall |
| **7** | 02:16.801 | Begin Cast Cosmic Wrath (2.00 s) | |
| | 02:18.800 | Cast Cosmic Wrath | completes |
| | 02:19.229 | Begin Cast **Convoke the Spirits** – *Canceled* | +0.429 s after Cosmic Wrath |
| | 02:19.230 | Begin Cast **Thunder Lizard Form** (3.01 s) | +1 ms after the cancel |
| | 02:22.241 | Cast Thunder Lizard Form | completes |
| **8** | 00:55.653 | Cast Savage Slam (3.01 s) | completes |
| | 00:55.887 | Begin Cast **Dread Raven Form** – *Canceled* | +0.234 s after Savage Slam |
| | 00:57.123 | Cast **Dreamfall** | no Begin Cast row → instant; +1.236 s gap |
| | 00:57.123 | Begin Cast Cosmic Wrath (2.01 s) | same millisecond as Dreamfall |

<details>
<summary>Screenshots</summary>

<p>1<br><img src="images/sample-1.png" alt="Sample 1"></p>
<p>2<br><img src="images/sample-2.png" alt="Sample 2"></p>
<p>3<br><img src="images/sample-3.png" alt="Sample 3"></p>
<p>4<br><img src="images/sample-4.png" alt="Sample 4"></p>
<p>5<br><img src="images/sample-5.png" alt="Sample 5"></p>
<p>6<br><img src="images/sample-6.png" alt="Sample 6"></p>
<p>7<br><img src="images/sample-7.png" alt="Sample 7"></p>
<p>8<br><img src="images/sample-8.png" alt="Sample 8"></p>

</details>

---

## Sources

All reports are public. They were taken from the [Warcraft Logs rankings for this boss](https://forever.warcraftlogs.com/zone/rankings/3002?metric=progress&partition=1&boss=3349).

| Report | Date (UTC) | Dreamfall / Convoke |
|---|---|---|
| [fWdXQPJrxnjbTy8G](https://forever.warcraftlogs.com/reports/fWdXQPJrxnjbTy8G) | 2026-12-09 | cast |
| [CyXZ1w3aq6nYNpJf](https://forever.warcraftlogs.com/reports/CyXZ1w3aq6nYNpJf?boss=3349&difficulty=3&type=casts&view=events&hostility=1) | 2026-12-09 | cast |
| [GxCpwQB94D8jnatZ](https://forever.warcraftlogs.com/reports/GxCpwQB94D8jnatZ?boss=3349&difficulty=3&type=casts&view=events&hostility=1) | 2026-12-09 | cast |
| [kGFMpLTQfNHrj6D9](https://forever.warcraftlogs.com/reports/kGFMpLTQfNHrj6D9?boss=3349&difficulty=3&type=casts&view=events&hostility=1) | 2026-12-09 | cast |
| [r6KTLdhcAPHMYGaw](https://forever.warcraftlogs.com/reports/r6KTLdhcAPHMYGaw?boss=3349&difficulty=3&type=casts&view=events&hostility=1) | 2026-12-09 | cast |
| [93gRjXxPW8LfGma4](https://forever.warcraftlogs.com/reports/93gRjXxPW8LfGma4?fight=16&type=casts&view=events&hostility=1) | 2026-12-10 | cast |
| [KNaZWfHy6v4hkxbm](https://forever.warcraftlogs.com/reports/KNaZWfHy6v4hkxbm?boss=-2&difficulty=0&type=casts&hostility=1&view=events) | 2026-12-10 | cast |
| [LGnRt1kv6YxdwBHM](https://forever.warcraftlogs.com/reports/LGnRt1kv6YxdwBHM?boss=-2&difficulty=0&type=casts&view=events&hostility=1) | 2026-12-10 | cast |
| [NMntKfXWzQbT9mgZ](https://forever.warcraftlogs.com/reports/NMntKfXWzQbT9mgZ?fight=46&hostility=1&view=events) | 2026-12-10 | cast |
| [vrW3bwcFGM4q2KnH](https://forever.warcraftlogs.com/reports/vrW3bwcFGM4q2KnH?fight=28&type=casts&hostility=1&view=events) | 2026-12-10 | cast |
| [nhpmVxyHBG2WNPk6](https://forever.warcraftlogs.com/reports/nhpmVxyHBG2WNPk6?boss=3349&difficulty=3&wipes=1) | 2026-12-11 | instant |
| [7JZYnp3w6PAQXrCm](https://forever.warcraftlogs.com/reports/7JZYnp3w6PAQXrCm?fight=last&view=events&type=casts&hostility=1) | 2026-12-13 | instant |
| [8dbLJNRBcv7mCTDt](https://forever.warcraftlogs.com/reports/8dbLJNRBcv7mCTDt?type=casts&boss=3349&difficulty=3&view=events&hostility=1) | 2026-12-13 | instant |
| [CQn9pqzXWDdgF4aT](https://forever.warcraftlogs.com/reports/CQn9pqzXWDdgF4aT?fight=3&type=casts&view=events&hostility=1) | 2026-12-13 | instant |
| [cTZKWzgfA6BYq14b](https://forever.warcraftlogs.com/reports/cTZKWzgfA6BYq14b?type=casts&boss=3349&difficulty=3&view=events) | 2026-12-13 | instant |

---

## How to help

Open an issue or a pull request with:

1. A Warcraft Logs report link (the report the screenshots came from is especially useful).
2. The pull's date and difficulty, and whether it was a kill or a wipe.
3. Anything the group did to the boss around a cancel: crowd control, taunts, line of sight.
