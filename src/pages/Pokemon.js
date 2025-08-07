import {Table} from 'antd';
import React, {useEffect, useState} from "react";
import axios from 'axios';
import {Link} from "react-router-dom";

const fetchPokemon = ({setPokemon, setLoading}) => {
    setLoading(true)
    axios.get('https://pokeapi.co/api/v2/pokemon').then((response) => {
        setPokemon(response.data.results);
    }).catch((error) => {
        console.error(error)
    }).finally(() => {
        setLoading(false)
    });
}

function Pokemon() {
    const [pokemon, setPokemon] = useState([]);
    const [loading, setLoading] = useState(false);

    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
        },
    ]


    useEffect(() => {
        fetchPokemon({setPokemon, setLoading})
    }, []);

    return (
        <>
            <Table columns={columns} dataSource={pokemon} loading={loading}/>
            <Link to="/home">Pergi ke home</Link>
        </>
    )
}

export default Pokemon;