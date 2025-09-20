import  express  from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import productRoutes from './Routes/ProductRoutes/productRoutes.js'
import loginRoutes from './Routes/LoginRoutes/loginRoutes.js'
import registerRoutes from './Routes/RegisterRoute/registerRoutes.js'
import userdetailsRoutes from './Routes/UserDetailsRoutes/userdetailsRoutes.js'
import checkoutRoutes from './Routes/Payment/checkoutRoute.js'
import historyofbillsRoutes from './Routes/History/historybillsRoutes.js'
import Troutes from './Routes/Transaction/Troutes.js'
const app = express()
const port = 8800

app.use(express.json())
app.use(cors())
app.use(bodyParser.json())

app.use('/products',productRoutes)
app.use('/',loginRoutes)
app.use('/Register',registerRoutes)
app.use('/UserDetails',userdetailsRoutes)
app.use('/checkout',checkoutRoutes)
app.use('/billhistory',historyofbillsRoutes)
app.use('/transaction',Troutes)





app.listen(port,()=> console.log(`Listening on port ${port}`))