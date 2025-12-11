import React from 'react'

function BalanceContainer (props)  {
    const {ExpenseData}=props;
    let income=0;
    let expense=0;

    ExpenseData.forEach((data)=>{
        if(data.amount>=0){
            income=income+parseInt(data.amount)
        }
        else{
            expense=expense+parseInt(data.amount)
        }
    })

    console.log(income)
  return (
    <div><h4><i>Blaance</i></h4>
    <div className='Balance-container'>
        <div className='income-container'>
            <h5><i>Income</i></h5>
            <h5>{income}</h5>
        </div>
         <div className='Expense-container'>
            <h5><i>Expense</i></h5>
            <h5>₹500</h5>
        </div>
         <div className='Bal-container'>
            <h5><i>Balance</i></h5>
            <h5>₹-100</h5>
        </div>
    </div>
    </div>
  )
}

export default BalanceContainer
