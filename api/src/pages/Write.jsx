import { useState } from 'react'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'
import './write.css'

const Write = () => {
  const [value, setValue] = useState('')

  return (
    <div className="write-container">
      <div className="write-content">
        <input className="write-title-input" type="text" placeholder="Title" />
        <div className="write-editor">
          <ReactQuill theme="snow" value={value} onChange={setValue} />
        </div>
      </div>

      <div className="write-menu">
        <div className="write-menu-item">
          <h2>Publish</h2>
          <span><b>Status:</b> Draft</span>
          <span><b>Visibility:</b> Public</span>
          <div className="write-menu-buttons">
            <button className="btn-save">Save as Draft</button>
            <button className="btn-publish">Publish</button>
          </div>
        </div>

        <div className="write-menu-item">
          <h2>Category</h2>
          <label><input type="radio" name="cat" value="art" /> Art</label>
          <label><input type="radio" name="cat" value="science" /> Science</label>
          <label><input type="radio" name="cat" value="technology" /> Technology</label>
          <label><input type="radio" name="cat" value="cinema" /> Cinema</label>
          <label><input type="radio" name="cat" value="design" /> Design</label>
          <label><input type="radio" name="cat" value="food" /> Food</label>
        </div>
      </div>
    </div>
  )
}

export default Write
