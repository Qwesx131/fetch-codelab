/* Opgave 1*/
// din kode her
const myDataFileUrl = "../../opgavefiler/data/story.json";
const myStoryElement = document.getElementById("theStory");

const story = `
<h2>Kodekatten Felix</h2>
<p>Der var engang en nysgerrig kat ved navn Felix. Han elskede at udforske verden gennem kode. 
Felix kunne få computere til at danse, lys til at blinke og spil til at komme til live – alt sammen ved hjælp af programmering!</p>
<p>En dag opdagede Felix, at han kunne lære andre dyr i skoven at kode. 
Sammen byggede de sjove projekter, og snart var hele skoven fyldt med leg, læring og samarbejde.</p>
<p>Felix lærte, at det bedste ved at kode ikke kun var at skabe, men at skabe <strong>sammen</strong>.</p>
`;

// Indsæt historien i #theStory
document.getElementById("theStory").innerHTML = story + 
  '<img src="assets\opgavefiler\img\felix.jpg" alt="Kodekatten Felix">';

/* Opgave 2 - skriv videre på koden her: */

let myStorydata = null;

// Hent JSON-data
fetch(myDataFileUrl)
  .then((response) => response.json())
  .then((data) => {
    myStorydata = data;
    setUpStory('DK'); // start med dansk
  })
  .catch((error) => {
    console.error(error);
  });

function setUpStory(myLanguage) {
  let myStory = null;

  switch (myLanguage) {
    case 'DK':
      myStory = myStorydata.DK;
      break;
    case 'FI':
      myStory = myStorydata.FI;
      break;
    case 'SE':
      myStory = myStorydata.SE;
      break;
    case 'UK':
      myStory = myStorydata.UK;
      break;
    default:
      myStory = myStorydata.DK;
      break;
  }

  createStory(myStory, myLanguage);
}

function createStory(myStory, currentLanguage) {
  myStoryElement.innerHTML = '';


  createLanguageDropdown(currentLanguage);


  let myHeadline = document.createElement('h2');
  myHeadline.innerText = myStory.headline;

  let myImage = document.createElement('img');
  myImage.src = '../../opgavefiler/img/felix.jpg';
  myImage.alt = 'Kodekatten Felix';

  // Tekst
  let myParagraf = document.createElement('p');
  myParagraf.innerText = myStory.text;

  // Indsæt i DOM
  myStoryElement.appendChild(myHeadline);
  myStoryElement.appendChild(myImage);
  myStoryElement.appendChild(myParagraf);
}

function createLanguageDropdown(currentLanguage) {
  const select = document.createElement('select');

  const languages = {
    DK: 'Dansk',
    SE: 'Svenska',
    FI: 'Finsk',
    UK: 'English',
  };

  for (let code in languages) {
    const option = document.createElement('option');
    option.value = code;
    option.textContent = languages[code];
    if (code === currentLanguage) {
      option.selected = true;
    }
    select.appendChild(option);
  }

  select.addEventListener('change', (e) => {
    setUpStory(e.target.value);
  });

  myStoryElement.appendChild(select);
}



/* Opgave 3*/
// din kode her
const userListElement = document.getElementById('userList');
const apiUrl = 'https://jsonplaceholder.typicode.com/users';

// Hent data fra API
fetch(apiUrl)
  .then((response) => response.json())
  .then((data) => {
    buildUsers(data);
  })
  .catch((error) => {
    console.error('Fejl ved hentning af data:', error);
  });

// Funktion til at bygge HTML for alle brugere
function buildUsers(myUserData) {
  userListElement.innerHTML = ''; // ryd tidligere indhold

  myUserData.map((myUser) => {
    let myUserHTML = `
      <h2>${myUser.name}</h2>
      <p>
        Adresse: ${myUser.address.street} ${myUser.address.suite}<br>
        post nummer: ${myUser.address.zipcode}<br>
        by: ${myUser.address.city}
      </p>
    `;
    userListElement.innerHTML += myUserHTML;
  });
}

/* Opgave 4*/
// din kode her

const dogContainer = document.getElementById('dogContainer'); // husk at have et <div id="dogContainer"></div> i din HTML
const apiiUrl = 'https://dog.ceo/api/breeds/image/random';

// Hent et tilfældigt hundebillede
fetch(apiiUrl)
  .then((response) => response.json())
  .then((data) => {
    showDog(data.message);
  })
  .catch((error) => {
    console.error('Fejl ved hentning af hundebillede:', error);
  });

function showDog(imageUrl) {
  dogContainer.innerHTML = ''; // ryd tidligere indhold

  const img = document.createElement('img');
  img.src = imageUrl;
  img.alt = 'Et tilfældigt hundebillede';
  img.style.maxWidth = '400px';
  img.style.borderRadius = '10px';
  img.style.boxShadow = '0 2px 6px rgba(0,0,0,0.3)';

  dogContainer.appendChild(img);
}

