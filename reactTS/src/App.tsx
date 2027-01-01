
import './App.css'
import { ChaiCard } from './components/chaiCard';
import { Counter } from './components/Counter';

function App() {


  return (
    <>
    <div>
      <h1>Vite + React</h1>
      <ChaiCard name="Headphones" price={5000}/>
      <ChaiCard name="iPhone" price={86000}/>
      <ChaiCard name="PC" price={90000}/>
    </div>
    <div>
      <Counter/>
    </div>
    </>
  )
}

export default App;
