/*CRIAÇÃO DO BANCO DE DADOS*/
const database = "BD3-NoSQL-Produtos";

/*CRIAÇÃO DO NOME COLLECTION*/
const collection = "bd3-nosql-atv7";

/*USAR O BANCO DE DADOS*/
use(database);

/*CRIAR A COLLECTION*/
db.createCollection(collection);


/*INSERIR DADOS NA COLLECTION, VARIOS DE UMA VEZ*/

db['bd3-nosql-atv7'].insertMany(
[
    {
        "cod_produto": 1,
        "nome_produto": "tomate",
        "desc_produto": "tomate fresco",
        "valor": 120
    },
    {
        "cod_produto": 2,
        "nome_produto": "batata",
        "desc_produto": "batata inglesa",
        "valor": 250
    },
    {
        "cod_produto": 3,
        "nome_produto": "cenoura",
        "desc_produto": "cenoura orgânica",
        "valor": 180
    },
    {
        "cod_produto": 4,
        "nome_produto": "alface",
        "desc_produto": "alface crespa",
        "valor": 100
    },
    {
        "cod_produto": 5,
        "nome_produto": "cebola",
        "desc_produto": "cebola roxa",
        "valor": 320
    },
    {
        "cod_produto": 6,
        "nome_produto": "pimentão",
        "desc_produto": "pimentão verde",
        "valor": 450
    },
    {
        "cod_produto": 7,
        "nome_produto": "abobrinha",
        "desc_produto": "abobrinha italiana",
        "valor": 600
    },
    {
        "cod_produto": 8,
        "nome_produto": "berinjela",
        "desc_produto": "berinjela fresca",
        "valor": 750
    },
    {
        "cod_produto": 9,
        "nome_produto": "pepino",
        "desc_produto": "pepino japonês",
        "valor": 900
    },
    {
        "cod_produto": 10,
        "nome_produto": "couve",
        "desc_produto": "couve manteiga",
        "valor": 1000
    }
]
)

/* PRODUTOS COM VALOR MAIOR QUE 700
REAIS */

// db['bd3-nosql-atv7'].find(
//     {
//         valor:{$gt:700},
//     }
// )

/* PRODUTOS COM VALOR MENOR QUE 450
REAIS */

// db['bd3-nosql-atv7'].find(
//     {
//         valor:{$lt:450},
//     }
// )

/* PRODUTOS COM VALOR MAIOR OU IGUAL 500 E MENOR OU IGUAL 950 */

// db['bd3-nosql-atv7'].find(
//     {
//         $and:[
//             {valor:{$gte:500}},
//             {valor:{$lte:950}}
//         ]
//     }
// )
