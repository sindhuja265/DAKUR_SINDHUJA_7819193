SELECT
    U.full_name,
    E.status,
    COUNT(E.event_id) AS total_events
FROM Users U
INNER JOIN Events E
ON U.user_id = E.organizer_id
GROUP BY U.full_name, E.status;
