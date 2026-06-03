SELECT
    U.user_id,
    U.full_name
FROM Users U
LEFT JOIN Registrations R
ON U.user_id = R.user_id
AND R.registration_date >= CURDATE() - INTERVAL 90 DAY
WHERE R.user_id IS NULL;