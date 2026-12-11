"""A small command-line program for keeping track of expenses."""

import json
from datetime import date
from pathlib import Path

import typer
from rich.console import Console
from rich.table import Table


app = typer.Typer(help="Add expenses and see what you have spent.")
console = Console()
EXPENSES_FILE = Path("expenses.json")


def load_expenses(expenses_file: Path = EXPENSES_FILE) -> list[dict[str, str]]:
    """Read expenses from the JSON file, or return an empty list if it is new."""
    if not expenses_file.exists():
        return []
    return json.loads(expenses_file.read_text(encoding="utf-8"))


def save_expenses(expenses: list[dict[str, str]], expenses_file: Path = EXPENSES_FILE) -> None:
    """Save all expenses in a format people can open and read."""
    expenses_file.write_text(json.dumps(expenses, indent=2) + "\n", encoding="utf-8")


def add_expense(amount: float, description: str, expenses_file: Path = EXPENSES_FILE) -> dict[str, str]:
    """Add one expense and return the new record."""
    if amount <= 0:
        raise ValueError("The amount must be greater than zero.")
    if not description.strip():
        raise ValueError("Please enter a description.")

    expense = {
        "date": date.today().isoformat(),
        "description": description.strip(),
        "amount": f"{amount:.2f}",
    }
    expenses = load_expenses(expenses_file)
    expenses.append(expense)
    save_expenses(expenses, expenses_file)
    return expense


@app.command()
def add(amount: float, description: str) -> None:
    """Add an expense. Example: add 12.50 coffee."""
    try:
        expense = add_expense(amount, description)
    except ValueError as error:
        raise typer.BadParameter(str(error)) from error
    console.print(f"Added [green]${expense['amount']}[/green] for {expense['description']}.")


@app.command("list")
def list_expenses() -> None:
    """Show saved expenses in a table."""
    expenses = load_expenses()
    table = Table(title="Your expenses")
    table.add_column("Date", style="cyan")
    table.add_column("Description")
    table.add_column("Amount", justify="right", style="green")

    for expense in expenses:
        table.add_row(expense["date"], expense["description"], f"${expense['amount']}")

    if not expenses:
        table.add_row("—", "No expenses yet", "—")
    console.print(table)


if __name__ == "__main__":
    app()
