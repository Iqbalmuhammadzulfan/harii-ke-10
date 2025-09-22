import Header from "./component/Header"
import Counter from "./component/Counter"
import ProfileCard from "./component/ProfileCard"
import Welcome from "./component/Welcome"

const App = () => {
  return (
    <>
      <Header />
      <main>
        <h1>Assalamualaikum</h1>
        <Welcome />
        <Counter />
        <ProfileCard />
        <ProfileCard />
        <ProfileCard />
      </main>
    </>
  )
}

export default App
