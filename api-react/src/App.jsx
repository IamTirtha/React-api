import {useState,useEffect } from "react";
import './App.css'
import './Api/api'
import { getPosts } from "./Api/api";
function App() {

  const[data,setData]=useState([])
  console.log(typeof data);
  
  useEffect(() => {
    getPosts().then((response)=>setData(response?.meals || []))
  }, [])
  

  return (
    <>
    <div>
      {
        data.length>0 ? data.map((e)=> <li key={e.idMeal}>{e.strMeal}</li>): <p>No data found</p>
      }
    </div>
      
    </>
  )
}

export default App
