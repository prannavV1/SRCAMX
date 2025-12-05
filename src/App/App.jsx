import { Routes , Route } from 'react-router-dom';
import Login from './Authentication/Login';
import Layout from './Components/Layout';
import "primereact/resources/themes/lara-light-blue/theme.css";   
import "primereact/resources/primereact.min.css";                 
import "primeicons/primeicons.css";                               

const App = () => {
  return(
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path='/Dashboard' element={<Layout/>} />
    </Routes>
  )
}

export default App