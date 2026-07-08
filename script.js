const serverIP = "sv4.tgmc.ir:29300";


async function loadServer(){

    try{

        const response = await fetch(
            `https://api.mcsrvstat.us/3/${serverIP}`
        );


        const data = await response.json();


        const status = document.getElementById("serverStatus");
        const players = document.getElementById("players");


        if(data.online){


            status.innerHTML = "🟢 Online";


            players.innerHTML =
            `${data.players.online} / ${data.players.max}`;


        }else{


            status.innerHTML = "🔴 Offline";

            players.innerHTML = "0";


        }


    }

    catch(error){

        document.getElementById("serverStatus").innerHTML =
        "❌ خطا در اتصال";

    }

}



loadServer();


setInterval(loadServer,30000);


const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;


let particles = [];

for(let i=0;i<80;i++){

    particles.push({

        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        size:Math.random()*3+1,
        speedX:(Math.random()-0.5),
        speedY:(Math.random()-0.5)

    });

}



function animateParticles(){

    ctx.clearRect(0,0,canvas.width,canvas.height);


    particles.forEach(p=>{


        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI*2
        );


        ctx.fillStyle="#39ff14";

        ctx.fill();



        p.x += p.speedX;
        p.y += p.speedY;



        if(p.x<0 || p.x>canvas.width)
            p.speedX*=-1;


        if(p.y<0 || p.y>canvas.height)
            p.speedY*=-1;


    });


    requestAnimationFrame(animateParticles);

}


animateParticles();



window.addEventListener("resize",()=>{

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

});