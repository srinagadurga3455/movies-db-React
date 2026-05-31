import React from 'react'

const OpeningLogo = () => {
  return (
    <div className='opening-logo' aria-hidden='true'>
      <svg viewBox='0 0 760 220' role='img' focusable='false' preserveAspectRatio='xMidYMid meet'>
        <defs>
          <linearGradient id='logoGlow' x1='0%' y1='0%' x2='100%' y2='100%'>
            <stop offset='0%' stopColor='#ffd166' />
            <stop offset='50%' stopColor='#ff7b7b' />
            <stop offset='100%' stopColor='#6ee7b7' />
          </linearGradient>
          <linearGradient id='screenFade' x1='0%' y1='0%' x2='100%' y2='100%'>
            <stop offset='0%' stopColor='#1f2937' />
            <stop offset='100%' stopColor='#0f111a' />
          </linearGradient>
        </defs>

        <rect x='20' y='25' width='720' height='170' rx='38' fill='rgba(255,255,255,0.06)' stroke='rgba(255,255,255,0.16)' />
        <circle cx='130' cy='110' r='54' fill='url(#logoGlow)' opacity='0.95' />
        <circle cx='130' cy='110' r='28' fill='url(#screenFade)' />
        <path d='M118 92 L160 110 L118 128 Z' fill='#f5f7fb' />

        <g transform='translate(210 54)'>
          <rect x='0' y='0' width='300' height='112' rx='28' fill='url(#screenFade)' stroke='rgba(255,255,255,0.12)' />
          <circle cx='64' cy='56' r='18' fill='rgba(255,255,255,0.12)' />
          <circle cx='128' cy='56' r='18' fill='rgba(255,255,255,0.12)' />
          <circle cx='192' cy='56' r='18' fill='rgba(255,255,255,0.12)' />
          <circle cx='256' cy='56' r='18' fill='rgba(255,255,255,0.12)' />
          <path d='M24 24 H276 V88 H24 Z' fill='none' stroke='url(#logoGlow)' strokeWidth='3' strokeDasharray='10 10' opacity='0.7' />
        </g>

        <text x='510' y='105' fill='#f5f7fb' fontSize='40' fontWeight='700' letterSpacing='-1.5'>CineWave</text>
        <text x='510' y='139' fill='rgba(245,247,251,0.72)' fontSize='16' fontWeight='500' letterSpacing='1.2'>TRENDING NOW</text>
      </svg>
    </div>
  )
}

export default OpeningLogo