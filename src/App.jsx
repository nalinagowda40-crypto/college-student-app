
import { BrowserRouter, Routes } from 'react-router-dom'
import './App.css'
import Studentregistrationcomponent from './components/Studentregistrationcomponent'

function App() {
  

  return (
    <BrowserRouter>
      <Routes>
      <Route path = "/"
      element = <Studentregistrationcomponent/>}/>
      <Route path ="/"
      element = <Studentregistrationcomponent/>}/>
      </Routes>
      
    </BrowserRouter>
  );
}

export default App
