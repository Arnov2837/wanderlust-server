const express = require('express');
const dootenv = require('dotenv');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
dootenv.config()
const app = express()
const PORT = process.env.PORT
const uri =process.env.MONGODB_URI;

app.use(cors());
app.use(express.json());


app.get('/',(req, res) =>{
  res.send("ami parci")
})

// Create a MongoClient
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    
    await client.connect();

    const db = client.db("wanderlust")
    const destinationCollection = db.collection("destinations")




                // ata data nea asci from theke
    app.post('/destination',async(req, res) =>{
      const destinationData = req.body
      
      
      const result =await destinationCollection.insertOne(destinationData)
       res.json(result)

    })
     
            // ata destination page ar api 
    app.get("/destination",async(req, res) =>{
       const result = await destinationCollection.find().toArray();
         res.json(result);
    });


        //  ata destination page ar detaile page ar


      app.get("/destination/:id",async(req, res)=>{
        const {id} = req.params

        const result = await destinationCollection.findOne({_id: new ObjectId(id)})

        res.json(result)
      });

      // destination page a eidet kortbe

       app.patch("/destination/:id",async(req, res)=>{
         const {id} = req.params
         const updateData = req.body

         console.log("ki hoice",updateData);
         

         const result = await destinationCollection.updateOne(
          {_id: new ObjectId(id)},
          {$set: updateData},
         )
         res.json(result)

       });

      //  destinition delet korbo

      app.delete("/destination/:id",async(req,res)=>{
              const {id} = req.params
        const result = await destinationCollection.deleteOne(
          {_id: new ObjectId(id)})
        
        res.json(result)
      });
    
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.listen(PORT,()=>{
  console.log(`tumi pass ${PORT}`)
  
})



