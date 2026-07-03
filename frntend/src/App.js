import logo from './logo.svg';
import './App.css';
import Login from './pages/login';
import {BrowserRouter as Router,Routes,Route} from "react-router-dom"
import Main from './pages/main';
import Todos from './pages/todos';

function App() {
  return (
    <div className="App">
     <Router>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/main" element={<Main/>}/>
        <Route path="/todo" element={<Todos/>}/>
      </Routes>
     </Router>
    </div>
  );
}

export default App;
