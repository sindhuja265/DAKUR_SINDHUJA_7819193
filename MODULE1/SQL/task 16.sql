SELECT
    U.user_id,
    U.full_name
FROM Users U
LEFT JOIN Registrations R
ON U.user_id = R.user_id
WHERE U.registration_date >= CURDATE() - INTERVAL 30 DAY
AND R.user_id IS NULL;