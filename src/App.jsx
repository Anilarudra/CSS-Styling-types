
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import T20WC26 from '/T20WC26.jpg'
import images from '/images.jpg'
import aust from '/aust.jpg'
import './App.css'

function App() {
  

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
       <h1>T20 World Cup Teams</h1>
     <div className="card">
      <img src={T20WC26} alt="Indian T20 World Cup Team"/>
      
      <img src={images} alt="England T20 World Cup Team"/>
      
      <img src={aust} alt="Australian T20 World Cup Team"/>

     </div>
      
      </>
  )
}

export default App
