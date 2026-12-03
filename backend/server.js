const path = require("path");
const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
const cors = require('cors');
const compression = require('compression');
const rateLimit = require('express-rate-limit');

dotenv.config( {path: 'config.env'} );

const dbConnection = require("./config/database");
const ApiError = require("./utility/apiError");
const globalError = require("./midelewares/errorMidleware");
const { webhookCheckout } = require("./services/orderService");


// Routes
const mountRoutes = require('./routes');

const app = express();

app.set('query parser', 'extended');

// Enable other domains to access your application
app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));


// compress all responses
app.use(compression());

// Checkout webhook
app.post(
  '/webhook-checkout',
  express.raw({ type: 'application/json' }),
  webhookCheckout
);

// connection with DB
dbConnection();


app.use((req, res, next) => {
    if (req.method === 'OPTIONS') {
      return res.status(200).end();
    }
    next();
});

// Middelwares
app.use( express.json({  limit: '20kb' }) );
app.use( express.static( path.join(__dirname , 'uploads') ) );

if(process.env.NODE_ENV === 'development'){
    app.use( morgan("dev") );
    console.log( `mode: ${process.env.NODE_ENV}` );   // print requistes and responses on server
}

//rate-limit -> to make limit Number of login to each user
const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 minutes
	limit: 5, // Limit each IP to 5 requests per `window` (here, per 15 minutes).
    message: 'Too many acounts created from this IP, please try again after hour'
})
// Apply the rate limiting middleware to all requests.
app.use('/api/v1/auth', limiter);


// Routes
mountRoutes( app );


// error in url ('/api/v1/categories')
app.use( (req , res , next)=>{
  next( new ApiError(`message: Can't find this route: ${req.originalUrl}` , 404) );
});


// global error handling mideleware (within express)
app.use( globalError );


const PORT = process.env.PORT  || 8000 ;
const server = app.listen(PORT, () => {
    console.log(`App running on port ${PORT}`);
});


// global error handling mideleware (without express -> as error in DB connection)
process.on('unhandledRejection' , (err)=>{
    console.error( `unhandledRejection Error: ${err.name} | ${err.message}` );
    // 1.close server (to excution all processes)
    server.close( ()=>{
        console.error('Shutting down......');

        // 2.close app (stop runnig app)
        process.exit(1);
    })
});