import { lazy, Suspense } from "react"
import { Home } from "./pages/Home"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { NotFound } from "./pages/NotFound"

// Lazy-load the blog pages so the markdown rendering libraries (and posts)
// are only downloaded when a visitor actually opens the blog.
const Blog = lazy(() => import("./pages/Blog").then((m) => ({ default: m.Blog })))
const BlogPost = lazy(() => import("./pages/BlogPost").then((m) => ({ default: m.BlogPost })))



function App() {


  return (
    <>
      <BrowserRouter>
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route index element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="*" element={ <NotFound /> }/>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </>
  )
}

export default App
