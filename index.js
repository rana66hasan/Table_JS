let title = document.querySelector(".Title")
let genre = document.querySelector(".genre")
let rate = document.querySelector(".rate")
let price = document.querySelector(".price")
let count = document.querySelector(".count")
let description = document.querySelector(".description")
let TableAddTR = document.querySelector(".tbody")
let ButtonBase = document.querySelector(".Button_Add")
let SearchTitle = document.querySelector(".searchTitle")
let SearchGenre = document.querySelector(".searchGenre")
let inputSearch = document.querySelector(".input_search")
let currentIndex

let data = localStorage.getItem("movies") ? JSON.parse(localStorage.getItem("movies")) : [];
function AddMovie() {
    if (title.value != "" && genre.value != "" && rate.value != "" && price.value != "" && count.value != "" && description.value != "") {
        let table = {
            title: title.value,
            genre: genre.value,
            rate: rate.value,
            price: price.value,
            count: Number(count.value),
            description: description.value
        }
        if (ButtonBase.innerHTML == "Update Movie") {
            data[currentIndex] = table
        }
        else {
            data.push(table)
        }
        localStorage.setItem("movies", JSON.stringify(data))
        AddToTable(data)
        title.value = ""
        genre.value = ""
        rate.value = ""
        price.value = ""
        count.value = ""
        description.value = ""
    }
    ButtonBase.innerHTML = "Add Movie"

}

function UpdateMovie(i) {
    currentIndex = i
    ButtonBase.innerHTML = "Update Movie"

    title.value = data[i].title
    genre.value = data[i].genre
    rate.value = data[i].rate
    price.value = data[i].price
    count.value = data[i].count
    description.value = data[i].description

}

function DeleteMovie(i) {
    console.log("Deltee")
    if (data[i].count > 1) {
        data[i].count -= 1
    } else {
        data.splice(i, 1)
    }
    localStorage.setItem("movies", JSON.stringify(data))
    AddToTable(data)
}
function DeleteAll() {
    data = []
    localStorage.setItem("movies", JSON.stringify(data))
    AddToTable(data)
}
function AddToTable(Data) {
    TableAddTR.innerHTML = ""
    for (let i = 0; i < Data.length; i++) {
        let realIndex = data.indexOf(Data[i])
        if (Data[i].count > 0) {
            TableAddTR.innerHTML +=
                `<tr>
                    <td>${i + 1}</td>
                    <td>${Data[i].title}</td>
                    <td>${Data[i].count}</td>
                    <td>${Data[i].rate}</td>
                    <td>${Data[i].genre}</td>
                    <td>${Data[i].price}</td>
                    <td>${Data[i].description}</td>
                    <td><button onClick="UpdateMovie(${realIndex})">Update</button></td>
                    <td><button onClick="DeleteMovie(${realIndex})">Delete</button></td>
                </tr>`
        }
    }
}

function Searchtitle() {
    if (inputSearch.value != "") {
        console.log("rana")
        let y = inputSearch.value
        let dataTitle = data.filter(movie => movie.title.toLowerCase().includes(y.toLowerCase()))
        AddToTable(dataTitle)
    } else {
        AddToTable(data)
    }
}
function Searchgenre() {
    if (inputSearch.value != "") {
        console.log("rama")
        let x = inputSearch.value
        let datagenre = data.filter(movie => movie.genre.toLowerCase().includes(x.toLowerCase()))
        AddToTable(datagenre)
    }else{
        AddToTable(data)
    }
}
function ShowAll() {
    AddToTable(data)
}
AddToTable(data)
