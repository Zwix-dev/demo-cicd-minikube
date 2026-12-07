 const express = require('express')
const app = express()

 const port = 3000

 app.get('/', (req, res) => {
     res.send('Notre CI/CD avec Minikube fonctionne. Fait sans agent ia sur le pc. Je sais push et la le runner est là')
 })

 app.get('/health', (req, res) => {
     res.status(200).json({status: 'OK'})
 })

 app.listen(port, () => {
     console.log(`Listening on port ${port}`)
 })
