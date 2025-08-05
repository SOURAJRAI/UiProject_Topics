const mongoose=require('mongoose')

const dataScheme=new mongoose.Schema({
    title: String,
    code: String,
    frame:String,
    description:String,
    frameworkReferences:[
        {
            framework:String,
            code:String,
            description:String
        }
    ],
    subtopics:[{
        name:String,
        code:String,
        description:String,
        industry:String,
        stakeholders:[String]
    }]
    
});

const dataModal= mongoose.model("datas",dataScheme)

module.exports=dataModal;