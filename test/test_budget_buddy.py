import json

from budget_buddy import add_expense, load_expenses


def test_add_expense_saves_a_record(tmp_path):
    expenses_file = tmp_path / "expenses.json"

    expense = add_expense(4.5, "Lunch", expenses_file)

    assert expense["description"] == "Lunch"
    assert expense["amount"] == "4.50"
    assert load_expenses(expenses_file) == [expense]
    assert json.loads(expenses_file.read_text(encoding="utf-8")) == [expense]


def test_load_expenses_returns_empty_list_for_a_new_file(tmp_path):
    expenses_file = tmp_path / "not-created-yet.json"

    assert load_expenses(expenses_file) == []
