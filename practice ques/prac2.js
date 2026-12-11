let score = prompt("Enter your scorea: ");
switch(score / 10){
    case 10:
    case 9:
        alert("A+");
        break;
    case 8:
        alert("A");
        break;
    case 7:
        alert("B");
        break;
    case 6:
        alert("C");
        break;
    case 5:
        alert("D");
    default:
        alert("F");
}