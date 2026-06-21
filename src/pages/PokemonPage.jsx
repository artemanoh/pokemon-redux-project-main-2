import { useEffect } from 'react'
import { List } from '../components/List'
import { AddForm } from '../components/AddForm'
import { useDispatch } from 'react-redux'
import { Filter } from '../components/Filter'
import { fetchPokemons } from '../redux/pokemon/pokemonsOperation'


function PokemonPage() {
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(fetchPokemons())
    }, [])

    return (
        <>
            <AddForm></AddForm>
            <List></List>
            <Filter></Filter>
        </>
    )
}

export default PokemonPage
