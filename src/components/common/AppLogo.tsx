interface AppLogoProps {
  compact?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function AppLogo({ compact = false, size = 'md' }: AppLogoProps) {
  const dim = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-lg';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${dim} rounded-xl shrink-0 shadow-xs`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="onthi10-logo-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>

        <rect width="40" height="40" rx="11" fill="url(#onthi10-logo-grad)" />

        {/* Quyển sách mở cách điệu */}
        <path
          d="M8.5 14.5C8.5 13.67 9.17 13 10 13H16.5C18.43 13 20 14.57 20 16.5V30C18.9 28.9 17.4 28.25 15.75 28.25H10C9.17 28.25 8.5 27.58 8.5 26.75V14.5Z"
          fill="white"
          fillOpacity="0.22"
          stroke="white"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M31.5 14.5C31.5 13.67 30.83 13 30 13H23.5C21.57 13 20 14.57 20 16.5V30C21.1 28.9 22.6 28.25 24.25 28.25H30C30.83 28.25 31.5 27.58 31.5 26.75V14.5Z"
          fill="white"
          fillOpacity="0.22"
          stroke="white"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Số 10 sắc nét ở trung tâm */}
        <text
          x="20"
          y="24.2"
          textAnchor="middle"
          fill="white"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="Be Vietnam Pro, system-ui, sans-serif"
          letterSpacing="-0.5"
        >
          10
        </text>

        {/* Ngôi sao mục tiêu ở góc trên phải */}
        <path
          d="M30.5 7.2L31.4 9.3L33.6 9.6L31.9 11.1L32.4 13.2L30.5 12L28.6 13.2L29.1 11.1L27.4 9.6L29.6 9.3L30.5 7.2Z"
          fill="#FDE047"
        />
      </svg>

      {!compact && (
        <span
          className={`${textSize} font-bold tracking-tight text-[#111827] dark:text-white whitespace-nowrap`}
        >
          Ôn Thi 10
        </span>
      )}
    </span>
  );
}
