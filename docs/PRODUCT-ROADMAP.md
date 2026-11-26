# CampusPilot product roadmap

## Initial release
- Marketing site and signup/login
- Student profile and university details
- Academic: semesters, courses, assignments, calendar events
- StudentWallet: budgets, income/expense transactions, savings goals
- GradeTracker: grade items and GPA calculations
- DailyPilot: tasks and priorities
- CareerPilot: job applications
- CampusLife: housing items and recurring expenses
- Stripe Plus monthly/annual billing
- Subscription entitlements and cancellation management

## Important product rules
- All student records are private and protected by Supabase Row Level Security.
- Do not store bank login credentials or payment card data.
- Stripe owns payment-card collection and subscription billing.
- Use server-side checks for premium access; hiding a button in the browser is not access control.
- Do not use AI for simple calculations.
- Syllabus parsing, AI study generation, and automated integrations are later features because they add cost and complexity.

## Naming
CampusPilot is a working name only. Before public launch, check domain availability, app-store naming conflicts, and trademark databases with qualified advice.
