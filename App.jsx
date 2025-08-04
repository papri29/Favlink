import './App.css'

import Form from './components/Form';
import Table from './components/Table'
import { useState } from 'react'
function App(){
  const [favLinks,setFavLinks] = useState([])
  let handleNewSubmission = (data) =>{
    setFavLinks([...favLinks, data])
  }
  return (
    <div>
       <h1 className = "testClass"> Placeholder for app</h1>
        
      <Form onNewSubmit = {handleNewSubmission}/>

      <Table links = {favLinks}/>

    
  </div>
  );
}
export default App
