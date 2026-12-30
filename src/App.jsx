import { BrowserRouter , Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import ProtectedRoute from "./components/ProtectedRoute"
import Notes from "./pages/Notes"
import { Toaster } from "sonner"
import "./App.css"


function App(){

    return(

      <BrowserRouter>

      <Toaster
      position="top-right"
      richColors
      closeButton
      duration={3000}
      />

      <Navbar/>

      <Routes>

        <Route path="/" element={<Home/>}/>
        <Route path="/notes" element={
          <ProtectedRoute>

            <Notes/>
          </ProtectedRoute>
          
          }/>

      </Routes>
      </BrowserRouter>
    )


}

export default App