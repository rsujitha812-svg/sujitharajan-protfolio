# Sujitha R | Developer Portfolio

Computer Science & Engineering (AI & ML) student exploring Python, data analysis and web development.

[Portfolio website](https://sujitharajan-protfolio.vercel.app) · [GitHub profile](https://github.com/rsujitha812-svg)

## Featured projects

| Project | Focus | Repository |
| --- | --- | --- |
| Student Data Summary | Python, CSV analysis | [Source and instructions](examples/student-dashboard/) |
| House Price Estimator | Python, mathematical modelling | [Source and instructions](examples/house-price-estimator/) |
| QuickNotes | Browser notes and search | [GitHub](https://github.com/rsujitha812-svg/quicknotes) |
| Pomodoro Focus | Productivity timer | [GitHub](https://github.com/rsujitha812-svg/pomodoro-focus) |
| LinkVault | Bookmark management | [GitHub](https://github.com/rsujitha812-svg/linkvault) |
| Expense Tracker | Python CLI and CSV export | [GitHub](https://github.com/rsujitha812-svg/expense-tracker) |
| Task Manager CLI | Python and JSON | [GitHub](https://github.com/rsujitha812-svg/task-manager-cli) |
| File Organizer | Python filesystem utility | [GitHub](https://github.com/rsujitha812-svg/file-organizer) |

The two Python examples are runnable teaching projects. The estimator uses fictional coefficients, not machine learning or real market data. External live demos are not linked here because availability was not checked.

## Portfolio stack

- React 18 and Vite
- JavaScript and custom responsive CSS
- Accessible navigation and reduced-motion support
- Vercel deployment configuration

## Run locally

```bash
git clone https://github.com/rsujitha812-svg/sujitharajan-protfolio.git
cd sujitharajan-protfolio
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Run the Python examples

Python 3.9+; no additional dependencies.

```bash
python examples/student-dashboard/dashboard.py examples/student-dashboard/sample.csv
python examples/house-price-estimator/estimate.py --area 1000 --rooms 3
```

See each example README for expected output and limitations.

Run the standard-library unit tests:

```bash
python -m unittest discover -s examples -p 'test_*.py'
```


## Structure

```text
src/
  components/     React sections
  data.js         Portfolio links and skills
  styles.css      Responsive styling
public/           Static assets
examples/
  student-dashboard/
  house-price-estimator/
```

## About

Learning Python, Java, SQL, data structures, machine learning fundamentals and web development.

[GitHub](https://github.com/rsujitha812-svg) · [Portfolio](https://sujitharajan-protfolio.vercel.app)
