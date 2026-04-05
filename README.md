# React + Vite

Markdown
# 💰 Finance Dashboard UI

A simple and interactive **Finance Dashboard** built using React to track financial activity, visualize data, and manage transactions.

---

## 🚀 Features

### 📊 Dashboard Overview
- Displays **Total Income, Expenses, and Balance**
- Time-based visualization using **Line Chart**
- Category-based visualization using **Pie Chart**

### 🧾 Transactions Section
- View list of transactions with:
  - Date
  - Amount
  - Category
  - Type (Income/Expense)
- **Search & Filter** functionality

### 👤 Role-Based UI
- **Viewer**: Can only view data
- **Admin**: Can add new transactions

### 💡 Insights Section
- Highest transaction
- Total transactions
- Income vs Expense comparison

### 🌙 Additional Features
- Dark mode toggle
- Local storage persistence
- Responsive design

---

## 🛠️ Tech Stack

- React (Vite)
- JavaScript (ES6)
- CSS
- Recharts (for charts)

---

## ⚙️ Setup Instructions
cd finance-dashboard

1.Install dependencies:
npm install
2.Run the project:
npm run dev
3.Open in browser:
http://localhost:5173

📂 Project Structure

src/
 ├── App.jsx
 ├── App.css
 ├── main.jsx

📌 Approach
Used React hooks (useState, useEffect) for state management
Stored transactions in localStorage
Implemented conditional rendering for role-based UI
Built reusable components and clean layout
Used Recharts for data visualization

⚠️ Assumptions
Data is static/mock (no backend)
Transactions are stored locally
Admin role is simulated via dropdown

📈 Future Improvements
Backend integration (API)
Authentication system
Edit/Delete transactions
Advanced analytics

👩‍💻 Author
Chandini