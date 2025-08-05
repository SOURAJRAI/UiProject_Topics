const dataModal=require('../Models/dataSchema')

const getData=async(req,res)=>{
        await dataModal
                .find()
                .then(( data)=>{
                    if(data.length===0)
                    {
                        return res.json({
                            message:"No data Found",
                            data:[]
                        })
                        console.log("not found")
                    }
                // console.log("data",data);
                return  res.json({
                            data:data
                        })
                }
                )
                .catch((err)=>res.json(err))
}

const addData=async(req,res)=>{
        const data=req.body;

        const datas=new dataModal(data)
        
        await datas
                .save()
                .then((data)=>res.json({data,message:"data Savedsuccessfully"}))
                .catch((err)=>res.json(err))

}

const updateData=async(req,res)=>{
    try{
        const id=req.params.id;
        const updatedData=req.body;

        const updatedTopic=await dataModal.findByIdAndUpdate(
            id,
            updatedData,
            {new:true}
        );
        if(!updatedTopic){
            return res.status(404).json({
                message:"topic not found"
            });
        }

        return res.json({
            data:updatedTopic,
            message:"topic updated successfully"
        });

    }catch(err){
        console.error("error updating topic",err)
        res.json(err);
    }
}

const deleteData=async(req,res)=>{
          const data = req.params.id;
  console.log(data);
  await dataModal
    .findByIdAndDelete(data)
    .then(() => res.send({ message: "topic Deleted Successfully" }))
    .catch((err) => {
      res.send(err);
      console.log("error in api");
    });
}



module.exports={
    getData,
    addData,
    updateData,
    deleteData
}