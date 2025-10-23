import express from 'express';
import fetch from 'node-fetch';

const solarSystem = (await import('npm-solarsystem')).default


const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

//root route
app.get('/', async (req, res) => {
   let riResponse = await fetch("https://pixabay.com/api/?key=20426927-497d14db9c234faf7d0df8317&per_page=50&orientation=horizontal&q=solar%20system")
   let riData = await riResponse.json();

   let randomChoice = Math.floor(Math.random() * riData.hits.length);
   console.log(randomChoice)
   let randomImageURL = riData.hits[randomChoice].largeImageURL;

   console.log(riData.hits[randomChoice]);

   res.render('home.ejs', {randomImageURL});
});

//planet route
app.get('/planet', (req, res) => {
   let planet_name = req.query.planetName;

   let planetInfo = solarSystem[`get${planet_name}`]();
   console.log(planetInfo);
   res.render('planetInfo.ejs', { planetInfo, planet_name })
});

app.get('/notPlanet', (req, res) => {
   let not_planet_name = req.query.notPlanetName;

   let planetInfo = solarSystem[`get${not_planet_name}`]();
   console.log(planetInfo);
   res.render('notPlanetInfo.ejs', {planetInfo, not_planet_name});
});

app.get('/NASAPod', async (req, res) => {
   let nasaPodResponse = await fetch("https://api.nasa.gov/planetary/apod?api_key=GvqWZVULS9DhA4hLGlSswc9JTdpQzYkZyh0YcUzs&date=2025-10-20");
   let nasaPodData = await nasaPodResponse.json();

   console.log(nasaPodData);
   
   res.render('wip.ejs')
})


//mercury route
// app.get('/mercury', (req, res) => {
//     let planetInfo = solarSystem.getMercury();
//     console.log(planetInfo)
//    res.render('mercury.ejs', {planetInfo})
// });

app.listen(3000, () => {
   console.log('server started');
});