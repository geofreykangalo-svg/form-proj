import React, {useState} from "react"



const Todo = () => {
       const [value,setValue] = useState("");
       const [task,settask] = useState([]);


       const   handleSubmit = (e) => {
               e.preventDefault();
               if(value.trim() === "")return ;
               settask(prev => [...prev,value]);
               setValue("");
       }
    return (
              <div className="bg-[#1a1a2e] p-8 rounded-lg shadow-2xl w-[90%] max-w-[500px]">
        
        <form className="flex w-full"  onSubmit={handleSubmit}>
          {/* Input Field */}
          <input
            onChange={(e) => setValue(e.target.value)}
            value={value}
            type="text"
            placeholder="What is the task today?"
            className="w-full bg-transparent border border-[#8b5cf6] p-3 text-white outline-none placeholder:text-gray-500 rounded-l-md"
                      
          />
          
          {/* Button - Imeungana na input */}
          <button
            type="submit"
            className="bg-[#8b5cf6] text-white px-5 py-3 font-medium rounded-r-md hover:bg-[#7c4dff] transition-all whitespace-nowrap"
          >
            Add Task
          </button>
        </form>
             <ul className="">
                    {task.map(
                           (task,index) => (
                                <li className="text-white" key={index}>{task}</li>
                           )
                    )}
             </ul>

      </div>
            
     );
}
 
export default Todo;