SELECT
    U.full_name,
    U.city,
    E.title,
    E.start_date,
    E.status
FROM Users U
INNER JOIN Registrations R
ON U.user_id = R.user_id
INNER JOIN Events E
ON R.event_id = E.event_id
WHERE E.status = 'upcoming'
AND U.city = E.city
ORDER BY E.start_date ASC;

