const express = require('express')
const app = express()
const port = 8080
const host = '0.0.0.0';

app.get('/', (req, res) => {
    const frank_sinatra_songs = [
        'New York, New York',
        'Love Locked Out',
        'Love Looks So Well On You',
        'Love Me',
        'Memories Are Made of This',
        'Michael and Peter',
        'Mister Booze',
        'Mistletoe and Holly',
        'Name It and It\'s Yours',
        'Nature Boy',
        'Nobody Wins',
        'Not So Long Ago',
        'Now Is the Hour',
        'Oh Marie',
        'Oh! What It Seemed to Be',
        'One Note Samba',
        'Only Forever',
        'Our Town',
        'Peachtree Street',
        'Please Be Kind',
        'P.S. I Love You',
        'The Right Girl for Me',
        'Ring-a-Ding-Ding!',
    ]
    var songIndex = parseInt(Math.random() * (frank_sinatra_songs.length - 1))
    res.send(frank_sinatra_songs[songIndex])
})

app.get('/birth_date', (req, res) => {
    res.send('December 12, 1915');
})
app.get('/birth_city', (req, res) => {
    res.send('Hoboken, New Jersey');
})
app.get('/wives', (req, res) => {
    res.send('Nancy Barbato, Ava Gardner, Mia Farrow, Barbara Marx');
})
app.get('/picture', (req, res) => {
    res.redirect('https://en.wikipedia.org/wiki/Frank_Sinatra#/media/File:Frank_Sinatra2,_Pal_Joey.jpg');
})
app.get('/public', (req, res) => {
    res.send("Everybody can see this page");
})

const HttpBasicAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        res.set('WWW-Authenticate', 'Basic realm="Restricted Area"');
        return res.status(401).send('Not authorized');
    }

    const [authType, credentials] = authHeader.split(' ');

    if (authType !== 'Basic' || !credentials) {
        return res.status(400).send('Invalid Authorization header format.');
    }

    const decodedCredentials = Buffer.from(credentials, 'base64').toString();
    const [username, password] = decodedCredentials.split(':');

    if (username === 'admin' && password === 'admin') {
        next();
    } else {
        res.set('WWW-Authenticate', 'Basic realm="Restricted Area"');
        return res.status(401).send('Invalid credentials.');
    }
};

app.get('/protected', HttpBasicAuth,  (req, res) => {
    
    res.send("Welcome, authenticated client");
    
})

app.listen(port, host, () => {
    console.log(`Example app listening on port ${port}`)
})
