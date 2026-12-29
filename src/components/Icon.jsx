const SHAPES = {
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  cross: <path d="M6 6l12 12M18 6L6 18" />,
  pin: (
    <>
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  phone: (
    <>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l2.7 2.7L16 9.5" />
    </>
  ),
  doc: (
    <>
      <path d="M6 3h8l4 4v14H6zM9.5 12h5M9.5 16h5" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4" />
    </>
  ),
  chev: (
    <>
      <path d="M9 5l7 7-7 7" />
    </>
  ),
  pill: (
    <>
      <rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-45 12 12)" />
      <path d="M9.5 9.5l5 5" />
    </>
  ),
  chat: (
    <>
      <path d="M4 5h16v11H9l-5 4z" />
    </>
  ),
  down: (
    <>
      <path d="M6 9l6 6 6-6" />
    </>
  ),
  alert: (
    <>
      <path d="M12 4l9 16H3zM12 10v4.5M12 17.3v.1" />
    </>
  ),
  close: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 9l6 6M15 9l-6 6" />
    </>
  ),
  heart: (
    <>
      <path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.4 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5c.8-4 3.8-6 7.5-6s6.7 2 7.5 6" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.9c2 .8 3.1 2.6 3.5 5.1" />
    </>
  ),
  child: (
    <>
      <circle cx="12" cy="12.5" r="8.5" />
      <path d="M9 11.5v.1M15 11.5v.1M9 15c1.8 1.6 4.2 1.6 6 0M12 4c-1.2 1.4-.4 2.8 1 2.6" />
    </>
  ),
  leaf: (
    <>
      <path d="M7 18C3 11 9 5 20 4c0 11-6 17-13 14zM4 21c2-5 5-8 9-10" />
    </>
  ),
  receipt: (
    <>
      <path d="M6 3v18l2-1.5 2 1.5 2-1.5 2 1.5 2-1.5 2 1.5V3zM9 8h6M9 12h6" />
    </>
  ),
  cup: (
    <>
      <path d="M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3v2M12.5 3v2" />
    </>
  ),
  glass: (
    <>
      <path d="M7 3h10l-.7 6a4.3 4.3 0 0 1-8.6 0zM12 13v7.5M8.5 20.5h7" />
    </>
  ),
  milk: (
    <>
      <path d="M8 3h8v3l2 4v11H6V10l2-4zM8 6h8M6 13h12" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9.5" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3 10h18M7 15h4" />
    </>
  ),
  swap: (
    <>
      <path d="M4 8h15l-3.5-3.5M20 16H5l3.5 3.5" />
    </>
  ),
  repeat: (
    <>
      <path d="M5 11a7 7 0 0 1 12-4l2 2M19 4v5h-5M19 13a7 7 0 0 1-12 4l-2-2M5 20v-5h5" />
    </>
  ),
  ban: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M5.7 5.7l12.6 12.6" />
    </>
  ),
  van: (
    <>
      <path d="M5 17.5H3V7h11v10.5H9M14 10h4l3 3.5v4h-1.5M15.5 17.5H14M8.5 9.5v4M6.5 11.5h4" />
      <circle cx="7" cy="17.5" r="2" />
      <circle cx="17.5" cy="17.5" r="2" />
    </>
  ),
  flag: (
    <>
      <path d="M6 21V4h12l-2.5 4L18 12H6" />
    </>
  ),
  box: (
    <>
      <path d="M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9" />
    </>
  ),
  drop: (
    <>
      <path d="M12 3.5s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z" />
    </>
  ),
  pulse: (
    <>
      <path d="M3 12h4l2.5-6 4.5 12 2.5-6H21" />
    </>
  ),
  flask: (
    <>
      <path d="M9 3h6M10.5 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2l-5.5-10V3M8 15h8" />
    </>
  ),
  tag: (
    <>
      <path d="M3.5 12V3.5H12l8.5 8.5-8.5 8.5z" />
      <circle cx="8" cy="8" r="1.2" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3.5 7l8.5 6.5L20.5 7" />
    </>
  ),
  out: (
    <>
      <path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9" />
    </>
  ),
  cash: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  mobile: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
};

export function Icon({ name }) {
  return (
    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
      {SHAPES[name]}
    </svg>
  );
}

/* Icon in a coloured tile, used on cards and steps */
export function IconBadge({ name }) {
  return (
    <span className="ib">
      <Icon name={name} />
    </span>
  );
}
