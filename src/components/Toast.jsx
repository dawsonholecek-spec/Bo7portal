import React from 'react'

export default function Toast({ msg, show }) {
  return (
    <div style={{
      position: 'fixed', bottom: '28px', right: '28px', zIndex: 900,
      background: 'var(--s3)', border: '1px solid rgba(62,207,142,.3)',
      borderRadius: '8px', padding: '14px 20px',
      fontFamily: 'var(--fm)', fontSize: '12px', color: 'var(--green)',
      letterSpacing: '.5px', maxWidth: '320px',
      opacity: show ? 1 : 0,
      transform: show ? 'translateY(0)' : 'translateY(12px)',
      transition: 'all .3s', pointerEvents: 'none',
    }}>
      {msg}
    </div>
  )
}
