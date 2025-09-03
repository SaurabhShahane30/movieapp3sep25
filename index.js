const express =require("express");
const cors =require("cors");
const {MongoClient,ObjectId}=require("mongodb");

const app =express();
app.use(cors());
app.use(express.json());

app.post("/sm",(req,res)=>{
	const url="mongodb+srv://saur30805_db_user:CbVDkjRj9JD4ssgl@movieapp3sept.tb9ls5j.mongodb.net/?retryWrites=true&w=majority&appName=movieapp3sept";
	const con=new MongoClient(url);
	const db=con.db("movies_db_3rdSep25");
	const coll=db.collection("movies");
	const doc={"name":req.body.name,"year":req.body.year,"watched":false};
	coll.insertOne(doc)
	.then(result=>res.send(result))
	.catch(error=>res.send(error));

});

app.get("/gm",(req,res)=>{
	const url="mongodb+srv://saur30805_db_user:CbVDkjRj9JD4ssgl@movieapp3sept.tb9ls5j.mongodb.net/?retryWrites=true&w=majority&appName=movieapp3sept";
	const con=new MongoClient(url);
	const db=con.db("movies_db_3rdSep25");
	const coll=db.collection("movies");
	coll.find().toArray()
	.then(result=>res.send(result))
	.catch(error=>res.send(error));


});

app.put("/um",(req,res)=>{
	const url="mongodb+srv://saur30805_db_user:CbVDkjRj9JD4ssgl@movieapp3sept.tb9ls5j.mongodb.net/?retryWrites=true&w=majority&appName=movieapp3sept";
	const con=new MongoClient(url);
	const db=con.db("movies_db_3rdSep25");
	const coll=db.collection("movies");
	const filter ={"_id":new ObjectId(req.body.id)};
	coll.updateOne(filter,{$set:{"watched":true}})
	.then(result=>res.send(result))
	.catch(error=>res.send(error));

});

app.delete("/dm",(req,res)=>{
	const url="mongodb+srv://saur30805_db_user:CbVDkjRj9JD4ssgl@movieapp3sept.tb9ls5j.mongodb.net/?retryWrites=true&w=majority&appName=movieapp3sept";
	const con=new MongoClient(url);
	const db=con.db("movies_db_3rdSep25");
	const coll=db.collection("movies");
	const filter ={"_id":new ObjectId(req.body.id)};
	coll.deleteOne(filter)
	.then(result=>res.send(result))
	.catch(error=>res.send(error));

});


app.listen(9000,()=>{console.log("ready @ 9000");});