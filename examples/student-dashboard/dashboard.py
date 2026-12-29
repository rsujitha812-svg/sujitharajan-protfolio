"""Summarize student marks from a CSV file. Python 3.9+."""
import argparse
import csv
from pathlib import Path

def summarize(path):
    with Path(path).open(encoding="utf-8", newline="") as source:
        reader = csv.DictReader(source)
        if not reader.fieldnames or not {"name", "mark"}.issubset(reader.fieldnames):
            raise ValueError("CSV must have name and mark columns")
        students = []
        for row in reader:
            mark = float(row["mark"])
            if not 0 <= mark <= 100:
                raise ValueError("Marks must be between 0 and 100")
            students.append((row["name"], mark))
    if not students:
        raise ValueError("CSV has no students")
    passed = sum(mark >= 50 for _, mark in students)
    return {"count": len(students), "average": sum(m for _, m in students) / len(students), "passed": passed, "failed": len(students)-passed}

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv", help="CSV with name and mark columns")
    args = parser.parse_args()
    try:
        result = summarize(args.csv)
        print(f"Students: {result['count']}\nAverage: {result['average']:.2f}\nPassed: {result['passed']}\nFailed: {result['failed']}")
    except (OSError, ValueError) as error:
        parser.exit(1, f"Error: {error}\n")
