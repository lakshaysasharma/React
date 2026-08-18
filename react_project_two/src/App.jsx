import UserCard from "./components/UserCard"
import './App.css'
import viratImg from './assets/virat.jpg'
import rohitImg from './assets/rohit.jpg'
import bumrahImg from './assets/bumrah.jpg'


function App() {

  return (
    <div className="container">
      <UserCard name="Rohit Sharma" desc="desc1" img={rohitImg} style={{"border-radius":"10px"}} />
      <UserCard name="Virat Kohli" desc="desc2" img={viratImg} style={{"border-radius":"10px"}} />
      <UserCard name="Jass Bumrah" desc="desc3" img={bumrahImg} style={{"border-radius":"10px"}} />
    </div>
  )
}

export default App
