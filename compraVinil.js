let TheWeeknd = {
    artist: "The Weeknd",
    age: 35,
    albuns: {
        1: ["Trilogy", 2012, 374.00],
        2: ["Kiss Land", 2013, 110.00],
        3: ["Beauty Behind the Madness", 2015, 439.00],
        4: ["Starboy", 2016, 128.00, 110.00],
        5: ["My Dear Melancholy", 2018, 100.00],
        6: ["After Hours", 2020, 120.00],
        7: ["Dawn FM", 2022, 294.00],
        8: ["Hurry up Tomorrow", 2025, 110.00]
    },
    taxa: 90

}
taxa(5)
function taxa(numAlbum) { //Aqui escollhe o album que deseja!
    let album = TheWeeknd.albuns[numAlbum]
    let preco = album[2]
    if (preco > 110) {
        let total = preco + TheWeeknd.taxa;
        console.log(`Álbum Comprado: ${album[0]}`)
        console.log(`Valor Vinil: ${album[2]}`)
        console.log(`Acréscimo de 90 reais de taxa `)
        console.log(`Total: R$ ${total}`)
        return total;
    } else {
        console.log(`Álbum Comprado: ${album[0]}`)
        console.log(`Valor Vinil: ${album[2]}`)
        console.log(`Produto abaixo do valor para taxação`)

        return preco;
    }

}

