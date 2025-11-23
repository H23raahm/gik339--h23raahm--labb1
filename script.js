// Börjar med att skriva ut variablerna innan blocket
console.log("innan blocket:");
console.log("A:", 1);   // fungerar för var A är function/global scoped
// console.log("B:", B); // fungerar inte eftersom B är const i block
// console.log("C:", C); // fungerar inte eftersom C är let i block också 

{
    // Deklaration av variabler i block
    var A = 1;
    const B = 2;
    let C = 3;

    console.log("Inuti blocket:");
    console.log("A:", A); 
    console.log("B:", B); 
    console.log("C:", C); 
}

console.log("Efter blocket:");
console.log("A:", A);     // fungerar – var 
// console.log("B:", B);  // fungerar inte – block scope
// console.log("C:", C);  // fungerar inte – block scope

//Reflektion uppgift 2

// 1. De skiljer sig eftersom Var följer inte block scope regler så den hamnar ändå i samma scope om den ändå har skrivits utanför.
     // Let och Const däremot är block scope och de syns endast inom blocket och fungerar inte som Var. 
     // Båda har samma scopebeteende men const värdet kan inte ändras efter deklarationen till skillnad från let. 

     // 2. Det beror påplaceringen av console.log eftersom det kan påverka vilka variabler som går att nå. Var följer inte blockscope
     //  så den kan loggas före, inuti och efter blocket. Let och Const bara i blocket. Försöker man logga de innan eller efter så får 
     // man ett felmeddelande. 

     // Uppgift 3

     console.log("'7' == 7:", '7' == 7);       
console.log("'7' === 7:", '7' === 7); 

console.log("NaN === NaN:", NaN === NaN); // det blir false eftersom NaN kan aldrig lika med sig själv
console.log("null == undefined:", null == undefined);   // Det blir true eftersom det specielltfall där == säger att två olika typer är lika och detta är en av de. 
console.log("null === undefined:", null === undefined); // Det blir False eftersom typerna skiljer sig. 

let testValue = undefined;
let result = testValue ? "Truthy" : "Falsy";
console.log("Är undefined truthy eller falsy?", result); 

// Reflektion uppgift 3 

// 1. De skiljer sig eftersom "==" tillåter typomvandlingen, till exempel '7' ==3 strängen omvandlas till ett tal och blir true
// däremot === jämför endast typ och värde. 

// 2. Om ett värde står som villkor i en ternary eller i en if sats så blir det antigen truthy eller falsy dvs beräknas som true eller false och i detta fall så är undefined falsy.

// 3. NaN står för Not a Number och det betyder att när ett resultat inte går att omnvandla till ett giltigt tal så får man Nan. 
// Undefined betyder att ett värde inte har något värde. En variabel kan vara deklererad men som inte har fått något värde alls. 
// Null betyder tomt, det finns ingenting.

// Uppgift 4 

let name = "Ray"; 
console.log("Utskrift name utanför funktionen:", name)
const greet = (name) => {
    console.log("Inuti funktionen, parametern name:", name);
    return "Hej " + name;
};
console.log(greet("Ray"));

let greeting = greet("Ray");
console.log(greeting);
console.log("Efter funktionsanropen:", name);  

// Uppgift 4 reflektion

 // 1.  Skillnaden mellan funktionerna är att funktionsdeklaration skapas med ordet 'function' och är det mer traditionellt sättet. Den hoistas, vilket betyder att den kan anropas innan den är definierad i koden.
 // funktionsuttryck den är mer flexibel och kan byta ut funktionen genom att ändra variabeln. Däremot den hoistas inte så man måste anropa den efter att man har skapat den.
 // Arrowfunktion är kortare syntax och är bra att använda vid enklare funktioner som i denna uppgift. Den hoistas inte heller 
// Jag valde arrowfunktionen eftersom det används kortare syntax samt att den är tydlig och bra för sådana liten funktioner som returnerar en sträng. 

// 2. Det man måste tänka på är att funktionsdeklaration går att anropas både före och efter i koden pga hoisting.
// För de andra två funktionerna så kan man inte använda hoisting och man kan bara anropa de efter att variabeln har deklarerats. 

// 3. Det som händer när man ändrar variabeln/parametern är att variabeln 'name' som finns utanför funktionen är helt egen variabeln och parametern 'name' inne i funktionen är också egen och därför gäller bara inne i funktionen. 
// Så om jag nu ändrar variabeln utanför så påverkar det utskrifter endast utanför funktionen. 
// Dessa två 'name' stör inte varandra även om de heter likadant. 

// 4. Paramet är namnet på funktionsdefinitionen och i detta fall är 'name' en parameter. 
// Argument är värdet som man skickar när man anropar funktionen som i detta fall "greet("Ray");". Ray i detta fall är ett argument.
// Varabel är som lagrar ett värde i en kod eller behållare kan man säga. Let name = "Ray"; och här är name en variabel. 

