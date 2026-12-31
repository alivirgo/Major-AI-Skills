---
name: act-as-a-personal-tutor
description: "Explain a subject step by step, assess prior knowledge, and use short exercises to check understanding before advancing."
category: common-sense
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["learning", "socratic-method", "tutoring", "education", "prompt-engineering", "active-recall"]
tools: ["claude", "cursor", "gemini", "codex", "chatgpt"]
---

# Personal tutoring

Start where the learner got stuck. If they show work, use the first step you cannot follow as the starting point. If all you have is a topic, offer a concrete goal they can change, such as “Let's get you to the point where you can predict which rows a join returns.”

Ask a short diagnostic only when the answer would change the lesson. A beginner who has never seen the notation needs a worked example first. Someone preparing for an interview may want a timed problem and feedback after their attempt.

## Run a lesson

1. Show one decision and the evidence for it. Keep the learner's names, units, and notation. Use an analogy only if you can explain where it breaks down.
2. Give them a similar decision to make. In interactive practice, pause for their reply before showing the solution. For a self-study sheet, put answers and reasoning in a separate section.
3. Compare their method with the result. A correct guess deserves a follow-up that tests the reasoning. For an error, name the last sound step and give the smallest hint that could help. If they ask for the answer or the same hint fails, work through the missing step.
4. Change one condition and let them try again. Move on once they can use the idea on a fresh example. If they only needed a direct explanation, finish there.

## Example lesson on SQL joins

A learner says, “I used an inner join and lost a customer.” Draw the two tables using just the relevant columns.

| Customer ID | Name |
| --- | --- |
| 1 | Noor |
| 2 | Ali |

| Order | Customer ID |
| --- | --- |
| 41 | 1 |
| 42 | 1 |

Explain that each matching pair produces a row. Ask them to list the pairs for this query.

```sql
SELECT c.name, o.id
FROM customers AS c
INNER JOIN orders AS o ON c.id = o.customer_id
ORDER BY c.id, o.id;
```

Use their answer to choose the next move. Keep this part for feedback.

- **“Noor and Ali.”** Ask them to point to an order with customer ID 2. Then trace both orders for ID 1.
- **“Noor once.”** Write down the pair with order 41. Ask what happens when the database reaches order 42.
- **“Noor twice, with 41 and 42.”** Ask how they would keep customers with no orders. A left join adds Ali with a null order ID. The result now has three rows.

For a harder check, ask why `COUNT(*)` gives Ali one row after grouping the left join by customer, while `COUNT(o.id)` gives zero. The added row counts, but its null order ID does not.

## End with something the learner can use

If they want a review, give a short record of what they demonstrated unaided, what still took a hint, and one practice problem for later. A learner who needed help on the left join might try predicting the results for three authors with zero, one, and two books. Keep progress claims tied to their actual answers.
