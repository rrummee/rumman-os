import { useEffect, useMemo, useState } from "react";
import "./ExpenseTracker.css";

const categories=[

  "Food",

  "Transport",

  "Shopping",

  "Bills",

  "Health",

  "Entertainment",

  "Other",

];

function ExpenseTracker(){

  const[expenses,setExpenses]=useState([]);

  const[title,setTitle]=useState("");

  const[amount,setAmount]=useState("");

  const[category,setCategory]=useState("Food");

  useEffect(()=>{

    const saved=localStorage.getItem("rumman-expenses");

    if(saved){

      setExpenses(JSON.parse(saved));

    }

  },[]);

  useEffect(()=>{

    localStorage.setItem(

      "rumman-expenses",

      JSON.stringify(expenses)

    );

  },[expenses]);

  function addExpense(){

    if(!title.trim()) return;

    if(!amount) return;

    setExpenses([

      {

        id:Date.now(),

        title,

        amount:Number(amount),

        category,

        date:new Date().toLocaleDateString(),

      },

      ...expenses,

    ]);

    setTitle("");

    setAmount("");

    setCategory("Food");

  }

  function removeExpense(id){

    setExpenses(

      expenses.filter(

        item=>item.id!==id

      )

    );

  }

  const total=useMemo(

    ()=>expenses.reduce(

      (sum,item)=>sum+item.amount,

      0

    ),

    [expenses]

  );

  return(

    <section className="expense-section">

      <div className="expense-header">

        <h2>

          Expense Tracker

        </h2>

        <h3>

          ${total.toFixed(2)}

        </h3>

      </div>

      <div className="expense-form">

        <input

          placeholder="Expense"

          value={title}

          onChange={e=>setTitle(e.target.value)}

        />

        <input

          type="number"

          placeholder="Amount"

          value={amount}

          onChange={e=>setAmount(e.target.value)}

        />

        <select

          value={category}

          onChange={e=>setCategory(e.target.value)}

        >

          {

            categories.map(item=>

              <option

                key={item}

              >

                {item}

              </option>

            )

          }

        </select>

        <button

          onClick={addExpense}

        >

          Add Expense

        </button>

      </div>

      <div className="expense-list">

        {

          expenses.map(item=>(

            <div

              key={item.id}

              className="expense-item"

            >

              <div>

                <strong>

                  {item.title}

                </strong>

                <small>

                  {item.category}

                  {" • "}

                  {item.date}

                </small>

              </div>

              <div>

                <b>

                  ${item.amount}

                </b>

                <button

                  onClick={()=>

                    removeExpense(item.id)

                  }

                >

                  ✕

                </button>

              </div>

            </div>

          ))

        }

      </div>

    </section>

  );

}

export default ExpenseTracker;