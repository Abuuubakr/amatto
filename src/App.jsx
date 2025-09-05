import './App.css';
import { Route, Routes } from "react-router-dom"
import Layout from "./components/Layout/Layout"
import Home from './components/Home';
import Blog from './components/Blog';
import Contact from "./components/Contact"
import About from './About';


function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Layout/>}>
            <Route index element={<Home/>}/>
            <Route path='blog' element={<Blog/>}/>
            <Route path='contact' element={<Contact/>}/>  
            <Route path='about' element={<About/>}/>  
        </Route>
      </Routes>
      </div>
    )
}

export default App;
