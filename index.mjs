import express from 'express';
import fetch from 'node-fetch'; 
const solarSystem = (await import('npm-solarsystem')).default;

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

//root route
app.get('/',async (req, res) => {
   let url = "https://pixabay.com/api/?key=5589438-47a0bca778bf23fc2e8c5bf3e&per_page=50&orientation=horizontal&q=solar%20system";
   let response= await fetch(url);
   let data = await response.json();
   console.log(data);
   let randomImage = data.hits[Math.floor(Math.random() * 49) + 1].webformatURL;
   res.render('home.ejs',{randomImage})
});


 app.get('/planet', (req, res) => {
    let planet_name = req.query.planetName;
    let planetInfo = solarSystem[`get${planet_name}`]?.() || {};

    let local= `/img/${planet_name.toLowerCase()}.jpg`;
    if(planet_name == 'Mars' || planet_name== 'Jupiter'){
      planetInfo.image = local; 
    } else if (!planetInfo.image){
      planetInfo.image=local;
      }
    //console.log(planetInfo);
    res.render('planetInfo.ejs', {planetInfo, planet_name});
 });


app.get('/object', (req, res) => {
   let object_name = req.query.objectName;
   let data = solarSystem[`get${object_name}`]();
   let objectInfo ={...data,name:object_name};
   res.render('objectinfo.ejs', {objectInfo});
});



app.listen(3000, () => {
   console.log('server started');
});
