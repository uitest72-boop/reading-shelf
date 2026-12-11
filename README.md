# Budget Buddy
Add expenses and see them in a readable table. Expenses are saved in `expenses.json` in the folder where you run the program.
1. Create a virtual environment: `python3 -m venv .venv`
2. Install the packages: `.venv/bin/python -m pip install -r requirements.txt`
3. Add an expense: `.venv/bin/python budget_buddy.py add 12.50 coffee`
4. See expenses: `.venv/bin/python budget_buddy.py list`
5. Run tests and make reports: `.venv/bin/python -m pytest --cov=budget_buddy --cov-report=term-missing --html=pytest-report.html --self-contained-html`
The HTML test report is saved as `pytest-report.html`.
