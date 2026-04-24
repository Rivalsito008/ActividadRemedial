import express from 'express'
import customersRouters from './src/routers/customers.js'
import registrercustomersRouters from './src/routers/registrerCustomes.js'
import loginCustomerRouters from './src/routers/loginCustomers.js'
import logoutRouter from './src/routers/logout.js'
import driversRouters from './src/routers/drivers.js'
import registrerdriversRouters from './src/routers/registrerdrivers.js'
import packagesRouters from './src/routers/packages.js'
import vehiclesRouters from './src/routers/vehicules.js'


const app = express()

app.use(cookieParser())

app.use(express.json())

app.use("/api/customers", customersRouters)
app.use("/api/registrercustomers", registrercustomersRouters)
app.use("/api/loginCustomers", loginCustomerRouters)
app.use("/api/logout", logoutRouter)
app.use("/api/dirver", driversRouters)
app.use("/api/registrerDirver", registrerdriversRouters)
app.use("/api/package", packagesRouters)
app.use("/api/vehicules", vehiclesRouters)

export default app;