import express from 'express';
import pg from 'pg';

const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.json());

let quiz; // Array Of Objects...
let country_capital;
let score = 0;
let result; // Correct/Wrong...

const db = new pg.Client({
    user: 'postgres',
    host: 'localhost',
    password: '1234h',
    database: 'World',
    port: 5432
});

db.connect();

async function getData(){
    const data = await db.query('SELECT * FROM capitals');
    quiz = data.rows.slice(22, 25);
}
getData();

function getQuestion(){
    const index = Math.floor(Math.random() * quiz.length);
    if(quiz[index].capital){
        return quiz[index]; 
    }
    return getQuestion();
}

app.get('/', (req, res)=>{
    const question = getQuestion();
    country_capital = [question.country, question.capital.toLowerCase()];
    res.render("index", {score: score, country: country_capital[0]});
});

app.post('/submit', (req, res)=>{
    const capital = req.body.capital;
    if(capital === '') return res.json({result: 'empty'});
    if(capital == country_capital[1]){
        score++;
        result = true;
        return res.json({result: result});
    }
    else{
        result = false;
        return res.json({result: result});
    }
});

app.listen(3000);