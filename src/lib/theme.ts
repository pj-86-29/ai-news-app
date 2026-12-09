export const THEME_STORAGE_KEY = "theme";

// 첫 페인트 전에 <html>에 .dark를 붙여 화면이 깜빡이지 않게 한다.
// 저장된 값이 없으면 OS 설정(prefers-color-scheme)을 따른다.
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}})();`;
