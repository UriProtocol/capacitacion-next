// app/dashboard/layout.tsx
"use client";

import Sidebar from "@/components/navigation/Sidebar";
import Topbar from "@/components/navigation/Topbar";
import { useAuth } from "@/hooks/auth";
import { Spinner } from "@heroui/react";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {

    const { user, isLoading } = useAuth()

    const router = useRouter()

    useEffect(() => {

        if(!isLoading && !user){
            router.replace('/')
        }

    }, [user, isLoading])

    if(isLoading || !user){
        return <div className="flex h-screen justify-center items-center flex-col gap-6">
            <p className=" text-2xl">Cargando...</p>
            <Spinner size="lg" className=" scale-150"/>
        </div>
    }

    return (
        <div className="flex h-screen">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="flex flex-col flex-1">
                <Topbar />
                <main className="flex-1 p-8 overflow-y-auto bg-gray-200">{children}</main>
            </div>
        </div>
    );
}