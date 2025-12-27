import React from "react";
import NewTask from "./NewTask";
import AceptedTask from "./AceptedTask";
import CompletedTask from "./CompletedTask";
import FailedTask from "./FailedTask";

const Tasklist = ({data}) => {

  
  return (
    
    <div
      id="tasklist"
      className="mt-25 p-6 flex gap-6 flex-nowrap overflow-x-scroll"
    >
    {data.tasks.map((e,idx)=>{
      if(e.active){
        return  <AceptedTask value={e} key={idx}/>
      }
      if(e.newTask){
        return   <NewTask value={e} key={idx}/>
      }
      if(e.completed){
        return  <CompletedTask value={e} key={idx}/>
      }
      if(e.failedTask){
        return  <FailedTask value={e} key={idx}/>
      }

    })}

    
    
     
    </div>
   

  );
};

export default Tasklist;
