// create a functional component --> rafce , rfce , rfc rafc

import React, { useMemo, useRef, useState } from 'react'
import { CiMobile1 } from "react-icons/ci";
import { FaMobile } from "react-icons/fa";

function Home() {
  const [ expensesArr , setExpenseArr] = useState([
    {id:1 , expenseName:"petrol" , price:300 , date:"12-08-26"},
    {id:2 , expenseName:"Dinner" , price:500 , date:"13-08-26"},
    {id:3 , expenseName:"Zoo" , price:700 , date:"14-08-26"},
    {id:4 , expenseName:"mobile recharge" , price:600 , date:"30-08-26"},
  ])


  let Total = useMemo(()=>{
          let sum = 0;
          for(let i=0; i<expensesArr.length; i++){
            sum = sum + Number(expensesArr[i].price);
          }
          return sum;
  } , [expensesArr.length])

    let data = useRef() // {current:undefined}  //{current:<h1 ref={data}>Expense Tracker App</h1>}
    console.log(data)

  function handleDelete( obj, i){
      console.log(obj)
      console.log(i)
      let copyArr = [...expensesArr]
      copyArr.splice(i , 1)   //[{} , {} , {}]

      setExpenseArr(copyArr)

      // console.log(data)  //{current:<h1 ref={data}>Expense Tracker App</h1>}
      // console.log(data.current)  // <h1 ref={data}>Expense Tracker App</h1>
      // console.log(data.current.innerHTML)     //Expense Tracker App
  }


    let nameRef = useRef();  /// {current:undefined}
  let priceRef = useRef();
  let dateRef = useRef();

  function handleAdd(e){
      e.preventDefault();
      let obj = {
        id:expensesArr.length+1,
        expenseName:nameRef.current.value,
        price:priceRef.current.value,
        date:dateRef.current.value
      
      }
      console.log(obj)
      setExpenseArr([...expensesArr , obj])
  }
  return (
    <div>
      {/* <h1>THis is Home Page</h1> */}
      {/* <FaMobile size={60} color='green'/> */}
      <h1 ref={data}>Expense Tracker App</h1>

      {/* <div>
        <p>{expensesArr[0].id}</p>
        <p>{expensesArr[0].expenseName}</p>
        <p>{expensesArr[0].price}</p>
        <p>{expensesArr[0].date}</p>
      </div>
      <div>
        <p>{expensesArr[1].id}</p>
        <p>{expensesArr[1].expenseName}</p>
        <p>{expensesArr[1].price}</p>
        <p>{expensesArr[1].date}</p>
      </div> */}

      {/* {
        expensesArr.map((val , i)=>{
          return <div>
                <p>{val.id}</p>
                <p>{val.expenseName}</p>
                <p>{val.price}</p>
                <p>{val.date}</p>
          </div>
        })
      } */}


      <form action="">
        <input ref={nameRef} type="text" placeholder='enter expense name' />
        <input ref={priceRef} type="number" placeholder='enter expense price' />
        <input ref={dateRef} type="date" />
        <button onClick={handleAdd}>Add Expense</button>
      </form>

      <table id="table1" border={1}>
          <thead>
            <tr>
              <th>Sno</th>
              <th>Expense Name</th>
              <th>Price</th>
              <th>Date</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
              {/* <tr>
                <td>{expensesArr[0].id}</td>
                <td>{expensesArr[0].expenseName}</td>
                <td>{expensesArr[0].price}</td>
                <td>{expensesArr[0].date}</td>
                <td>{expensesArr[0].date}</td>
              </tr> */}

              {
                expensesArr.map((val, i)=>{
                  return <tr>
                        <td>{val.id}</td>
                        <td>{val.expenseName}</td>
                        <td>{val.price}</td>
                        <td>{val.date}</td>
                        <td><button onClick={()=>handleDelete(val,i)}>Delete</button></td>
                  </tr>
                })
              }
          </tbody>
      </table>


    </div>
  )
}

export default Home

