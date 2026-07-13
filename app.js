let a="yellow";

if(a=="red"){
    console.log("stop")
}
if(a=="yellow"){
    console.log("slow drive")

}
if(a=="green"){
    console.log("you can go")

}

let price=100;
if (price==250){
    console.log("the size is XL");
}else if(price==200){
    console.log("the size is L");

}else if(price==100){
    console.log("the size is m");

}else{
     console.log("the size is s");
}
let color="red";
switch(color){
    case "red":
        console.log("stop");
        break;
    case "yellow":
        console.log("slow drive");
        break;
    case "green":
        console.log("you can go");
        break;
    default:
        console.log("invalid color");
}