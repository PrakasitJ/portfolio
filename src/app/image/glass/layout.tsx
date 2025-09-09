export default function GlassLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="rounded-md overflow-hidden w-fit h-fit">
            {children}
        </div>
    )
}