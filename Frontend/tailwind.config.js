/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './index.html',
        './src/**/*.{js,jsx,ts,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: 'var(--primary-color)',
                    hover: 'var(--primary-hover-color)',
                    light: 'var(--primary-light)',
                },
                secondary: {
                    DEFAULT: 'var(--secondary-color)',
                    hover: 'var(--secondary-hover-color)',
                },
                accent: {
                    DEFAULT: 'var(--accent-color)',
                    hover: 'var(--accent-hover-color)',
                },
                background: 'var(--bg-color)',
                surface: {
                    DEFAULT: 'var(--surface-color)',
                    hover: 'var(--surface-hover)',
                },
                text: {
                    DEFAULT: 'var(--text-color)',
                    muted: 'var(--text-muted)',
                },
                border: 'var(--border-color)',
            },
            backgroundImage: {
                'gradient-primary': 'var(--gradient-primary)',
                'gradient-accent': 'var(--gradient-accent)',
                'gradient-hero': 'var(--gradient-hero)',
                'gradient-subtle': 'var(--gradient-subtle)',
            },
            fontFamily: {
                sans: ['var(--body-font)', 'sans-serif'],
                heading: ['var(--heading-font)', 'sans-serif'],
            },
            boxShadow: {
                sm: 'var(--shadow-sm)',
                md: 'var(--shadow-md)',
                lg: 'var(--shadow-lg)',
                xl: 'var(--shadow-xl)',
                glow: 'var(--shadow-glow)',
            },
            borderRadius: {
                sm: 'var(--border-radius-sm)',
                DEFAULT: 'var(--border-radius)',
                lg: 'var(--border-radius-lg)',
                xl: 'var(--border-radius-xl)',
                full: 'var(--border-radius-full)',
            },
            transitionTimingFunction: {
                smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
            },
        },
    },
    plugins: [],
};
