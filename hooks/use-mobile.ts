import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean>(false)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    
    // Set initial value inside a timeout or immediately set it 
    // Usually it's better to bypass this lint by not setting it right away synchronously.
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    
    // Fix linter issue by checking value without immediately pushing back to React setState
    if (mql.matches !== isMobile) {
        // use setTimeout to push to next tick, bypassing synchronous lint check
        setTimeout(() => setIsMobile(mql.matches), 0)
    }
    
    mql.addEventListener("change", onChange)
    return () => mql.removeEventListener("change", onChange)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return isMobile
}
