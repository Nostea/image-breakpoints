# TODOs

1. Parser für Werte wie 100% und 300px schreiben `parseWidth()`
2.

## Antworten auf die Fragen aus dem Doc

Frage: Warum passt Rekursion natürlich zu diesem Problem? Wie sähe die iterative Alternative aus?

Der Dom ist ein N-ary Tree. Mit der Rekursion lässt sich der Baum mit wenigen Zeilen Code traversieren.
Alternativ müsste man für jeden Ast eine For Loop schreiben, was sehr viel Schreibarbeit wäre und nicht für x-beliebige bereitgestellte JSONs funktionieren würde
