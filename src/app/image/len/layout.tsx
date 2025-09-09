export default function LenLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="rounded-md overflow-hidden w-fit h-fit">
            {children}
        </div>
    )
}