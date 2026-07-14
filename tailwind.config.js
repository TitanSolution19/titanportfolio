/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/app/**/*.{ts,tsx}','./src/components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:      '#0D1117',
        surface: '#161B22',
        raised:  '#1C2128',
        border:  '#30363D',
        ink:     '#E6EDF3',
        inksoft: '#8B949E',
        muted:   '#484F58',
        accent:  '#F5793B',
        accentdk:'#C5581C',
        accentlt:'rgba(245,121,59,0.12)',
        blue:    '#58A6FF',
        green:   '#3FB950',
        purple:  '#BC8CFF',
        gold:    '#D29922',
      },
      fontFamily: {
        display:['var(--font-space-grotesk)','sans-serif'],
        body:   ['var(--font-inter)','sans-serif'],
        mono:   ['var(--font-jetbrains)','monospace'],
      },
    },
  },
  plugins: [],
}
