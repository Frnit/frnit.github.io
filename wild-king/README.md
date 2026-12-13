# Wild King – why are casts getting cancelled?

**Goal:** find out why the Wild King boss (unit *Valdrus Blackthorne*) cancels spell mechanics. In the logs these show up as `Begin Cast … Canceled` rows that never complete.

**Status (2026-12-13):**

- **Original issue: FIXED – officially confirmed by Blizzard.** The [WoW: Forever hotfix list](https://worldofwarcraft.blizzard.com/en-us/news/24315281/wow-forever-hotfixes-december-1-2026), under *December 10, 2026 → Hyjal Summit → The Wild King*, says: "Fixed an issue that sometimes prevented the Wild King from casting Dreamfall or Convoke the Spirits."
- **Fix independently verified through combat logs.** The change happens between 2026-12-11 01:41 and 01:45 UTC (2026-12-10 17:41–17:45 US Pacific).
- **Residual cast cancellations: under investigation.** They are not classified as a bug.

Contributions welcome (see [How to help](#how-to-help)).

> ## Current understanding (2026-12-13)
>
> **The original issue was a timer collision.**
>
> - **Confirmed by Blizzard and the logs:** the symptom was real, and it is fixed.
> - **Strongly supported, but how the server implements it is not known:** the most likely explanation is that the boss has one cast slot and its timed abilities are not queued. When an ability's timer comes due while the boss is casting, the current cast is interrupted, and the interrupted ability is not retried that cycle.
>
> - **Before the fix**, Dreamfall and Convoke the Spirits were 3-second casts. A form change that came due at the same moment interrupted them, and the mechanic was lost for the rest of the pull. This happened **30 times out of 30**. In **10 of the 13 kills** from that period, Dreamfall or Convoke had been lost. *(Confirmed.)*
> - **The fix made Dreamfall and Convoke instant.** Since then they cannot be interrupted, and they were never lost: 0 times in 119 pulls. *(Confirmed.)*
> - **The same hotfix entry appears in the logs at the same moment.** Two other changes from that entry show up in the same pull-to-pull window:
>   - Dreamfall damage per hit dropped by 8.4 % (entry: −10 %).
>   - The boss's melee damage per hit dropped by 29 % (entry: "All enemies' melee damage reduced by 25 %" in Hyjal Summit).
>
>   *(Confirmed.)*
> - **Gameplay impact before the fix (confirmed from logs):** a lost Dreamfall made the fight much easier. See [Gameplay impact](#gameplay-impact-of-a-lost-dreamfall-or-convoke).
>   - Dreamfall is a raid-wide damage effect. Once cast, it lasts until the end of the pull and makes up about 60 % of all damage the raid takes.
>   - Between 1:00 and 3:00 into the pull, raid damage taken was a median **1 139 DTPS** when Dreamfall had been lost, against **4 234 DTPS** when it happened.
>   - Among pulls of 100 s or more, **38 %** of pulls that lost Dreamfall or Convoke were kills, against **2 %** of the others.
> - **Residual cancels after the fix (separate question, not classified as a bug):** the instant Dreamfall and Convoke still interrupt the boss's current cast, and the interrupted form change or Savage Slam is skipped. *(Confirmed.)*
>   - **How often:** 32 times in 30 of 119 pulls (**25 %** of pulls), and in 3 of 9 kills.
>   - **What came next:** in 27 of the 32 cases the boss's next action was Dreamfall or Convoke; in 5 it was Wild Form.
>   - **Form changes (20):** no form buff follows (Codex's check: 0 of 20, against 657 of 657 completed form changes). The next form change comes 38–40 s later, so the gap between successful form changes grows from about 37 s to 70–81 s.
>   - **Savage Slam (12):** in 3 cases it is cast again 11–15 s later. In 9 cases a form change or Wild Form comes first, so the long wait for the next Savage Slam (median 74 s) mostly reflects the boss's form, not a lost cast.
>   - **Effect on difficulty: unresolved.**> - **Other causes of filler-spell cancels:**
>   - the boss's target died (33 cancels);
>   - the boss is about to change to Wild Form (26 cancels).
>
>   See [Target switches, threat and taunts](#target-switches-threat-and-taunts).
> - **Ruled out:**
>   - player interrupts (0 in 281 pulls);
>   - taunts;
>   - immunity effects;
>   - Warcraft Logs display artefacts.
> - **Not yet explained:**
>   - the ~1.2 s rhythm at which the boss starts its next cast after an interrupt;
>   - what decides the early (~57 s) or late (~91 s) Dreamfall;
>   - 4 pulls with no Dreamfall or Convoke and no cancel;
>   - screenshots 1, 2, 7 and 8.
Labels used on this page:

- **Confirmed** – read directly from the log data.
- **Strongly supported** – consistent across all reports, with no counter-examples found.
- **Hypothesis** – plausible, not yet tested.
- **Unresolved** – open question.

---

## Update 2026-12-13 (c): 24 public reports, 281 pulls – when the boss changed

All reports were read through the Warcraft Logs API. Times below are each pull's start time in UTC, taken from the logs. The full list of reports is under [Sources](#sources).

### The change happened on 2026-12-11 between 01:41 and 01:45 UTC (confirmed)

Every pull was classified by how Dreamfall and Convoke appear in it. **No pull is out of order**: there is no instant-mode pull before the change and no cast-mode pull after it. The boundary falls inside a single report, `qarmR9JQhXdHfCTt`:

| Pull | Time (UTC) | Dreamfall | Convoke the Spirits |
|---|---|---|---|
| 7 | 01:29–01:32 | 3 s cast (Begin Cast → Cast) | 3 s cast |
| 8 | 01:37–01:41 | 3 s cast | 3 s cast |
| 9 | 01:45–01:49 | **instant** | **instant** |
| 10 | 01:53–01:57 | instant | instant |

**Assessment:** the boss was changed on the server between those two pulls, while that group was raiding. The timestamps come from each logger's own clock. All 24 reports still line up without a single contradiction.

### Before and after the change (confirmed)

| | Before: 2026-12-10 02:40 – 2026-12-11 01:41 | After: 2026-12-11 01:45 – 2026-12-13 16:53 |
|---|---|---|
| Pulls (kills) | 158 (13) | 119 (9) |
| Dreamfall / Convoke | 3-second casts | instant |
| Boss casts cancelled | 171 | 95 |
| Dreamfall or Convoke cancelled | **30** (Dreamfall 17, Convoke 13). The form change started within 0–2 ms in 29 cases and 10 ms later in one. **All 30 were lost for the rest of the pull.** | **0** |
| Pulls where a mechanic was lost | 26 of 158 (16 %) | 0 |
| Kills in a pull where a mechanic was lost | **10 of 13** | 0 of 9 |

Four pulls are not counted in either period because they have no Dreamfall or Convoke. Two are under one minute long; the other two are about two minutes (`fWdXQPJrxnjbTy8G` #90 and `NMntKfXWzQbT9mgZ` #35).

### Cancels still happen after the change (confirmed)

After the change the boss still cancels its own casts. That happened 95 times:

- Cosmic Wrath 63
- Savage Slam 12
- form changes 20 (Thunder Lizard 9, Spider 6, Dread Raven 5)

In 43 of those 95 cancels, the boss's next action is an instant Dreamfall or Convoke.

The mechanism is unchanged: when a timed ability comes due, the boss interrupts whatever it is casting. Since Dreamfall and Convoke became instant, there is nothing left to interrupt in them, so they always happen. The interrupted spell is still dropped, though, so a form change or Savage Slam is skipped that time.

### Other results

- **Confirmed:** 0 player interrupts in all 281 pulls.
- **Hypothesis:** a lost Dreamfall or Convoke makes the fight easier. Ten of the 13 pre-change kills were pulls where one was lost, which suggests this, but does not prove it.
- **Screenshots identified:** four of the eight original screenshots were found, with every event matching to the millisecond. All four are kills.

  | Screenshot | Report, pull | Time (UTC) | Notes |
  |---|---|---|---|
  | 3 and 4 | `mXG3KnghCFPBbH2W` #8 | 2026-12-10 23:57 | before the change; Dreamfall was lost in this kill |
  | 5 | `6JRwrLHnTGKfPZkt` #8 | 2026-12-11 00:20 | before the change; Convoke was lost in this kill |
  | 6 | `qF2r6Ldva9ZxNKjW` #17 | 2026-12-11 07:03 | after the change; the Dreamfall row is the boss's own instant cast (spell 1269045) |

  Screenshots 1, 2, 7 and 8 do not match any pull in the 24 reports.
## Gameplay impact of a lost Dreamfall or Convoke

This covers the pre-fix pulls (10–11 December 2026) in 24 reports. Damage figures are `amount + absorbed` from Warcraft Logs damage-taken events.

### Where the ~2 000 DTPS comes from (confirmed)

A player reported that losing a mechanic removed roughly 2 000 damage taken per second. The logs show where that comes from:

- **Dreamfall's damage (spell 1269185)** is the largest source of damage the raid takes on this boss: about **59 %** of it before the fix and **64 %** after.
- **Averaged over whole pulls**, Dreamfall alone is **1 965 raid DTPS** before the fix and **2 321 after**. This is raid-total damage per second over all pull time, which matches the reported ~2 000.
- **While it is active**, a single Dreamfall deals a median of **~3 000 raid DTPS** to all 20 players (about 150 DTPS per player).
- **Duration:** it starts about 2 s after the cast and **lasts until the end of the pull**. The hit rate stays at 9.4–10.2 hits/s through every 30 s window, so it does not grow or fade.
- **Per use:** a median of 635 000 total damage before the fix (703 000 after), about 32 000–35 000 per player.
- **Peak raid damage from Dreamfall alone** in the worst 1 / 3 / 5 / 10 s windows: 7 200 / 14 100 / 21 000 / 41 200.
- **Convoke the Spirits** has no damage spell of its own. Its damage comes through the adds it creates; see the next section.

### Convoke the Spirits: Wild Spirit adds and Detonate (confirmed)

A player's description of the mechanic: Convoke creates adds that fixate a player and explode (Detonate) in an area of about 15 yards when they reach them. The logs confirm this chain:

- **Wild Spirit adds come only from Convoke.** Their first action comes a median **10.4 s after Convoke**, in 265 pulls. No pull has Wild Spirit activity before Convoke.
- **Detonate (spell 1269508)** damage starts at the earliest 10.4 s after Convoke. It goes on for the rest of the pull, because the adds keep coming.
- **Detonate is the most common cause of death on this boss.** It accounts for **31 %** of all player deaths before the fix (925 of 2 995) and **34 %** after (838 of 2 433).
- **Detonate dominates the deaths that start a wipe.** Counting the first five deaths of each wipe, Detonate caused **45 %** before the fix and **51 %** after. The next most common cause is Chain Lightning at 20–21 %.

**When Convoke was lost before the fix, Detonate disappeared completely:**

| Pre-fix pulls lasting ≥ 185 s | Pulls | Wild Spirit casts (median) | Detonate damage (median) | Detonate deaths | Kills |
|---|---|---|---|---|---|
| Convoke happened | 137 | 51 | 32 075 | 907 (in 129 pulls) | 5 |
| Convoke lost | 13 | **0** | **0** | **0** | **8** |

**Summary:**

- A lost Dreamfall removed about 60 % of the raid's incoming damage.
- A lost Convoke removed the most common cause of wipes.
- Both were lost in some pulls, for example `fWdXQPJrxnjbTy8G` #84, `kGFMpLTQfNHrj6D9` #130 and `NMntKfXWzQbT9mgZ` #46.

This analysis includes report `DHcN3gnV4pTxr6W7` (6 post-fix pulls, all wipes), so it covers 25 reports.
### Raid damage taken (confirmed)

| Pulls (lasting ≥ 180 s) | Pulls | Median raid DTPS, 1:00–3:00 into the pull |
|---|---|---|
| Before the fix, Dreamfall happened | 134 | 4 234 |
| Before the fix, Dreamfall lost | 17 | **1 139 (−73 %)** |
| After the fix | 113 | 4 041 |

### Kills (confirmed counts; the cause is strongly supported, not proven)

Only pulls that lasted long enough to reach the mechanic's normal time are counted. Confidence intervals are Wilson 95 %.

| Comparable pulls before the fix | Pulls | Kills | Kill rate (95 % CI) |
|---|---|---|---|
| ≥ 100 s, Dreamfall happened | 141 | 8 | 5.7 % (3–11 %) |
| ≥ 100 s, Dreamfall lost | 17 | 5 | **29.4 % (13–53 %)** |
| ≥ 185 s, Convoke happened | 137 | 5 | 3.6 % (2–8 %) |
| ≥ 185 s, Convoke lost | 13 | 8 | **61.5 % (36–82 %)** |
| ≥ 100 s, neither lost | 134 | 3 | 2.2 % (1–6 %) |
| ≥ 100 s, Dreamfall or Convoke lost | 26 | 10 | **38.5 % (22–57 %)** |

**Comparison within each raid group:**

- **11 reports** have at least one pull with a lost mechanic, and every one of them has a kill. In **10 of the 11**, the kill came in a pull where the mechanic was lost.
- The exception is `LGnRt1kv6YxdwBHM`. It killed the boss in a pull where nothing was lost; its one pull with a lost mechanic was a wipe.

**Caveats:**

- Pulls from the same group are not independent.
- Groups get better over a night, and the raid usually stops after a kill.
- The collisions themselves happen by chance, in about 16 % of pulls. If a lost mechanic had no effect, only about 2 of the 13 kills would be expected to fall in such pulls. The real number is 10.

**Survival:**

- Pulls that lost Dreamfall lasted longer: median 408 s, against 271 s for pulls without a lost mechanic.
- Of pulls where Dreamfall happened, 65 % were still going 180 s after it. Of pulls where it was lost, 94 % were.

### Not done yet (proposed next steps)

- Matched pull pairs within the same raid, aligned to the mechanic's normal time.
- Healing pressure: healing per second, overhealing, players under 50 / 30 / 20 % health, cooldown use.
- What the boss does instead when a form change is skipped, broken down by form.
- Charts:
  - raid damage over time;
  - cumulative damage taken;
  - raid health together with healing;
  - survival after the mechanic.

---

## Target switches, threat and taunts

This check covers all 24 reports and every boss Begin Cast: 276 cancels and 8 534 completed casts. Each cancel was put into one group by what the boss did next:

- **Timer cancels:** the boss's next action is a timed mechanic within 3.7 s (169 cases).
- **Other cancels:** everything else (107 cases).

**How the checks were made:**

- **Threat:** Warcraft Logs' API does not return threat values, only the actions that cause threat. Threat could only be judged indirectly, from the boss's target and from taunts.
- **Boss target:** taken from the boss's melee hits and the targets of its targeted casts (Cosmic Wrath, Chain Lightning, Dire Laceration).
- **Comparison:** each result is compared with completed casts in the same period (before or after the change).

| Check | Completed casts | Timer cancels | Other cancels |
|---|---|---|---|
| Taunt-type effect on the boss within −1.5…+0.5 s | 1.6–2.4 % | 2 of 169 (1.2 %) | **0 of 107** |
| Immunity buff (Feign Death, Ice Block, Divine Shield, Vanish …) on the boss's target during the cast | 1 of 8 246 | 0 | **0** |
| Boss's target **died** during the cast | 1.7 % | 4–6 % | **25 % before the change, 41 % after** |
| Boss's target was different before and after the cast (10 s windows) | 15–16 % | 12 % after, 33 % before | **68–77 %** |

**Confirmed:**

- Taunts and immunities do not cause cancels.
- For timer cancels, the target does not explain anything new: those are the timer collisions described above.

**Strongly supported: the 107 other cancels come from several causes**

| Cause | Cancels | Notes |
|---|---|---|
| The boss's current target died | 33 | a targeted Cosmic Wrath or Savage Slam stops when its target dies |
| Phase change to Wild Form | 26 | the cast is cancelled 7–8.5 s before the boss begins Wild Form (a ~15 s cast), and the target does not change |
| First 15 s of the pull | 22 | 11 with a target change; likely the opening, while the tanks are still picking the boss up (**hypothesis**) |
| Boss does nothing for ≥5 s afterwards | 9 | **unresolved** |
| Other | 11 | 9 with a target change but no death or taunt; possibly a threat-based target switch (**hypothesis**, cannot be checked without threat values) |
| No target data | 6 | |

These cancels hit filler spells (Cosmic Wrath 85, Savage Slam 8) and a few form changes (8). They do not explain the lost Dreamfall and Convoke casts, which are all timer collisions.

---

## 1. Executive summary

- **Strongly supported:** the boss has one cast slot, and its timed abilities are not queued. When an ability's timer comes due while the boss is casting, the current cast is interrupted.
- **Confirmed:** the interrupted ability is not retried. For Dreamfall and Convoke the Spirits this means the mechanic does nothing at all for the rest of the pull: no damage, no debuffs and no boss buff.
- **Confirmed:** the boss's behaviour differs between the two reports.

  | | Report 1 (pulls on 2026-12-10) | Report 2 (pulls on 2026-12-11/12) |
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
| Report title / Wild King pulls (UTC) | "Dungeons", 2026-12-10 06:15–10:49 | "Hyjal Summit", 2026-12-11 22:15 – 2026-12-12 01:24 |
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
- **Confirmed for screenshot 6:** its Dreamfall row is the boss's own instant cast (1269045), from `qF2r6Ldva9ZxNKjW` #17. Screenshot 8 has not been found, but it shows the same pattern.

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
- **Differs:** Dreamfall and Convoke are instant in report 2, so a form change cannot interrupt them, and Dreamfall is never lost. The change happened on 2026-12-11 between 01:41 and 01:45 UTC (see the update at the top).

### 6.2 Where the screenshots come from

All eight screenshots were compared with every Wild King pull in all 24 reports, matching each event's spell, type and time to within ±3 ms. Four were found (see the update at the top): screenshots 3 and 4 in `mXG3KnghCFPBbH2W` #8, screenshot 5 in `6JRwrLHnTGKfPZkt` #8 and screenshot 6 in `qF2r6Ldva9ZxNKjW` #17. Screenshots 1, 2, 7 and 8 come from some other report.

- Screenshots 1–5 and 7 show the report 1 pattern: Dreamfall or Convoke as a 3-second cast that a form change interrupts.
- Screenshots 6 and 8 show the report 2 pattern: a cast is cancelled, then about 1.2–2.0 s later an instant Dreamfall appears together with another spell.

Screenshots 3, 4 and 5 are from before the change and screenshot 6 is from after it, as their patterns suggest.

---

## 7. Competing hypotheses

| ID | Hypothesis | Status |
|---|---|---|
| H1 | Form changes take priority over other mechanics. | **Not supported as stated.** In report 1 a form change replaced Dreamfall or Convoke 5 times. In both reports Dreamfall or Convoke also cancelled a form change (report 1: 8 times; report 2: 3 times). Whichever timer comes due *second* seems to win. |
| H2 | Timers that come due together overwrite each other; the boss has one cast slot and no queue. | **Strongly supported.** |
| H3 | Dreamfall has a separate instant version or trigger. | **Partly confirmed.** In report 2 the same spell ID (1269045) is instant; in report 1 it has a 3-second cast. No separate instant spell ID exists for the boss's cast. |
| H4 | Something external causes the cancel. | **Ruled out for the checks made.** 0 player interrupts (44 pulls). No stuns, silences or other crowd control on the boss in report 1; Taunt and Challenging Shout appear, but none near a cancel. Report 1: no boss movement in −50…+600 ms around the Begin Cast (35 of 38 cancels had position data). Three Cosmic Wrath cases show some movement before the next cast (report 1 pulls 96 01:34.415, 99 00:02.279 and 99 04:08.551). **Update, 24 reports:** taunts and immunity effects ruled out. The death of the boss's target explains 33 of the filler-spell cancels (see [Target switches, threat and taunts](#target-switches-threat-and-taunts)). None of these external causes explain the lost Dreamfall or Convoke. **Not yet checked:** line of sight, and crowd control on the boss outside report 1. |
| H5 | It is only how Warcraft Logs shows the events. | **Ruled out for Dreamfall and Convoke.** The lost casts have no damage, debuffs or buffs afterwards. |
| H6 | The boss's form or phase, or an earlier mechanic, changes which timed spell runs. | **Unresolved.** Dreamfall comes either at ~57 s or at ~91 s, so something decides between the two timings. |

---

## 8. Remaining uncertainties

- Who changed Dreamfall and Convoke to instant on 2026-12-11 around 01:41–01:45 UTC, and whether that was intended as a fix.
- Report 2, pull 35: no Convoke before the wipe at 2:37. Convoke times in report 2 range from 2:05 to 2:35, so it is unclear whether it was due.
- What decides the early (~57 s) or late (~91 s) Dreamfall timing.
- Report 1, pull 90: no Dreamfall at all, with no cancel to explain it.
- The 9 Report 1 gaps that do not fit the ~1.2 s pattern.
- The source report of the eight screenshots.

---

## 9. Potential script fixes (for whoever maintains the boss)

**Update:** Blizzard's hotfix of 2026-12-10 resolved point 3 by making Dreamfall and Convoke instant. Points 1 and 2 would still apply to the residual skips of form changes and Savage Slam, if those are not intended.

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

Timestamps are relative to the start of each pull. These eight screenshots started the investigation. Section 6.2 shows where four of them come from.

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

**Primary source:** Blizzard, [WoW: Forever Hotfixes](https://worldofwarcraft.blizzard.com/en-us/news/24315281/wow-forever-hotfixes-december-1-2026), entry *December 10, 2026 → Hyjal Summit → The Wild King*:

- "Dreamfall damage reduced by 10%."
- "Fixed an issue that sometimes prevented the Wild King from casting Dreamfall or Convoke the Spirits."

All reports are public. They were taken from the [Warcraft Logs rankings for this boss](https://forever.warcraftlogs.com/zone/rankings/3002?metric=progress&partition=1&boss=3349).

| Report | Wild King pulls (UTC) | Dreamfall / Convoke |
|---|---|---|
| [GxCpwQB94D8jnatZ](https://forever.warcraftlogs.com/reports/GxCpwQB94D8jnatZ?boss=3349&difficulty=3&type=casts&view=events&hostility=1) | 2026-12-10 02:40–03:17 | cast |
| [r6KTLdhcAPHMYGaw](https://forever.warcraftlogs.com/reports/r6KTLdhcAPHMYGaw?boss=3349&difficulty=3&type=casts&view=events&hostility=1) | 2026-12-10 02:57–04:34 | cast |
| [CyXZ1w3aq6nYNpJf](https://forever.warcraftlogs.com/reports/CyXZ1w3aq6nYNpJf?boss=3349&difficulty=3&type=casts&view=events&hostility=1) | 2026-12-10 03:11–04:50 | cast |
| [fWdXQPJrxnjbTy8G](https://forever.warcraftlogs.com/reports/fWdXQPJrxnjbTy8G) | 2026-12-10 06:15–10:49 | cast |
| [KNaZWfHy6v4hkxbm](https://forever.warcraftlogs.com/reports/KNaZWfHy6v4hkxbm?boss=-2&difficulty=0&type=casts&hostility=1&view=events) | 2026-12-10 08:03–08:32 | cast |
| [kGFMpLTQfNHrj6D9](https://forever.warcraftlogs.com/reports/kGFMpLTQfNHrj6D9?boss=3349&difficulty=3&type=casts&view=events&hostility=1) | 2026-12-10 09:32–11:09 | cast |
| [NMntKfXWzQbT9mgZ](https://forever.warcraftlogs.com/reports/NMntKfXWzQbT9mgZ?fight=46&hostility=1&view=events) | 2026-12-10 15:53–21:56 | cast |
| [LGnRt1kv6YxdwBHM](https://forever.warcraftlogs.com/reports/LGnRt1kv6YxdwBHM?boss=-2&difficulty=0&type=casts&view=events&hostility=1) | 2026-12-10 19:01–20:38 | cast |
| [RMqgF4Vyk1D98Lbj](https://forever.warcraftlogs.com/reports/RMqgF4Vyk1D98Lbj?type=casts&view=events&boss=3349&difficulty=3) | 2026-12-10 19:45–23:12 | cast |
| [93gRjXxPW8LfGma4](https://forever.warcraftlogs.com/reports/93gRjXxPW8LfGma4?fight=16&type=casts&view=events&hostility=1) | 2026-12-10 20:54–21:40 | cast |
| [vrW3bwcFGM4q2KnH](https://forever.warcraftlogs.com/reports/vrW3bwcFGM4q2KnH?fight=28&type=casts&hostility=1&view=events) | 2026-12-10 21:13–22:38 | cast |
| [mXG3KnghCFPBbH2W](https://forever.warcraftlogs.com/reports/mXG3KnghCFPBbH2W?type=casts&view=events&boss=3349&difficulty=3) | 2026-12-10 23:01–23:57 | cast |
| [6JRwrLHnTGKfPZkt](https://forever.warcraftlogs.com/reports/6JRwrLHnTGKfPZkt?fight=8&type=casts&view=events) | 2026-12-11 00:20 | cast |
| [qarmR9JQhXdHfCTt](https://forever.warcraftlogs.com/reports/qarmR9JQhXdHfCTt?boss=3349&difficulty=3&wipes=1&type=casts&view=events&hostility=1) | 2026-12-11 01:29–04:30 | **cast in pulls 7–8, instant from pull 9 (01:45)** |
| [qF2r6Ldva9ZxNKjW](https://forever.warcraftlogs.com/reports/qF2r6Ldva9ZxNKjW?type=damage-done&view=events&boss=3349&difficulty=3) | 2026-12-11 05:15–07:03 | instant |
| [3QKV2YJDMXhaN7Hv](https://forever.warcraftlogs.com/reports/3QKV2YJDMXhaN7Hv?fight=1&type=casts&hostility=1&view=events) | 2026-12-11 10:39 | instant |
| [ZCHrQJdjhLYR18Nq](https://forever.warcraftlogs.com/reports/ZCHrQJdjhLYR18Nq?boss=3349&difficulty=3&view=events&type=casts&hostility=1) | 2026-12-11 19:33–21:15 | instant |
| [nhpmVxyHBG2WNPk6](https://forever.warcraftlogs.com/reports/nhpmVxyHBG2WNPk6?boss=3349&difficulty=3&wipes=1) | 2026-12-11 22:15 – 12-12 01:24 | instant |
| [qnC6x4NjyXDmkvKH](https://forever.warcraftlogs.com/reports/qnC6x4NjyXDmkvKH?type=casts&view=events&hostility=1&boss=3349&difficulty=3) | 2026-12-12 17:34–21:51 | instant |
| [6xZDBNhVvW2Mp7Tf](https://forever.warcraftlogs.com/reports/6xZDBNhVvW2Mp7Tf?type=casts&view=events&hostility=1&boss=3349&difficulty=3) | 2026-12-12 19:20–20:24 | instant |
| [cTZKWzgfA6BYq14b](https://forever.warcraftlogs.com/reports/cTZKWzgfA6BYq14b?type=casts&boss=3349&difficulty=3&view=events) | 2026-12-13 00:52–04:15 | instant |
| [CQn9pqzXWDdgF4aT](https://forever.warcraftlogs.com/reports/CQn9pqzXWDdgF4aT?fight=3&type=casts&view=events&hostility=1) | 2026-12-13 11:41 | instant |
| [8dbLJNRBcv7mCTDt](https://forever.warcraftlogs.com/reports/8dbLJNRBcv7mCTDt?type=casts&boss=3349&difficulty=3&view=events&hostility=1) | 2026-12-13 13:36–15:47 | instant |
| [7JZYnp3w6PAQXrCm](https://forever.warcraftlogs.com/reports/7JZYnp3w6PAQXrCm?fight=last&view=events&type=casts&hostility=1) | 2026-12-13 16:53 | instant |
| [DHcN3gnV4pTxr6W7](https://forever.warcraftlogs.com/reports/DHcN3gnV4pTxr6W7?type=damage-taken&boss=-2&difficulty=0&wipes=1&ability=1269508) | 2026-12-13 18:37–19:26 | instant (used only in the Convoke / Detonate analysis) |
---|---|---|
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
