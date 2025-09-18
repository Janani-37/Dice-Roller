
function dicesRoller(){
const textBox=document.getElementById("inputBox").value;
const dicsResult=document.getElementById("dicsResult");
const image=document.getElementById("image");
const value=[];
const ima=[];

for(let i=0;i<textBox;i++){
    const values=Math.floor(Math.random() * 6 ) + 1;
    value.push(values);
   ima.push(`<img src="dices_image/${values}.jpg" alt="dice ${values}" width="80">`);

}

dicsResult.textContent=`Dice: ${value.join(', ')}`;
image.innerHTML=ima.join(' ');
}