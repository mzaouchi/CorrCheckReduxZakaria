import { ADDTASK, DELETETASK, EDITDONE } from "./ActionTypes"

const initialState = {
    tasks : [
        {desc : "Checkpoint Redux", isDone : false, id : Math.random()},
        {desc : "Checkpoint Router", isDone : false, id : Math.random()},
        {desc : "Checkpoint Hooks", isDone : false, id : Math.random()},
    ]
}

const Reducer=(state = initialState, action)=>{
    switch (action.type) {
        case ADDTASK : return {...state, tasks : [...state.tasks, action.payload]}
        case EDITDONE : return {...state, tasks : state.tasks.map((el,i,t)=> el.id == action.payload ? {...el, isDone : !el.isDone} : el) }
        case DELETETASK : return {...state, tasks : state.tasks.filter((el,i,t)=> el.id != action.payload)}
        default: return state
    }
}

export default Reducer