import React from 'react'
import { useState } from 'react'
import History from './History'
import BalanceContainer from './BalanceContainer';
function ExpensesContainer() {
    const[items,setitems]=useState("");
    const[amount,setamount]=useState(0);
    const[Expense, setExpense]=useState([])

    function handleitem(e){
        setitems(e.target.value)
    }
    function handleamount(e){
        setamount(e.target.value)
    }
    function handleSubmit(e){
        e.preventDefault();
        setExpense([...Expense,{items,amount}])
        setitems("")

    }
  return (
    <div className='container'>
        <div>
            <BalanceContainer ExpenseData={Expense}/>
        </div>
      <div>
        <h1><i>Add Expenses</i></h1>
        <form onSubmit={handleSubmit}  className='form-section'>
            <input type = "text" placeholder='add Expenses' value={items} onChange={handleitem} />
            <input type = "number" placeholder='add amount' value={amount} onChange={handleamount} />
            <button type='submit'>Add amount</button>
        </form>

      </div>
      <div>
        <History ExpenseData={Expense}/>
      </div>
    </div>
  )
}

export default ExpensesContainer;