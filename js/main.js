var headerContener = document.createElement('div')
headerContener.classList.add('headerDiv')
var header = document.createElement('header')
header.classList.add('header')
header.style.display = 'flex'
header.style.alignItems = 'center'
header.style.justifyContent = 'center'
var icon = document.createElement('i')
icon.classList.add('fa-solid', 'fa-film')
icon.style.fontSize = '30px'
icon.style.marginRight = '15px'
var title = document.createElement('h1')
title.textContent = 'Movies List'
header.appendChild(icon)
header.appendChild(title)
headerContener.appendChild(header)
document.body.prepend(headerContener)
var dataContener = document.createElement('div')
dataContener.classList.add('dataDiv')
var labelName = document.createElement('label')
labelName.textContent = 'Move name:'
labelName.setAttribute('for', 'name')
var inputName = document.createElement('input')
inputName.setAttribute('type', 'text')
inputName.setAttribute('id', 'name')
inputName.setAttribute('placeholder', 'move name')
var labelyear = document.createElement('label')
labelyear.textContent = 'Move year:'
labelyear.setAttribute('for', 'year')
var inputyear = document.createElement('input')
inputyear.setAttribute('type', 'num')
inputyear.setAttribute('id', 'year')
inputyear.setAttribute('placeholder', 'move year')
var labelrating = document.createElement('label')
labelrating.textContent = 'Move rating:'
labelrating.setAttribute('for', 'rating')
var inputrating = document.createElement('input')
inputrating.setAttribute('type', 'number')
inputrating.setAttribute('id', 'rating')
inputrating.setAttribute('placeholder', 'move rating')
var labelimge = document.createElement('label')
labelimge.textContent = 'Move imge:'
labelimge.setAttribute('for', 'imge')
var inputimge = document.createElement('input')
inputimge.setAttribute('type', 'file')
inputimge.setAttribute('id', 'imge')
inputimge.setAttribute('placeholder', 'move imge')
var btnsubmit = document.createElement('button')
btnsubmit.setAttribute('type', 'submit')
btnsubmit.textContent = 'Add To Move List'
btnsubmit.classList.add('btnsubmit')
var btnEdit = document.createElement('button')
btnEdit.textContent = 'Save Edit'
btnEdit.classList.add('btnEdit')
btnEdit.style.display = 'none'
dataContener.appendChild(btnEdit)
dataContener.appendChild(labelName)
dataContener.appendChild(inputName)
dataContener.appendChild(labelyear)
dataContener.appendChild(inputyear)
dataContener.appendChild(labelrating)
dataContener.appendChild(inputrating)
dataContener.appendChild(labelimge)
dataContener.appendChild(inputimge)
dataContener.appendChild(btnsubmit)
document.body.appendChild(dataContener)

var searchDiv = document.createElement('div')
searchDiv.classList.add('searchDiv')
var searchContainer = document.createElement('div')
searchContainer.classList.add('searchsection')
var searchInput = document.createElement('input')
searchInput.setAttribute('placeholder', 'Search movies')
searchInput.classList.add('searchinput')
var moviesGrid = document.createElement('div')
moviesGrid.classList.add('moviesGrid')
var searchByNameBtn = document.createElement('button')
searchByNameBtn.textContent = 'Search by Name'
var searchByYearBtn = document.createElement('button')
searchByYearBtn.textContent = 'Search by Year'
searchContainer.appendChild(searchInput)
searchContainer.appendChild(searchByNameBtn)
searchContainer.appendChild(searchByYearBtn)
searchDiv.appendChild(searchContainer)
searchDiv.appendChild(moviesGrid)
document.body.appendChild(searchDiv)

document.body.appendChild(moviesGrid)

var namevar = document.getElementById('name')
var yearvar = document.getElementById('year')
var ratingvar = document.getElementById('rating')
var imgevar = document.getElementById('imge')

var movelist = [];
if (localStorage.getItem("moves") != null) {
    movelist = JSON.parse(localStorage.getItem("moves"))
}

