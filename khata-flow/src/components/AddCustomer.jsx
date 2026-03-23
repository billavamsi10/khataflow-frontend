import { useState } from "react";

function AddCustomer() {

const [name,setName] = useState("");
const [phone,setPhone] = useState("");

const saveCustomer = async () => {

const response = await fetch("http://localhost:8080/customers",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
name:name,
phone:phone,
balance:0
})
});

alert("Customer Added");

};

return(

<div>

<h2>Add Customer</h2>

<input
placeholder="Customer Name"
onChange={(e)=>setName(e.target.value)}
/>

<br/><br/>

<input
placeholder="Phone"
onChange={(e)=>setPhone(e.target.value)}
/>

<br/><br/>

<button onClick={saveCustomer}>
Add Customer
</button>

</div>

);

}

export default AddCustomer;