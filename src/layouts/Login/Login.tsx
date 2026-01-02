import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AuthService } from '../../services/auth'
import InputForm from '../../components/InputForm/InputForm'
import { useApp } from '@/context/AppContext'

interface LoginInput { email?: string, password?: string }

export default function LoginPage() {
    const { authContextData, setAuthContextData, showAlertFunction } = useApp()

    const [input, setInput] = useState<LoginInput | null>(null)

    const navigate = useNavigate()
    const location = useLocation()
    const from = (location.state as { from?: Location })?.from?.pathname || "/dashboard"

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()

        try {
            if (!input) { throw new Error("Please fill email and password") }
            if (!input.email) { throw new Error('Please fill email') }
            if (!input.password) { throw new Error('Please fill password') }

            const resp = await AuthService.login(input.email, input.password)
            setAuthContextData(resp)
            navigate("/dashboard")
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error)
            showAlertFunction({ message: errorMessage, type: 'error', delay: 100 })
        }
    }

    useEffect(() => {
        if (authContextData) {
            navigate(from, { replace: true })
        }
    }, [authContextData, navigate, from])

    return <div className="h-screen w-screen bg-main-one flex items-center justify-center bg-cover bg-center px-4 overflow-hidden">
        <div className="relative w-md px-6 md:px-8 py-8 md:py-12 bg-white rounded-4xl shadow-2xl transition-all duration-300 text-black">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-4 ultraFont">
                WEDDING PROJECT
            </h2>
            <h4 className="text-xl md:text-2xl font-bold text-center mb-8">
                LOGIN ADMIN
            </h4>

            <form onSubmit={handleSubmit} className="mt-4 space-y-5">
                <InputForm<LoginInput> label={"Email"} formKey={"email"} type={"text"} value={input?.email} setForm={setInput} placeholder={'Enter Email'} />
                <InputForm<LoginInput> label={"Password"} formKey={"password"} type={"password"} value={input?.password} setForm={setInput} placeholder={'Enter Password'} />

                <button type="submit" className="mt-8 w-full bg-main-one hover:bg-main-one-hover text-white text-base md:text-lg font-semibold py-3 rounded-full cursor-pointer transition duration-300">
                    Login
                </button>
            </form>
        </div>
    </div>
}