'use client'
import { Button, Card, CardBody, CardHeader, Input } from "@heroui/react";
import { ChangeEvent, ChangeEventHandler, FormEvent, useState } from "react";
import { axios } from '@/lib/axios'
import { useAuth } from '@/hooks/auth'
import { toast } from "sonner";
import Link from "next/link";

export default function Register() {

    const [registrationForm, setRegistrationForm] = useState({
        email: '',
        name: '',
        password: '',
        password_confirmation: ''
    })

    const [isLoading, setIsLoading] = useState(false)

    const { email, name, password, password_confirmation } = registrationForm

    const { register } = useAuth()

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()

        setIsLoading(true)

        try {

            //@ts-ignore
            const { response } = await register({
                setErrors: () => { },
                email,
                name,
                password,
                password_confirmation
            })

            if (!(response?.status == 422)) {
                toast.success('Usuario registrado exitosamente')
                return
            }
            toast.error(`Hubo un error al registrar al usuario: ${response.data.message}`)

        } catch (error) {
            console.log(error)
            toast.error('Hubo un error al crear al usuario. Por favor intentalo de nuevo más tarde')
        } finally {
            setIsLoading(false)
        }

    }

    function handleChange(e: ChangeEvent<HTMLInputElement>) {

        const { name, value } = e?.target

        setRegistrationForm(prev => ({
            ...prev,
            [name]: value,
        }))

    }

    return (
        <Card className=" w-[min(500px,90vh)] p-4">
            <CardHeader className=" text-2xl">
                <p className=" text-center w-full">
                    Registrar usuario
                </p>
            </CardHeader>
            <CardBody >
                <form className="grid gap-5" onSubmit={handleSubmit}>
                    <Input label='Usuario:' value={name} name="name" onChange={handleChange} size="lg" labelPlacement="outside" placeholder="Tu nombre de usuario" required />
                    <Input label='Correo electrónico:' name="email" value={email} onChange={handleChange} size="lg" labelPlacement="outside" placeholder="Tu correo electrónico" required />
                    <Input label='Contraseña:' value={password} name="password" onChange={handleChange} type="password" size="lg" labelPlacement="outside" placeholder="Tu contraseña" required />
                    <Input label='Confirmar contraseña:' value={password_confirmation} name="password_confirmation" onChange={handleChange} type="password" size="lg" labelPlacement="outside" placeholder="Repite tu contraseña" required />
                    <Button color="primary" type="submit" isLoading={isLoading}>
                        Registrar usuario
                    </Button>
                    <Link href={'/'} className=" text-blue-400 underline underline-offset-2 text-right">
                        Volver a inicio de sesión
                    </Link>
                </form>
            </CardBody>
        </Card>
    );
}
