const express = require('express');
const multer = require('multer');
const { exec } = require('child_process');
const app = express();
const upload = multer({ dest: 'uploads/' });
app.post('/loudnorm', upload.single('file'), (req, res) => {
  const input = req.file.path;
  const output = input + '_master.wav';
  exec('ffmpeg -y -i ' + input + ' -af "loudnorm=I=-14:TP=-1.5:LRA=7" -ar 48000 ' + output, (err) => {
    if (err) return res.status(500).send(err.message);
    res.download(output);
  });
});
app.listen(10000);
