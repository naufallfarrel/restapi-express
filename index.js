const express = require('express');
const mysql = require('mysql2');

const app = express();

app.use(express.json());

// koneksi database
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db_mahasiswa',
    port: 3307
});

// connect database
db.connect((err) => {
    if (err) {
        console.log('Koneksi gagal');
        console.log(err);
    } else {
        console.log('Database terkoneksi');
    }
});

// endpoint GET
app.get('/mahasiswa', (req, res) => {

    console.log('GET dipanggil');

    const sql = 'SELECT * FROM mahasiswa';

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                message: 'Query error'
            });
        }

        res.json(result);

    });

});

// endpoint POST
app.post('/mahasiswa', (req, res) => {

    const nama = req.body.nama;
    const jurusan = req.body.jurusan;

    const sql = 'INSERT INTO mahasiswa (nama, jurusan) VALUES (?, ?)';

    db.query(sql, [nama, jurusan], (err, result) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                message: 'Insert error'
            });
        }

        res.json({
            message: 'Data berhasil ditambahkan'
        });

    });

});

// server
app.listen(5000, () => {
    console.log('Server berjalan di port 5000');
});