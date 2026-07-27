import {useState} from 'react'

const Hooks = ()=>{
    const [count, setCount] = useState(0)
    const handleClick = ()=>{
        setCount(count + 1)
    }
    return (
        <div>
            <h2>{count}</h2>
            <button onClick={handleClick}>
                Increment
            </button>
        </div>
    )
}

//useState is a hook that allows you to add state to functional components. 
// In this example, we are using useState to create a state variable called count and a 
// function called setCount to update that state. When the button is clicked, the handleClick function is called, 
// which increments the count by 1. The updated count is then displayed in the h2 element.

export default Hooks