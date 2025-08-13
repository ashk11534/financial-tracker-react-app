import 'bootstrap/dist/css/bootstrap.min.css';
import SideBar from './components/SideBar';
import './App.css';
import MainContent from './components/MainContent';

function App(){
  return <div className="container" style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
    <div className="app">
      <SideBar/>
      <MainContent/>
    </div>
  </div>
}

export default App;