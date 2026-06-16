import { useState } from "react";
import axios from "axios";
import './App.css';

function App() {

  const [data, setdata] = useState("")

  const buttonClicked = function (e) {
    const incoming = String(e.target.innerText)
    let current = data
    if (/[)²%]$/.test(current) && /[0-9]/.test(incoming)) {
        current = current + '*'
    }
    setdata(current+incoming)
  }

  const openBracket = function () {
    let current = data
    if (/[0-9)]$/.test(current)) {
        current = current + '*'
    }
    setdata(current + '(')
  }

  const clear = async function () {    
    setdata(data.slice(0,-1))   
  }
  const clearAll = function() {
    setdata("")
  }
  
  const calculate =async function() {
    const exp = data
    .replace(/%/g, '/100')
    .replace(/²/g, '**2')
    .replace(/√\(/g, 'Math.sqrt(') 
    const result = (await axios.post("http://localhost:8000", { expression : exp})).data
    console.log(result);
    setdata(result)
    
  }

  const square = function () {
    setdata(data + '²')
  }
  
  const sqrt = function () {
    let current = data
    if (/[0-9)]$/.test(current)) {
        current = current + '*'
    }
    setdata(current + '√(')
}

  return (
   <div className="bg-[#212121] h-screen w-screen flex justify-center items-center text-white text-4xl">
    <div className=" border-2  rounded-2xl border-amber-200 h-8/10 w-2/5 " >
      <div className="border-blue-500 border-2 bg-blue-400 rounded-2xl h-[15%] m-4">
        <input type="text"  className="p-3" maxLength="25" value={data} readOnly />
      </div>
      <div className="flex justify-between h-[12.5%] m-4">
        <button  onClick={openBracket} className="border-2 active:scale-85 bg-emerald-500 rounded-2xl border-amber-200 w-[18%]">
          (
        </button>
        <button onClick={(e) => buttonClicked(e)} className="border-2 active:scale-85 bg-emerald-500 rounded-2xl border-amber-200 w-[18%]">
          )
        </button>
        <button onClick={(e) => buttonClicked(e)} className="border-2 active:scale-85 bg-emerald-500 rounded-2xl border-amber-200 w-[18%]">
          %
        </button>
        <button onClick={clear} className="border-2 active:scale-85 bg-gray-600 rounded-2xl border-amber-200 w-[18%]">
          C
        </button>
        <button onClick={clearAll} className="border-2 active:scale-85 bg-gray-600  rounded-2xl border-amber-200 w-[18%]">
          AC
        </button>
        
      </div>
      <div className="flex justify-between h-[12.5%] m-4">
        <button onClick={(e) => buttonClicked(e)} className="border-2 active:scale-85 bg-amber-500  rounded-2xl border-amber-200 w-[18%]">
          1
        </button>
        <button onClick={(e) => buttonClicked(e)} className="border-2 active:scale-85 bg-amber-500  rounded-2xl border-amber-200 w-[18%]">
          2
        </button>
        <button onClick={(e) => buttonClicked(e)} className="border-2 active:scale-85 bg-amber-500  rounded-2xl border-amber-200 w-[18%]">
          3
        </button>
        <button onClick={square} className="border-2 active:scale-85 bg-emerald-500 rounded-2xl border-amber-200 w-[18%]">
          x&sup2;
        </button>
        <button onClick={sqrt} className="border-2 active:scale-85 bg-emerald-500 rounded-2xl border-amber-200 w-[18%]">
          &#8730;
        </button>
        
      </div>
      <div className="flex justify-between h-[12.5%] m-4">
        <button onClick={(e) => buttonClicked(e)} className="border-2 active:scale-85 bg-amber-500  rounded-2xl border-amber-200 w-[18%]">
          4
        </button>
        <button onClick={(e) => buttonClicked(e)} className="border-2 active:scale-85 bg-amber-500  rounded-2xl border-amber-200 w-[18%]">
          5
        </button>
        <button onClick={(e) => buttonClicked(e)} className="border-2  active:scale-85 bg-amber-500  rounded-2xl border-amber-200 w-[18%]">
          6
        </button>
        <button onClick={(e) => buttonClicked(e)} className="border-2 active:scale-85 bg-emerald-500 rounded-2xl border-amber-200 w-[18%]">
          +
        </button>
        <button onClick={(e) => buttonClicked(e)} className="border-2 active:scale-85 bg-emerald-500 rounded-2xl border-amber-200 w-[18%]">
          -
        </button>
      </div>
      <div className="flex justify-between h-[12.5%] m-4">
        <button onClick={(e) => buttonClicked(e)} className="border-2  active:scale-85 bg-amber-500 rounded-2xl border-amber-200 w-[18%]">
          7
        </button>
        <button onClick={(e) => buttonClicked(e)} className="border-2  active:scale-85 bg-amber-500 rounded-2xl border-amber-200 w-[18%]">
          8
        </button>
        <button onClick={(e) => buttonClicked(e)} className="border-2 active:scale-85 bg-amber-500  rounded-2xl border-amber-200 w-[18%]">
          9
        </button>
        <button onClick={(e) => buttonClicked(e)} className="border-2 active:scale-85 bg-emerald-500 active:scale-85 bg-emerald-500 rounded-2xl border-amber-200 w-[18%]">
          *
        </button>
        <button onClick={(e) => buttonClicked(e)} className="border-2 active:scale-85 bg-emerald-500 rounded-2xl border-amber-200 w-[18%]">
          /
        </button>
      </div>
      <div className="flex justify-between h-[12.5%] m-4">
        <button onClick={(e) => buttonClicked(e)} className="border-2 active:scale-85 bg-amber-500  rounded-2xl border-amber-200 w-[39%]">
          0
        </button> 
        <button onClick={(e) => buttonClicked(e)} className="border-2 active:scale-85 bg-amber-500 rounded-2xl border-amber-200 w-[18%]">
          .
        </button>
        <button onClick={calculate} className="border-2 active:scale-85 bg-blue-500 rounded-2xl border-amber-200 w-[39%]">
          =
        </button>
      </div>
    </div>
   </div>
  )
}

export default App
