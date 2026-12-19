import React from 'react';

export type IconName = 'cloud' | 'server' | 'code' | 'check' | 'sun' | 'moon' | 'wa' | 'arrow' | 'left' | 'right' | 'globe';

const stroke: Record<string, React.ReactNode> = {
    cloud: <path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.1 9.2 4.4 4.4 0 0 0 7 18Z" />,
    server: (
        <>
            <rect x="3" y="4" width="18" height="7" rx="2" />
            <rect x="3" y="13" width="18" height="7" rx="2" />
            <path d="M7 7.5h.01M7 16.5h.01" />
        </>
    ),
    code: <path d="M9 8l-4 4 4 4M15 8l4 4-4 4" />,
    check: <path d="M4.5 12.5l4.5 4.5L19.5 6.5" />,
    sun: (
        <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
        </>
    ),
    moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />,
    arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
    left: <path d="M15 5l-7 7 7 7" />,
    right: <path d="M9 5l7 7-7 7" />,
    globe: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9Z" />
        </>
    ),
};

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
    if (name === 'wa') {
        return (
            <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor">
                <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.94.55 3.75 1.5 5.29L2 22l4.99-1.65a9.8 9.8 0 0 0 5.05 1.39c5.43 0 9.84-4.4 9.84-9.84C21.88 6.4 17.47 2 12.04 2Zm0 17.9c-1.63 0-3.15-.48-4.42-1.3l-.32-.2-2.96.98.96-2.88-.21-.33a8.03 8.03 0 0 1-1.27-4.33 8.1 8.1 0 0 1 8.22-8.05 8.1 8.1 0 0 1 8.05 8.11c0 4.45-3.6 8-8.05 8Zm4.5-6.02c-.24-.12-1.45-.71-1.67-.79-.22-.08-.38-.12-.54.12-.16.25-.62.8-.76.96-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.65-1.21-1.45-1.35-1.69-.14-.24-.02-.38.1-.5.11-.11.25-.28.37-.43.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.25-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.52.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
            </svg>
        );
    }
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            {stroke[name]}
        </svg>
    );
}
