'use client'
import { axios } from '@/lib/axios'
import { Card, CardBody, CardHeader } from '@heroui/react'
import React from 'react'
import useSWR from 'swr'

const fetcher = ([endpoint, query]: [string, string]) => axios.get(endpoint, { params: { query } }).then(res => res)

export default function UsersPage() {


    const { data, isLoading, mutate } = useSWR(['/api/users', ''], fetcher)

    return (
        <Card className='flex h-full p-4'>
            <CardHeader>
                <p className=' text-xl text-center font-semibold'>
                    Usuarios
                </p>
            </CardHeader>
            <CardBody>

            </CardBody>
        </Card>
    )
}
