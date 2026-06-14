import { useState } from 'react'
import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import heroImg from '../assets/hero.png'
import '../App.css'  
import React from 'react'
function Overview() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <iframe style={{border:'none',display:'block'}}   id="gmap_canvas" src="https://maps.google.com/maps?width=520&amp;height=400&amp;hl=en&amp;q=Tambaram%20Chennai+(Accident%20anlytics)&amp;t=&amp;z=12&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"></iframe> <a href='https://masterarbeitschreiben.com/'>Masterarbeit schreiben lassen</a> <script type='text/javascript' src='https://embedmaps.com/google-maps-authorization/script.js?id=0d338455176310de52a0f0b3931bf5b26129c195'></script>
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Welcome to Safe Analytics</h1>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Analyze at your location
        </button>
        <ul>
            <li>In Tambaram you can create a divider,at the short road because of overtaking at high speeds at night causing accidents</li>
            <li>There is huge speed breaker at the guduvanchery which caused multiple injuries because of not visibiliy of no radium</li>
        </ul>
      </section>

      <div className="ticks"></div>
      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default Overview;
