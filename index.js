import express from "express"
const app = express()
const port = 3000
app.use(express.json()) 

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/saudacao/:nome', (req, res) => {
    const { nome } = req.params;
    res.send(`Ola ${nome}`);
});

app.get('/query', (req, res) => {
    const { nome } = req.query;
    res.send(`Ola ${nome} (via Query)`);
});

app.post('/saudacao', (req, res) => {
    const { nome } = req.body;
    res.send(`Ola ${nome}`);
});

app.post('/cep', async ( req, res ) => {
    const { cep } = req.body;
    if(cep.length < 8){
        res.status(400).send("tamanho de cep invalido")
    }
    const result = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
    const data = await result.json()
    res.send(data);
})

const myDivision = (req,res) => {   //Criando a função para passar como parametro, sem utilizar uma função corrida
    const { n1 } = req.body
    const { n2 } = req.body
    if(n2 < 0 ){
        res.status(400).send("impossivel dividir por 0")
    }
    const divisao = n1 / n2
    res.send(divisao)
}

app.post('/dividir', myDivision)

const findPokemon = async (req, res) => {
    try{ //vai tentar utilizar todo o codigo
    const { name, id } = req.body 
    const searching = await fetch(`https://pokeapi.co/api/v2/pokemon/${id || name}/`)
    const info = await searching.json()
    res.send(info)
    }catch(error){ //caso de erro aparece oque eu definir
        res.send("fudeu bahia")
    }
}

app.post(`/searchPoke`, findPokemon)

const myAnimeList = (req, res) => {
    const {name, genero, eps} = req.body
    const everthing = {name, genero, eps}
    res.send(everthing)
}

app.post('/myAnime', myAnimeList)

app.get('/reading', (req, res) => {
    const { everthing } = req.body;
    res.send(`${everthing}`);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
