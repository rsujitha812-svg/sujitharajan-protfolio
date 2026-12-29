# House Price Estimator

A small Python example that demonstrates how area and room count can be combined in a simple pricing formula.

## Run

From the portfolio repository root:

```bash
python examples/house-price-estimator/estimate.py --area 1000 --rooms 3
```

Expected output:

```text
Illustrative estimate: INR 3,300,000.00
```

## Limitations

The coefficients are fictional and the formula is hand-written. This is not a trained machine learning model, a real property valuation, or a financial tool. No dataset or location input is included.

## Next step

Compare the formula with a trained regression model using an appropriate public dataset and report validation results.
