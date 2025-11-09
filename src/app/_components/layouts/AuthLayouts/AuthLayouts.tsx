type TProps = {
  children: React.ReactNode
}

export const AuthLayouts: React.FC<TProps> = ({children}) => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-auth-bg bg-cover bg-center p-4">
      {children}
    </main>
  )
}