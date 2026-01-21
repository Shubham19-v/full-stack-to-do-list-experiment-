import { useState } from 'react';

function App() {

  const [expenses, setExpenses] = useState([]);

  const [productName, setProductName] = useState('');

  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');



  const addExpense = () => {
    if (productName.trim() && amount.trim()) {

      setExpenses([...expenses, { id: Date.now(), name: productName, amount: parseFloat(amount), category }]);
      setProductName('');

      setAmount('');
    }
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };





  const totalExpense = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div>
      <h1>Expense Tracker</h1>
      
      <div>
        <input type="text" placeholder="Product" value={productName} onChange={(e) => setProductName(e.target.value)} />
        
        <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
        
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Food</option>
          <option>books</option>

          <option>trips</option>
          <option>bills</option>
          
        </select>
        <button onClick={addExpense}>Add</button>
      </div>

      {expenses.map((expense) => (
        <div key={expense.id}>

          {expense.category} - {expense.name} - ${expense.amount.toFixed(2)}
          <button onClick={() => deleteExpense(expense.id)}>Delete</button>



        </div>
      ))}

      <h2>Total: ${totalExpense.toFixed(2)}</h2>


    </div>


  );

}

export default App;
