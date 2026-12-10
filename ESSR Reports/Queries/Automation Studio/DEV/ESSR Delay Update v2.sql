SELECT
    z.message_name,
    z.journey_name,

    CAST(z.Day_1 AS VARCHAR(50)) AS Day_1,

    CASE
        WHEN z.Day_1 = 0
        THEN 'null sends'
        ELSE NULL
    END AS no_sends,

    CASE
        WHEN z.Day_1 > 0
        AND z.Change_8to1 = 'H'
        AND (
            z.Change_15to1 = 'H'
            OR z.Change_22to1 = 'H'
        )
        THEN 'Y'
        ELSE NULL
    END AS more_sends,

    CASE
        WHEN z.Day_1 > 0
        AND z.Change_8to1 = 'L'
        AND (
            z.Change_15to1 = 'L'
            OR z.Change_22to1 = 'L'
        )
        THEN 'Y'
        ELSE NULL
    END AS low_sends,

    z.Change_8to1

FROM
(
    SELECT
        x.message_name,
        x.journey_name,
        x.Day_1,

        CASE
            WHEN x.Day_8 > 0
            AND (x.Day_1 - x.Day_8) /
                (x.Day_8 * 100.00) > 0.0025
            THEN 'H'

            WHEN x.Day_8 > 0
            AND (x.Day_1 - x.Day_8) /
                (x.Day_8 * 100.00) < -0.0025
            THEN 'L'

            ELSE 'N'
        END AS Change_8to1,

        CASE
            WHEN x.Day_15 > 0
            AND (x.Day_1 - x.Day_15) /
                (x.Day_15 * 100.00) > 0.0015
            THEN 'H'

            WHEN x.Day_15 > 0
            AND (x.Day_1 - x.Day_15) /
                (x.Day_15 * 100.00) < -0.0015
            THEN 'L'

            ELSE 'N'
        END AS Change_15to1,

        CASE
            WHEN x.Day_22 > 0
            AND (x.Day_1 - x.Day_22) /
                (x.Day_22 * 100.00) > 0.0015
            THEN 'H'

            WHEN x.Day_22 > 0
            AND (x.Day_1 - x.Day_22) /
                (x.Day_22 * 100.00) < -0.0015
            THEN 'L'

            ELSE 'N'
        END AS Change_22to1

    FROM
    (
        SELECT
            r.message_name,
            r.journey_name,

            COUNT(s.SubscriberKey) AS Day_1,

            MAX(
                CAST(r.Day_8 AS FLOAT)
            ) AS Day_8,

            MAX(
                CAST(r.Day_15 AS FLOAT)
            ) AS Day_15,

            MAX(
                CAST(r.Day_22 AS FLOAT)
            ) AS Day_22

        FROM
            LFC_AllComms_Journey_Report_Status r

        INNER JOIN
            [_Journey] j
            ON r.journey_name = j.JourneyName

        INNER JOIN
            [_JourneyActivity] ja
            ON j.VersionID = ja.VersionID

        INNER JOIN
            [_Sent] s
            ON s.TriggererSendDefinitionObjectID =
                ja.JourneyActivityObjectID

        INNER JOIN
            [_Job] jb
            ON s.JobID = jb.JobID

        WHERE
            r.Day_1 = '0.0'

            AND r.message_type = 'Email'

            AND ja.ActivityType IN (
                'EMAIL',
                'EMAILV2'
            )

            AND jb.EmailName = r.message_name

            AND s.EventDate >=
                CONVERT(
                    DATE,
                    DATEADD(DAY, -1, GETDATE())
                )

            AND s.EventDate <
                CONVERT(DATE, GETDATE())

        GROUP BY
            r.message_name,
            r.journey_name

    ) x

) z