function addMovie() {
    if (!validateInputs()) {
        return;
    }
    var file = imgevar.files[0];
    var reader = new FileReader();
    reader.onload = function (e) {
        var movie = {
            name: namevar.value,
            year: yearvar.value,
            rating: ratingvar.value,
            image: e.target.result
        }

        movelist.push(movie);
        localStorage.setItem("moves", JSON.stringify(movelist))
        displaymoves()
        namevar.value = ""
        yearvar.value = ""
        ratingvar.value = ""
        imgevar.value = ""
    }
    if (file) {
        reader.readAsDataURL(file);
    }
}
function displaymoves() {
    moviesGrid.innerHTML = "";
    for (let i = 0; i < movelist.length; i++) {
        var card = document.createElement('div')
        card.classList.add('movieCard')
        card.innerHTML = `
            <h3>${movelist[i].name}</h3>
            <p style="color: #94a3b8;"> Release Year: ${movelist[i].year}</p>
            <p style="color: #94a3b8;"> Rating: ${movelist[i].rating}</p>
            <img src="${movelist[i].image}" style="width:100%; height:200px; object-fit:cover; border-radius:8px;">
            <div class="cardButtons">
                <button class="btnUpdate" onclick="updateMovie(${i})">Update</button>
                <button class="btnDelete" onclick="deleteMovie(${i})">Delete</button>
            </div>
        `;
        moviesGrid.appendChild(card)
    }
}
btnsubmit.addEventListener('click', addMovie)
displaymoves();
function deleteMovie(index) {
    movelist.splice(index, 1)
    localStorage.setItem("moves", JSON.stringify(movelist))
    displaymoves()
}
var currentIndex
function updateMovie(index) {
    currentIndex = index
    namevar.value = movelist[index].name;
    yearvar.value = movelist[index].year;
    ratingvar.value = movelist[index].rating;
    btnsubmit.style.display = 'none';
    btnEdit.style.display = 'inline-block';
    window.scrollTo({ top: 0, behavior: 'smooth' });  //ai
}
function saveChanges() {
    if (!validateInputs()) return;

    var file = imgevar.files[0];
    movelist[currentIndex].name = namevar.value;
    movelist[currentIndex].year = yearvar.value;
    movelist[currentIndex].rating = ratingvar.value;

    if (file) {
        var reader = new FileReader();
        reader.onload = function (e) {
            movelist[currentIndex].image = e.target.result;
        };
        reader.readAsDataURL(file);
    } else {
        localStorage.setItem("moves", JSON.stringify(movelist));
        displaymoves();
        clearinputs();
    }
}
function clearinputs() {
    namevar.value = "";
    yearvar.value = "";
    ratingvar.value = "";
    imgevar.value = "";
    btnsubmit.style.display = 'inline-block';
    btnEdit.style.display = 'none';
}
btnEdit.addEventListener('click', saveChanges);
function searchMovies(type) {
    var term = searchInput.value.toLowerCase()
    var filteredList = [];
    if (term === "") {
        displaymoves();
        return;
    }
    for (let i = 0; i < movelist.length; i++) {
        if (type === 'name') {
            if (movelist[i].name.toLowerCase().includes(term)) {
                filteredList.push(movelist[i]);
            }
        } else if (type === 'year') {
            if (movelist[i].year.includes(term)) {
                filteredList.push(movelist[i]);
            }
        }
    }
    displayFilteredMovies(filteredList);
}
function displayFilteredMovies(list) {
    moviesGrid.innerHTML = "";
    for (let i = 0; i < list.length; i++) {
        var card = document.createElement('div');
        card.classList.add('movieCard');
        card.innerHTML = `
            <h3>${list[i].name}</h3>
            <p style="color: #94a3b8;"> Release Year: ${list[i].year}</p>
            <p style="color: #94a3b8;"> Rating: ${list[i].rating}</p>
            <img src="${list[i].image}" style="width:100px; display:block; margin:auto">
            <div class="cardButtons">
                <button class="btnUpdate" onclick="updateMovie(${movelist.indexOf(list[i])})">Update</button>
                <button class="btnDelete" onclick="deleteMovie(${movelist.indexOf(list[i])})">Delete</button>
            </div>
        `;
        moviesGrid.appendChild(card);
    }
}
searchByNameBtn.addEventListener('click', function () {
    searchMovies('name');
});
searchByYearBtn.addEventListener('click', function () {
    searchMovies('year');
});
searchInput.addEventListener('input', function () {
    if (searchInput.value === "") {
        displaymoves()
    }
});
function validateInputs() {
    var name = namevar.value.trim();
    var year = yearvar.value.trim();
    var rating = ratingvar.value.trim();
    var image = imgevar.files.length;

    if (name === "" || year === "" || rating === "") {
        alert("Please fill all text fields");
        return false;
    }

    var currentYear = new Date().getFullYear();
    if (isNaN(year) || year < 1990 || year > currentYear) {
        alert("Please enter a valid release year Greater than 1990");
        return false;
    }

    if (isNaN(rating) || rating < 1 || rating > 5) {
        alert("Rating must be a number between 1 and 5");
        return false;
    }

    if (btnsubmit.style.display !== 'none' && image === 0) {
        alert("Please upload a movie poster");
        return false;
    }
    return true;
}