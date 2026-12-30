import { NavLink } from "react-router-dom";

import {
    Show,
    SignInButton,
    SignUpButton,
    UserButton,


} from "@clerk/react"




import { BookOpen , Home ,FileText } from "lucide-react";


function Navbar(){
    return(
        <nav className="navbar">

            <NavLink to= "/" className="brand">
            
            <BookOpen size={25}/>

            <span>Ai Notes Summarizer</span>
            
            </NavLink>


            <div className="nav-Links">
                <NavLink to="/">
                <Home size={20}/>
                Home
                </NavLink>

                <NavLink to="/notes">
                <FileText size={20}/>
                Notes summerizer




                </NavLink>

            </div>
            <div className="auth-bottons">

                <Show when="signed-out">

                    <SignInButton mode="modal">
                    <button className="login-btn">
                        Login
                    </button>
                    </SignInButton>
                </Show>

                <Show when="signed-out">

                    <SignUpButton mode="modal">
                    <button className="signup-btn">
                        Sign up
                    </button>
                    </SignUpButton>
                </Show>


                <Show when="signed-in">

                    <UserButton />
                </Show>



            </div>
        </nav>


    )
}
export default Navbar
