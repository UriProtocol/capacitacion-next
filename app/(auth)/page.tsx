'use client'
import { Button, Card, CardBody, CardHeader, Input } from "@heroui/react";
import { ChangeEvent, ChangeEventHandler, FormEvent, useState } from "react";
import { axios } from '@/lib/axios'
import { useAuth } from '@/hooks/auth'
import { toast } from "sonner";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Login() {

    const [loginForm, setLoginForm] = useState({
        email: '',
        password: ''
    })

    const [isLoading, setIsLoading] = useState(false)

    const { email, password } = loginForm

    const { login } = useAuth()
    const router = useRouter()

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()

        setIsLoading(true)

        try {

            //@ts-ignore
            const { response } = await login({
                setErrors: () => { },
                setStatus: () => { },
                email,
                password
            })

            if (!(response?.status == 422)) {
                toast.success('Inicio de sesión exitoso')
                router.push('/dashboard')
                return
            }
            toast.error(`Hubo un error al iniciar sesión: ${response.data.message}`)

        } catch (error: any) {
            console.log(error)
            toast.error(`Hubo un error al iniciar sesión: ${error?.response?.data?.message || ''}`)
        } finally {
            setIsLoading(false)
        }

    }

    function handleChange(e: ChangeEvent<HTMLInputElement>) {

        const { name, value } = e?.target

        setLoginForm(prev => ({
            ...prev,
            [name]: value,
        }))

    }

    return (
        <Card className=" w-[min(500px,90vh)] p-6">
            <CardHeader className=" text-2xl">
                <p className=" text-center w-full">
                    Iniciar sesión
                </p>
            </CardHeader>
            <CardBody >
                <form className="grid gap-5" onSubmit={handleSubmit}>
                    <Input label='Correo electrónico:' name="email" value={email} onChange={handleChange} labelPlacement="outside" size="lg" required />
                    <Input label='Contraseña:' value={password} name="password" onChange={handleChange} type="password" labelPlacement="outside" size="lg" required />
                    <Button color="primary" type="submit" isLoading={isLoading}>
                        Iniciar sesión
                    </Button>
                    <Link href={'/register'} className=" text-blue-400 underline underline-offset-2 text-center">
                        ¿No tienes cuenta? Haz click aqui para registrar tu usuario
                    </Link>
                </form>
            </CardBody>
        </Card>
    );
}
