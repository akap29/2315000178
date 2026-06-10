# Notification Priority System Design

## Objective

Display the most important notifications to the user by considering both notification type and recency.

## Priority Levels

| Type      | Priority Weight |
| --------- | --------------- |
| Placement | 3               |
| Result    | 2               |
| Event     | 1               |

## Scoring Strategy

Each notification is assigned a score using:

score = (priorityWeight × 100000) − ageInMinutes

Where:

* priorityWeight depends on notification type
* ageInMinutes represents how old the notification is

This ensures:

1. Placement notifications always rank higher than Result notifications.
2. Result notifications always rank higher than Event notifications.
3. Among notifications of the same type, newer notifications are ranked higher.

## Algorithm

1. Fetch notifications from the API.
2. Assign a weight based on notification type.
3. Calculate age in minutes.
4. Compute score.
5. Sort notifications in descending order of score.
6. Select the top 10 notifications.
7. Display them to the user.

## Complexity

* Score Calculation: O(n)
* Sorting: O(n log n)
* Top 10 Selection: O(1)

Overall Complexity: O(n log n)
