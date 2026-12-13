# Wild King – why are casts getting cancelled?

**Goal:** find out why the Wild King encounter cancels spell mechanics (casts shown as `Begin Cast … Canceled` that never complete), and whether this is caused by overlapping boss timers.

**Status:** open – collecting evidence. Contributions welcome (see [How to help](#how-to-help)).

All timestamps are relative to the start of each boss fight (pull). Source: screenshots of the combat-log *Casts* view, one per sample, in [`images/`](images/).

---

## 1. Evidence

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

## 2. Observed patterns (read directly from the data)

**Pattern A – instant replacement (samples 1, 2, 3, 5, 7):**
a cast is cancelled and a new 3-second cast begins **0–1 ms later**.

- The new cast is **always a form change**: Dread Raven Form, Spider Form or Thunder Lizard Form.
- The cancelled spell is **Dreamfall** (samples 1, 3) or **Convoke the Spirits** (samples 2, 5, 7).

**Pattern B – cancel with a gap (samples 4, 6, 8):**
a cast is cancelled and **nothing** appears in the Casts view for 1.2–2.4 s.

- Samples 6 and 8: the next event is **Dreamfall as an instant Cast**, logged in the **same millisecond** as another spell (Chain Lightning / Cosmic Wrath).
- Sample 4: the cancelled spell is a form (Thunder Lizard Form); Convoke the Spirits begins 2.4 s later and completes.
- In samples 4 and 8 the cancelled cast began only 0.23–0.43 s after the previous cast finished.

**Dreamfall is logged in two different ways:** as a `Begin Cast` that gets cancelled (1, 3) and as an instant `Cast` with no Begin Cast row (6, 8).

**Timing clusters:** the collisions happen around **00:55–00:58** and **02:16–02:22** in several different pulls. This looks like fixed timers that meet each other at the same point of the fight every time.

---

## 3. Hypotheses (not yet confirmed)

| ID | Hypothesis | Supported by | How to test |
|----|------------|--------------|-------------|
| **H1** | Form changes run on their own timer and interrupt whatever the boss is casting when they fire. | Pattern A: the winner is always a form, and it starts within 1 ms of the cancel. | Go through every form change in full logs. If the boss was already casting when the form change began, was that cast always cancelled? |
| **H2** | Two timers fire in the same server tick; whichever spell is issued second overwrites the first (the boss has one cast slot). | 0–1 ms gaps; collisions in the same windows on several pulls. | Compare the timer intervals of Dreamfall, Convoke and the forms. Do they line up at ~0:55 and ~2:17? |
| **H3** | Dreamfall is meant to be instant, but under some conditions it is sent as a normal cast, so it can be interrupted. When it *is* instant, it can still cancel the boss's current cast. | Dreamfall appears both as Begin Cast (1, 3) and as instant Cast (6, 8); in 6 and 8 a cast is cancelled shortly before the instant Dreamfall. | Collect every Dreamfall event. Does it have a Begin Cast row or not, and what was the boss doing just before? |
| **H4** | Some cancels are not caused by the boss script at all: player interrupts or stuns, movement, target switch or line of sight. | Pattern B has a 1.2–2.4 s gap with no visible cause in the Casts view. | Check the same timestamps in the *All events* / *Interrupts* views: kicks, stuns, threat or target changes, boss movement. |

H4 needs to be ruled out first. "Canceled" only means that the cast started but never finished, so it does not by itself prove the boss script is the cause.

---

## 4. Open questions

- Which of the boss's spells are supposed to be **instant** by design, and which have a cast time? (Dreamfall? Chain Lightning? Malignancy?)
- Are the 8 samples from **8 different pulls**, and from which dates or patch?
- Does the cancelled mechanic still **happen** in game (damage or effect lands), or is it really lost?
- What is the full form-change rotation and its timer?

---

## 5. How to help

Open an issue or a pull request with:

1. A log link or screenshot of the *Casts* view **and** the *All events* view for the same ±3 s window.
2. The pull's date, patch, difficulty and kill/wipe.
3. Whether anyone interrupted, stunned or moved the boss at that moment.

New samples are added to the table in section 1 using the same format.
