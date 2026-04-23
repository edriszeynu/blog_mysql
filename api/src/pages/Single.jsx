import { Link, useParams } from 'react-router-dom'
import './single.css'

// reuse the same mock data
const blogPosts = [
  {
    id: 1,
    title: "Getting Started with React",
    desc: "Learn the basics of React including components, props, and state management. React is a JavaScript library for building user interfaces. It lets you compose complex UIs from small and isolated pieces of code called components. React has been designed from the start for gradual adoption, and you can use as little or as much React as you need.",
    img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
    author: "John Doe",
    date: "April 10, 2026",
    category: "React"
  },
  {
    id: 2,
    title: "Understanding JavaScript Closures",
    desc: "A deep dive into closures and how they work in JavaScript with practical examples. Closures are one of the most powerful features of JavaScript. A closure is the combination of a function bundled together with references to its surrounding state. In other words, a closure gives you access to an outer function's scope from an inner function.",
    img: "https://images.unsplash.com/photo-1581276879432-15a5f4c4d8b1",
    author: "Jane Smith",
    date: "April 12, 2026",
    category: "JavaScript"
  },
  {
    id: 3,
    title: "Building REST APIs with Node.js",
    desc: "Step-by-step guide to creating scalable REST APIs using Express and Node.js. Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine. Express is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications.",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    author: "Alex Johnson",
    date: "April 14, 2026",
    category: "Node.js"
  },
]

const Single = () => {
  const { id } = useParams()
  const post = blogPosts.find(p => p.id === Number(id)) || blogPosts[0]

  return (
    <div className="single-container">
      <div className="single-hero">
        <img src={post.img} alt={post.title} className="single-hero-img" />
      </div>

      <div className="single-content">
        <div className="single-main">
          <span className="single-category">{post.category}</span>
          <h1 className="single-title">{post.title}</h1>
          <div className="single-meta">
            <span>By <strong>{post.author}</strong></span>
            <span>{post.date}</span>
          </div>
          <p className="single-body">{post.desc}</p>
          <Link to="/" className="single-back">← Back to Home</Link>
        </div>

        <aside className="single-sidebar">
          <h3 className="sidebar-title">Other Posts</h3>
          {blogPosts.filter(p => p.id !== post.id).map(p => (
            <Link to={`/post/${p.id}`} key={p.id} className="sidebar-card">
              <img src={p.img} alt={p.title} className="sidebar-img" />
              <span className="sidebar-card-title">{p.title}</span>
            </Link>
          ))}
        </aside>
      </div>
    </div>
  )
}

export default Single
