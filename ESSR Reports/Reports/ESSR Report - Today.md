**12/29/2026**

Note: The information below reflects activity reported for **12/24–12/28/2026**; Day_1 is 12/28 and Days 5–1 cover the entire period.

### Data Team Known Issues (Expected 0 sends):

- First Stay Offer Booking USEN Push and Second Stay Offer Booking Japan Push have a near-zero historical pattern.
- Project Cupid Email is monitored on its scheduled weekly execution dates.
- The previously confirmed stopped Nearly Elite deployment journeys and Q2 Milestone Rewards Nearly remain excluded.

### Delays - Check using query (0 in the table):

The following **seven Day_1 (12/28)** export zeros were reconciled with the supplied SFMC query results:

- `GLO_LFC_Nurture_Tier_Maintain` (Real Number 424)
- `GLO_LFC_Q2MilestoneRewardsEducation_1386000_A1_20240930` (Real Number 7,935)
- `GLO_LFC_Lifecycle_Redeemed_Reward_Night_20260210` (Real Number 10,764)
- `GLO_LFC_Q2MilestoneRewardsHighlight_1386000_A1_20240930` (Real Number 2,332)
- `GLO_LFC_Educate_Evergreen App - B1 - Booking Reminder` (Real Number 182)
- `GLO_LFC_Educate_Evergreen App - A1 - Announcement - Launch` (Real Number 4,989)
- `GLO_LFC_Educate_Evergreen App - A2 - Announcement - Reminder` (Real Number 5,074)

### 0s to Review:

- **Next Stay Campaign C Registration Reminder** (`GLO_LFC_Campaign_C_NextStay10k_20k_RegRem_20262649_20260521`): 0 sends on all five days, 12/24–12/28. Per the previous investigation, its source DE has 0 records; both the journey and Listpull are scheduled through January 15. **Is the early cessation expected, as with Next Stay B?**

### Drops:

- **Newly Elite Gold, Silver and Platinum:** Declined sharply to their 12/27 lows (Gold 597, Silver 1,112, Platinum 1,089), then partially recovered on 12/28 (Gold 835, Silver 1,308, Platinum 1,192). Watch for continued lower eligible audiences; do not categorize previous stopped *Nearly Elite* deployments as active failures.
- **Achieved Member Choice Issued:** From 8,168 on 12/26 to 4,841 on 12/27; below earlier 17-day historical minimum of 6,304. This member-triggered volume needs context; holiday and eligibility effects are possible, not confirmed.

### Spikes:

- **Points Expiration 7 Days:** On 12/24, 227,415 sends vs 55,122 on 12/23 (+312.6%), well above the prior historical range. The volume returned to a lower level afterward. Confirm whether an expiration-processing batch was planned.

### Additional Notes:

- **Project Cupid Push:** On **12/28**, Known Bad recorded **62** sends and Likely Bad **221** sends (**283 total**), following **0** on 12/24–12/27. In the prior investigation the source DEs contained members but contacts were exiting as **“previously contacted”** due to **no re-entry**; the new sends show some contacts were eligible on 12/28, but do not by themselves establish that journey settings changed.
- **MCP Abandoned Cart:** Recent first-day counts have previously increased with late refreshes; verify against SFMC before escalating possible daily declines.
- Seven send-data corrections were supplied for **12/28 only**. Earlier export zeros were not independently corrected, so do not interpret them as audited zero sends.
