# Slutreflektion - Snake (Lektion 3)

**Datum:** ************\_\_\_************  
**Total tid:** **\_\_\_** timmar (ca 4-5 timmar)   (7 tmmar)
**Checkpoints slutförda:** ☐ 1 ☐ 2 ☐ 3 ☐ 4 ☐ 5 ☐ 6 alla

---

## 🎯 Vad har du lärt dig?

### **Om array-manipulation (unshift/pop):**
Lärt mig om hur unshift och pop kan fungera fgör att flytta något (en orm denan gång) frammåt. Det gjorde det lätt att lägga till ett nytt huvud och ta bort svansen.
```
_______________________________________________________________

_______________________________________________________________
```

### **Om game loops och setTimeout:**

Jag har lärt mig hur setTimeout fungerar inom detta spåel, med att upprepa automatiskt inom tidsintervaller. har också lärt mig hur man stoppar en sån med clearTimout! 
```
_______________________________________________________________

_______________________________________________________________
```

### **Om kollisionsdetektering:**

har lärt mig att kolla om ormen krockar in i en vägg eller i ett äpple genom att jämföra deras kordinater. jag förstod hur vitkigt det är att kolla kollisionen innan  ormen flyttas

```
_______________________________________________________________

_______________________________________________________________
```

---

## 🐍 Från Hoover till Snake

### **Vad är skillnaden mellan Hoover och Snake?**
Hoover vbar betyldigt lättare, mekanism. 
hoover kunde man röra sig på bana utan att växa eller att krocka, medan då snake har båda dem featuresarna. snake är lite mer ingående och krävs mer att koda...
```
_______________________________________________________________

_______________________________________________________________
```

### **Vilka nya koncept behövde du lära dig för Snake?**

```
Jag behövde förstå hur man lägger till pilltangenterna, hur man anterar kollision, hur man gör ormen längre, setTimeout
_______________________________________________________________

_______________________________________________________________
```

---

## ✅ Vad känner du dig trygg i nu?

Kryssa för vad du känner dig bekväm med:

**Array-manipulation:**
 
 (80% kanske på alla)

- [ x] `unshift()` - lägga till först i array
- [ x] `pop()` - ta bort sist i array
- [ x] `push()` - lägga till sist i array
- [ x] `shift()` - ta bort först i array
- [ x] Förstår varför unshift/pop används för Snake-rörelse

**Game Loop:**

- [ x] Kan skapa en game loop med `setTimeout`
- [ x] Förstår skillnaden mellan `setTimeout` och `setInterval`
- [x ] Kan stoppa en loop med villkor (`isGameOver`)
- [x ] Vet hur man justerar spelhastighet

**Kollisionsdetektering:**

- [ x] Kan kolla väggkollision (x/y utanför grid)
- [ x] Kan kolla om två positioner är samma (äpple-kollision)
- [ ] Kan kolla om ormen bits sig själv (loop genom array)

**Event Handling:**

- [ x] Lyssnar på `keydown`-event
- [ x] Kan mappa piltangenter till riktningar
- [ x] Förhindrar ogiltiga riktningsändringar (180° svängar)

**DOM & Rendering:**

- [ ] Kan skapa element dynamiskt med JavaScript
- [ x] Använder CSS Grid för spelplan
- [ x] Positionerar element med absolut positionering
- [ x] Uppdaterar UI baserat på state

**Beskriv det du känner dig MEST trygg i:**


känner mig nog mest trygg med kolllisionendetekteringen, då logiken var ganska uppenbar. Man kollar bara om ormens huvud (x,y) är på samm apalts som något annat x och y. 

```
_______________________________________________________________

_______________________________________________________________
```

---

## 📊 Checkpoint-för-Checkpoint Utvärdering

Rangordna checkpoints (1-6, där 1 = mest värdefull):

- [ 2] Checkpoint 1: Game Loop - **\_\_\_**
- [ 4] Checkpoint 2: Rörelse - **\_\_\_**
- [ 3] Checkpoint 3: Styrning - **\_\_\_**
- [ 6] Checkpoint 4: Äpplen - **\_\_\_**
- [ 1] Checkpoint 5: Visualisering - **\_\_\_**
- [ 5] Checkpoint 6: Game Over - **\_\_\_**

**Vilken checkpoint var roligast att bygga? Varför?**

```
den roligaste var nog styrningen, då det var då man kunde se att något hände och enkelt att göra det med piltangetneran. även om det bara öhände i konsolen så var det kul att se något hände. 
_______________________________________________________________

_______________________________________________________________
```

**Vilken checkpoint var svårast? Varför?**
Den svåraste var nog Checkpoint 5 för att det var mycket att få fram på skärmen på rätt sätt. Det några  gånger jag behövde fråga om hjälp för att förstå vad som hände i koden och varför vissa saker inte syntes.
```
_______________________________________________________________

_______________________________________________________________
```

---

## 🎯 Aha-moment

**De 3 viktigaste insikterna från övningen:**

### **1. Största insikten om array-manipulation:**

```
ur man kan få ormen att röra sig genom att lägga till ett nytt huvud med unshift och ta bort svansen med pop.
__________________________________________________U_____________

_______________________________________________________________
```

