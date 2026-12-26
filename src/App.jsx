import { useEffect, useMemo, useState } from "react";
import AuthForm from "./components/AuthForm";
import BudgetPanel from "./components/BudgetPanel";
import ExpenseChart from "./components/ExpenseChart";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import SummaryCards from "./components/SummaryCards";
import api from "./services/api";
import "./App.css";

const today = () => new Date().toISOString().slice(0, 10);

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [expenses, setExpenses] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [addExp, setAddExp] = useState(false);
  const [addBudget, setAddBudget] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [filterCat, setFilterCat] = useState("All");
  const [form, setForm] = useState({
    note: "",
    amount: "",
    category_id: "",
    date: today(),
  });

  useEffect(() => {
    api
      .get("/auth.php?action=me")
      .then((res) => setUser(res.data.user || res.data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!user) return;
    Promise.all([
      api.get("/expenses.php"),
      api.get("/categories.php"),
      api.get("/budgets.php"),
    ])
      .then(([expRes, catRes, budRes]) => {
        setExpenses(expRes.data || []);
        setBudgets(budRes.data || []);
        const cats = catRes.data || [];
        setCategories(cats);
        if (cats.length > 0) {
          setForm((f) => ({ ...f, category_id: f.category_id || String(cats[0].id) }));
        }
      })
      .catch(() => {});
  }, [user]);

  async function handleLogout() {
    await api.post("/auth.php?action=logout").catch(() => {});
    setUser(null);
    setExpenses([]);
    setBudgets([]);
    setCategories([]);
  }

  function resetForm() {
    setEditingId(null);
    setAddExp(false);
    setForm({
      note: "",
      amount: "",
      category_id: categories[0] ? String(categories[0].id) : "",
      date: today(),
    });
  }

  async function handleExpenseSubmit(e) {
    e.preventDefault();
    setError("");
    const payload = {
      note: form.note.trim(),
      amount: parseFloat(form.amount),
      category_id: Number(form.category_id),
      date: form.date,
    };

    try {
      if (editingId) {
        await api.put(`/expenses.php?expense_id=${editingId}`, payload);
      } else {
        await api.post("/expenses.php", payload);
      }
      const res = await api.get("/expenses.php");
      setExpenses(res.data || []);
      resetForm();
    } catch (err) {
      setError(err.response?.data?.error || "Could not save expense");
    }
  }

  function startEdit(exp) {
    setEditingId(exp.id);
    setAddExp(true);
    setForm({
      note: exp.note || "",
      amount: String(exp.amount),
      category_id: String(exp.category_id),
      date: exp.expense_date,
    });
  }

  async function handleDelete(id) {
    try {
      await api.delete(`/expenses.php?expense_id=${id}`);
      setExpenses((prev) => prev.filter((e) => e.id !== id));
      if (editingId === id) resetForm();
    } catch (err) {
      setError(err.response?.data?.error || "Could not delete expense");
    }
  }

  async function handleSaveBudget(budget) {
    try {
      await api.post("/budgets.php", budget);
      const res = await api.get("/budgets.php");
      setBudgets(res.data || []);
    } catch (err) {
      setError(err.response?.data?.error || "Could not save budget");
    }
  }

  async function handleDeleteBudget(id) {
    try {
      await api.delete(`/budgets.php?budget_id=${id}`);
      setBudgets((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      setError(err.response?.data?.error || "Could not delete budget");
    }
  }

  const filteredExpenses = useMemo(() => {
    if (filterCat === "All") return expenses;
    return expenses.filter((e) => String(e.category_id) === filterCat);
  }, [expenses, filterCat]);

  if (loading) return <div className="app-container">Loading...</div>;
  if (!user) return <AuthForm onAuth={setUser} />;

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h1>Expense Tracker</h1>
          <p className="subtitle">Signed in as {user.name || user.email}</p>
          </div>
        <button type="button" className="btn btn-secondary" onClick={handleLogout}>
          Log Out
        </button>
      </header>

      {error && <p className="error-msg">{error}</p>}

      <SummaryCards expenses={expenses} />

      <ExpenseChart expenses={expenses} budgets={budgets} />

      <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.5rem" }}>
        <button
          type="button"
          className="btn btn-primary"
          style={{ flex: "0 0 auto" }}
          onClick={() => setAddExp((v) => !v)}
        >
          {addExp ? "Close Expense Form" : "+ Add Expense"}
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setAddBudget((v) => !v)}
        >
          {addBudget ? "Close Budgets" : "+ Budgets"}
        </button>
      </div>

      <main className={addExp || addBudget ? "main-grid" : ""}>
        {(addExp || addBudget) && (
          <div>
            {addExp && (
              <ExpenseForm
                form={form}
                setForm={setForm}
                categories={categories}
                editingId={editingId}
                onSubmit={handleExpenseSubmit}
                onCancel={resetForm}
              />
            )}
            {addBudget && (
              <BudgetPanel
                categories={categories}
                budgets={budgets}
                onSaveBudget={handleSaveBudget}
                onDeleteBudget={handleDeleteBudget}
              />
            )}
          </div>
        )}
        <ExpenseList
          expenses={filteredExpenses}
          categories={categories}
          filterCat={filterCat}
          onFilterChange={setFilterCat}
          onEdit={startEdit}
          onDelete={handleDelete}
        />
      </main>
    </div>
  );
}
