"""Illustrative house price estimator. Not a trained ML model."""
import argparse

def estimate(area, rooms):
    if area <= 0 or rooms <= 0:
        raise ValueError("Area and rooms must be positive")
    # Fictional teaching coefficients, not market data.
    return 500000 + area * 2500 + rooms * 100000

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--area", type=float, required=True, help="Area in square feet")
    parser.add_argument("--rooms", type=int, required=True, help="Number of rooms")
    args = parser.parse_args()
    try:
        print(f"Illustrative estimate: INR {estimate(args.area, args.rooms):,.2f}")
    except ValueError as error:
        parser.exit(1, f"Error: {error}\n")
