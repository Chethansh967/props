import logo from './logo.svg';
import './App.css';
import Props from './components/Props';

function App() {

  const person={
      name:'chethan',
      lastName:'sh',
      age:'26',
      address:{
        location:'Shanthinagar',
        city:'Pavagada'
      }
  }
  return (
    <div className="App">
      <Props persInfo={person} color='true'/>
    </div>
  );
}

export default App;
