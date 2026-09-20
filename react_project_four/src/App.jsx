
import './App.css'
import Card from './components/Card'

function App() {

  return (
    <div>
      <Card>
        <h1> Best WEB DEV Course </h1>
        <p> Trying to be continued in this </p>
        <p> Will complete the course soon </p>
      </Card>

      <Card children="I am children">
        Hello! this is Lakshay 
      </Card>
    </div>
  )
}

export default App
