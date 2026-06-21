export default function CarSilhouette({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 280"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="carStroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ff3b30" />
          <stop offset="50%" stopColor="#ffb648" />
          <stop offset="100%" stopColor="#ff3b30" />
        </linearGradient>
      </defs>
      <path
        d="M40 200 C40 178 62 162 92 159 L148 156 C182 116 234 86 296 80 C348 75 398 80 438 92 C486 106 524 128 562 148 L654 153 C694 156 724 169 744 191 L744 206 L40 206 Z"
        stroke="url(#carStroke)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M168 158 C196 122 238 96 290 90 C306 122 330 142 360 152 L188 154 Z"
        stroke="url(#carStroke)"
        strokeWidth="1.5"
        opacity="0.6"
      />
      <path d="M40 196 L744 196" stroke="url(#carStroke)" strokeWidth="1" opacity="0.4" />
      <circle cx="178" cy="206" r="38" stroke="url(#carStroke)" strokeWidth="2.5" />
      <circle cx="178" cy="206" r="16" stroke="url(#carStroke)" strokeWidth="1.5" opacity="0.6" />
      <circle cx="612" cy="206" r="38" stroke="url(#carStroke)" strokeWidth="2.5" />
      <circle cx="612" cy="206" r="16" stroke="url(#carStroke)" strokeWidth="1.5" opacity="0.6" />
    </svg>
  );
}
