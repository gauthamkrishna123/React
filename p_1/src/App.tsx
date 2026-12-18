
import './App.css'
import Addition from './components/addition';
import Array from './components/array';
import Conditional from './components/conditional';
import Counter from './components/counter';
import Dashbord from './components/dashbord';
import NameChange from './components/nameChange';
import Objren from './components/objren';
import Products from './components/products';
import Welcome from './components/propseg';
import Showhide from './components/showhide';
import Themechanger from './components/themechanger';

function App() {
  
  const products = ["pen","pencil","mobile"]
  const name = {name:"meeera"}
  return (
    <>
      <Array/>
     <Conditional/>
     <Objren/>
     <Addition/>
     <Welcome name="ram" age={22} />
     <Products products={products}/>
    <Dashbord user={name} />
    <NameChange/>
    <Counter/>
    <Showhide/>
    <Themechanger/>
    </>
  )
}

export default App
