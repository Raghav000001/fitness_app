import { app } from "./app.js";
import { connectDB } from "./db/connect.js";


connectDB()
.then(()=> {
     app.listen(process.env.PORT || 9000,()=> {
     console.log(`APP IS RUNNING ON PORT:${process.env.PORT}`);   
})
})
.catch((error)=> {
     console.log(error.message,"ERROR CONNECTING DB");
});
