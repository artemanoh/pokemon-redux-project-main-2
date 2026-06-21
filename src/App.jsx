import { useEffect } from 'react'
import { List } from './components/List'
import { AddForm } from './components/AddForm'
import { Filter } from './components/Filter'
import { useDispatch } from 'react-redux'
import './App.css'
import { fetchPokemons } from './redux/pokemon/pokemonsOperation'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthPage } from './pages/AuthPage'
import PokemonPage from './pages/PokemonPage'

function App() {
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(fetchPokemons())
    }, [])

    return (
        <BrowserRouter>
           <Routes>
            <Route path="/" element={<AuthPage/>} />
  <Route path="/pokemons" element={<PokemonPage/>} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
