**12/18/2026**

Note: The information below reflects activity reported for 12/17 and is based on data from the previous reporting day.

### Data Team Known Issues (Expected 0 sends):

New_GLO_LFC_Milestone-Rewards_Expiration_ALM (Expected behavior)  
MCP Abandoned Cart Omni-Channel GLO_REV_AbandonCart_A1_SubjectC (Expected behavior)  
DigitalCheckIn_PROD (Previously confirmed by Kamaria; pause end date not yet verified)  
NEW_GLO_LFC_2ndStayOffer10k20kReg_OTA_1423351_A1_20250408 (Expected behavior)  
GLO_LFC_2ndStayOffer10k20kReg_OTA_1423351_A2_20250415 (Expected behavior)

### Delays - Check using query (0 in the table):

GLO_LFC_Educate_Evergreen App - A1 - Announcement - Launch (Real Number 5,852)  
GLO_LFC_Educate_Evergreen App - A2 - Announcement - Reminder (Real Number 6,604)  
GLO_LFC_Educate_Evergreen App - B1 - Booking Reminder (Real Number 152)  
GLO_LFC_Lifecycle_Redeemed_Reward_Night_20260210 (Real Number 11,333)  
GLO_LFC_Nurture_Tier_Maintain (Real Number 112)  
GLO_LFC_Q2MilestoneRewardsEducation_1386000_A1_20240930 (Real Number 9,745)  
GLO_LFC_Q2MilestoneRewardsHighlight_1386000_A1_20240930 (Real Number 2,642)  
GLO_LFC_Q2MilestoneRewardsNearly_1386000_A1_20240930 (Real Number 5,268)  
PreStay_prod (`GLO_PRE_PreStay_GE_20260401_LIVE`) (Real Number 62,713)

### 0s to Review:

None remaining for PreStay GE after the supplied SFMC query correction. Message-level mapping to the new GE asset remains a separate verification item.

### Drops:

- **PostStay Member (`GLO_POS_PostStay_Mbr_20260401_LIVE`):** 112,710 to 57,716 (-48.8%). Investigate send completeness or audience change.
- **MCP Abandoned Cart:** Email 9,687 to 6,270 (-35.3%); Push 5,331 to 3,395 (-36.3%). Check audience and reporting completeness.
- **Nurture Tier Maintain:** 598 to 112 (-81.3%). Monitor for persistence.

### Spikes:

None requiring escalation.

### Additional Notes:

- **Project Orbit Welcome Journey:** `LIVE_GLO_LFC_POWelcWiFiINN_20262974_20261216_A1` sent 2,458 WFA and 2,542 WFB (**5,000 total**) on 12/17, compared with 2,746 on 12/16.
- **Project Orbit Benefits:** Include in monitoring; send counts by variant have not been provided or verified.

| Project Orbit Benefits variant |
| Variant | 12/18/2026 | 12/19/2026 | 12/20/2026 |
|---|---:|---:|---:|
| WFA | 2,714 | 2,709 | 2,286 |
| WFB | 2,747 | 2,676 | 2,315 |
| **Total** | **5,461** | **5,385** | **4,601** |

- **UK Cobrand Day10:** Resumed sending with 3,682 after two consecutive zero days; zero-send review cleared.
- **PreStay GE:** `GLO_PRE_PreStay_GE_20260401_LIVE` has a supplied SFMC query count of 62,713. The separate new message `GLO_PRE_PreStay_GE_20261216_LIVE` recorded 964 in the export. Confirm message-level mapping before combining these figures.
- Anniversary 25YR Registration and Milestone Rewards Reminder 87 remain excluded from additional monitoring; Project Cupid is monitored around weekly executions.
