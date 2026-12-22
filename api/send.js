export default async function handler(req,res){
if(req.method!=="POST")return res.status(405).json({ok:false});
const{message,category,image}=req.body||{};
if(image){
let fd=new FormData();
fd.append("chat_id",process.env.TELEGRAM_CHAT_ID);
fd.append("caption","💌 New Confession\n🏷 "+(category||"")+"\n\n"+(message||""));
fd.append("photo",new Blob([Buffer.from(image.split(",")[1],"base64")],{type:"image/png"}),"confession.png");
let r=await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendPhoto`,{method:"POST",body:fd});
let d=await r.json();
return res.status(d.ok?200:500).json({ok:d.ok});
}
let r=await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:process.env.TELEGRAM_CHAT_ID,text:"💌 New Confession:\n\n"+message})});
let d=await r.json();
return res.status(d.ok?200:500).json({ok:d.ok});
}
