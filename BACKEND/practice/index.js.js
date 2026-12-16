//use the get method to fetch the data from the json file and send it to the browser
//to displpay the data in the browser
//require express module

const express = require('fs');
const student = require('./Student.json');
const app =  express();

app.get('/', (req, res) => {
	res.json = ({
        Message:"student data",
        data:student,
    });
});


app.listen(3000, () => {
	console.log('Server running on port 3000');
});