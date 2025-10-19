import dotenv from 'dotenv';
import app from './app.js';
import connectDB from "./db/index.js";
dotenv.config({
  path: './.env',
});

let port = process.env.PORT || 3000; //run PORT or 3000

app.get('/', (req, res) => {
  res.send('Hello Duniya');
});

connectDB()
.then(() =>{
    app.listen(port, () => {
  console.log(`Server is connected to the http://localhost:${port}`);
});
})
.catch((err) =>{
    console.error("MongoDB has not connected" , err);
    process.exit(1);
}) 
