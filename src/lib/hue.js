// A stable colour (0-360) for any string, so every project and issuer gets its own tint.
export const hashHue = (text = '') => [...text].reduce((hue, char) => (hue * 31 + char.charCodeAt(0)) % 360, 7);
