import { useState } from "react"
import { useNavigate } from 'react-router';
export default function SearchBar(){
    const [input,setInput]=useState("")
    const navigate = useNavigate();
    const handleSearch=(e)=>{
        const query = e.target.value
        setInput(query)
if (query !== ""){
navigate(`/search?query=${encodeURIComponent(query)}`)
}

else{
    navigate('/')    
}
    }
    return <>
 

        <input type="text" value={input} placeholder="search movie" onChange={handleSearch} />

    
    </>
}