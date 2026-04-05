import { useEffect, useState } from "react";
import "./App.css";
import {
  LineChart, Line, PieChart, Pie, Tooltip, XAxis, YAxis, CartesianGrid, Legend
} from "recharts";

const defaultData = [
  { id: 1, date: "2026-04-01", amount: 5000, category: "Salary", type: "income" },
  { id: 2, date: "2026-04-02", amount: 200, category: "Food", type: "expense" },
  { id: 3, date: "2026-04-03", amount: 1000, category: "Shopping", type: "expense" },
  { id: 4, date: "2026-04-04", amount: 3000, category: "Freelance", type: "income" },
];

export default function App() {
  const [data, setData] = useState([]);
  const [role, setRole] = useState("viewer");
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);
  const [typeFilter, setTypeFilter] = useState("all");

  useEffect(() => {
    const saved = localStorage.getItem("transactions");
    setData(saved ? JSON.parse(saved) : defaultData);
  }, []);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(data));
  }, [data]);

  const income = data.filter(t => t.type === "income").reduce((a,b)=>a+b.amount,0);
  const expense = data.filter(t => t.type === "expense").reduce((a,b)=>a+b.amount,0);

  const filtered = data.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase()) &&
    (typeFilter === "all" || t.type === typeFilter)
  );

  const highest = data.length ? data.reduce((a,b)=> a.amount>b.amount?a:b) : {amount:0};

  return (
    <div className={dark ? "container dark" : "container"}>
      
      <div className="header">
        <h1>Finance Dashboard</h1>

        <div>
          <select onChange={(e)=>setRole(e.target.value)}>
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>

          <button onClick={()=>setDark(!dark)}>
            {dark ? "Light" : "Dark"}
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="cards">
        <div className="card green">Income: ₹{income}</div>
        <div className="card red">Expense: ₹{expense}</div>
        <div className="card blue">Balance: ₹{income-expense}</div>
      </div>

      {/* Charts */}
      <h2>Analytics</h2>
      <div className="charts">
        <LineChart width={400} height={250} data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" />
        </LineChart>

        <PieChart width={300} height={250}>
          <Pie data={data} dataKey="amount" nameKey="category" />
          <Tooltip />
          <Legend />
        </PieChart>
      </div>

      {/* Filters */}
      <div className="filters">
        <input
          placeholder="Search category..."
          onChange={(e)=>setSearch(e.target.value)}
        />

        <select onChange={(e)=>setTypeFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>Date</th><th>Amount</th><th>Category</th><th>Type</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length ? filtered.map(t => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td>{t.amount}</td>
              <td>{t.category}</td>
              <td>{t.type}</td>
            </tr>
          )) : (
            <tr><td colSpan="4">No transactions found</td></tr>
          )}
        </tbody>
      </table>

      {/* Admin */}
      {role === "admin" && (
        <button className="addBtn"
          onClick={() =>
            setData([...data, {
              id: Date.now(),
              date: "2026-04-05",
              amount: Math.floor(Math.random()*1000),
              category: ["Food","Shopping","Salary","Travel"]
              [Math.floor(Math.random()*4)],
              type: Math.random()>0.5? "income":"expense"
            }])
          }
        >
          Add Transaction
        </button>
      )}

      {/* Insights */}
      <div className="insights">
        <h2>Insights</h2>
        <p>Highest Transaction: ₹{highest.amount}</p>
        <p>Total Transactions: {data.length}</p>
        <p>Income vs Expense: ₹{income} / ₹{expense}</p>
        <p>Balance: ₹{income-expense}</p>
      </div>

    </div>
  );
}
