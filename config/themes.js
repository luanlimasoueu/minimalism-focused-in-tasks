export const themes = {
  natural: {
    label: "Natural",
    tokens: {
      paper: "#f7f7f2",
      white: "#ffffff",
      ink: "#243e35",
      text: "#303b35",
      muted: "#59665e",
      line: "#d0d8ca",
      sage: "#e9eee5",
      wood: "#896035",
    },
  },
  azul: {
    label: "Azul",
    tokens: {
      paper: "#f4f7fc",
      white: "#ffffff",
      ink: "#183c74",
      text: "#26354c",
      muted: "#53647e",
      line: "#ced9e8",
      sage: "#e7effb",
      wood: "#77591e",
    },
  },
};
export function applyTheme(name) {
  const selected = themes[name] ? name : "natural";
  Object.entries(themes[selected].tokens).forEach(([key, value]) =>
    document.documentElement.style.setProperty(`--${key}`, value),
  );
  document.documentElement.dataset.theme = selected;
  return selected;
}
