import express from 'express'

const app = express()
app.use(express.json())

const users = []

/*Cria o usuário */
app.post('/users', (req, res) => {
    
    users.push(req.body)

    /*Responde com status de sucesso e o usuário criado */
    res.status(201).json(req.body)
})

app.get('/users' , (req, res) => {
    res.status(200).json(users)
})

app.listen(3000)