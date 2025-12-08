import { useState , useCallback ,useEffect , useRef} from 'react'
import './App.css'

function App() {
  const [length, setlength] = useState(8)
  const [numberAllowed , setnumberAllowed] = useState(false)
  const [characterAllowed , setcharacterAllowed] = useState(false)
  const [password , setpassword] = useState("")

  const passwordGenerator = useCallback( () => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllowed) str += "0123456789"
    if (characterAllowed) str += "@#$%*~!^_-"

    for ( let i = 1 ; i <= length ; i++){
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)

      setpassword(pass)
    }
  } , [length , numberAllowed, characterAllowed , setpassword ])

  useEffect(() => {
    passwordGenerator()
  }, [length , numberAllowed , characterAllowed , passwordGenerator])

  const passwordRef = useRef(null)

  const copyPasswordToClipboard = useCallback (() => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
    alert("Password Copied To Clipboard")
  } , [password,])

  return (
    <>
    <h1 className='text-4xl text-center text-gray'>Password Generator</h1>
      <div className=' w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 py-3 text-orange-500 bg-gray-800'>
      <div className='flex  shadow rounded-lg overflow-hidden mb-4'>
        <input type="text"
        value={password}
        className='outline-none w-full py-1 px-3 bg-white '
        placeholder='password'
        readOnly
        ref={passwordRef}
        />
        <button 
        className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 '
        onClick={copyPasswordToClipboard}
        >
          Copy
        </button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input 
          type="range" 
          min={4}
          max={16}
          value={length}
          className='cursor-pointer'
          onChange={(e) => {setlength(e.target.value)}}
          />
          <label>Length : {length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input 
          type="checkbox"
          defaultChecked = {numberAllowed}
          onChange={() => {
            setnumberAllowed((prev) => !prev);
          }} 
          />
          <label htmlFor='numberInput'>Number</label>
        </div>
         <div className='flex items-center gap-x-1'>
          <input 
          type="checkbox"
          defaultChecked = {characterAllowed}
          onChange={() => {
            setcharacterAllowed((prev) => !prev);
          }} 
          />
          <label htmlFor='characterInput'>Character</label>
        </div>
      </div>
    </div>
    </>
  )
}

export default App
