'use client'
import { Pagination } from '@heroui/react'
import { usePathname, useSearchParams } from 'next/navigation'
import React, { useMemo, useState } from 'react'

export default function PaginationComponent({data}: {data: any}) {

    const [page, setPage] = useState(1)

    const searchParams = useSearchParams()
    const pathname = usePathname()


    const pages = useMemo(() => {
        return data ? data.last_page : 0;
    }, [data]);
    const handlePageChange = (newPage: number) => {
        setPage(newPage);
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", newPage.toString());
        window.history.pushState(null, "", `${pathname}?${params.toString()}`);
    };

    return (
        <Pagination
            isCompact
            showControls
            showShadow
            page={page}
            total={pages}
            onChange={handlePageChange}
            classNames={{
                cursor: "bg-datia_primary",
            }}
        />
    )
}
