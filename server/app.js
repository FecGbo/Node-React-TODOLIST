const express=require('express')
const db=require('./models')
require('dotenv').config();
const authRoutes=require('./routes/auth.route')
const userRoutes=require('./routes/user.route')

const cors=require('cors')

const app=express();
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth',authRoutes)
app.use('/api',userRoutes)





const port=process.env.PORT;
db.sequelize.authenticate().then(()=>{
    console.log("CONNECTED TO DATABASE");
    app.listen(port,()=>{
        console.log(`SERVER IS RUNNING ON - ${port}`)
    })
})

