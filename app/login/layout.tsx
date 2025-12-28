type Props = {
  children: React.ReactNode;
};

export default function LoggedOutLayout({ children }: Readonly<Props>) {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      {children}
    </div>
  );
}
