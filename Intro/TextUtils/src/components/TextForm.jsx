import React, {useState} from 'react'
// Learn useState

function TextForm(props) {
    const convToUppercase = () => {
        console.log("dkl");
        let newText = text.toUpperCase();
        setText(newText);
    }

    const handleOnChange = (e) => {
        setText(e.target.value);
    }
    
    const [text, setText] = useState('')

    
    return (
        <>
        <div className="max-w-sm mx-auto">
            <h2 className='text-2xl font-medium'>{props.heading}</h2>
            <form>
                <textarea id="myBox" rows="8" className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Leave a comment..."  onChange={handleOnChange} value={text}></textarea>
            </form>
            <button onClick={convToUppercase} type="button" className="my-2 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">Convert to Uppercase</button>

            <p className='my-4 text-sm'>{text.split(' ').length} words and {text.length} characters</p>
            <p className='my-4 text-sm'>{0.008 * text.split(' ').length} minutes read</p>
            
        </div>
        <div className='mx-24 my-6'>
            <h2 className='text-2xl font-medium'>Preview</h2>
            <p className='text-sm my-2'>{text}</p>
        </div>
        
        </>
        

    )
}

export default TextForm