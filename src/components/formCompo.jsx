import { useState } from "react";

const formCont = { title: "", summary: "" };

const Taskform = ({ active, setActive}) => {

  //getting value from user input in FORM INPUT
  const [inputValue, setInputvalue] = useState("");
  
  //create btn state
   const [create, setCreate] = useState(false);
   
  //to store value 
  const [task, setTask] = useState([]);
  const handleCreateTask = () => {
    
  } 
  const handleInputChange = (value) => {
    setInputvalue(value);
  };
 
  const handleFormSubmit = (event) => {
    event.preventDefault();

     // form input data nah thakle return kore debe,, data store korbe nh
     if(!inputValue) return;

       // same data pele store korbe nah & form input ta empty kore debe
      if (task.includes(inputValue)) {
         setInputvalue("");
         return;
      }

     setTask((prev) => [ ...prev, inputValue]);    
     setInputvalue("");
     
  };


  
  return (
    <div className={`${active ? "form-page active" : "form-page"}`}>
      <div className="design-form">
        
        <form onSubmit={handleFormSubmit}>
          <label >Title</label> <br />
          <input
            type="text"
            placeholder="title"
            
            onChange={(e) => handleInputChange({ ...inputValue, title: e.target.value })}
          />
          <br /> <br />
          <label >Summary</label> <br />
          <input
            type="text"
            // value={inputValue}
            placeholder="summary"
            onChange={(e) => handleInputChange({ ...inputValue, summary: e.target.value })}
          />
          <br /> <br />
        </form>

           
          <div className="btn-flex">
            <div className="cancel-btn"
            onClick={() => setActive(false)}
            >Cancel</div>

            <button type='submit' className="create-btn" onClick={handleCreateTask}>
              Create Task
            </button>
          </div>
          <section className="myUnOrdList">
            <ul>
              {
                task.map((curTask) => {
                    return <li key={index}>
                      <span>{curTask}</span>
                    </li>
                })
              }
            </ul>
          </section>
      </div>
    </div>
  );
};

export default Taskform;
