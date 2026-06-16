import s from './App.module.css'
import flores from "./constants/flores.json"
import { Card } from "./components/card"

function App() {

  return(
      <>
        <h1 className={s.titulo}>Página da Floricultura</h1>

        <main className={s.principal}>

          {flores.map((item) => {
            return(
              <div key={item.id} className={s.card}>
                <Card image={item.image} nome={item.name} desc={item.desc} value={item.value}></Card>
              </div>
            )
          })}
        </main>
      </>
  )
}

export default App
