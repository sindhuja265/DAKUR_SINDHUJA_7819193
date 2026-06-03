SELECT
    E.title,
    AVG(F.rating) AS avg_rating
FROM Events E
INNER JOIN Feedback F
ON E.event_id = F.event_id
GROUP BY E.event_id, E.title
HAVING COUNT(F.feedback_id) >= 10
ORDER BY avg_rating DESC;