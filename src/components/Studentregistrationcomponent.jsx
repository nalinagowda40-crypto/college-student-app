import React from 'react'

function Studentregistrationcomponent() {
  const navigate =useNavigate;
  const[formDAta,setformData] = useState({
    name :"",
    email:"",
    phone:"",
    course:"",
    department : ""
  });
  function handleChange(event){
    
    const{name,value} = event.target;
    setformData({
      ...FormData,
      [name]:value
    });
    async function  handlesubmit(event){
      event.preventDefault();
      try{
          const response = await fatch(
            "http://localhost:5000/api/students",
            {
              method : post,
              headers : {
                "content-type": "application/json"
              },
              body : JSON.stringify(fromData)
              }
            
          );
          const data = await response.json();
          if(data.success){
            navigate("/success")

          }else{
            alert("Registration failed");
          }
      } catch(error){
        console.log(error)
        alert("cannot connect to server");

      }
    }
  }
  return (
    <div>
        <h1>Student Registration Form</h1>
        <form onSubmit={handlesubmit}>
          <input
          type = "text"
          name = "name"
          value = {formData.name}
          onChange={handleChange}
          placeholder = 'entrer your name'
          required
          />
          <input
          type = "text"
          name = "email"
          value = {formData.email}
          onChange={handleChange}
          placeholder = 'enter your email'
          required
          />
          <input
          type = "text"
          name = "phone"
          value = {formData.phone}
          onChange={handleChange}
          placeholder = 'enter your phone number'
          required
          />
          <input
          type = "text"
          name = "course"
          value = {formData.course}
          onChange={handleChange}
          placeholder = 'enter your course'
          required
          />
          <input
          type = "text"
          name = "department"
          value = {formData.department}
          onChange={handleChange}
          placeholder = 'enter your department'
          required
          />
          <button type = "submit">Register Student</button>
        </form>
        </div>
  );
}

export default Studentregistrationcomponent 