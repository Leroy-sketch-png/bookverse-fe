async function initMocks() {
    if (typeof window === 'undefined') {
        // Server-side: use node server
        const { server } = await import('./node')
        server.listen()
    } else {
        // Client-side: use browser worker
        const { worker } = await import('./browser')
        await worker.start()
    }
}

export { initMocks }
