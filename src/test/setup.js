import '@testing-library/jest-dom/vitest'

// jsdom has no layout engine, so scrollTo is not implemented there
window.scrollTo = () => {}

// jsdom has no IntersectionObserver — stub one that fires as "visible"
// immediately, so components using it (Reveal) render their true state in tests
class MockIntersectionObserver {
  constructor(callback) {
    this.callback = callback
  }
  observe(target) {
    this.callback([{ isIntersecting: true, target }])
  }
  unobserve() {}
  disconnect() {}
}
window.IntersectionObserver = MockIntersectionObserver
