SELECT
    r.message_name,
    r.journey_name,
    COUNT(s.SubscriberKey) AS Day_1,
    '' AS no_sends
FROM
    LFC_AllComms_Journey_Report_Status r
    INNER JOIN [_Journey] j ON r.journey_name = j.JourneyName
    INNER JOIN [_JourneyActivity] ja ON j.VersionID = ja.VersionID
    INNER JOIN [_Sent] s ON s.TriggererSendDefinitionObjectID = ja.JourneyActivityObjectID
WHERE
    r.Day_1 = '0.0'
    AND ja.ActivityType IN ('EMAIL', 'EMAILV2')
    AND s.EventDate >= CONVERT(DATE, DATEADD(day, -1, GETDATE()))
    AND s.EventDate < CONVERT(DATE, GETDATE())
GROUP BY
    r.message_name,
    r.journey_name
