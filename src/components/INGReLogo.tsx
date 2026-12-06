import React from 'react';

interface INGReLogoProps {
  className?: string;
  isDark?: boolean;
}

// Logoul ING Re cu subtitlul „Asigurări și reasigurări”, decupat strâns (raport 1291:443).
// Varianta albă are „Re” și subtitlul albe, pentru antetul transparent peste hero-ul închis.
export const INGReLogo: React.FC<INGReLogoProps> = ({ className = "h-10 md:h-12 lg:h-[68px]", isDark = false }) => {
  const logoSrc = isDark ? "/images/brand/ing-re-tagline-white-20261206.webp" : "/images/brand/ing-re-tagline-20261206.webp";

  return (
    <img
      src={logoSrc}
      alt="ING Re"
      width={1291}
      height={443}
      data-ing-re-logo="tagline"
      data-logo-color={isDark ? "white" : "dark"}
      className={`${className} w-auto object-contain transition-all`}
    />
  );
};
