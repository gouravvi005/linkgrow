import classNames from 'classnames'
import { APP_NAME } from '@/constants/app.constant'
import type { CommonProps } from '@/@types/common'

interface LogoProps extends CommonProps {
    type?: 'full' | 'streamline'
    mode?: 'light' | 'dark'
    imgClass?: string
    logoWidth?: number
    logoHeight?: number
}

const Logo = (props: LogoProps) => {
    const {
        type = 'full',
        mode = 'light',
        className,
        style,
    } = props

    return (
        <div
            className={classNames(
                'logo inline-flex items-center gap-2.5 select-none',
                className,
            )}
            style={style}
            aria-label={APP_NAME}
        >
            <div className="h-9 w-9 rounded-xl bg-[#22c55e] flex items-center justify-center shadow-md shadow-emerald-500/20 shrink-0">
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5 text-white"
                    aria-hidden="true"
                >
                    <path
                        d="M12 3L14.3 9.7L21 12L14.3 14.3L12 21L9.7 14.3L3 12L9.7 9.7L12 3Z"
                        fill="currentColor"
                    />
                    <circle cx="18.5" cy="5.5" r="1.8" fill="#a3e635" />
                </svg>
            </div>
            {type === 'full' && (
                <span
                    className={classNames(
                        'text-xl font-black tracking-tighter uppercase leading-none',
                        mode === 'dark' ? 'text-white' : 'text-slate-900 dark:text-white',
                    )}
                >
                    LINKGROW<span className="text-[#22c55e]">.</span>
                </span>
            )}
        </div>
    )
}

export default Logo
