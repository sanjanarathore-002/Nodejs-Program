const fs=require('fs');
const path=require('path');
const dirpath=path.join(__dirname,'files')


// for( i=0; i<5; i++){
//     fs.writeFileSync(dirpath+`/apple${i}.txt`,'A simple taxt file');
// }


fs.readdir(dirpath,(err,files)=>{
    //console.warn(files)

    files.forEach((item)=>{
        console.log('file name is:',item)
    })
})