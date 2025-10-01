import React from 'react';
import './netflix.css'
function Sign(){
    return(
        <>
        <header className="h-[120vh] w-[100%] border-2 border-white flex justify-center items-center">
        <form className='h-[auto] w-[40%] border-2 border-red-700 bg-gradient-to-b from-[#121212] to-[#2e2e2e] '>
        
        <div className="h-[100vh] flex flex-col border-2 border-red-700 gap-4 justify-center items-center ">  
         <h1 className="font-[700]  mr-[40vh] text-white text-5xl ">Sign In</h1>  
         <br/> 
         <div>
           <input className="h-[8vh] w-[30vw] bg-[#0d0d0d] text-white
           placeholder: text-lg p-8 border border-white rounded-lg"
         type="email,number" name="email,number" placeholder= 'Email or mobile number'></input>
         </div>
         <div>
            <input className="h-[8vh] w-[30vw] bg-[#0d0d0d] text-white
           placeholder: text-lg p-8 border border-white rounded-lg" type="password" name="password" placeholder='Password'></input>
         </div>
          
        <button className="h-[8vh] w-[30vw] border border-white rounded-lg bg-[red] text-[white] font-[700] text-xl border-none">
          Sign In
        </button>

        <h1 className="text-[white] font-[400] text-2xl">OR</h1>

        <button className="h-[8vh] w-[30vw] border border-white rounded-lg bg-[#0d0d0d] text-[white] font-[700] text-xl border-none">
        Use a Sign-In Code
        </button>

        <div>
          <a className="text-xl hover:text-[#d1d5d8]" href="/">Forget Password?</a>
        </div>


        <div className="flex gap-2"><p className="text-white">New to Netflix?</p><a class="link"  href="/">sign-up-now.</a></div>

         <p>This page is protected by Google reCAPTCHA to ensure you're not a bot.</p>

         <a className="text-blue-700" href="/">Learn more.</a>
         0</div>
             
</form>
        </header>  
        </>
    );
}
export default Sign