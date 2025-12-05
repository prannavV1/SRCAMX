import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import App from './App/App.jsx';
import './index.css'
import "primereact/resources/themes/lara-light-blue/theme.css";   // theme
import "primereact/resources/primereact.min.css";                 // core
import "primeicons/primeicons.css";                               // icons

const AppRoot = createRoot(document.getElementById('root'))
AppRoot.render(
    <BrowserRouter>
        <App/>
    </BrowserRouter>
)