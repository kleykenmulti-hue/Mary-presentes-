import React from 'react'

interface LogoProps {
    className?: string
    size?: number
    theme?: "light" | "dark"
}

export function Logo({ className = "", size = 48, theme = "dark" }: LogoProps) {
    const textColor = theme === "dark" ? "text-white" : "text-gray-900"
    const goldColor = "text-gold"
    return (
        <div className={`flex items-center gap-3 ${className}`}>
            <svg
                width={size}
                height={size}
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-gold shrink-0"
            >
                {/* Perfume Bottle */}
                <path
                    d="M30 45C30 42.2386 32.2386 40 35 40H65C67.7614 40 70 42.2386 70 45V85C70 87.7614 67.7614 90 65 90H35C32.2386 90 30 87.7614 30 85V45Z"
                    stroke="currentColor"
                    strokeWidth="2"
                />
                {/* Internal Detail */}
                <path
                    d="M38 55C38 55 45 75 50 75C55 75 62 55 62 55"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
                {/* Nozzle */}
                <rect x="45" y="32" width="10" height="8" stroke="currentColor" strokeWidth="2" />
                <path d="M42 32H58" stroke="currentColor" strokeWidth="2" />

                {/* Bow */}
                <path
                    d="M50 32C50 32 40 20 35 25C30 30 50 32 50 32C50 32 70 30 65 25C60 20 50 32 50 32Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                />

                {/* Animated Spray Effect (Mist) */}
                <g className="text-gold lg:opacity-80">
                  <circle cx="55" cy="35" r="1.2" className="animate-spray fill-current opacity-0" style={{ animationDelay: '0s' }} />
                  <circle cx="55" cy="35" r="1" className="animate-spray fill-current opacity-0" style={{ animationDelay: '0.6s' }} />
                  <circle cx="55" cy="35" r="0.8" className="animate-spray fill-current opacity-0" style={{ animationDelay: '1.2s' }} />
                  <circle cx="55" cy="35" r="1.1" className="animate-spray fill-current opacity-0" style={{ animationDelay: '1.8s' }} />
                  <circle cx="55" cy="35" r="0.9" className="animate-spray fill-current opacity-0" style={{ animationDelay: '2.4s' }} />
                </g>
            </svg>

            <div className="flex flex-col leading-[1.1]">
                <span className={`font-serif text-[1.2rem] tracking-tight ${textColor} font-medium`}>
                    Mary Costa
                </span>
                <span className={`text-[7px] tracking-[0.45em] ${goldColor} uppercase font-bold`}>
                    PRESENTES
                </span>
            </div>
        </div>
    )
}
