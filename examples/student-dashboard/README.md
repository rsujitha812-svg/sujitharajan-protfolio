# Student Data Summary

A beginner-friendly Python CSV analysis example. It calculates average marks and pass/fail counts.

## Run

From the portfolio repository root:

```bash
python examples/student-dashboard/dashboard.py examples/student-dashboard/sample.csv
```

Expected output:

```text
Students: 4
Average: 75.00
Passed: 3
Failed: 1
```

Use your own CSV with `name,mark` headers. Marks must be between 0 and 100. Pass threshold: 50. No third-party packages needed.

## Scope

This is a command-line data summary, not a graphical dashboard. Sample data is fictional. Next step: add charts and CSV export.
