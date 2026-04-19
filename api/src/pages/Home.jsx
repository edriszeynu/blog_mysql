import { Link } from 'react-router-dom'
import './home.css'

const blogPosts = [
  {
    id: 1,
    title: "Getting Started with React",
    desc: "Learn the basics of React including components, props, and state management.",
    img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee"
  },
  {
    id: 2,
    title: "Understanding JavaScript Closures",
    desc: "A deep dive into closures and how they work in JavaScript with practical examples.",
    img: "https://images.unsplash.com/photo-1581276879432-15a5f4c4d8b1"
  },
  {
    id: 3,
    title: "Building REST APIs with Node.js",
    desc: "Step-by-step guide to creating scalable REST APIs using Express and Node.js.",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c"
  },
  {
    id: 4,
    title: "CSS Grid vs Flexbox",
    desc: "Compare CSS Grid and Flexbox to understand when and how to use each layout system.",
    img: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2"
  },
  {
    id: 5,
    title: "Introduction to MongoDB",
    desc: "Learn how to use MongoDB for storing and managing your application data.",
    img: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d"
  },
  {
    id: 6,
    title: "JWT Authentication Explained",
    desc: "Understand how JSON Web Tokens work and how to implement authentication securely.",
    img: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb"
  }
]

const Home = () => {
  return (
    <div className="home-container">
      <div className="posts-grid">
        {blogPosts.map(post => (
          <div className="post-card" key={post.id}>
            <img className="post-img" src={post.img} alt={post.title} />
            <div className="post-body">
              <Link to={`/post/${post.id}`} className="post-title">{post.title}</Link>
              <p className="post-desc">{post.desc}</p>
              <Link to={`/post/${post.id}`} className="post-btn">Read More</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
