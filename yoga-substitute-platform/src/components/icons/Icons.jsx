export function Icon({ paths, size = 24, className = '', fill = 'none', color = 'currentColor' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths}
    </svg>
  );
}

export const Home = (props) => (
  <Icon {...props} paths={<> <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/> <polyline points="9 22 9 12 15 12 15 22"/> </>} />
);

export const PlusCircle = (props) => (
  <Icon {...props} paths={<> <circle cx="12" cy="12" r="10"/> <line x1="12" y1="8" x2="12" y2="16"/> <line x1="8" y1="12" x2="16" y2="12"/> </>} />
);

export const User = (props) => (
  <Icon {...props} paths={<> <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/> <circle cx="12" cy="7" r="4"/> </>} />
);

export const Bell = (props) => (
  <Icon {...props} paths={<> <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/> <path d="M13.73 21a2 2 0 0 1-3.46 0"/> </>} />
);

export const MapPin = (props) => (
  <Icon {...props} paths={<> <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/> <circle cx="12" cy="10" r="3"/> </>} />
);

export const Calendar = (props) => (
  <Icon {...props} paths={<> <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/> <line x1="16" y1="2" x2="16" y2="6"/> <line x1="8" y1="2" x2="8" y2="6"/> <line x1="3" y1="10" x2="21" y2="10"/> </>} />
);

export const Clock = (props) => (
  <Icon {...props} paths={<> <circle cx="12" cy="12" r="10"/> <polyline points="12 6 12 12 16 14"/> </>} />
);

export const Flame = (props) => (
  <Icon {...props} paths={<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>} />
);

export const TrendingUp = (props) => (
  <Icon {...props} paths={<> <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/> <polyline points="17 6 23 6 23 12"/> </>} />
);

export const Shield = (props) => (
  <Icon {...props} paths={<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>} />
);

export const CheckCircle2 = (props) => (
  <Icon {...props} paths={<> <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/> <polyline points="22 4 12 14.01 9 11.01"/> </>} />
);

export const AlertCircle = (props) => (
  <Icon {...props} paths={<> <circle cx="12" cy="12" r="10"/> <line x1="12" y1="8" x2="12" y2="12"/> <line x1="12" y1="16" x2="12.01" y2="16"/> </>} />
);

export const XCircle = (props) => (
  <Icon {...props} paths={<> <circle cx="12" cy="12" r="10"/> <line x1="15" y1="9" x2="9" y2="15"/> <line x1="9" y1="9" x2="15" y2="15"/> </>} />
);

export const ChevronLeft = (props) => (
  <Icon {...props} paths={<polyline points="15 18 9 12 15 6"/>} />
);

export const Edit2 = (props) => (
  <Icon {...props} paths={<path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>} />
);

export const Star = (props) => (
  <Icon {...props} fill={props.fill || 'none'} paths={<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>} />
);

export const Wallet = (props) => (
  <Icon {...props} paths={<> <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/> <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/> <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/> </>} />
);

export const Award = (props) => (
  <Icon {...props} paths={<> <circle cx="12" cy="8" r="7"/> <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/> </>} />
);

export const LogOut = (props) => (
  <Icon {...props} paths={<> <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/> <polyline points="16 17 21 12 16 7"/> <line x1="21" y1="12" x2="9" y2="12"/> </>} />
);
