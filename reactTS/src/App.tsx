
import './App.css'
import { Card } from './components/Card';
import { ChaiCard } from './components/ChaiCard';
import { ChaiList } from './components/ChaiList';
import { Counter } from './components/Counter';
import { OrderForm } from './components/OrderForm';
import type { Chai } from './types';

const menu:Chai[]=[
  {id:1, name: "masala", price:25},
  {id:2, name: "ginger", price:30},
  {id:3, name: "iced", price:50},
  {id:4, name: "lemon", price:40},
]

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
    <div>
      <ChaiList items={menu}/>
    </div>
    <div>
      <OrderForm onSubmit={(order)=>{
        console.log("Order Placed: ",order.cups, order.name); 
      }}/>
    </div>
    <div>
      <Card
      title="Chai aur Ayush"
      footer= {<button>Order Now</button>}/></div>

       {/* I could have written footer ="Ayush" is also correct but technically we had to give a reactNode (as we gave), this means sometimes even after giving type-checks we dont get to check */}
    </>
  )
}

export default App;
