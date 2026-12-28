**12/28/2026**

Note: The information below reflects activity reported for **12/24–12/27/2026**. Day_4 = 12/24, Day_3 = 12/25, Day_2 = 12/26 and Day_1 = 12/27. Day_1 uses seven SFMC query corrections; other rows/days are as shown in the extraction.

### Data Team Known Issues (Expected 0 sends):

- First Stay Offer Booking USEN Push and Second Stay Offer Booking Japan Push: intermittent, historically near-zero sends.
- Project Cupid Push: no sends due to previously contacted exits and no-reentry setting (details below).
- Project Cupid Email: zeros between scheduled weekly execution dates are expected.
- Five retired journeys are not treated as unexplained zeros.

### Delays - Check using query (0 in the table):

- `GLO_LFC_Educate_Evergreen App - A1 - Announcement - Launch` (Real Number **5,392** on 12/27)
- `GLO_LFC_Educate_Evergreen App - A2 - Announcement - Reminder` (Real Number **5,031** on 12/27)
- `GLO_LFC_Educate_Evergreen App - B1 - Booking Reminder` (Real Number **170** on 12/27)
- `GLO_LFC_Lifecycle_Redeemed_Reward_Night_20260210` (Real Number **8,658** on 12/27)
- `GLO_LFC_Nurture_Tier_Maintain` (Real Number **463** on 12/27)
- `GLO_LFC_Q2MilestoneRewardsEducation_1386000_A1_20240930` (Real Number **7,547** on 12/27)
- `GLO_LFC_Q2MilestoneRewardsHighlight_1386000_A1_20240930` (Real Number **2,121** on 12/27)

### 0s to Review:

- **Next Stay Campaign C Registration Reminder** — `GLO_LFC_Campaign_C_NextStay10k_20k_RegRem_20262649_20260521`: **0 sends on all four days (12/24–12/27)**; the export shows zeros before this window as well. As confirmed in the SFMC investigation, its source DE has **0 records** (DE name not supplied). The journey is scheduled to end **January 15** (year not separately confirmed). **Is it expected to stop sending before its end date, like Next Stay B?** Confirm whether the audience is exhausted or scheduled for replenishment.

### Drops:

- **Newly Elite Gold:** 1,307 → 1,412 → 950 → **469** sends (12/24–12/27); 12/27 vs 12/26 **-50.6%**, below pre-window minimum (979). Investigate eligible population if not expected.
- **Newly Elite Silver:** 1,998 → 2,015 → 1,505 → **896**; 12/27 vs 12/26 **-40.5%**, below pre-window minimum (1,607).
- **Newly Elite Platinum:** 1,679 → 1,472 → 1,353 → **747**; 12/27 vs 12/26 **-44.8%**, below pre-window minimum (1,038).
- **Achieved Member Choice Issued:** 9,454 → 10,715 → 8,168 → **3,993**; 12/27 vs 12/26 **-51.1%**, below pre-window minimum (6,304). Eligibility-driven; validate holiday seasonality before escalation.

### Spikes:

- **Points Expiration 7 Days:** **227,415** sends on 12/24 vs **55,122** on 12/23 (+312.6%); greatly exceeds earlier daily range (33,360–70,771). Counts returned to 40,090–61,548 on 12/25–12/27. Verify whether a scheduled expiration batch explains the one-day spike; do not assume failure.

### Additional Notes:

- **Project Cupid Push (Known Bad / Likely Bad):** Both have **0 sends throughout 12/24–12/27**. Their source DEs contain members, but all contacts exit as **“previously contacted”** under the journey's **no-reentry** configuration. Thus the records do not generate new sends; this is explained configuration behavior, not an empty DE or pipeline delay.
- **MCP Abandoned Cart:** First-day export values can lag and be revised later, based on prior reports. Do not classify a recent low day as a confirmed drop without a send query.
- Stopped Nearly Elite deployment journeys and Q2 Milestone Rewards Nearly remain excluded from active zero monitoring. Anniversary 25YR and Milestone Rewards Reminder 87 remain excluded from routine escalations.
