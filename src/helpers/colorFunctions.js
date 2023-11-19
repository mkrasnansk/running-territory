export const hexToRgbaHelper = (hex, opacity = 1) => {
    hex = hex.replace(/^#/, '');

    if (hex.length === 3) {
        hex = hex
            .split('')
            .map((char) => char + char)
            .join('');
    }

    const bigint = parseInt(hex, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;

    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

export const getContrastColor = (hexColor) => {
    // Prevod hex farby na RGB
    const hex = hexColor.replace(/^#/, '');
    const bigint = parseInt(hex, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;

    // Výpočet jasu (luminance) podľa vzorca W3C
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    // Určenie kontrastnej farby (čierna alebo biela) na základe jasu
    return luminance > 0.5 ? '#000000' : '#FFFFFF';
}