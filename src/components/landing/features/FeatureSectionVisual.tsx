'use client'

import { motion } from 'framer-motion'

interface FeatureSectionVisualProps {
  categoryId: string
}

export function FeatureSectionVisual({ categoryId }: FeatureSectionVisualProps) {
  switch (categoryId) {
    case 'bio-pages':
      return <BioPagesIllustration />
    case 'whatsapp-lead':
      return <WhatsAppLeadsIllustration />
    case 'analytics-growth':
      return <AnalyticsGrowthIllustration />
    case 'advanced-tools':
      return <PowerEcosystemIllustration />
    default:
      return <BioPagesIllustration />
  }
}

function BioPagesIllustration() {
  return (
    <svg
      viewBox="0 0 600 450"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full select-none"
      role="img"
      aria-label="Animated illustration of a drag-and-drop bio page builder with custom domain and mobile themes"
    >
      <defs>
        <linearGradient id="bio-bg" x1="0" y1="0" x2="600" y2="450" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f0fdf4" />
          <stop offset="55%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#ecfdf5" />
        </linearGradient>
        <linearGradient id="bio-brand-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#16a34a" />
        </linearGradient>
        <linearGradient id="bio-ring-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="50%" stopColor="#a3e635" />
          <stop offset="100%" stopColor="#064e3b" />
        </linearGradient>
        <filter id="bio-shadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#022c22" floodOpacity="0.08" />
        </filter>
        <pattern id="bio-dots" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#22c55e" fillOpacity="0.14" />
        </pattern>
      </defs>

      {/* Canvas */}
      <rect width="600" height="450" fill="url(#bio-bg)" />
      <rect width="600" height="450" fill="url(#bio-dots)" />

      {/* Ambient Glow Orbs */}
      <motion.circle
        cx="130"
        cy="110"
        r="90"
        fill="#22c55e"
        fillOpacity="0.08"
        animate={{ scale: [1, 1.12, 1], opacity: [0.06, 0.12, 0.06] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle
        cx="480"
        cy="340"
        r="110"
        fill="#a3e635"
        fillOpacity="0.12"
        animate={{ scale: [1, 1.1, 1], opacity: [0.08, 0.16, 0.08] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* Top Custom Domain Bar */}
      <motion.g
        initial={{ opacity: 0, y: -12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        filter="url(#bio-shadow)"
      >
        <rect x="155" y="26" width="290" height="38" rx="19" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
        <circle cx="179" cy="45" r="9" fill="#dcfce7" />
        <path
          d="M175.5 45.5V43.8C175.5 41.9 177.1 40.5 179 40.5C180.9 40.5 182.5 41.9 182.5 43.8V45.5M174.8 45.5H183.2V49.5H174.8V45.5Z"
          stroke="#16a34a"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="198" y="49" fill="#022c22" fontSize="12.5" fontWeight="700" fontFamily="Inter, sans-serif">
          links.yourbrand.com
        </text>
        <motion.circle
          cx="423"
          cy="45"
          r="5"
          fill="#22c55e"
          animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.g>

      {/* Main Mobile Phone Frame */}
      <motion.g
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        filter="url(#bio-shadow)"
      >
        <rect x="192" y="82" width="216" height="344" rx="34" fill="#0f172a" />
        <rect x="200" y="90" width="200" height="328" rx="28" fill="#ffffff" />
        {/* Dynamic Island */}
        <rect x="268" y="99" width="64" height="12" rx="6" fill="#0f172a" />

        {/* Avatar with spinning ring */}
        <motion.circle
          cx="300"
          cy="146"
          r="26"
          stroke="url(#bio-ring-grad)"
          strokeWidth="3"
          strokeDasharray="12 6"
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '300px 146px' }}
        />
        <circle cx="300" cy="146" r="20" fill="#dcfce7" />
        <circle cx="300" cy="141" r="7" fill="#16a34a" />
        <path d="M287 159C289.5 153 294.2 150.5 300 150.5C305.8 150.5 310.5 153 313 159" fill="#16a34a" />

        {/* Profile name & bio bars */}
        <rect x="252" y="182" width="96" height="10" rx="5" fill="#022c22" />
        <rect x="234" y="198" width="132" height="6" rx="3" fill="#cbd5e1" />

        {/* Link Block 1 (Primary CTA) */}
        <motion.g
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="218" y="220" width="164" height="40" rx="14" fill="url(#bio-brand-grad)" />
          <circle cx="240" cy="240" r="10" fill="#ffffff" fillOpacity="0.22" />
          <path d="M236 240H244M241 237L244 240L241 243" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="258" y="234" width="76" height="6" rx="3" fill="#ffffff" />
          <rect x="258" y="244" width="48" height="4" rx="2" fill="#dcfce7" />
        </motion.g>

        {/* Link Block 2 */}
        <rect x="218" y="270" width="164" height="38" rx="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.2" />
        <circle cx="240" cy="289" r="9" fill="#e2e8f0" />
        <rect x="258" y="284" width="84" height="6" rx="3" fill="#334155" />
        <rect x="258" y="294" width="56" height="4" rx="2" fill="#94a3b8" />

        {/* Dashed Drop Target */}
        <rect
          x="218"
          y="318"
          width="164"
          height="38"
          rx="14"
          fill="#f0fdf4"
          stroke="#22c55e"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />

        {/* Dragged Block Floating */}
        <motion.g
          animate={{ x: [0, 8, 0], y: [0, -6, 0], rotate: [0, -1.5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '300px 337px' }}
        >
          <rect x="224" y="324" width="164" height="38" rx="14" fill="#ffffff" stroke="#22c55e" strokeWidth="1.8" />
          {/* Drag grip */}
          <circle cx="238" cy="339" r="1.6" fill="#94a3b8" />
          <circle cx="244" cy="339" r="1.6" fill="#94a3b8" />
          <circle cx="238" cy="346" r="1.6" fill="#94a3b8" />
          <circle cx="244" cy="346" r="1.6" fill="#94a3b8" />
          <rect x="256" y="337" width="88" height="6" rx="3" fill="#022c22" />
          <rect x="256" y="347" width="52" height="4" rx="2" fill="#64748b" />
          {/* Cursor icon */}
          <path
            d="M366 348L378 354L373 357L376 364L373 365L370 358L366 361V348Z"
            fill="#022c22"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* Social Icon Row */}
        <circle cx="268" cy="388" r="10" fill="#f1f5f9" />
        <circle cx="300" cy="388" r="10" fill="#f1f5f9" />
        <circle cx="332" cy="388" r="10" fill="#f1f5f9" />
        <circle cx="268" cy="388" r="3.5" fill="#22c55e" />
        <circle cx="300" cy="388" r="3.5" fill="#16a34a" />
        <circle cx="332" cy="388" r="3.5" fill="#a3e635" />
      </motion.g>

      {/* Left Floating Card: Theme Swatches */}
      <motion.g
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        filter="url(#bio-shadow)"
      >
        <rect x="34" y="138" width="134" height="96" rx="22" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.2" />
        <text x="52" y="164" fill="#64748b" fontSize="10" fontWeight="800" letterSpacing="1" fontFamily="Inter, sans-serif">
          THEME PALETTE
        </text>
        <circle cx="62" cy="194" r="12" fill="#22c55e" />
        <motion.circle
          cx="62"
          cy="194"
          r="15"
          stroke="#22c55e"
          strokeWidth="2"
          animate={{ scale: [1, 1.18, 1], opacity: [0.9, 0.2, 0.9] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          style={{ transformOrigin: '62px 194px' }}
        />
        <circle cx="96" cy="194" r="12" fill="#a3e635" />
        <circle cx="130" cy="194" r="12" fill="#064e3b" />
        <rect x="52" y="216" width="96" height="5" rx="2.5" fill="#f1f5f9" />
      </motion.g>

      {/* Right Floating Card: Mobile Speed */}
      <motion.g
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        filter="url(#bio-shadow)"
      >
        <rect x="430" y="205" width="138" height="106" rx="22" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.2" />
        <text x="448" y="230" fill="#64748b" fontSize="10" fontWeight="800" letterSpacing="1" fontFamily="Inter, sans-serif">
          MOBILE SPEED
        </text>
        <circle cx="499" cy="268" r="24" stroke="#f1f5f9" strokeWidth="6" />
        <motion.circle
          cx="499"
          cy="268"
          r="24"
          stroke="#22c55e"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="151"
          initial={{ strokeDashoffset: 151 }}
          whileInView={{ strokeDashoffset: 10 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          transform="rotate(-90 499 268)"
        />
        <text x="499" y="273" textAnchor="middle" fill="#022c22" fontSize="13" fontWeight="900" fontFamily="Inter, sans-serif">
          99%
        </text>
      </motion.g>
    </svg>
  )
}

function WhatsAppLeadsIllustration() {
  return (
    <svg
      viewBox="0 0 600 450"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full select-none"
      role="img"
      aria-label="Animated illustration of WhatsApp lead capture, automated replies, and CRM sync"
    >
      <defs>
        <linearGradient id="wa-bg" x1="0" y1="0" x2="600" y2="450" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f7fee7" />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f0fdf4" />
        </linearGradient>
        <linearGradient id="wa-header" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#064e3b" />
          <stop offset="100%" stopColor="#16a34a" />
        </linearGradient>
        <filter id="wa-shadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#022c22" floodOpacity="0.08" />
        </filter>
      </defs>

      <rect width="600" height="450" fill="url(#wa-bg)" />

      {/* Connection Paths from Chat to CRM Nodes */}
      <path d="M350 185 C405 185, 400 105, 442 105" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="6 6" />
      <path d="M350 225 L442 225" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="6 6" />
      <path d="M350 265 C405 265, 400 345, 442 345" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="6 6" />

      {/* Animated Flowing Pulses along Connection Paths */}
      <motion.path
        d="M350 185 C405 185, 400 105, 442 105"
        stroke="#22c55e"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="16 90"
        animate={{ strokeDashoffset: [106, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
      />
      <motion.path
        d="M350 225 L442 225"
        stroke="#84cc16"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="16 80"
        animate={{ strokeDashoffset: [96, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'linear', delay: 0.4 }}
      />
      <motion.path
        d="M350 265 C405 265, 400 345, 442 345"
        stroke="#16a34a"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="16 90"
        animate={{ strokeDashoffset: [106, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'linear', delay: 0.8 }}
      />

      {/* Main WhatsApp Chat Card */}
      <motion.g
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        filter="url(#wa-shadow)"
      >
        <rect x="44" y="54" width="308" height="342" rx="28" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
        {/* Chat Header */}
        <path
          d="M44 82C44 66.536 56.536 54 72 54H324C339.464 54 352 66.536 352 82V112H44V82Z"
          fill="url(#wa-header)"
        />
        <circle cx="80" cy="83" r="16" fill="#22c55e" />
        {/* Chat icon inside avatar */}
        <path
          d="M73 83C73 79.1 76.1 76 80 76C83.9 76 87 79.1 87 83C87 86.9 83.9 90 80 90C78.7 90 77.4 89.6 76.4 89L73 90L74 86.7C73.4 85.6 73 84.3 73 83Z"
          fill="#ffffff"
        />
        <text x="108" y="80" fill="#ffffff" fontSize="13.5" fontWeight="800" fontFamily="Inter, sans-serif">
          Linkgrow Assistant
        </text>
        <motion.circle
          cx="113"
          cy="94"
          r="3.5"
          fill="#a3e635"
          animate={{ opacity: [1, 0.35, 1] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
        <text x="122" y="97" fill="#dcfce7" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">
          Auto-reply active • 24/7
        </text>

        {/* Incoming Visitor Message */}
        <motion.g
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="64" y="130" width="214" height="54" rx="16" fill="#f1f5f9" />
          <text x="78" y="151" fill="#022c22" fontSize="11.5" fontWeight="700" fontFamily="Inter, sans-serif">
            &quot;Hey! Want pricing for Pro plan&quot;
          </text>
          <text x="78" y="169" fill="#64748b" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
            Pre-filled intent • Instagram Bio
          </text>
        </motion.g>

        {/* Instant Auto-Reply Bubble */}
        <motion.g
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <rect x="102" y="198" width="230" height="66" rx="16" fill="#dcfce7" stroke="#86efac" strokeWidth="1.2" />
          <text x="118" y="220" fill="#064e3b" fontSize="11.5" fontWeight="700" fontFamily="Inter, sans-serif">
            Sent instant catalog + booking link!
          </text>
          <rect x="118" y="232" width="110" height="18" rx="9" fill="#22c55e" />
          <text x="173" y="244" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">
            LEAD QUALIFIED
          </text>
          {/* Double checkmark */}
          <path d="M306 244L310 248L318 238M312 244L316 248L324 238" stroke="#16a34a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>

        {/* Qualification Checklist */}
        <rect x="64" y="280" width="268" height="62" rx="16" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.2" />
        <text x="78" y="300" fill="#64748b" fontSize="9.5" fontWeight="800" letterSpacing="0.8" fontFamily="Inter, sans-serif">
          SMART QUALIFICATION
        </text>
        <g>
          <rect x="78" y="310" width="74" height="22" rx="11" fill="#ffffff" stroke="#bbf7d0" />
          <circle cx="90" cy="321" r="5" fill="#22c55e" />
          <path d="M88 321L89.5 322.5L92.5 319.5" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
          <text x="100" y="324.5" fill="#022c22" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif">
            Name
          </text>

          <rect x="160" y="310" width="78" height="22" rx="11" fill="#ffffff" stroke="#bbf7d0" />
          <circle cx="172" cy="321" r="5" fill="#22c55e" />
          <path d="M170 321L171.5 322.5L174.5 319.5" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
          <text x="182" y="324.5" fill="#022c22" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif">
            Budget
          </text>

          <rect x="246" y="310" width="74" height="22" rx="11" fill="#ffffff" stroke="#bbf7d0" />
          <circle cx="258" cy="321" r="5" fill="#22c55e" />
          <path d="M256 321L257.5 322.5L260.5 319.5" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
          <text x="268" y="324.5" fill="#022c22" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif">
            Intent
          </text>
        </g>

        {/* Typing Indicator Bar */}
        <rect x="64" y="354" width="112" height="26" rx="13" fill="#f1f5f9" />
        <motion.circle
          cx="86"
          cy="367"
          r="3.2"
          fill="#22c55e"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: 0 }}
        />
        <motion.circle
          cx="98"
          cy="367"
          r="3.2"
          fill="#22c55e"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: 0.18 }}
        />
        <motion.circle
          cx="110"
          cy="367"
          r="3.2"
          fill="#22c55e"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: 0.36 }}
        />
        <text x="124" y="370.5" fill="#64748b" fontSize="9.5" fontWeight="700" fontFamily="Inter, sans-serif">
          Syncing...
        </text>
      </motion.g>

      {/* Right CRM / Automation Nodes */}
      <motion.g
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        filter="url(#wa-shadow)"
      >
        <rect x="442" y="66" width="126" height="78" rx="20" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
        <circle cx="470" cy="96" r="14" fill="#dcfce7" />
        <path d="M464 96H476M470 90V102" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" />
        <text x="492" y="94" fill="#022c22" fontSize="11.5" fontWeight="800" fontFamily="Inter, sans-serif">
          HubSpot
        </text>
        <text x="492" y="109" fill="#64748b" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">
          Synced live
        </text>
        <rect x="458" y="122" width="94" height="6" rx="3" fill="#22c55e" fillOpacity="0.25" />
      </motion.g>

      <motion.g
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        filter="url(#wa-shadow)"
      >
        <rect x="442" y="186" width="126" height="78" rx="20" fill="#ffffff" stroke="#bbf7d0" strokeWidth="1.5" />
        <circle cx="470" cy="216" r="14" fill="#ecfccb" />
        <path d="M472 208L465 217H470L468 224L475 215H470L472 208Z" fill="#65a30d" />
        <text x="492" y="214" fill="#022c22" fontSize="11.5" fontWeight="800" fontFamily="Inter, sans-serif">
          Triggers
        </text>
        <text x="492" y="229" fill="#16a34a" fontSize="9.5" fontWeight="700" fontFamily="Inter, sans-serif">
          &lt; 1s reply
        </text>
        <rect x="458" y="242" width="94" height="6" rx="3" fill="#a3e635" fillOpacity="0.45" />
      </motion.g>

      <motion.g
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        filter="url(#wa-shadow)"
      >
        <rect x="442" y="306" width="126" height="78" rx="20" fill="#022c22" />
        <text x="460" y="334" fill="#a3e635" fontSize="10" fontWeight="800" letterSpacing="0.8" fontFamily="Inter, sans-serif">
          CONVERSION
        </text>
        <text x="460" y="362" fill="#ffffff" fontSize="22" fontWeight="900" fontFamily="Inter, sans-serif">
          +3.8x
        </text>
        <circle cx="542" cy="354" r="10" fill="#22c55e" fillOpacity="0.25" />
        <path d="M538 357L545 350M545 350H540M545 350V355" stroke="#a3e635" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
    </svg>
  )
}

function AnalyticsGrowthIllustration() {
  const barHeights = [44, 68, 56, 92, 78, 118, 146]

  return (
    <svg
      viewBox="0 0 600 450"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full select-none"
      role="img"
      aria-label="Animated illustration of real-time analytics, A/B testing, pixel tracking, and geo insights"
    >
      <defs>
        <linearGradient id="an-bg" x1="0" y1="0" x2="600" y2="450" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="55%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f0fdf4" />
        </linearGradient>
        <linearGradient id="an-area" x1="0" y1="120" x2="0" y2="290" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22c55e" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
        </linearGradient>
        <filter id="an-shadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#022c22" floodOpacity="0.08" />
        </filter>
      </defs>

      <rect width="600" height="450" fill="url(#an-bg)" />

      {/* Main Real-Time Analytics Card */}
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        filter="url(#an-shadow)"
      >
        <rect x="38" y="42" width="356" height="266" rx="28" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="64" y="76" fill="#64748b" fontSize="10.5" fontWeight="800" letterSpacing="1.2" fontFamily="Inter, sans-serif">
          REAL-TIME CONVERSIONS
        </text>
        <text x="64" y="108" fill="#022c22" fontSize="28" fontWeight="900" fontFamily="Inter, sans-serif">
          48.6%
        </text>
        <rect x="166" y="88" width="66" height="24" rx="12" fill="#dcfce7" />
        <text x="199" y="104" textAnchor="middle" fill="#16a34a" fontSize="11" fontWeight="800" fontFamily="Inter, sans-serif">
          +18.4%
        </text>

        {/* Live Pulse */}
        <motion.circle
          cx="332"
          cy="72"
          r="5"
          fill="#22c55e"
          animate={{ scale: [1, 1.5, 1], opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          style={{ transformOrigin: '332px 72px' }}
        />
        <text x="344" y="76" fill="#16a34a" fontSize="10.5" fontWeight="800" fontFamily="Inter, sans-serif">
          LIVE
        </text>

        {/* Chart Grid Lines */}
        <line x1="64" y1="150" x2="366" y2="150" stroke="#f1f5f9" strokeWidth="1.2" />
        <line x1="64" y1="196" x2="366" y2="196" stroke="#f1f5f9" strokeWidth="1.2" />
        <line x1="64" y1="242" x2="366" y2="242" stroke="#f1f5f9" strokeWidth="1.2" />
        <line x1="64" y1="286" x2="366" y2="286" stroke="#e2e8f0" strokeWidth="1.4" />

        {/* Animated Bars */}
        {barHeights.map((h, i) => {
          const x = 74 + i * 42
          const y = 286 - h
          return (
            <motion.rect
              key={i}
              x={x}
              width="24"
              rx="7"
              fill={i === barHeights.length - 1 ? '#22c55e' : '#e2e8f0'}
              initial={{ height: 0, y: 286 }}
              whileInView={{ height: h, y }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.08 * i, ease: 'easeOut' }}
            />
          )
        })}

        {/* Area Fill & Animated Trend Line */}
        <path
          d="M86 244 C128 214, 155 228, 198 188 C236 154, 268 194, 304 152 C324 130, 336 126, 350 120 L350 286 L86 286 Z"
          fill="url(#an-area)"
        />
        <motion.path
          d="M86 244 C128 214, 155 228, 198 188 C236 154, 268 194, 304 152 C324 130, 336 126, 350 120"
          stroke="#16a34a"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        />

        {/* Peak Pulse Dot */}
        <motion.circle
          cx="350"
          cy="120"
          r="11"
          fill="#22c55e"
          fillOpacity="0.25"
          animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ transformOrigin: '350px 120px' }}
        />
        <circle cx="350" cy="120" r="5.5" fill="#16a34a" stroke="#ffffff" strokeWidth="2.5" />
      </motion.g>

      {/* Bottom Left A/B Testing Card */}
      <motion.g
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
        filter="url(#an-shadow)"
      >
        <rect x="38" y="326" width="356" height="86" rx="22" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="62" y="352" fill="#64748b" fontSize="10" fontWeight="800" letterSpacing="1" fontFamily="Inter, sans-serif">
          A/B SPLIT TESTING
        </text>
        <rect x="292" y="338" width="78" height="22" rx="11" fill="#dcfce7" />
        <text x="331" y="352.5" textAnchor="middle" fill="#16a34a" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">
          B WINS +42%
        </text>

        <text x="62" y="376" fill="#475569" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
          A
        </text>
        <rect x="82" y="367" width="190" height="9" rx="4.5" fill="#f1f5f9" />
        <motion.rect
          x="82"
          y="367"
          height="9"
          rx="4.5"
          fill="#94a3b8"
          initial={{ width: 0 }}
          whileInView={{ width: 88 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        />

        <text x="62" y="396" fill="#022c22" fontSize="11" fontWeight="800" fontFamily="Inter, sans-serif">
          B
        </text>
        <rect x="82" y="387" width="190" height="9" rx="4.5" fill="#f1f5f9" />
        <motion.rect
          x="82"
          y="387"
          height="9"
          rx="4.5"
          fill="#22c55e"
          initial={{ width: 0 }}
          whileInView={{ width: 164 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.2 }}
        />
        <text x="284" y="395" fill="#022c22" fontSize="11" fontWeight="800" fontFamily="Inter, sans-serif">
          74% CVR
        </text>
      </motion.g>

      {/* Top Right Pixel Hub Card */}
      <motion.g
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        filter="url(#an-shadow)"
      >
        <rect x="414" y="42" width="148" height="164" rx="26" fill="#022c22" />
        <text x="434" y="72" fill="#a3e635" fontSize="10" fontWeight="800" letterSpacing="1" fontFamily="Inter, sans-serif">
          PIXEL TRACKING
        </text>
        <circle cx="488" cy="128" r="34" stroke="#22c55e" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="4 4" />
        <motion.circle
          cx="488"
          cy="128"
          r="22"
          stroke="#a3e635"
          strokeWidth="1.8"
          animate={{ scale: [0.9, 1.25, 0.9], opacity: [0.8, 0.2, 0.8] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          style={{ transformOrigin: '488px 128px' }}
        />
        <circle cx="488" cy="128" r="12" fill="#22c55e" />
        <circle cx="488" cy="128" r="4" fill="#ffffff" />

        <rect x="434" y="172" width="32" height="18" rx="9" fill="#064e3b" />
        <text x="450" y="184" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700" fontFamily="Inter, sans-serif">
          META
        </text>
        <rect x="472" y="172" width="36" height="18" rx="9" fill="#064e3b" />
        <text x="490" y="184" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700" fontFamily="Inter, sans-serif">
          GA4
        </text>
        <rect x="514" y="172" width="32" height="18" rx="9" fill="#064e3b" />
        <text x="530" y="184" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700" fontFamily="Inter, sans-serif">
          TT
        </text>
      </motion.g>

      {/* Bottom Right Geo Radar Card */}
      <motion.g
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        filter="url(#an-shadow)"
      >
        <rect x="414" y="224" width="148" height="188" rx="26" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="434" y="254" fill="#64748b" fontSize="10" fontWeight="800" letterSpacing="1" fontFamily="Inter, sans-serif">
          GEO INSIGHTS
        </text>

        {/* Stylized Globe */}
        <circle cx="488" cy="316" r="42" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1.5" />
        <ellipse cx="488" cy="316" rx="20" ry="42" stroke="#86efac" strokeWidth="1.2" />
        <line x1="446" y1="316" x2="530" y2="316" stroke="#86efac" strokeWidth="1.2" />
        <line x1="454" y1="296" x2="522" y2="296" stroke="#bbf7d0" strokeWidth="1" />
        <line x1="454" y1="336" x2="522" y2="336" stroke="#bbf7d0" strokeWidth="1" />

        {/* Pulsing Geo Hotspots */}
        <motion.circle
          cx="474"
          cy="302"
          r="9"
          fill="#22c55e"
          fillOpacity="0.3"
          animate={{ scale: [1, 1.7, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ transformOrigin: '474px 302px' }}
        />
        <circle cx="474" cy="302" r="4" fill="#16a34a" />

        <motion.circle
          cx="504"
          cy="322"
          r="9"
          fill="#84cc16"
          fillOpacity="0.3"
          animate={{ scale: [1, 1.7, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2.2, repeat: Infinity, delay: 0.7 }}
          style={{ transformOrigin: '504px 322px' }}
        />
        <circle cx="504" cy="322" r="4" fill="#65a30d" />

        <text x="488" y="388" textAnchor="middle" fill="#022c22" fontSize="11.5" fontWeight="800" fontFamily="Inter, sans-serif">
          180+ Countries
        </text>
      </motion.g>
    </svg>
  )
}

function PowerEcosystemIllustration() {
  return (
    <svg
      viewBox="0 0 600 450"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full select-none"
      role="img"
      aria-label="Animated illustration of dynamic QR codes, payment links, white-label branding, and team management"
    >
      <defs>
        <linearGradient id="eco-bg" x1="0" y1="0" x2="600" y2="450" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f0fdf4" />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f7fee7" />
        </linearGradient>
        <linearGradient id="eco-laser" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#22c55e" stopOpacity="0" />
          <stop offset="50%" stopColor="#22c55e" stopOpacity="1" />
          <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
        </linearGradient>
        <filter id="eco-shadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#022c22" floodOpacity="0.08" />
        </filter>
      </defs>

      <rect width="600" height="450" fill="url(#eco-bg)" />

      {/* Orbital Rings */}
      <motion.circle
        cx="300"
        cy="225"
        r="168"
        stroke="#22c55e"
        strokeOpacity="0.16"
        strokeWidth="1.5"
        strokeDasharray="8 8"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '300px 225px' }}
      />
      <circle cx="300" cy="225" r="126" stroke="#a3e635" strokeOpacity="0.25" strokeWidth="1.5" />

      {/* Hub Connectors */}
      <line x1="165" y1="115" x2="238" y2="175" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 5" />
      <line x1="435" y1="115" x2="362" y2="175" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 5" />
      <line x1="165" y1="335" x2="238" y2="275" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 5" />
      <line x1="435" y1="335" x2="362" y2="275" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 5" />

      {/* Center Dynamic QR Code Card */}
      <motion.g
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        filter="url(#eco-shadow)"
      >
        <rect x="210" y="114" width="180" height="222" rx="30" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="300" y="146" textAnchor="middle" fill="#64748b" fontSize="10" fontWeight="800" letterSpacing="1.2" fontFamily="Inter, sans-serif">
          DYNAMIC QR
        </text>

        {/* QR Code Matrix */}
        <g transform="translate(242, 162)">
          {/* Top-left finder */}
          <rect x="0" y="0" width="34" height="34" rx="7" stroke="#022c22" strokeWidth="4.5" />
          <rect x="10" y="10" width="14" height="14" rx="3" fill="#22c55e" />

          {/* Top-right finder */}
          <rect x="82" y="0" width="34" height="34" rx="7" stroke="#022c22" strokeWidth="4.5" />
          <rect x="92" y="10" width="14" height="14" rx="3" fill="#022c22" />

          {/* Bottom-left finder */}
          <rect x="0" y="82" width="34" height="34" rx="7" stroke="#022c22" strokeWidth="4.5" />
          <rect x="10" y="92" width="14" height="14" rx="3" fill="#022c22" />

          {/* QR Data Modules */}
          <rect x="46" y="4" width="10" height="10" rx="2.5" fill="#022c22" />
          <rect x="62" y="4" width="10" height="10" rx="2.5" fill="#22c55e" />
          <rect x="46" y="20" width="26" height="10" rx="2.5" fill="#022c22" />

          <rect x="4" y="46" width="10" height="24" rx="2.5" fill="#022c22" />
          <rect x="20" y="46" width="22" height="10" rx="2.5" fill="#22c55e" />
          <rect x="48" y="46" width="20" height="20" rx="4" fill="#022c22" />
          <rect x="76" y="46" width="14" height="10" rx="2.5" fill="#022c22" />
          <rect x="98" y="46" width="18" height="24" rx="2.5" fill="#22c55e" />

          <rect x="20" y="64" width="18" height="10" rx="2.5" fill="#022c22" />
          <rect x="76" y="64" width="14" height="10" rx="2.5" fill="#022c22" />

          <rect x="46" y="82" width="12" height="12" rx="2.5" fill="#22c55e" />
          <rect x="66" y="82" width="18" height="12" rx="2.5" fill="#022c22" />
          <rect x="94" y="82" width="22" height="12" rx="2.5" fill="#022c22" />
          <rect x="46" y="102" width="26" height="14" rx="2.5" fill="#022c22" />
          <rect x="82" y="102" width="14" height="14" rx="2.5" fill="#22c55e" />
          <rect x="102" y="102" width="14" height="14" rx="2.5" fill="#022c22" />
        </g>

        {/* Animated Scanning Laser */}
        <motion.g
          animate={{ y: [0, 110, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="234" y="162" width="132" height="4" rx="2" fill="url(#eco-laser)" />
          <rect x="234" y="164" width="132" height="14" fill="#22c55e" fillOpacity="0.08" />
        </motion.g>

        <rect x="242" y="294" width="116" height="24" rx="12" fill="#f0fdf4" stroke="#bbf7d0" />
        <text x="300" y="309.5" textAnchor="middle" fill="#16a34a" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif">
          TRACKABLE SCAN
        </text>
      </motion.g>

      {/* Top-Left Card: Payment Links */}
      <motion.g
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
        filter="url(#eco-shadow)"
      >
        <rect x="34" y="54" width="166" height="92" rx="22" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
        <circle cx="64" cy="88" r="15" fill="#dcfce7" />
        <path d="M58 88L62 92L70 84" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="88" y="84" fill="#64748b" fontSize="9.5" fontWeight="800" letterSpacing="0.8" fontFamily="Inter, sans-serif">
          PAYMENT LINK
        </text>
        <text x="88" y="103" fill="#022c22" fontSize="16" fontWeight="900" fontFamily="Inter, sans-serif">
          ₹1,450 Paid
        </text>
        <text x="52" y="128" fill="#64748b" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
          Stripe • Razorpay • UPI
        </text>
      </motion.g>

      {/* Top-Right Card: White-Label */}
      <motion.g
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        filter="url(#eco-shadow)"
      >
        <rect x="400" y="54" width="166" height="92" rx="22" fill="#022c22" />
        <circle cx="430" cy="88" r="15" fill="#22c55e" fillOpacity="0.2" />
        <path
          d="M430 79L438 82.5V88.5C438 93.2 434.5 97.4 430 98.5C425.5 97.4 422 93.2 422 88.5V82.5L430 79Z"
          stroke="#a3e635"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <text x="454" y="84" fill="#a3e635" fontSize="9.5" fontWeight="800" letterSpacing="0.8" fontFamily="Inter, sans-serif">
          WHITE-LABEL
        </text>
        <text x="454" y="103" fill="#ffffff" fontSize="14.5" fontWeight="900" fontFamily="Inter, sans-serif">
          100% Yours
        </text>
        <text x="418" y="128" fill="#86efac" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
          Zero platform branding
        </text>
      </motion.g>

      {/* Bottom-Left Card: Team Management */}
      <motion.g
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
        filter="url(#eco-shadow)"
      >
        <rect x="34" y="302" width="166" height="94" rx="22" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="52" y="328" fill="#64748b" fontSize="9.5" fontWeight="800" letterSpacing="0.8" fontFamily="Inter, sans-serif">
          TEAM ACCESS
        </text>
        {/* Overlapping Avatars */}
        <circle cx="64" cy="356" r="14" fill="#22c55e" stroke="#ffffff" strokeWidth="2.5" />
        <circle cx="84" cy="356" r="14" fill="#064e3b" stroke="#ffffff" strokeWidth="2.5" />
        <circle cx="104" cy="356" r="14" fill="#a3e635" stroke="#ffffff" strokeWidth="2.5" />
        <circle cx="124" cy="356" r="14" fill="#f1f5f9" stroke="#ffffff" strokeWidth="2.5" />
        <text x="124" y="360" textAnchor="middle" fill="#022c22" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">
          +5
        </text>
        <text x="52" y="384" fill="#022c22" fontSize="10.5" fontWeight="700" fontFamily="Inter, sans-serif">
          Roles &amp; Permissions
        </text>
      </motion.g>

      {/* Bottom-Right Card: Agency Scale */}
      <motion.g
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
        filter="url(#eco-shadow)"
      >
        <rect x="400" y="302" width="166" height="94" rx="22" fill="#ffffff" stroke="#bbf7d0" strokeWidth="1.5" />
        <text x="418" y="328" fill="#64748b" fontSize="9.5" fontWeight="800" letterSpacing="0.8" fontFamily="Inter, sans-serif">
          WORKSPACE SCALE
        </text>
        {/* Mini Sparkline */}
        <motion.path
          d="M420 368 L444 358 L466 364 L492 344 L518 350 L546 334"
          stroke="#22c55e"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
        <circle cx="546" cy="334" r="4.5" fill="#16a34a" />
        <text x="418" y="384" fill="#022c22" fontSize="11" fontWeight="800" fontFamily="Inter, sans-serif">
          Multi-Client Ready
        </text>
      </motion.g>
    </svg>
  )
}
