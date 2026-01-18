import { useEffect } from 'react';

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : '0, 0, 0';
}

export default function ThemeInjector({ theme }) {
  useEffect(() => {
    if (!theme?.colors) return;

    const root = document.documentElement;
    const colors = theme.colors;

    root.style.setProperty('--cor-primaria', colors.primary || '#00a86b');
    root.style.setProperty('--cor-primaria-rgb', hexToRgb(colors.primary || '#00a86b'));
    root.style.setProperty('--cor-secundaria', colors.background || '#f5f5f5');
    root.style.setProperty('--cor-fundo', colors.background || '#FFFFFF');
    root.style.setProperty('--cor-texto-principal', colors.text || '#333333');
    root.style.setProperty('--cor-texto-secundario', colors.secondary || '#777777');
    root.style.setProperty('--cor-texto-cta', colors.buttonText || '#FFFFFF');
    root.style.setProperty('--cor-borda-focus', colors.primary || '#00a86b');

    return () => {
      root.style.removeProperty('--cor-primaria');
      root.style.removeProperty('--cor-primaria-rgb');
      root.style.removeProperty('--cor-secundaria');
      root.style.removeProperty('--cor-fundo');
      root.style.removeProperty('--cor-texto-principal');
      root.style.removeProperty('--cor-texto-secundario');
      root.style.removeProperty('--cor-texto-cta');
      root.style.removeProperty('--cor-borda-focus');
    };
  }, [theme]);

  return null;
}
