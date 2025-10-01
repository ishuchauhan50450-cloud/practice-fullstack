import React from 'react';
function Register(){
    return(
        <>
        <body className='h-[100vh] w-[100%] flex justify-center items-center bg-gradient-to-b from-[#0a0f0d] via-[#2d4f4a] to-[#81b1a4]'>
    <div className='h-[80vh] w-[90%] border-2 border-red-900 flex justify-center items-center '>

    <form className='h-[70vh] w-[35%] border-2 border-red-900 flex flex-col justify-center items-center rounded-xl gap-2 bg-[#14281d]'>
      <h1 className='font-[serif] text-3xl text-[#fffcdc] text-center '>-- Registration Form --</h1>
      <br/>
      <br/>
      
      <div className="h-[5vh] w-[30vw]  text-black flex gap-[2]">
        
       <input className="h-[5vh] w-[30vw]  text-black  border-2 border-blue-900
            p-5  rounded-lg placeholder:text-lg placeholder:text-black placeholder:font-[serif] focus:outline-none"
         type="text" name="text" placeholder= 'User Name'></input>
        </div>
    

       <div className="h-[5vh] w-[30vw]  text-black flex gap-[2]">
        
       <input className="h-[5vh] w-[30vw]  text-black border-2 border-blue-900
            p-5  rounded-lg placeholder:text-lg placeholder:text-black placeholder:font-[serif]   focus:outline-none"
         type="email" name="email" placeholder= 'Email address'></input>
        </div>
    
          

         <div className="h-[5vh] w-[30vw]  text-black flex gap-[2]">
        
       <input className="h-[5vh] w-[30vw]  text-black border-2 border-blue-900
            p-5  rounded-lg placeholder:text-lg placeholder:text-black placeholder:font-[serif]   focus:outline-none"
         type="tel" name="tel" maxLength='10' pattern="[0-9]{10}" placeholder= 'Phone number'></input>
        </div>
       

       <div className="h-[5vh] w-[30vw]  text-black flex gap-[2]">
        
       <input className="h-[5vh] w-[30vw]  text-black border-2 border-blue-900
            p-5  rounded-lg placeholder:text-lg placeholder:text-black placeholder:font-[serif]  focus:outline-none"
         type="password" name="password" placeholder= 'Password'></input>
        </div>
       
        <br/>

       <button className='h-[6.5vh] w-[60%] border-2 border-[#fffcdc]  rounded-xl font-[serif] bg-[#fffcdc] text-[#14281d] font-black'>CREATE ACCOUNT</button>
       <br/>
       <br/>
       <p>Already have an account? <a href='/' className='text-black' >Sign in</a> </p>
    </form>
    </div>
    </body>
        </>
    )
}
export default Register