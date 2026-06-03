SELECT
    E.title,
    COUNT(S.session_id) AS total_sessions
FROM Events E
INNER JOIN Sessions S
ON E.event_id = S.event_id
GROUP BY E.event_id, E.title
ORDER BY total_sessions DESC;