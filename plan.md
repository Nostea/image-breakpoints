# TODOs

1. Parser für Werte wie 100% und 300px schreiben `parseWidth()`
2. Klasse für container anlegen und getter schreiben
3. übersetzen der JSON objekte in Objekte der klasse Container mit rekursion
4. vereinfachte berechnung der breite ohne die verschiedenen breakpoints
5. breakpoints mit einkalkulieren
6. verschiedene test JSONs ausprobieren

## Antworten auf die Fragen aus dem Doc

Frage: Warum passt Rekursion natürlich zu diesem Problem? Wie sähe die iterative Alternative aus?

Die mitgelieferte JSON (DOM) ist ein N-ary Tree, also eine geschachtelte (nested) Hierarchische Datenstruktur und es ist vornerein unklar wieviele Nodes es darin gibt. Ein Parent kann viele Children haben und ist nicht immer linear. Es gibt viele kleine und identische Subaufgaben, welche durch die Rekursive Methode auf die Nodes ausgeführt werden kann. Es ist also egal wie tief die Datenstruktur ist. Mit der Rekursion lässt sich der Baum mit wenigen Zeilen Code traversieren. Bei Rekursion wird die Teillösung auf den Methedoenaufruf Stack gelegt

Bei sehr tiefen JSONs droht ein Stack Overflow, weil ein Stack nur eine begrenzte Größe hat und die vielen Methodenaufrufe zu viel werden könnten.

- self similar: ein Teil der Struktur ist nach denselben regeln aufgebaut wie das ganze. In diesem Fall Parent und Child mit denselben attributen (bzw die images mit weniger). Wenn jede Node gleich aussieht kann die rekursive funktion sie verarbeiten

<https://www.refactoring.com/catalog/replaceRecursionWithIteration.html>

Alternativ müsste man mit while loops durch den baum gehen und den Zustand richtig tracken, was mit mehr aufwand und fehleranfälligkeit verbunden ist. Man muss noch mit Stack oder Queue arbeiten Diese Lösung ist eventuell performanter, weil weniger ressourcen verbraucht werden.

<https://youtu.be/PmAI76OGE_E?si=BYkaYTrYctPRzTsy&t=215>

- call stack (quasi speicher für die aufgerufene funktion) <https://cs50.harvard.edu/x/shorts/call_stacks/>
  interne Datenstruktur, verfolgt gerade aktive funktionsaufrufe. Funktionsaufruf ist ein frame auf dem stack (mit lokalen variablen von der stelle, zu der nach beendigung zurückgesprungen werden soll)
- stack(datenstruktur): _LIFO_ (last in, first out)
- queue: _FIFO_ (first in, first out)

_Gib statt der exakten Breite die nächstgrößere Größe aus einer festen Liste vorgenerierter Bildgrößen aus_
Frage: Warum würde ein echtes System das so machen?

Das Konzept nennt sich Responsive Images, Der Browser wählt selbst das nächstgrößere Bild aus einer auswahl von vom Server vorgenerierten Bildgrößen aus.

- Speicherplatz sparen (statt für jede dynamsiche breite 381px, 382px, 383px nur ein 480px bild)
- Caching (caching funktioniert nur bei begrenzten mengen an bildern, sonst wäre jede dynamische bildgröße eine anfrage --> caching sinnfrei)
- dynmische generierung zu langsam
