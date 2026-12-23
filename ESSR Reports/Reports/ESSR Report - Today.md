**12/23/2026**

Note: The information below reflects activity reported for 12/22 and is based on data from the previous reporting day.

### Data Team Known Issues (Expected 0 sends):

New_GLO_LFC_Milestone-Rewards_Expiration_ALM (Expected behavior)  
MCP Abandoned Cart Omni-Channel GLO_REV_AbandonCart_A1_SubjectC (Expected behavior)  
DigitalCheckIn_PROD (Previously confirmed by Kamaria; pause end date not yet verified)  
NEW_GLO_LFC_2ndStayOffer10k20kReg_OTA_1423351_A1_20250408 (Expected behavior)  
GLO_LFC_2ndStayOffer10k20kReg_OTA_1423351_A2_20250415 (Expected behavior)

### Delays - Check using query (0 in the table):

GLO_LFC_Campaign_A_NextStay_10K_20K_Comp_20262649_20260527 - GLO_LFC_NextStay20KComp_20262649_20260527_ (Real Number 1)  
GLO_LFC_Educate_Evergreen App - A1 - Announcement - Launch (Real Number 5,131)  
GLO_LFC_Educate_Evergreen App - A2 - Announcement - Reminder (Real Number 5,756)  
GLO_LFC_Educate_Evergreen App - B1 - Booking Reminder (Real Number 172)  
GLO_LFC_Lifecycle_Redeemed_Reward_Night_20260210 (Real Number 10,823)  
GLO_LFC_Nurture_Tier_Maintain (Real Number 715)  
GLO_LFC_Q2MilestoneRewardsEducation_1386000_A1_20240930 (Real Number 9,758)  
GLO_LFC_Q2MilestoneRewardsHighlight_1386000_A1_20240930 (Real Number 3,200)

### 0s to Review:

- **GLO_LFC_Campaign_C_NextStay10k_20k_RegRem_20262649_20260521** - GLO_LFC_NextStay[Consolidated]RegRemC_20262649_20260720_ - Recorded 0 sends after 17,623 on 12/21; its 21-day range was 16,455 to 21,574. It is not in the delay query results. Source DE and schedule verification pending. Is this expected?
- **PreStay_prod - GLO_PRE_PreStay_GE_20260401_LIVE** - Recorded 0 sends for six consecutive days (12/17-12/22), after 1,403 on 12/16. The new message `GLO_PRE_PreStay_GE_20261216_LIVE` began sending on 12/17 (463 on 12/22), which suggests the legacy message was replaced. Please confirm the legacy message can be retired from ESSR.

### Drops:

<br>

### Spikes:

- **GLO_LFC_1stStayOfferReg_1486100_A1_20250331** - GLO_LFC_1stStayOfferReg_1486100_A1_20250331 - Spike from 10,494 to 16,368 (56% increase). The current value is 22% above the previous 21-day maximum of 13,418. Is this expected?

### Additional Notes:

**Project Orbit Earn & Redeem Journey:** Added to ESSR monitoring (`LIVE_GLO_LFC_POEarnRedWiFi_20262974_20261222_A1`). First sends were recorded on 12/22:

| Variant | 12/22/2026 |
|---|---:|
| WFA | 2,215 |
| WFB | 2,300 |
| **Total** | **4,515** |

**Project Cupid (weekly Tuesday launch):** Email sends were recorded on 12/22.

| Journey Name | 12/22 | 12/15 | 12/08 | 12/01 |
|---|---:|---:|---:|---:|
| `GLO_LFC_PCSRP26K_20263006_20261201` | 318 | 303 | 339 | 358 |
| `GLO_LFC_PCSRP26L_20263006_20261201` | 559 | 534 | 507 | 671 |
| **Total** | **877** | **837** | **846** | **1,029** |

Push sends were last recorded on 12/18 (110 Known Bad / 193 Likely Bad). The 0s on 12/22 are between Push executions.

**MCP Abandoned Cart:** The 12/22 values (Email 6,099 and Push 3,213) are lower than recent days. Previous reports showed the same pattern, and those values were later revised upward (for example, the 12/21 Email value was reported as 6,200 and now shows 9,380). This looks like a late refresh. It is not reported as a drop, and a query verification is recommended.
