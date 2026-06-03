SELECT
    U.city,
    COUNT(DISTINCT R.registration_id) AS registrations
FROM Users U
INNER JOIN Registrations R
ON U.user_id = R.user_id
GROUP BY U.city
ORDER BY registrations DESC
LIMIT 5;