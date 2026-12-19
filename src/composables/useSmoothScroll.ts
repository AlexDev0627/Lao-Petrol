export function useSmoothScroll(navbarHeight = 80) {
  function scrollToSection(href: string) {
    const id = href.replace('#', '')
    const element = document.getElementById(id)
    if (!element) return

    // Try GSAP ScrollSmoother first (if available)
    const smoother = (window as any).ScrollSmoother?.get()
    if (smoother) {
      const st = (window as any).ScrollTrigger?.create({
        trigger: element,
        start: `top ${navbarHeight}px`,
      })
      if (st) {
        smoother.scrollTo(st.start, true)
        st.kill()
      }
      return
    }

    // Fallback: native smooth scroll with navbar offset
    const elementPosition = element.getBoundingClientRect().top + window.scrollY
    window.scrollTo({
      top: elementPosition - navbarHeight,
      behavior: 'smooth',
    })
  }

  return { scrollToSection }
}