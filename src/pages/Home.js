import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function Home(){
    const navigate = useNavigate();

    const handleLogout = () =>{
        signOut(auth).then(()=>{
            navigate("/");
        });
    };
    return(
        <div>
            <h2>Welcome to the kanban Board!</h2>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}

export default Home;