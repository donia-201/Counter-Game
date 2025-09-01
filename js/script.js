    let counter= document.getElementById("timeText");
    let start= document.getElementById("startBtn");
    let reset= document.getElementById("resetBtn");
    let pause= document.getElementById("pauseBtn");
    let timer= document.getElementById("timerBtn");
    let container = document.getElementById("message");
            container.style.display =  "none" ;
    let interval= null;
// function for counter
function count(){
            let timeString= counter.innerHTML;
    let parts= timeString.split(":");
    let Minuts=parseInt(parts[0]); 
    let seconds= parseInt(parts[1]);
seconds++;
if(seconds>=60){
    seconds=0;
    Minuts++;
}
var formated=String(Minuts).padStart(2,"0")+ ":" + String(seconds).padStart(2,"0") ;
counter.innerHTML=formated;
return { Minuts,seconds};

};
// start button 
start.onclick= function(event){
    event.preventDefault();
        interval= setInterval(count, 100);
};
//reset button 
reset.onclick=function(event){
    event.preventDefault();
    clearInterval(interval);
    interval= null;
    counter.innerHTML="00:00";
};
// pause button
pause.onclick=function(event){
    event.preventDefault();
    clearInterval(interval);
        let index= Math.floor(Math.random()* quateArray.length);
            let randomQuote= quateArray[index];
            let{Minuts, seconds}= count();
            if( Minuts===0 && seconds === 10){
            container.style.display =  "block" ;
            container.textContent=randomQuote;
            setTimeout(()=>{
                container.style.display =  "none" ;
            } ,6000);
        }

};
//timer button
timer.onclick= function(event){
    event.preventDefault();
        clearInterval(interval);
        interval=null;
        interval= setInterval(count, 1000);
};
//--------------Quates-----------------
let quateArray=[" عشر ثواني بالظبط؟ دة انت اسرع من الانترنت في مصر ", " لو كان في ميدالية كنت أخدتها دلوقتي", "  أنت رسميا بطل الكاونتر" , "  السرعة دي تخوف حد يكلم مارفيل", "  كدة هنحتاج نعملك تمثال" , " الكاونتر بيقولك شكرا على المغامرة" ,"دي مش لعبة دي ملحمة بطولية" ,"أدائك النهاردة يستحق تصفيق" , " كل ثانية بتعدي بتثبت إنك بطل " , "التركيز دة مش طبيعي استمر" , "دي مش مجرد لعبة دي تدريب على العزيمة" , "كل ثانية هي فرصة جديدة" , "ركز على اللحظة مش على النتيجة"]
