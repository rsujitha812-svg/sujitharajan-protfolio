"""Run with python -m unittest discover -s examples -p 'test_*.py'."""
import csv
import importlib.util
from pathlib import Path
import tempfile
import unittest

ROOT = Path(__file__).parent

def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module

dashboard = load("dashboard", ROOT / "student-dashboard" / "dashboard.py")
estimator = load("estimator", ROOT / "house-price-estimator" / "estimate.py")

class ProjectTests(unittest.TestCase):
    def test_sample(self):
        result = dashboard.summarize(ROOT / "student-dashboard" / "sample.csv")
        self.assertEqual(result, {"count": 4, "average": 75.0, "passed": 3, "failed": 1})

    def test_invalid_mark(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "marks.csv"
            path.write_text("name,mark\nAsha,101\n", encoding="utf-8")
            with self.assertRaises(ValueError):
                dashboard.summarize(path)

    def test_estimate(self):
        self.assertEqual(estimator.estimate(1000, 3), 3300000)

    def test_invalid_area(self):
        with self.assertRaises(ValueError):
            estimator.estimate(0, 3)

if __name__ == "__main__":
    unittest.main()
