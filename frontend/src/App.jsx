import {Routes,Route,BrowserRouter} from 'react-router-dom';
import Home from './pages/Home';
import Signup from './pages/Signup';
import Signin from './pages/Signin';
import CreateDonation from './pages/CreateDonation';
import MyDonations from './pages/MyDonations';
import FoodDetails from './pages/FoodDetails';
import Dashboard from './pages/Dashboard';
export default function App(){
  
  return (<BrowserRouter>
    <Routes>
      <Route path ="/" element ={<Dashboard></Dashboard>}></Route>
      <Route path ="/signup" element ={<Signup/>}></Route>
      <Route path ="/signin" element ={<Signin/>}></Route>
      <Route path ="/create" element ={<CreateDonation/>}></Route>
      <Route path ="/my-donations" element ={<MyDonations/>}></Route>
      <Route path ="/info" element ={<FoodDetails/>}></Route>
      <Route path ="/home" element ={<Home/>}></Route>
    </Routes>
  </BrowserRouter>
  )
}