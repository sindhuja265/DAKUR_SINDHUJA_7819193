SELECT
    E.title,
    COUNT(R.resource_id) AS total_resources
FROM Events E
LEFT JOIN Resources R
ON E.event_id = R.event_id
GROUP BY E.event_id, E.title;