### **2. Viktigaste upptäckten om game loops:**

```
_________________________________________________________loopen styr hela spelet och gör att allt upprepas automatiskt. Genom setTimeout() kan man bestämma hur snabbt spelet går______

_______________________________________________________________
```

### **3. En sak jag kommer fortsätta använda:**

fortsätta använda setTimeout och loopar för att skapa rörelse i andra spel 
```
_______________________________________________________________

_______________________________________________________________
```

---

## 🐛 Svåraste Buggen

**Beskriv den svåraste buggen du stötte på:**

```
Den största buggen var att ui inte visade ibland, ormen eller äpplena kunde spawna utanför grider på grund av fel range, spelet fortsatte ticka i konsolentrots jag ahde krockat i väggen, så bde var mycket med render.
_______________________________________________________________

_______________________________________________________________

_______________________________________________________________
```

**Hur löste du den?**

```ja rättade spawn-logiken så x och y blir 0–19, flyttade väggkollisionskontrollen före själva flytten och satte game.isGameOver = true.  
Sedan gick jag igenom varje felmeddelande i konsolen en i taget.  la till lite extra console.log för att följa variabler och testade efter varje ändring.
_______________________________________________________________

_______________________________________________________________

_______________________________________________________________
```

---

## � Från Snake till Andra Spel

**Snake hade:**

- Array-manipulation (unshift/pop)
- Game loop med setTimeout
- Kollisionsdetektering (vägg, äpple, själv)
- Dynamisk tillväxt (ormen växer)
- Score-system

**Vilket annat spel skulle du kunna bygga med samma koncept?**

**Exempel:**

- Pac-Man: ☐
- Tetris: ☐
- Breakout: ☐
- Eget spel: ☐

**Beskriv kort hur:**

``` 
många spel har samma koncept i sturktor som snake, med rörelse kollisioner och poängräkning. och att samla saker i ett rutnät för att få pöngg.  använda samma game loop för att uppdatera positioner
_______________________________________________________________

_______________________________________________________________

_______________________________________________________________
```

---

## � Självkänsla-skala

**FÖRE övningen:**  
_"Jag kan manipulera arrays med unshift/pop"_  
1 - 2 - 3 - 4 - 5 - 6 - 7 - 8 - 9 - 10
0
**EFTER övningen:**  
_"Jag kan manipulera arrays med unshift/pop"_  
1 - 2 - 3 - 4 - 5 - 6 - 7 - 8 - 9 - 10
7
**FÖRE övningen:**  
_"Jag kan bygga ett komplext spel från scratch"_  
1 - 2 - 3 - 4 - 5 - 6 - 7 - 8 - 9 - 10
2
**EFTER övningen:**  
_"Jag kan bygga ett komplext spel från scratch"_  
1 - 2 - 3 - 4 - 5 - 6 - 7 - 8 - 9 - 10
6
**FÖRE övningen:**  
_"Jag förstår hur game loops fungerar"_  
1 - 2 - 3 - 4 - 5 - 6 - 7 - 8 - 9 - 10
3
**EFTER övningen:**  
_"Jag förstår hur game loops fungerar"_  
1 - 2 - 3 - 4 - 5 - 6 - 7 - 8 - 9 - 10
8
**Vad förändrade din självkänsla mest?**


Det som förändrade min självkänsla mest var när jag fick ormen att bli längre efter att den ätit ett äpple. hade också lite problem med att göra det, så fick fråga om förklaringar osv
poch när all kod islutet fungerade då jag har faktiskt byggt eett spel.
```
_______________________________________________________________

_______________________________________________________________
```

---

## �📈 Hur Jobbade Du?

### **MVP-först?**

- [ x] Ja, följde checkpoints i ordning
- [ ] Nej, hoppade runt mellan funktioner
- [ ] Delvis - började enkelt men testade också saker i förväg

### **Debugging-strategi?**

- [x ] console.log ofta
- [ x] Läste felmeddelanden noga
- [ x] Testade små ändringar i taget
- [ ] Ritade på papper först
- [ ] Frågade klasskamrater

### **Började du med 1 segment som rekommenderat?**

- [ ] Ja - det hjälpte mycket!
- [ ] Nej - började direkt med 3+ segment
- [ x] Testade båda för att förstå skillnaden

---

## Bonusfunktioner (Om Du Hann)

Vilka implementerade du?

- [ ] Självkollision
- [ ] Hastighetsökning per äpple
- [ ] Highscore (localStorage)
- [ ] Pause-funktion
- [ ] Bättre styling/animationer
- [ ] Annan: ********\_\_\_********
hann inte..
---

## ✅ Slutsats

**I en mening - vad är den viktigaste lärdomen från Snake?**

```

jag tar med mig att förstå hur all logik hänger ihop från arrayer, till game loopar och hur spelets ritar upp på skärmen.
_______________________________________________________________

_______________________________________________________________
```

---

**Färdigställd:** ************\_\_\_************

**Grattis! Du kan nu bygga avancerade spel med JavaScript! 🐍🎮**