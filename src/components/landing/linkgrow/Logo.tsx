import { Icon } from "@iconify/react";
import Link from "next/link";

export function Logo() {
    return (
        <Link href="/" className="flex items-center gap-1.5 sm:gap-2 group shrink-0">
            <div className="bg-brand rounded-lg sm:rounded-xl p-1.5 sm:p-2 transition-transform group-hover:rotate-12 shadow-lg shadow-brand/20">
                <Icon icon="lucide:sparkles" className="h-5 w-5 sm:h-7 sm:w-7 text-white" />
            </div>
            <span className="text-lg sm:text-2xl font-black tracking-tighter text-foreground uppercase whitespace-nowrap">
                LINKGROW<span className="text-brand">.</span>
            </span>
        </Link>
    )
}