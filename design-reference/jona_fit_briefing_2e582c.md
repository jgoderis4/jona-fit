# Jona Fit

## Doel

Een persoonlijke, installeerbare webapp (PWA) voor iPhone om gewicht, stappen, dagelijkse training en progressiefoto’s bij te houden. De gebruiker wil afvallen, sterkere en zichtbaardere buikspieren ontwikkelen en spierkracht opbouwen.

## Persoonlijk profiel

- Leeftijd bij de briefing: 37 jaar
- Lengte: 187 cm
- Startgewicht: 95 kg
- Streefbereik: 85–90 kg
- Conditie: gemiddeld
- Geen aangegeven blessures of lichamelijke beperkingen
- Ervaring met kettlebelltraining: regelmatig getraind

## Materiaal en trainingsfocus

- Mat en lichaamsgewicht voor buikspieren en calisthenics.
- Eén kettlebell van 12 kg voor het bovenlichaam, vooral rug en borst.
- Eén dumbbell van 8 kg als aanvulling voor armen en andere oefeningen.
- De voorkeur gaat uit naar buikspieren met lichaamsgewicht en bovenlichaam met de kettlebell.
- Oefeningen uit de aangeleverde opnames vormen inspiratie. Voorbeelden zijn beenheffen, flutter kicks, bicycle crunches, V-ups en bewegingen vanuit plank.

## Dagelijkse registratie

- Iedere avond het aantal stappen handmatig invoeren.
- Dagdoel van 10.000 stappen, aanpasbaar in de instellingen.
- Gewicht bij voorkeur iedere avond samen met de stappen invoeren.
- Training afronden en afvinken.
- Overzicht van het gewichtsverloop en eerdere registraties, met mogelijkheid om gegevens te wijzigen.

## Training

- Maximaal 20 minuten per dag.
- Afwisselende dagelijkse schema’s met buikspieren en bovenlichaam als prioriteit.
- Huidige versie gebruikt een cyclus van 14 trainingen van ongeveer 17 minuten.
- Opwarming, werkblokken, rust en rustige afsluiting zijn inbegrepen.
- Toon richtaantallen herhalingen, techniekbeschrijving en een videolink per oefening.
- Timer en afvinkbare rondes combineren tijd en herhalingen.
- Voorzie een knop voor een lichtere training wanneer de gebruiker die zelf kiest.
- Wissel spiergroepen af en plan rustige dagen in voor herstel. Een gewicht of beweging is alleen geschikt wanneer de gebruiker de techniek beheerst.

## Foto’s

- Foto nemen of kiezen uit de filmrol.
- Foto bewaren met datum en, indien beschikbaar, het gewicht van die dag.
- Twee foto’s naast elkaar vergelijken.
- Foto’s lokaal bewaren en op verzoek verwijderen.
- Maandelijkse herinnering aan een progressiefoto.

## Herinneringen

- Dagelijkse herinnering om 20 uur voor gewicht en stappen.
- Maandelijkse fotoherinnering.
- De huidige versie maakt agenda-afspraken in .ics-formaat. De gebruiker voegt deze zelf toe aan de iPhone-agenda en beheert de agendameldingen daar.
- Rechtstreekse achtergrondmeldingen vanuit een PWA vragen aanvullende voorzieningen en zijn in deze versie niet geïmplementeerd.

## Vormgeving en gebruik

- Donkere, sportieve uitstraling.
- Naam en pictogram van de app: Jona Fit.
- Overzichtelijke bediening op een iPhone met schermruimte voor veilige marges.
- Schermen voor overzicht, training, fotodagboek en instellingen.
- Nederlandstalige interface. Oefenvideo’s mogen in elke taal zijn.
- Video’s openen bij externe aanbieders. Sommige links openen een gerichte zoekopdracht.

## Opslag en privacy

- Gegevens en foto’s worden lokaal in de browser opgeslagen met IndexedDB.
- Offline gebruik na de eerste succesvolle installatie en opslag van de appbestanden.
- Externe video’s vragen een internetverbinding.
- Export en import van een back-up inclusief foto’s.
- iOS kan lokale websitegegevens verwijderen bij opslagtekort of wanneer de gebruiker die wist. Bewaar daarom regelmatig een back-up op een veilige plek.
- Geen account of synchronisatie tussen toestellen in de huidige versie.

## Installatie

De appbestanden staan in de map `Jona-Fit` en zijn ook als ZIP beschikbaar. Voor installatie op de iPhone moeten ze via HTTPS worden gehost. Open de link in Safari, kies **Deel** en vervolgens **Zet op beginscherm**. Open de geïnstalleerde app eenmaal online om de offline bestanden op te slaan.

De app is nog niet op een webhost gepubliceerd. Lokaal bekijken op een computer kan met `python3 -m http.server 8080` vanuit de appmap.

## Aandachtspunten voor verdere uitwerking

- Kies een HTTPS-host voor de installatielink.
- Bekijk of alle videolinks voldoende aansluiten bij de gewenste techniek.
- Evalueer de trainingsbelasting en pas oefeningen aan als de beschikbare gewichten te zwaar zijn.
- Overweeg rechtstreekse meldingen wanneer agenda-afspraken onvoldoende zijn.
- Controleer de werking op de eigen iPhone na installatie.
