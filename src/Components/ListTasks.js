import { useSelector } from "react-redux"
import CardTask from "./CardTask"
import { useState } from "react"

const ListTasks=()=>{
    const tasks = useSelector(state => state.tasks)

    const [filterTask, setFilterTask] = useState('ALL')
    return(
        <div>
            <div>
                <button onClick={()=> setFilterTask('ALL')}>All</button>
                <button onClick={()=> setFilterTask('DONE')}>Done</button>
                <button onClick={()=> setFilterTask('NOTDONE')}>Not Done</button>
            </div>
            
            {/* {
               
            } */}

            {
                filterTask == "ALL" ? 
                
                tasks.map((el,i,t)=> <CardTask el={el}/>)
                :
                filterTask == "DONE" ?

                tasks.filter((el,i,t)=> el.isDone == true).map((el,i,t)=> <CardTask el={el}/>)

                :

                 tasks.filter((el,i,t)=> el.isDone == false).map((el,i,t)=> <CardTask el={el}/>)

            }
        </div>
    )
}

export default ListTasks