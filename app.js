const express = require('express')
const fs = require('node:fs/promises');
const app = express()
const port = 3000
const tareas = [
  {id: 1, titulo:"priemra", status:false}
]


app.get('/tareas', (req, res) => {
  res.send(tareas)
})

//  recibe un JSON con { titulo } y agrega una nueva tarea con id incremental y completado: false
app.post('/tareas', (req, res) => {
  const titulo = req.body;  

  if(titulo === null){
    console.log(tareas.length)

  }else res.status(400)

})

app.put('/tareas/:id', (req, res) => {
  res.send('')
})

app.delete('/tareas/:id', (req, res) => {
  res.send('')
}) 

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

// app.use((req, res, next) => {
//   res.status(404).send('{ error: "Ruta no encontrada" }')
// })
