import { useState } from 'react'

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const SubmitHandler = (e) => {

        e.preventDefault();
        console.log("Email is:" ,email);
        console.log("Password is :" ,password)

        setEmail("")
        setPassword("")


    }
    return (
        <div className='flex h-screen w-screen items-center justify-center'>
            <div className='border-2 rounded-xl border-emerald-600 p-20'  >
                <form onSubmit={(e) => {
                    SubmitHandler(e);
                }}
                    className='flex flex-col items-center justify-center'>
                    <input
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value)
                        }}
                        required className=' outline-none border-2 border-emerald-600 py-3 text-xl px-5 rounded-full  bg-transparent placeholder:text-gray-400 ' type="email" placeholder='Enter Your Email'
                    />
                    <input
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value)
                        }}
                        required className='  outline-none bg-transparent border-2 border-emerald-600 py-3 text-xl px-5 rounded-full mt-3 placeholder:text-gray-400 ' type="password" placeholder='Enter Your Password'
                    />
                    <button className=' text-white border-none outline-none  bg-emerald-600 py-3 text-xl px-5 rounded-full mt-5'>Login</button>
                </form>

            </div>

        </div>
    )
}

export default Login
