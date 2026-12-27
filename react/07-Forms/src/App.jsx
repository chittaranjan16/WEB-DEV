import React,{useState} from 'react'
import './App.css'

function App() {

  const [usn , setUsn] = useState("");
  const [pws , setPws] = useState("");

  function handlesubmit(s){
      s.preventDefault();
      alert("form submitted ! successfully")
  }

  return (
    <div className="form-wrapper">
      <form className="login-form" onSubmit={handlesubmit}>
        <input className="input-field" type='text' value={usn} placeholder='Enter Username' onChange={
          (u)=>{
            setUsn(u.target.value);
          } 
        }/>

        <h1 className="preview-usn">{usn}</h1>

        <input className="input-field" type='password'value={pws} placeholder='Enter Password' onChange={
          (p)=>{
            setPws(p.target.value);
          } 
        }/>

        <h1 className="preview-pws">{pws}</h1>

        <button className="submit-btn">submit</button>
      </form>

    </div>
  )
}

export default App;