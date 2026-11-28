import React from "react";

interface CrevionLogoProps {
  className?: string;
  variant?: "dark" | "light";
}

export const CrevionLogo: React.FC<CrevionLogoProps> = ({
  className = "h-10 w-auto",
  variant = "dark",
}) => {
  const textColor = variant === "dark" ? "#340C70" : "#FFFFFF";
  const accentColor = "#FFBC00";

  return (
    <svg
      viewBox="0 0 265 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Crevion.ads"
      role="img"
    >
      {/* Stylized 'C' */}
      <path
        d="M36.5 16.8C33.8 13.5 29.8 11.5 25.1 11.5C16.6 11.5 10.2 17.9 10.2 26.8C10.2 35.7 16.6 42.1 25.1 42.1C30.4 42.1 34.7 39.6 37.3 35.6"
        stroke={textColor}
        strokeWidth="6.2"
        strokeLinecap="round"
      />

      {/* Yellow curved arrow inside 'C' */}
      <path
        d="M19.5 34.8C22.2 31.2 26.5 27.6 32.5 25.2"
        stroke={accentColor}
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <path
        d="M27.2 22.3L34.4 24.4L31.4 31.2"
        fill={accentColor}
      />

      {/* 'revion' wordmark */}
      <text
        x="43"
        y="40.5"
        fill={textColor}
        fontFamily="Montserrat, Inter, sans-serif"
        fontWeight="700"
        fontSize="35"
        letterSpacing="-1.2"
      >
        revion
      </text>

      {/* '.ads' suffix */}
      <text
        x="159"
        y="40.5"
        fill={textColor}
        fontFamily="Montserrat, Inter, sans-serif"
        fontWeight="500"
        fontSize="24"
        letterSpacing="-0.5"
      >
        .ads
      </text>
    </svg>
  );
};

