import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("relative w-48", className)}>
      <svg
        viewBox="0 0 286 153"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="River City Roofing Solutions Logo"
      >
        <g id="Logo-Group">
          <path
            id="River-Path"
            d="M3.297,55.508c-0.034,0-0.067,0-0.101,0c-0.034,0-0.067,0-0.101,0c-0.675,0-1.222-0.547-1.222-1.222
	c0-0.675,0.547-1.222,1.222-1.222c0.067,0,0.135,0.009,0.202,0.026c26.241-5.918,55.45-8.835,84.041-8.835
	c28.25,0,57.118,2.883,82.9,8.736c0.067-0.017,0.135-0.026,0.202-0.026c27.525-6.155,57.409-9.172,86.635-9.172
	c0.067,0,0.135,0,0.202,0c0.675,0,1.222,0.547,1.222,1.222s-0.547,1.222-1.222,1.222c-0.067,0-0.135,0-0.202,0
	c-29.024,0-58.671,3.017-86.433,9.172c-0.135,0.034-0.269,0.067-0.404,0.101c-0.135,0-0.269,0-0.404,0
	c-25.914-5.884-55.215-8.801-82.496-8.801c-28.588,0-57.99,2.951-84.445,8.936C4.485,55.474,4.384,55.508,4.182,55.508
	C3.913,55.508,3.609,55.508,3.297,55.508z"
            className="fill-primary"
          />
          <text
            transform="matrix(1 0 0 1 12.13 46.16)"
            className="fill-foreground font-headline text-[48px] font-bold"
          >
            RIVER CITY
          </text>
          <g id="Bottom-Group">
            <rect
              y="61.731"
              width="285.458"
              height="20.37"
              className="fill-foreground"
            />
            <text
              transform="matrix(1 0 0 1 45.42 104.58)"
              className="fill-foreground font-headline text-[24px]"
            >
              ROOFING
            </text>
            <text
              transform="matrix(1 0 0 1 45.42 129.58)"
              className="fill-foreground font-headline text-[18px]"
            >
              SOLUTIONS INC.
            </text>
            <text
              transform="matrix(1 0 0 1 106.42 147.58)"
              className="fill-foreground font-headline text-[12px]"
            >
              256-274-8530
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}
