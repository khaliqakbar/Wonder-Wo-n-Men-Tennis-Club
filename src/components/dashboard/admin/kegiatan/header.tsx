import React from 'react'

interface HeaderProps {
  title: string
  description: string
}

export default function Header({ title, description }: HeaderProps) {
  return (
    <div className="mb-3">
      <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#1A1A1A] dark:text-white">
        {title}
      </h1>
      <p className="text-base font-normal leading-normal text-[#666666] dark:text-gray-400 mt-1">
        {description}
      </p>
    </div>
  )
}
