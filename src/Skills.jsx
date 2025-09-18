import { useState } from "react";

function Skills() {
    const [skills,setSkills]=useState([])
    const handleskills=(event)=>{
        console.log(event.target.value,event.target.checked);
        if(event.target.checked)
        {
            setSkills([...skills,event.target.value])
        }
        else{
             setSkills([...skills.filter((item)=>item!=event.target.value)])
        }
    }
    return (<div>
        <h2>select your skills</h2>
         <input type="checkbox" onChange={handleskills} id="php" value="PHP"/>
         <label htmlFor="php">PHP</label>
         <br>
         </br>

         <input type="checkbox" onChange={handleskills} id="java" value="JAVA"/>
         <label htmlFor="java">JAVA</label>
         <br>
         </br>

         <input type="checkbox" onChange={handleskills} id="node" value="NODE"/>
         <label htmlFor="node">NODE</label>
         <br></br>
         <h1>{skills.toString()}</h1>
    </div>)
}
export default Skills;