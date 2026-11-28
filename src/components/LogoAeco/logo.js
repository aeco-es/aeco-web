// components/LogoAeco
import { georgia } from "@/styles/fonts";

export default function LogoAeco({
  colorMain = "#000000",
  colorSecondary = "#808080",
  className = ""
}) {
  return (
    <svg
      className={`${georgia.className} ${className}`}
      viewBox="0 0 31 10"
      overflow='visible'
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="translate(-24.805114,-10.379326)">
        <text
          xmlSpace="preserve"
          x="25.016987"
          y="17.887888"
          style={{
            fontWeight: "bold",
            fontSize: "10.5833px",
            letterSpacing: "0.75px",
            fill: colorMain,
          }}
        >
          <tspan>AECO</tspan>
        </text>
        {/* <text
          xmlSpace="preserve"
          x="57"
          y="17.9499"
          style={{
            fontSize: "7.76111px",
            letterSpacing: "0.264583px",
            fill: colorSecondary,
          }}
        >
          <tspan>estudio</tspan>
        </text> */}
      </g>
    </svg>
  );
}
