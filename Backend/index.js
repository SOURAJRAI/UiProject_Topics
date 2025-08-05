const dotenv=require('dotenv');
const app=require('./app')
const ConnectDB=require('./Db/db')

dotenv.config();



ConnectDB();

app.listen(process.env.PORT,()=>{
    console.log(`Port listening on ${process.env.PORT}`)
})

