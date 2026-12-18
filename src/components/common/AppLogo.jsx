import { Link } from "react-router-dom";

export default function AppLogo({ compact = false }) {
  return (
    <Link
      to="/"
      aria-label="JFT Mock Test home"
      className="group flex items-center gap-2.5 rounded-control outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      {/* Logo Icon */}
      <span
        aria-hidden="true"
        className="
          relative grid h-9 w-9 shrink-0 place-items-center
          overflow-hidden rounded-xl
          bg-linear-to-br from-brand-from via-brand-from to-brand-to
          shadow-md shadow-brand-from/20
          transition-all duration-300
        "
      >
        {/* Japanese Symbol */}
        <span
          className="
            relative z-10 text-[1.05rem] font-black
            tracking-tight text-white
            drop-shadow-sm
          "
        >
          日
        </span>
      </span>

      {!compact && (
        <span className="flex min-w-0 flex-col gap-1">
          {/* Brand Name */}
          <span
            className="
              bg-linear-to-r  from-brand-from via-brand-to to-brand-from
              bg-clip-text text-[1.09rem] font-extrabold
              leading-none tracking-tight text-transparent
              transition-all duration-300
              group-hover:brightness-110
            "
          >
            <span className="md:hidden">JFT Mock Test</span>

            <span className="hidden md:inline">
              JFT <span className="font-black">Mock Test</span>
            </span>
          </span>

          {/* Brand Tagline */}
          <span
            className="
              hidden md:block text-[0.6rem]
              font-semibold uppercase leading-none
              tracking-[0.16em] text-muted-fg
            "
          >
            日本語 · A2 Practice
          </span>
        </span>
      )}
    </Link>
  );
}
