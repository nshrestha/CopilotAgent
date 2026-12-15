function NotFound() {
  return (
    <main>
      <section className="page-content not-found" aria-labelledby="page-title">
        <p className="not-found-code">404</p>
        <h1 id="page-title">Page not found</h1>
        <p>The page you are looking for doesn’t exist or has been moved.</p>
        <a className="home-link" href="/">Return home</a>
      </section>
    </main>
  )
}

export default NotFound
