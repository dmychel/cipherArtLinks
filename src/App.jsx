// functions
import { useState } from 'react'

// stylex
import './styles/App.scss'

// variables
import { photographyURL, artURL } from './components/links.js'


function App() {
  return (
    <div className="app">
      <div className="card">
        <div className="profile">
          <img src="/assets/images/profile.jpg" alt="Loading" />
        </div>
        <div className="links">
          <ul>
            <li><a href={photographyURL} target='_blank' rel='noreferrer'>Photography</a></li>
            <li>Art</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App                                         
