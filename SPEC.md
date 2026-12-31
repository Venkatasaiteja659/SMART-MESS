# Smart Mess | Track A: Counter & Ledger

## Target Users
College hall boarders and mess administrators.

## Problem Statement
Students pay a fixed mess advance at the start of the semester but receive no corresponding credit for meals they skip. Meanwhile, mess management needs advance funding and predictable meal demand. Smart Mess retains the prepaid funding model while allowing students to select meals before a cutoff, deducting credits only for confirmed selections and helping management prepare food according to expected demand.

## User Stories
1. As a student, I can view my hall's upcoming menus and meal prices.
2. As a student, I can select a meal before its cutoff using my prepaid credits.
3. As a student, I can cancel a meal before the cutoff and recover its credits.
4. As a student, I can view my remaining balance and transaction history.
5. As a mess administrator, I can publish weekly menus and view confirmed meal counts to plan preparation.

## Data Model
- Hall: ID, name
- User: ID, hall ID, name, email, role, password hash
- Meal: ID, hall ID, date, meal type, menu, price, cutoff time
- Selection: ID, student ID, meal ID, charged amount, status, request ID
- Ledger Entry: ID, student ID, selection ID (optional), amount, transaction type, timestamp

## Business Rules
- Students and administrators can access only authorized data within their own hall.
- Menus are published in batches; unreserved future meals can be edited before the cutoff.
- Each student can have only one active selection per meal. Meal counts reflect confirmed selections.
- Selection and credit deduction occur atomically. Concurrent and duplicate requests must not cause incorrect balances or double charges.
- Cancellation before the cutoff reverses the original charge exactly once. After the cutoff, selections are final.
- Unused prepaid credits can carry forward to the next semester.
- Reject meal selections when the student has insufficient credits.

## AI Agent
Understand student meal preferences, retrieve upcoming menus and credit balances through APIs, and reserve or cancel meals only after explicit confirmation.

## Out of Scope
Real payment integration, bank refunds, nutritional analysis, and complex UI.