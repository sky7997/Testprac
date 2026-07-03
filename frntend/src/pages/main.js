import {useState} from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
const Main = ()=>{
    const navigate=useNavigate()
    const [apiData,setApidata] = useState([])
    const [formData,setFormData] = useState({
        firstName:"",
        lastName:"",
        age:"",
        gender:"",
        company:""
    })


    const onFormSubmit = async(e)=>{
        e.preventDefault()
        setApidata([])
        try {
            const response = await axios.post("http://localhost:5000/add",formData) //formData is already Object
            if (response.data.success == true) {
                 setFormData({})
                 try{
                const fullResponse =  await axios.get("http://localhost:5000/get")
                if (fullResponse.data.success == true)
                {
                    console.log(fullResponse)
                    setApidata(fullResponse?.data?.data)
                }
                 }catch(err){
                    console.log(err)
                 }
               
            }
               
        }catch(err){
            console.log(err)
        }

    }
    const handleChnage=(e)=>{
setFormData({
    ...formData,
    [e.target.name]:e.target.value
})
    }

    return(
        <div>
        <h1>Main</h1>
        <button onClick={()=>navigate("/todo")}>Todos</button>
        <button onClick={()=>navigate("/")}>Back</button>
        <div>
            <h1>Add Employee</h1>
        <form onSubmit={onFormSubmit}>
            <input 
            type="text"
            name="firstName"
            placeholder="First Name"
            onChange={handleChnage}
            />
             <input 
            type="text"
            name="lastName"
            placeholder="Last Name"
            onChange={handleChnage}
            />
             <input 
            type="text"
            name="age"
            placeholder="age"
            onChange={handleChnage}
            />
             <input 
            type="text"
            name="gender"
            placeholder="gender"
            onChange={handleChnage}
            />
             <input 
            type="text"
            name="company"
            placeholder="Company"
            onChange={handleChnage}
            />
            <button type="submit">Add</button>
        </form>
        </div>
        <div>
            <table border="1" cellPadding="20">
                <thead>
                    <tr>
                        <th>firstName</th>
                        <th>lastName</th>
                        <th>age</th>
                        <th>gender</th>
                        <th>company</th>
                    </tr>
                </thead>
                    <tbody>
                        {(apiData || []).map((person) => (
                            < tr key={person?._id}>
                            <td>{person.firstName}</td>
                            <td>{person.lastName}</td>
              <td>{person.age}</td>
              <td>{person.gender}</td>
              <td>{person.company}</td>
                    </tr>
))}
                </tbody>
            </table>
        </div>
        </div>
    )
}
export default Main