**12/30/2026**

Note: The information below reflects activity reported for **12/29/2026 (Day_1, yesterday)**, compared with the preceding 21-day history. Only Monday reports review Friday–Sunday together.

### Data Team Known Issues (Expected 0 sends):

- First Stay Offer Booking USEN Push and Second Stay Offer Booking Japan Push: recurrent near-zero patterns; both show 0 on 12/29.
- Project Cupid Push has no sends on 12/29, after a sending day on 12/28; no-reentry / “previously contacted” behavior previously confirmed.
- Stopped Nearly Elite deployment journeys and Q2 Milestone Rewards Nearly are excluded from active zero monitoring.

### Delays - Check using query (0 in export):

- `GLO_LFC_Campaign_A_NextStay_10K_20K_Comp_20262649_20260527` — `GLO_LFC_NextStay20KComp_20262649_20260527_`: **1** verified sends.
- `GLO_LFC_Nurture_Tier_Maintain` — `GLO_LFC_LifecycleNurtureTierMaintainTrigger_1322250_A1_20240409`: **587** verified sends.
- `GLO_LFC_Q2MilestoneRewardsEducation_1386000_A1_20240930` — `GLO_LFC_Q2MilestoneRewardsEducation_1386000_A1_20240930`: **5,876** verified sends.
- `GLO_LFC_Lifecycle_Redeemed_Reward_Night_20260210` — `GLO_LFC_Lifecycle-Redeemed-Reward-Night_20260210_`: **11,498** verified sends.
- `GLO_LFC_Q2MilestoneRewardsHighlight_1386000_A1_20240930` — `GLO_LFC_Q2MilestoneRewardsHighlight_1386000_A1_20240930`: **1,600** verified sends.
- `GLO_LFC_Educate_Evergreen App - B1 - Booking Reminder` — `GLO_LFC_Evergreen_BookingReminder_1274000_B1`: **164** verified sends.
- `GLO_LFC_Educate_Evergreen App - A1 - Announcement - Launch` — `GLO_LFC_Evergreen_Regist&Reminder_1274000_A1`: **5,685** verified sends.
- `GLO_LFC_Educate_Evergreen App - A2 - Announcement - Reminder` — `GLO_LFC_Evergreen_Regist&Reminder_1274000_A1`: **5,249** verified sends.

### 0s to Review:

- No unexplained **Day_1** zero rows remain after the eight verified corrections and the four expected-zero Push rows.
- **Next Stay Campaign C Registration Reminder:** Previously under review due to an empty source DE and journey/Listpull January 15 end dates; **not present in the current 137-row export**, so its 12/29 sends cannot be verified from this file. Confirm whether early cessation like Next Stay B is expected.

### Drops:

- **PostStay GE Member:** 166 → 79 (**-52.4%**), below the previous 21-day minimum of 166; investigate only if this smaller transactional audience is expected to be stable.
- **MCP Abandoned Cart:** 6,639 → 3,784 (**-43.0%**). This journey previously showed late-refresh revisions, so verify final SFMC query counts before classifying it as a confirmed drop.
- **Day of Stay Push:** 20,458 → 13,434 (-34.3%); transactional volume, not treated as a confirmed incident.
- Milestone Rewards Confirmation/Redemption variants also declined, but these are eligibility-driven transactional sends and have not been escalated.

### Spikes:

- **First Stay Offer Registration Reminder:** 9,877 → 15,670 (**+58.7%**); above the previous 21-day maximum of 12,978 by 20.7%. Confirm whether the audience increase was expected.

### Additional Notes:

**Project Orbit Brand Inspo — addition to monitoring:** `POBrandInspWiFi`. 