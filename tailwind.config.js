/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#050B18',
          900: '#071426',
          850: '#0B1D36',
          800: '#0F2747',
        },
        cyan: {
          electric: '#00E5FF',
        },
        royal: {
          blue: '#2563EB',
        },
        soft: {
          purple: '#8B5CF6',
        },
        slate: {
          premium: '#F8FAFC',
          silver: '#94A3B8',
        },
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0, 10, 28, 0.55)',
        'cyan-glow': '0 0 28px -4px rgba(0, 229, 255, 0.35)',
        'blue-glow': '0 0 36px -6px rgba(37, 99, 235, 0.45)',
      },
      backgroundImage: {
        'tech-gradient': 'linear-gradient(135deg, #00E5FF 0%, #2563EB 55%, #8B5CF6 100%)',
        'glass-gradient': 'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'scan-line': 'scanLine 6s linear infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(200%)' },
        },
      },
    },
  },
  plugins: [],
};
