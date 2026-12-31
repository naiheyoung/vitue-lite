const THEME_SWITCH_STYLE_ID = '__theme_switch_view_transition_style__'

let animation: Animation

export function useThemeSwitchAnime(
  event: MouseEvent,
  callback: () => void,
  duration: number = 750,
  fn?: Function
) {
  if (!document.startViewTransition) {
    callback()
    return
  }

  animation?.cancel()

  const css = `
    ::view-transition-group(root),
    ::view-transition-old(root),
    ::view-transition-new(root) {
      animation: none;
    }

    ::view-transition-old(root) {
      z-index: -1;
    }

    .dark::view-transition-old(root) {
      z-index: 1;
    }
    `
  const style = document.createElement('style')
  style.id = THEME_SWITCH_STYLE_ID
  style.textContent = css
  document.head.appendChild(style)

  const x = event.clientX
  const y = event.clientY

  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

  const transition = document.startViewTransition(callback)

  const keyframes = [
    {
      clipPath: `circle(0px at ${x}px ${y}px)`
    },
    {
      clipPath: `circle(${radius}px at ${x}px ${y}px)`
    }
  ]

  const is = document.documentElement.classList.contains('dark')

  transition.ready.then(() => {
    animation = document.documentElement.animate(is ? keyframes : keyframes.reverse(), {
      duration,
      fill: 'forwards',
      pseudoElement: is ? '::view-transition-new(root)' : '::view-transition-old(root)'
    })
  })

  transition.finished.then(() => {
    animation.cancel()
    document.head.removeChild(style)
  })
}
