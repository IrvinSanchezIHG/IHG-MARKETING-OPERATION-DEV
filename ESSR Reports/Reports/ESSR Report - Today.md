**12/18/2026**

Note: The information below reflects activity reported for 12/17 and is based on data from the previous reporting day.

### Data Team Known Issues (Expected 0 sends):

- `GLO_LFC_1stStayOfferBook_1486100_USEN_PUSH`: Historical near-zero activity.
- `GLO_LFC_2ndStayOffer10k20kBook_Japan_Push`: Historical intermittent zero activity.
- Project Cupid Email and Push: Expected zeros between weekly executions.

### Delays - Check using query (0 in the table):

GLO_LFC_Educate_Evergreen App - A1 - Announcement - Launch (Real Number 5,852)  
GLO_LFC_Educate_Evergreen App - A2 - Announcement - Reminder (Real Number 6,604)  
GLO_LFC_Educate_Evergreen App - B1 - Booking Reminder (Real Number 152)  
GLO_LFC_Lifecycle_Redeemed_Reward_Night_20260210 (Real Number 11,333)  
GLO_LFC_Nurture_Tier_Maintain (Real Number 112)  
GLO_LFC_Q2MilestoneRewardsEducation_1386000_A1_20240930 (Real Number 9,745)  
GLO_LFC_Q2MilestoneRewardsHighlight_1386000_A1_20240930 (Real Number 2,642)  
GLO_LFC_Q2MilestoneRewardsNearly_1386000_A1_20240930 (Real Number 5,268)
PreStay_prod (GLO_PRE_PreStay_GE_20260401_LIVE) (Real Number 62,713)  

### Additional correction (not a Day 1 zero):

- **PreStay GE:** The supplied query reports 62,713 sends for `GLO_PRE_PreStay_GE_20260401_LIVE`, while the export shows Day 1 = 0. **Mapping needs verification:** the 62,713 figure is far above the same message's historical 862–1,666 sends/day. The export also has a new `GLO_PRE_PreStay_GE_20261216_LIVE` message with 964 sends on 12/17. Do not overwrite the old GE row with 62,713 until the message mapping is confirmed.

### 0s to Review:

- **PreStay GE (`GLO_PRE_PreStay_GE_20260401_LIVE`):** Export shows 0 sends after 1,403 on 12/16. The supplied 62,713 correction appears inconsistent with this message's historical scale and needs message-level reconciliation.

### Drops:

- **PostStay Member (`GLO_POS_PostStay_Mbr_20260401_LIVE`):** 112,710 → 57,716 (-48.8%). Below the prior 21-day range; investigate send completeness or audience change.
- **MCP Abandoned Cart:** Email 9,687 → 6,270 (-35.3%); Push 5,331 → 3,395 (-36.3%). Both declined again; check audience counts and report completeness.
- **Nurture Tier Maintain:** Corrected sends 598 → 112 (-81.3%); low relative to recent history but a similar historical minimum of 79 exists. Monitor for persistence.

### Spikes:

None requiring escalation. The prior CSU 14 Days increase has eased from 1,710 to 737, still above its earlier baseline; monitor without classifying it as a new spike.

### Additional Notes:

- **Project Orbit Welcome Journey:** `LIVE_GLO_LFC_POWelcWiFiINN_20262974_20261216_A1` continued sending on 12/17: WFA **2,458** and WFB **2,542**, **5,000 total**, compared with 2,746 on 12/16. This is the second sending day and the baseline is still developing.
- **UK Cobrand Day10:** `LIVE_GLO_LFC_UK_Cobrand_Day10_A1_20262554_20261026` resumed at **3,682 sends** after two days at 0 (12/15–12/16). Previous zero-send review cleared; root cause not confirmed.
- **PreStay GE:** New message `GLO_PRE_PreStay_GE_20261216_LIVE` recorded **964** sends on 12/17; previous 21 days are zero. Track the new asset separately from the legacy GE message.
- Anniversary 25YR Registration and Milestone Rewards Reminder 87 remain excluded from additional monitoring; Project Cupid remains excluded between weekly launches.
