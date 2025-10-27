import express from 'express';
import dotenv from 'dotenv';
import { Client } from 'pg';

dotenv.config();

const app = express();
app.use(express.json());

const connection = new Client({
  host: 'localhost',
  user: 'postgres',
  port: 5432,
  password: process.env.PASSWORD,
  database: 'demopost',
});

connection.connect()
  .then(() => console.log('✅ connected'))
  .catch(err => console.error('❌ connection failed:', err.message));

app.get('/', (req, res) => {
  res.send('SERVER IS RUNNING');
});

// 🔹 Alle Daten abrufen
app.get('/fetchData', (req, res) => {
  const fetch_query = 'SELECT * FROM demotable';
  connection.query(fetch_query, (err, result) => {
    if (err) res.status(500).send(err);
    else res.json(result.rows);
  });
});

// 🔹 Einen Datensatz nach ID abrufen
app.get('/fetchbyid/:id', (req, res) => {
  const id = req.params.id;
  const fetch_query = 'SELECT * FROM demotable WHERE id = $1';
  connection.query(fetch_query, [id], (err, result) => {
    if (err) res.status(500).send(err);
    else res.json(result.rows);
  });
});

// 🔹 Datensatz hinzufügen
app.post('/postData', (req, res) => {
  const { id, name } = req.body;
  const insert_query = 'INSERT INTO demotable (id, name) VALUES ($1, $2)';
  connection.query(insert_query, [id, name], (err, result) => {
    if (err) res.status(500).send(err);
    else res.send('✅ DATA INSERTED');
  });
});

// 🔹 Datensatz aktualisieren
app.put('/update/:id', (req, res) => {
  const id = req.params.id;
  const { name } = req.body;
  const update_query = 'UPDATE demotable SET name = $1 WHERE id = $2';
  connection.query(update_query, [name, id], (err, result) => {
    if (err) res.status(500).send(err);
    else res.send('✅ DATA UPDATED');
  });
});

// DELETE
app.delete('/delete/:id', (req, res) => {
  const id = req.params.id;
  const delete_query = 'DELETE FROM demotable WHERE id = $1';

  connection.query(delete_query, [id], (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.send({
        message: '✅ DATA DELETED',
        result: result
});
    }
  });
});


app.listen(3000, () => console.log('🚀 SERVER IS RUNNING on port 3000'));
