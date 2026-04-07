const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Healthcare System Running 🏥');
});

app.get('/patients', (req, res) => {
  res.send('Patient Records Page');
});

app.get('/appointments', (req, res) => {
  res.send('Appointment Booking Page');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});