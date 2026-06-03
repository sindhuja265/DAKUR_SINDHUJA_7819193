SELECT
    E.city,
    AVG(F.rating) AS avg_rating
FROM Events E
INNER JOIN Feedback F
ON E.event_id = F.event_id
GROUP BY E.city;