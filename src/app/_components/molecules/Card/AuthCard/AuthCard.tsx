type TProps = {
  children: React.ReactNode
}

export const AuthCard: React.FC<TProps> = ({children}) => {
  return (
    <section className="flex flex-col gap-6 items-center justify-center bg-primary-blue shadow-xl shadow-gray-800 p-4 sm:p-6 md:p-8 rounded-xl">
      {children}
    </section>
  )
}