import {useState} from "react"
import "./login.css"
import { useNavigate } from "react-router-dom"
import axios from "axios"

const Login = () =>{
const [userName,setUserName] = useState("")
const [password,setPassword] =useState("")
const [toast,setToast] = useState("")
const navigate=useNavigate()
    const login = async (e) => {
        e.preventDefault()
        setToast("")
        try {
            const response = await axios.post(
                "http://localhost:5000/login",
                {
                    userName: userName,
                    password: password
                }
            )
            console.log(response?.data.success)
            if (response.data.success == true) {
                navigate("/main")
            } else {
                setToast("Wrong credentials")
            }
        } catch (err) {
            setToast("Wrong credentials")
        }
    }

    return (
           <div className="ab">
            <h1>Login</h1>
            <div >
            <form onSubmit={(e)=>login(e)}>
                <div className="a">
                <label>UserName</label>
                <input type="text" onChange={(e)=>setUserName(e.target.value)}/>
                <label>Password</label>
                <input type="password" onChange={(e)=>setPassword(e.target.value)}/>
                <p>{toast}</p>
                <button className="btn" type="submit">Submit</button>
                </div>
            </form>
            </div>
        </div>
    )
}

export default Login