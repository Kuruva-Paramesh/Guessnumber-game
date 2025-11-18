import './App.css'
import {useState} from "react";


function App() {
    const[data,setdata]=useState<number>(0);
    const[mess,setmess]=useState<string>("");
  function guess(){
    let no:number=Math.floor(Math.random()*100);
    if (no===data)
    {
        setmess("You win the Game....");
    }else if(data<=no)
    {
        setmess("too low...");
    }
    else
    {
        setmess("too high...");
    }
  }

return(<>
     <div className='fullbody'>
        <div className='halfbody'>
          <input placeholder='Guess the number...'onChange={(e)=>setdata(Number(e.target.value))}></input>
                  <br></br>
          <button onClick={guess}>submit</button>
          <h1>{mess}</h1>
        </div>
    </div>
 </>);



}

export default App
