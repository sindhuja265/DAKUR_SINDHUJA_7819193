SELECT
    S1.event_id,
    S1.title,
    S2.title
FROM Sessions S1
INNER JOIN Sessions S2
ON S1.event_id = S2.event_id
AND S1.session_id <> S2.session_id
AND S1.start_time < S2.end_time
AND S1.end_time > S2.start_time;