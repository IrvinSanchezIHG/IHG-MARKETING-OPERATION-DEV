**12/9/2026______________________________________________________________________________**

**Note:** The information below reflects activity reported for 12/08 and is based on data from the previous reporting day.

### Data Team Known Issues (Expected 0 sends):

New_GLO_LFC_Milestone-Rewards_Expiration_ALM (Expected behavior)  
MCP Abandoned Cart Omni-Channel GLO_REV_AbandonCart_A1_SubjectC (Expected behavior)  
DigitalCheckIn_PROD (Previously confirmed by Kamaria; pause end date not yet verified)  
NEW_GLO_LFC_2ndStayOffer10k20kReg_OTA_1423351_A1_20250408 (Expected behavior)  
GLO_LFC_2ndStayOffer10k20kReg_OTA_1423351_A2_20250415 (Expected behavior)

### Delays - Check using query (0 in the table):

GLO_LFC_Lifecycle_Redeemed_Reward_Night_20260210 (Real Number 10,347)  
GLO_LFC_Q2MilestoneRewardsEducation_1386000_A1_20240930 (Real Number 9,506)  
GLO_LFC_Q2MilestoneRewardsNearly_1386000_A1_20240930 (Real Number 6,796)  
GLO_LFC_Educate_Evergreen App - A1 - Announcement - Launch (Real Number 5,910)  
GLO_LFC_Educate_Evergreen App - A2 - Announcement - Reminder (Real Number 5,754)  
GLO_LFC_Educate_Evergreen App - B1 - Booking Reminder (Real Number 153)  
GLO_LFC_Q2MilestoneRewardsHighlight_1386000_A1_20240930 (Real Number 2,974)  
GLO_LFC_Nurture_Tier_Maintain (Real Number 1,055)

### 0s to Review:

- **GLO_LFC_Milestone-Rewards_Reminder_87_20252238_20251223** - Recorded 0 sends for three consecutive days (12/06–12/08), following 1,047 sends on 12/05. The source DE (`Member_Choice_Reminder_DE_Final_87`) currently contains 0 records. Pending confirmation of expected transactional behavior; continue monitoring.

### Drops:

None.

### Spikes:

None.

### Additional Notes:

**Journey Retirement**

The following four MR100Nights journeys reached their scheduled end dates and will be retired from ESSR monitoring:

| Schedule End Date | Journey Name |
|---|---|
| 12/01/2026 | `GLO_LFC_MR100NightsReg_20262702_20260624` |
| 12/01/2026 | `GLO_LFC_MR100NightsReg_20262702_20260624_Push` |
| 12/06/2026 | `GLO_LFC_MR100NightsBook_20262702_20260706` |
| 12/06/2026 | `GLO_LFC_MR100NightsRegRem_20262702_20260702` |

All four have reached their scheduled end dates and are excluded from the latest ESSR extraction.

**Delivery Monitoring**

Regarding Becky's comment in LFC Deliveries, the reported issue may be related to **Tableau data freshness rather than actual email delivery**. We recommend comparing the latest Tableau refresh timestamp against SFMC send counts before treating it as a delivery issue.

---

## Additional Journey Sends & Campaign Notes

### Anniversary 25YR Registration: Last 5 Days

**Journey:** `GLO_LFC_Lifecycle-Anniversary_Offer_Registration_25YR`  
**Message:** `GLO_LFC_Lifecycle-Anniversary_Offer_Registration_20260324_`

| 12/08 | 12/07 | 12/06 | 12/05 | 12/04 |
|---:|---:|---:|---:|---:|
| **64** | 113 | 202 | 421 | 794 |

**Monitoring:** Sends decreased to 64, continuing the return toward the normal historical range after the recent spikes. Similar spikes occurred previously, including in June. We'll continue monitoring.

### Project Cupid: Last 7 Days

| Journey Name | Type | 12/08 | 12/07 | 12/06 | 12/05 | 12/04 | 12/03 | 12/02 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| `GLO_LFC_PCSRP26K_20263006_20261201` | Email | 339 | 0 | 0 | 0 | 0 | 0 | 0 |
| `GLO_LFC_PCSRP26L_20263006_20261201` | Email | 507 | 0 | 0 | 0 | 0 | 0 | 0 |
| `GLO_PTS_Project_Cupid_LikelyBad_Stay_20261201_PUSH` | Push | 0 | 0 | 0 | 0 | 222 | 0 | 0 |
| `GLO_PTS_Project_Cupid_ KnownBad_Stay_20261201_PUSH` | Push | 0 | 0 | 0 | 0 | 103 | 0 | 0 |
| **Total** | | **846** | **0** | **0** | **0** | **325** | **0** | **0** |

**Monitoring:**

- **Email:** Weekly sends were recorded on December 8 (339 K / 507 L, **846 total**), consistent with the confirmed Tuesday schedule.
- **Push:** No additional sends recorded after the December 4 execution. Continue monitoring the next weekly execution.
- **Overall:** No unexpected Project Cupid zero-send issues identified.

---

**Overall conclusion:** No representative drops or spikes were identified. The only outstanding zero-send review is Milestone Rewards Reminder 87, pending confirmation of its empty source DE and expected behavior.
