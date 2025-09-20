const express = require("express");
const app = express();

const PORT = 8081;

const fs = require("fs"); //fs:filesystem -> utilizado para manipulação de arquivos e pastas do sistema operacional.

app.get("/produtos", (req, res)=>{

    try{
        // Lendo o arquivo JSON
        const data = fs.readFileSync("./produtos.json", "utf-8");

        // Transformando o JSON em objeto JS usando o parse
        let produtos = JSON.parse(data);  ///let vai alterar a variavel dela 

        const {nomeProduto, precoProduto} = req.query;
        if(nomeProduto) {
            produtos = produtos.filter(produto=>
                produto.nome.toLowerCase() // o toLowerCase transforma tudo em minusculos
                .includes(nomeProduto.toLowerCase()));
        }

        if(!isNaN(precoMin)) {
            produtos = produtos.filter(produto=>
                produto.preco <= parseFloat(precoProduto));
        }

        if(!isNaN(precoMax)) {
            produtos = produtos.filter(produto=>
                produto.preco <= parseFloat.precoProduto);
        }
        
        res.status(200).json(produtos);

    } catch(error){
        console.error("Error ao ler arquivo JSON: ", error);
        res.status(500).json({message: "Erro interno no servidor"});
    }
    
});

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})