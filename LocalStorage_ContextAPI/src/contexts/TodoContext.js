import { createContext , useContext } from "react";

export const TodoContext = createContext({
    todos:[
        {
            id :1,
            todo : "Sample Todo",
            completed : false
        }
    ],
    // We need to add the methods for manipulating the todos here as well
    addTodo : (todo)=>{},
    updateTodo : (id, todo)=>{},
    deleteTodo : (id)=>{},
    toggleCompelete: (id)=>{}
});

export const useTodoContext = () => {
    return useContext(TodoContext);
}

export const TodoContextProvider = TodoContext.Provider;