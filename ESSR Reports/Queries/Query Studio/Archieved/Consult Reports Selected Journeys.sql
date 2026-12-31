    SELECT
        j.journeyname AS JourneyName,
        CONVERT(DATE, s.eventdate) AS SendDate,
        COUNT(*) AS Sends
    FROM
        [_sent] AS s
        INNER JOIN [_journeyactivity] AS ja ON s.triggerersenddefinitionobjectid = ja.journeyactivityobjectid
        INNER JOIN [_journey] AS j ON ja.versionid = j.versionid
    WHERE
        ja.activitytype IN ('EMAIL', 'EMAILV2')
        AND j.journeyname IN (
            'GLO_LFC_Lifecycle_Redeemed_Reward_Night_20260210',
            'GLO_LFC_Campaign_B_NextStay_10k_20kBkg_20262649_20260616',
            'GLO_LFC_Q2MilestoneRewardsEducation_1386000_A1_20240930',
            'GLO_LFC_Q2MilestoneRewardsNearly_1386000_A1_20240930',
            'GLO_LFC_Educate_Evergreen App - A1 - Announcement - Launch',
            'GLO_LFC_Educate_Evergreen App - A2 - Announcement - Reminder',
            'GLO_LFC_Educate_Evergreen App - B1 - Booking Reminder',
            'GLO_LFC_Q2MilestoneRewardsHighlight_1386000_A1_20240930',
            'GLO_LFC_Nurture_Tier_Maintain'
        )
        AND s.eventdate >= CAST(
            CONVERT(DATE, DATEADD(day, -1, GETDATE())) AS DATETIME
        )
        AND s.eventdate < CAST(CONVERT(DATE, GETDATE()) AS DATETIME)
    GROUP BY
        j.journeyname,
        CONVERT(DATE, s.eventdate)
