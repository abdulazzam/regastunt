import React from 'react'

type TProps = {
  children?: string | React.ReactNode
  level?: 1 | 2 | 3 | 4 | 5 | 6
  className?: string
}

export const Text: React.FC<TProps> = ({children, level = 1, className}) => {
  switch(level){
    case 1:
      return <p className={`text-2xl text-gray-900 ${className}`}>{children}</p>
    case 2:
      return <p className={`text-xl text-gray-900 ${className}`}>{children}</p>
    case 3:
      return <p className={`text-lg text-gray-900 ${className}`}>{children}</p>
    case 4:
      return <p className={`text-base text-gray-900 ${className}`}>{children}</p>
    case 5:
      return <p className={`text-sm text-gray-900 ${className}`}>{children}</p>
    case 6:
      return <p className={`text-xs text-gray-900 ${className}`}>{children}</p>
  }
}