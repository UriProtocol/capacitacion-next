import { Input } from '@heroui/react'
import { usePathname, useSearchParams } from 'next/navigation';
import React, { forwardRef } from 'react'
import { useDebouncedCallback } from 'use-debounce';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

export default forwardRef(function QueryInput({placeholder}: {placeholder?: string}, ref: React.ForwardedRef<HTMLInputElement>) {

  const searchParams = useSearchParams();
  const pathname = usePathname();

  const handleSearch = useDebouncedCallback((term) => {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set("query", term);
    } else {
      params.delete("query");
    }
    params.set("page", "1");
    window.history.pushState(null, "", `${pathname}?${params.toString()}`);
  }, 300);

  const handleClear = () => {
    const params = new URLSearchParams(searchParams);
    params.delete("query");
    window.history.pushState(null, "", `${pathname}?${params.toString()}`);
  };
  return (
    <Input
      ref={ref}
      isClearable
      onClear={handleClear}
      placeholder={placeholder || "Buscar..."}
      startContent={<MagnifyingGlassIcon/>}
      className="w-full"
      onChange={(e) => handleSearch(e.target.value)}
      defaultValue={searchParams.get("query")?.toString()}
      size="sm"
    />
  )
})
