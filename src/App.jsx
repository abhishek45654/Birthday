import React from 'react'
import Fireworks from './components/Fireworks'
import HappyPinky from './components/HappyPinky'

export default function App() {
  return (
    <div className="app">
      <Fireworks />
      <main className="card">
        <HappyPinky />
        <p className="message">Happy birthday to the girl of my dreams. You light up my world like no one else, and I am so grateful for you every single day.</p>
      </main>
    </div>
  )
}
