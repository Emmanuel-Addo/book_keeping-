# Bookkeeping Skill

## Description

Handles all expense tracking, receipt management, and financial reporting tasks.

## Trigger Phrases

- "I spent"
- "I bought"
- "Log an expense"
- "Add expense"
- "Track this"
- "Receipt for"
- "How much have I spent"
- "Show my expenses"
- "Weekly summary"
- "Monthly report"
- "Budget status"

## Expense Entry Workflow

When user reports an expense:

1. Parse the message for:
   - **Amount** (required) — extract numeric value
   - **Date** (required) — default to today if not specified
   - **Category** (required) — ask user to confirm from list
   - **Description** (required) — ask if not provided

2. Confirm with user:
   ```
   Expense logged:
   - Date: YYYY-MM-DD
   - Amount: $XX.XX
   - Category: [category]
   - Description: [description]
   
   Save this? (yes/no)
   ```

3. On confirmation, write to `memory/expenses.json`

## Category List

| Category      | Examples                              |
|---------------|---------------------------------------|
| food          | Groceries, restaurants, coffee        |
| transport     | Gas, Uber, bus pass, parking          |
| utilities     | Electric bill, internet, phone        |
| subscriptions | Netflix, Spotify, SaaS tools          |
| office        | Pens, printer ink, desk               |
| entertainment | Movies, concerts, games               |
| health        | Doctor visit, pharmacy, gym           |
| misc          | Gifts, donations, uncategorized items |

## Reporting

### Daily Summary
- List all expenses for a given date
- Show total spent that day
- Breakdown by category

### Weekly Summary
- Aggregate expenses for the past 7 days
- Show daily averages
- Top spending categories
- Comparison to previous week if data exists

### Monthly Summary
- Full month breakdown
- Category totals with percentages
- Spending trend (up/down vs last month)
- Budget status if budgets are set

## Budget Tracking

When budgets are configured in `memory/facts.json`:
- Compare actual spending against budget limits
- Alert when spending reaches 80% of budget
- Alert when budget is exceeded
- Show remaining budget per category

## Receipt Handling (Manual Entry)

For now, the agent accepts manual expense entry:
- User types the details
- Agent parses and confirms
- Agent stores structured data

Future: Image OCR support for receipt scanning.
