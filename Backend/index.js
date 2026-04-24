import express from 'express';

const app = express();

// app.get('/', (req, res) => {
// res.send('Hello, World! This is the backend server .');
// });ls

// get a list of 5 jokes
app.get('/jokes', (req, res) => {

const jokes = [
    {  
        id: 1,
    title:"Why don't scientists trust atoms? Because they make up everything!",
    content:"this is a joke"
    },
    {
        id: 2,
    title:"Why did the bicycle fall over? Because it was two-tired!",
    content:"this is a joke"
    },
    {
        id: 3,
    title:"What do you call a fake noodle? An impasta!",
    content:"this is a joke"
    },
    {
        id: 4,
    title:"Why did the scarecrow win an award? Because he was outstanding in his field!",   
    content:"this is a joke"
    },
    {
        id: 5,
    title:"What do you call a bear with no teeth? A gummy bear!",
    content:"this is a joke"
    }

];
res.send(jokes);
}
);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
console.log(`Server at http://localhost:${PORT}`);
}   
);