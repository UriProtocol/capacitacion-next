'use client'
import { Card, CardBody, CardHeader } from '@heroui/react'
import React from 'react'

export default function Dashboard() {
  return (
    <Card className='flex h-full p-4'>
        <CardHeader>
            <p className=' text-xl text-center font-semibold'>
                ¡Bienvenido al dashboard!
            </p>
        </CardHeader>
        <CardBody>
            <p className=' opacity-50'>
                De momento no hay contenido...
            </p>
        </CardBody>
    </Card>
  )
}
