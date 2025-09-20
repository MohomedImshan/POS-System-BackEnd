import mysql from 'mysql'
const db = mysql.createConnection({
    host:'127.0.0.1',
    user:'root',
    password:'',
    database:'inventory_db'
})
db.connect((err)=>{
    if(err){
        console.error("Database connection failed :",+err)
    }else{
        console.log("Connected to database")
    }
})

export default db