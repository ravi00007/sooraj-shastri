import { cn } from "@/lib/utils"

export function Prose({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "max-w-none",
        "[&>p]:mt-5 [&>p]:leading-7 [&>p]:text-foreground/90",
        "[&>h2]:mt-10 [&>h2]:mb-3 [&>h2]:text-2xl [&>h2]:font-semibold",
        "[&>h3]:mt-8 [&>h3]:mb-2 [&>h3]:text-xl [&>h3]:font-semibold",
        "[&>ul]:mt-4 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-2",
        "[&>ol]:mt-4 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:space-y-2",
        "[&_strong]:font-semibold [&_strong]:text-foreground",
        className
      )}
    >
      {children}
    </div>
  )
}
