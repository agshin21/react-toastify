import { Flip, ToastContainer } from 'react-toastify';

import ForgotPassword from './pages/ForgotPassword';
import Homepage from "./pages/Homepage"
import Login from "./pages/Login"
import Register from "./pages/Register"

const App = () => {

  return (
    <>
    <Login />
    <ToastContainer 
      position="top-center"
      autoClose={1500}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
      transition={Flip}
    />
    </>
    
    // <Login />
    // <Homepage />
  )
}

export default App