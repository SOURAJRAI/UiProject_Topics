const dataModal=require('../Models/dataSchema')
const fs=require('fs')
const exceljs=require('exceljs')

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
        console.log("add Data request",req);
        const datas=new dataModal(data)
        
        await datas
                .save()
                .then((data)=>{
                    res.json({data,message:"data Savedsuccessfully"});
                    console.log(res);
            
            })
                .catch((err)=>{
                    console.log(err);
                    res.json(err);

                })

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

const uploadFile=async(req,res)=>{
    try{

        const files=req.files.file;
        // console.log("Files Data",files);
        // console.log("Files Data",req.files);
       
        const validMimeTypes = [
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // .xlsx
        "application/vnd.ms-excel", 
      ];
      if(!files){
        return res.status(400).send({message:"No files Uploaded"})
      }

      if(!validMimeTypes.includes(files.type)){
        fs.unlink(files.path,(err=>{
            if (err) console.log(err);
            
            console.log(`deleted Successfully ${files.name}`)
        }))
        return res.status(400).json({message:`Invalid File format ${files.type} only Excel allowed`});

      }
      const workbook=new exceljs.Workbook();
      await workbook.xlsx.readFile(files.path);

      const TopicSheet=workbook.getWorksheet(1);
      const frameWorkRef=workbook.getWorksheet(2);
      const subtopicsWorksheet=workbook.getWorksheet(3);

      const topicData=new Map();

      TopicSheet.eachRow((row,rowIndex) => {
        if(rowIndex===1) return;

        const [title,code,frame,description]=row.values.slice(1);
         topicData.set(code,{
            code,
            title,
            description,
            frame,
            
            frameworkReferences:[],
            subtopics:[],
         })
        
      });

      frameWorkRef.eachRow((row,rowIndex)=>{
        if(rowIndex===1) return;

        const [topicCode,framework,code,description]=row.values.slice(1);

        const topic=topicData.get(topicCode);
        if(topic)
        {
            topic.frameworkReferences.push({framework,code,description});
        }

      })
          
      subtopicsWorksheet.eachRow((row,rowIndex)=>{
        if(rowIndex===1) return;

        const [topicCode,name,code,description]=row.values.slice(1);

        const topic=topicData.get(topicCode);
        if(topic)
        {
            topic.subtopics.push({name,code,description,industry: "Air Freight & Logistics",stakeholders:[]});
        }

      })

        const topicsdata=Array.from(topicData.values())
      console.log("topic data",topicData);
      console.log("framework data",topicsdata[0].frameworkReferences);
      console.log("Subtopic data",topicsdata[0].subtopics);

        
        const topicDataArray=Array.from(topicData.values())
        console.log('topic data after ',topicDataArray);
        
        const data=await dataModal.find();
        console.log(data);

        if(data){
            await dataModal.deleteMany();
        }

        await dataModal.insertMany(topicDataArray)

   
      fs.unlink(files.path,(err=>{
          if(err) console.log(err);
          
          
          console.log(`File Deleted Successfully ${files.name}`)
        }))
      




       return  res.json({data:files});
    }catch(err){
        console.log(err);
    }
}


module.exports={
    getData,
    addData,
    updateData,
    deleteData,
    uploadFile
}