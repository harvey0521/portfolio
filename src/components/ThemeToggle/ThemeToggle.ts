const STORAGE_KEY = "portfolio-theme"

const initThemeToggle = (): void => {
  const toggleBtn = document.getElementById("theme-toggle-btn")
  const root = document.documentElement

  if (!toggleBtn) return

  let isAnimating = false

  const applyThemeDOM = () => {
    const isLight = root.getAttribute("data-theme") === "light"
    if (isLight) {
      root.removeAttribute("data-theme")
      localStorage.setItem(STORAGE_KEY, "dark")
    } else {
      root.setAttribute("data-theme", "light")
      localStorage.setItem(STORAGE_KEY, "light")
    }
  }

  toggleBtn.addEventListener("click", () => {
    if (isAnimating) return

    if (!document.startViewTransition) {
      applyThemeDOM()
      return
    }

    isAnimating = true
    const transition = document.startViewTransition(() => {
      applyThemeDOM()
    })

    transition.finished.finally(() => {
      isAnimating = false
    })
  })
}

initThemeToggle()