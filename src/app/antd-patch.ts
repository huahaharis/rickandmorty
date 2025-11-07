if (typeof window !== 'undefined') {
  const warn = console.warn
  console.warn = (...args) => {
    if (typeof args[0] === 'string' && args[0].includes('[antd: compatible]')) return
    warn(...args)
  }
}
