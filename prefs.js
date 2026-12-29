/* Site preferences, on every page: language (EN | DE) and motion (on | off). The switches sit in the header of every page: in
   index.html's markup (.hd-ctl), on the case page shell added by this script (see "switches" below); the choice is kept in
   localStorage and applies on every page.

   Before the first paint the inline script in each page's <head> reads the choice: it sets html.no-motion (no animation at all:
   styles.css, html.no-motion; scripts ask window.mtNoMotion()), skips the loading screen without motion, and for German sets
   <html lang="de"> and keeps the page hidden (html.i18n-wait) until this script has translated it.

   Language: the pages are written in English. In German every text node and the attributes aria-label, alt, title and
   placeholder whose text (whitespace collapsed) is a key in DE are replaced; English is restored from the kept originals.
   Text that scripts add later (header menus, lightbox, labels) is translated as it appears (MutationObserver).
   Elements marked lang="de" are German already and are left alone.
   Events for other scripts: "mt-lang" and "mt-motion" on window. */
(() => {
  const DE = {
    "Mykyta Tsivkunov, UX/UI designer": "Mykyta Tsivkunov, UX/UI-Designer",
    "Raumfinder Desk, case study by Mykyta Tsivkunov": "Raumfinder Desk, Case Study von Mykyta Tsivkunov",
    "Loading": "Lädt …",
    "Main": "Hauptnavigation",
    "Language": "Sprache",
    "Work": "Projekte",
    "Web platform, PropTech": "Webplattform, PropTech",
    "Mobile app, PropTech": "Mobile App, PropTech",
    "Landing page, PropTech": "Landingpage, PropTech",
    "Raumfinder Landing Page": "Raumfinder Landingpage",
    "What I offer": "Schwerpunkte",
    "UX/UI Design": "UX/UI-Design",
    "Websites, apps and product interfaces": "Websites, Apps und Produktoberflächen",
    "Brand Identity": "Markenidentität",
    "Logo, type, color and guidelines": "Logo, Typografie, Farbe und Richtlinien",
    "Graphic Design": "Grafikdesign",
    "Print, packaging and editorial": "Print, Verpackung und Editorial",
    "Contact": "Kontakt",
    "Download CV (PDF)": "Lebenslauf (PDF)",
    "Email": "E-Mail",
    "Phone": "Telefon",
    "Image": "Bild",
    "Close": "Schließen",
    "Previous image": "Vorheriges Bild",
    "Next image": "Nächstes Bild",
    "UX/UI Designer": "UX/UI-Designer",
    "AI Tools": "KI-Tools",
    "Available from January 2027": "Verfügbar ab Januar 2027",
    "Full-time": "Vollzeit",
    "Case Studies": "Case Studies",
    "A selection of recent projects in UX/UI under one ecosystem \"Raumfinder\" - Desk, App and Landing Page.": "Eine Auswahl aktueller UX/UI-Projekte rund um das Raumfinder-Ökosystem: Desk, App und Landingpage.",
    "Web platform": "Webplattform",
    "A platform for landlords to publish listings, handle applications and choose the right tenant in one place.": "Eine Plattform, auf der Vermieter an einem Ort Inserate veröffentlichen, Bewerbungen bearbeiten und den passenden Mieter auswählen.",
    "View Case": "Case Study ansehen",
    "Coming Soon": "Demnächst",
    // 404 page (404.html)
    "Page Not Found, Mykyta Tsivkunov": "Seite nicht gefunden, Mykyta Tsivkunov",
    "Page not found": "Seite nicht gefunden",
    "Go back home": "Zur Startseite",
    "Mobile app": "Mobile App",
    "A mobile app for people searching for an apartment, built as the tenant side of the Raumfinder ecosystem.": "Eine mobile App für Wohnungssuchende, die Mieterseite des Raumfinder-Ökosystems.",
    "Landing page": "Landingpage",
    "A landing page with one goal: turn visitors into app downloads.": "Eine Landingpage mit einem Ziel: Besucher zu App-Downloads zu bewegen.",
    "Three disciplines with one way of working: understand the problem, build a system, then refine every detail.": "Drei Disziplinen, eine Arbeitsweise: das Problem verstehen, ein System aufbauen und dann jedes Detail verfeinern.",
    "Websites, apps and product interfaces built around real user flows, from research and wireframes to a tested prototype and a design system ready for developers.": "Websites, Apps und Produktoberflächen, die auf realen Nutzungsszenarien aufbauen, von Research und Wireframes bis hin zum getesteten Prototyp und einem entwicklungsfertigen Designsystem.",
    "User research and flows": "User Research und User Flows",
    "Wireframes and prototypes": "Wireframes und Prototypen",
    "Interface design": "Interface-Design",
    "Design system and developer handoff": "Designsystem und Übergabe an die Entwicklung",
    "Visual identities that stay consistent wherever they appear: logo, type, color and the rules that hold them together.": "Visuelle Identitäten, die überall konsistent bleiben: Logo, Schrift, Farbe und die Regeln, die alles zusammenhalten.",
    "Logo and wordmark": "Logo und Wortmarke",
    "Type and color system": "Schrift- und Farbsystem",
    "Brand guidelines": "Markenrichtlinien",
    "Launch assets": "Materialien zum Markenstart",
    "Layouts for print and screen, from posters and packaging to editorial spreads and social media templates.": "Layouts für Print und Digital, von Postern und Verpackungen bis zu Editorial-Doppelseiten und Social-Media-Vorlagen.",
    "Posters and print": "Poster und Print",
    "Packaging": "Verpackung",
    "Editorial layouts": "Editorial-Layouts",
    "Social media templates": "Social-Media-Vorlagen",
    // a soft hyphen (\u00AD) in ZUSAMMENARBEITEN: where the long word does not fit, it breaks there, at the join of its two parts
    "LET’S WORK TOGETHER": "LASSEN SIE UNS ZUSAMMEN\u00ADARBEITEN",
    "Hiring a UX/UI designer?": "Sie suchen einen UX/UI-Designer?",
    "I am looking for a full-time position in a product or design team in Germany. Download my CV, or contact me directly by email, on LinkedIn or by phone.": "Ich suche eine Vollzeitstelle in einem Produkt- oder Designteam in Deutschland. Laden Sie meinen Lebenslauf herunter oder melden Sie sich gern direkt per E-Mail, über LinkedIn oder telefonisch. Ich freue mich auf Ihre Nachricht.",
    "Looking for": "Gewünschte Stelle",
    "Full-time UX/UI role (Vollzeit)": "UX/UI-Designer in Vollzeit",
    "Location": "Standort",
    "Augsburg, Germany": "Augsburg, Deutschland",
    "Available from": "Verfügbar ab",
    "January 2027": "Januar 2027",
    "Languages": "Sprachen",
    "German C1, English B2": "Deutsch C1, Englisch B2",
    "Work permit in Germany": "Arbeitserlaubnis in Deutschland",
    "Unrestricted": "Uneingeschränkt",
    "Email: tsivkunovmykyta@gmail.com": "E-Mail: tsivkunovmykyta@gmail.com",
    "Phone: +49 1515 8747735": "Telefon: +49 1515 8747735",
    "Complexity,": "Komplexität",
    "made clear": "klar gestaltet",
    "A web portal where landlords, agents and property managers in Germany create listings, process applications and choose their tenant.": "Ein Webportal, in dem Vermieter, Makler und Hausverwaltungen in Deutschland Inserate erstellen, Bewerbungen bearbeiten und ihre Mieter auswählen.",
    "Role": "Rolle",
    "UX/UI Designer (solo project)": "UX/UI-Designer (Einzelprojekt)",
    "Duration": "Dauer",
    "1 month": "1 Monat",
    "Platform": "Plattform",
    "Web, desktop (1440 px)": "Web, Desktop (1440 px)",
    "Context": "Kontext",
    "Concept project, DTA Akademie, Module III: Platform": "Konzeptprojekt, DTA Akademie, Modul III: Plattform",
    "Scope": "Umfang",
    "Research, user flow, wireframes, UI design, design system, clickable prototype": "Research, User Flow, Wireframes, UI-Design, Designsystem, klickbarer Prototyp",
    "Open the statistics screen full size": "Statistik-Screen in voller Größe öffnen",
    "Raumfinder Desk, the statistics screen: four key figures (rent income in October, let flats, average net rent per square metre, average days to let), a bar chart of cumulative rent income over the last 30 days, a funnel from views to letting and the start of a performance table per listing.": "Raumfinder Desk, der Statistik-Screen: vier Kennzahlen (Mieteinnahmen im Oktober, vermietete Wohnungen, durchschnittliche Nettokaltmiete pro Quadratmeter, durchschnittliche Tage bis zur Vermietung), ein Balkendiagramm der kumulierten Mieteinnahmen der letzten 30 Tage, ein Funnel von den Aufrufen bis zur Vermietung und der Anfang einer Performance-Tabelle pro Inserat.",
    "Overview": "Überblick",
    "Raumfinder Desk is the landlord side of the Raumfinder ecosystem: one web platform that guides landlords through the whole rental process, while the Raumfinder app serves tenants.": "Raumfinder Desk ist die Vermieterseite des Raumfinder-Ökosystems: eine Webplattform, die Vermieter durch den gesamten Vermietungsprozess führt, während die Raumfinder-App für die Mieter da ist.",
    "The challenge.": "Die Herausforderung.",
    "Landlords who receive many applications need to see at a glance who is complete, who fits and what happens next. The brief set this as a success criterion: an owner or agent can quickly assess the completeness of an application and compare candidates.": "Vermieter, die viele Bewerbungen erhalten, müssen auf einen Blick sehen, wer vollständig ist, wer passt und was als Nächstes passiert. Das Briefing legte das als Erfolgskriterium fest: Eigentümer oder Makler können die Vollständigkeit einer Bewerbung schnell einschätzen und Kandidaten vergleichen.",
    "My role.": "Meine Rolle.",
    "I worked on this alone, from the interview guide and hypotheses to the user flow, wireframes, final UI, design system and prototype.": "Ich habe allein daran gearbeitet, vom Interviewleitfaden und den Hypothesen über User Flow und Wireframes bis zum finalen UI, Designsystem und Prototyp.",
    "The outcome.": "Das Ergebnis.",
    "A clickable MVP prototype of the portal with login, an overview dashboard, listings with a six-step creation wizard, an applications table, a candidate comparison and statistics. A built-in AI assistant supports the landlord throughout. Every main-screen decision traces back to one of five hypotheses.": "Ein klickbarer MVP-Prototyp des Portals mit Login, einem Übersichts-Dashboard, Inseraten mit einem sechsstufigen Erstellungs-Assistenten, einer Bewerbungstabelle, einem Kandidatenvergleich und Statistiken. Ein integrierter KI-Assistent unterstützt den Vermieter durchgehend. Jede Entscheidung auf den Hauptscreens geht auf eine von fünf Hypothesen zurück.",
    "Open the overview dashboard full size": "Übersichts-Dashboard in voller Größe öffnen",
    "Raumfinder Desk, the overview dashboard: four key figures (active listings, new applications, viewings today, in review), the AI summary for today, the landlord's listings, today's and tomorrow's viewings and recent activity.": "Raumfinder Desk, das Übersichts-Dashboard: vier Kennzahlen (aktive Inserate, neue Bewerbungen, Besichtigungen heute, in Prüfung), die KI-Zusammenfassung für heute, die Inserate des Vermieters, die Besichtigungen von heute und morgen und die letzten Aktivitäten.",
    "Design principles from the brief": "Designprinzipien aus dem Briefing",
    "Transparency": "Transparenz",
    "Always show the status and the next step.": "Immer den Status und den nächsten Schritt zeigen.",
    "Trust": "Vertrauen",
    "Verification, listing author, dates.": "Verifizierung, Inserent, Datumsangaben.",
    "Less repetition": "Weniger Wiederholung",
    "Reuse property data and templates.": "Objektdaten und Vorlagen wiederverwenden.",
    "Plain language": "Einfache Sprache",
    "Short explanations of Kaltmiete, Warmmiete, Kaution, SCHUFA.": "Kurze Erklärungen zu Kaltmiete, Warmmiete, Kaution, SCHUFA.",
    "Accessibility": "Barrierefreiheit",
    "Keyboard navigation, statuses never shown by colour alone.": "Tastaturnavigation, Status nie nur durch Farbe angezeigt.",
    "Five hypotheses": "Fünf Hypothesen",
    "Each hypothesis points to one element of the final interface. Four of them meet on a single screen, the Applications table.": "Jede Hypothese verweist auf ein Element des finalen Interfaces. Vier davon treffen sich auf einem einzigen Screen, der Bewerbungstabelle.",
    "Hypothesis": "Hypothese",
    "Where it shows up": "Wo sie sichtbar wird",
    "Showing document completeness (“3/5”) in the row lets landlords skip incomplete applications without opening each one.": "Zeigt die Zeile die Vollständigkeit der Unterlagen („3/5“), können Vermieter unvollständige Bewerbungen überspringen, ohne jede einzeln zu öffnen.",
    "Document completeness shown as five dots, three filled, and the count 3/5.": "Vollständigkeit der Unterlagen als fünf Punkte, drei davon gefüllt, und die Zahl 3/5.",
    "Five-dot indicator in the table": "Fünf-Punkte-Anzeige in der Tabelle",
    "Bulk actions are the most valuable feature when many applications arrive.": "Sammelaktionen sind die wertvollste Funktion, wenn viele Bewerbungen eingehen.",
    "Action bar above the table: 2 selected, with buttons to mark as seen, request documents, invite to a viewing, add to candidates or decline.": "Aktionsleiste über der Tabelle: 2 ausgewählt, mit Buttons zum Markieren als gesehen, Unterlagen anfordern, zur Besichtigung einladen, zu Kandidaten hinzufügen oder ablehnen.",
    "Action bar for selected rows": "Aktionsleiste für ausgewählte Zeilen",
    "Ready-made filters are used more than a custom filter builder.": "Vorgefertigte Filter werden häufiger genutzt als ein eigener Filter-Baukasten.",
    "Filter chips with counts: all 8, new 3, no reaction for over 48 hours 1, documents complete 5, income at least three times the warm rent 5.": "Filter-Chips mit Zahlen: alle 8, neu 3, seit über 48 Stunden keine Reaktion 1, Unterlagen vollständig 5, Einkommen mindestens das Dreifache der Warmmiete 5.",
    "Filter chips with live counts": "Filter-Chips mit Live-Zahlen",
    "Choosing between more than three candidates makes the decision harder.": "Die Wahl zwischen mehr als drei Kandidaten erschwert die Entscheidung.",
    "Comparison of three shortlisted candidates side by side, each with status and document completeness.": "Vergleich von drei Kandidaten der engeren Wahl nebeneinander, jeweils mit Status und Vollständigkeit der Unterlagen.",
    "Shortlist limited to three": "Shortlist auf drei begrenzt",
    "A visible “next step” prevents forgotten applications.": "Ein sichtbarer „nächster Schritt“ verhindert vergessene Bewerbungen.",
    "The AI summary for today: 10 new applications for one listing, 5 of them complete, with an Open button.": "Die KI-Zusammenfassung für heute: 10 neue Bewerbungen für ein Inserat, 5 davon vollständig, mit einem Öffnen-Button.",
    "Column “AI Collections for Today” as a status indicator and next step advice.": "Spalte „AI Collections for Today“ als Statusanzeige und Hinweis auf den nächsten Schritt.",
    "The branch depth mirrors the landlord's work: Applications is the main task, so it gets the most structure and the most screen detail.": "Die Tiefe der Zweige spiegelt die Arbeit des Vermieters: Bewerbungen sind die Hauptaufgabe und bekommen deshalb die meiste Struktur und die meisten Screen-Details.",
    "Open the user flow full size": "User Flow in voller Größe öffnen",
    "User flow of Raumfinder Desk: from the start screen to sign-in or sign-up with account type and identity check, into the Overview with the AI assistant and the sidebar (Listings, Applications, Candidates, Viewings, Analytics) and My account; Applications branches into the applications table, bulk selection and application details, each with reject, request documents and invite.": "User Flow von Raumfinder Desk: vom Startscreen zur Anmeldung oder Registrierung mit Kontotyp und Identitätsprüfung, in die Übersicht mit dem KI-Assistenten und der Seitenleiste (Inserate, Bewerbungen, Kandidaten, Besichtigungen, Statistik) und zu Mein Konto; Bewerbungen verzweigt sich in die Bewerbungstabelle, die Mehrfachauswahl und die Bewerbungsdetails, jeweils mit Ablehnen, Unterlagen anfordern und Einladen.",
    "The user flow with the entry layer highlighted: start screen, sign-in or sign-up, account type, identity check and the “under review” status.": "Der User Flow mit hervorgehobener Einstiegsebene: Startscreen, Anmeldung oder Registrierung, Kontotyp, Identitätsprüfung und der Status „in Prüfung“.",
    "The user flow with the home layer highlighted: the Overview with the AI assistant, the sidebar with its five areas and My account with settings, help and uploaded documents.": "Der User Flow mit hervorgehobener Übersichtsebene: die Übersicht mit dem KI-Assistenten, die Seitenleiste mit ihren fünf Bereichen und Mein Konto mit Einstellungen, Hilfe und hochgeladenen Dokumenten.",
    "The user flow with the depth layer highlighted: the screens one level down, such as the listing wizard and details, the applications table with bulk selection and application details, the select-tenant confirmation, the viewing calendar and the viewing requests.": "Der User Flow mit hervorgehobener Detailebene: die Screens eine Ebene tiefer, etwa der Inserats-Assistent und die Inseratsdetails, die Bewerbungstabelle mit Mehrfachauswahl und Bewerbungsdetails, die Bestätigung der Mieterauswahl, der Besichtigungskalender und die Besichtigungsanfragen.",
    "The flow has three layers.": "Der User Flow hat drei Ebenen.",
    "Click below to expand and view each of them.": "Klicken Sie unten, um jede Ebene aufzuklappen.",
    "Entry": "Einstieg",
    "First screen, then login or sign-up. Sign-up asks for a landlord type (private landlord, or agent / property manager) and an identity check (App Ident, eID or Postident). The check can be postponed, and an “under review” status leads into the portal, but creating a listing requires a passed check.": "Erster Screen, dann Login oder Registrierung. Die Registrierung fragt nach dem Vermietertyp (privater Vermieter oder Makler / Hausverwaltung) und nach einer Identitätsprüfung (App Ident, eID oder Postident). Die Prüfung lässt sich aufschieben, und mit dem Status „in Prüfung“ gelangt man ins Portal, doch für ein Inserat ist eine bestandene Prüfung nötig.",
    "Home": "Übersicht",
    "The Overview with the AI assistant, and a sidebar with five areas: Listings, Applications, Candidates, Viewings and Statistics. A personal account area holds settings, help and uploaded documents.": "Die Übersicht mit dem KI-Assistenten und eine Seitenleiste mit fünf Bereichen: Inserate, Bewerbungen, Kandidaten, Besichtigungen und Statistik. Ein persönlicher Kontobereich enthält Einstellungen, Hilfe und hochgeladene Dokumente.",
    "Depth": "Details",
    "Applications is the deepest branch: the table leads to bulk selection or to a single application, and both offer the same three actions: decline, request documents, invite.": "Bewerbungen sind der tiefste Zweig: Die Tabelle führt zur Mehrfachauswahl oder zu einer einzelnen Bewerbung, und beide bieten dieselben drei Aktionen: ablehnen, Unterlagen anfordern, einladen.",
    "Key decisions": "Zentrale Entscheidungen",
    "Four decisions carry the design. The first two put the five hypotheses on screen, the other two make the portal readable at the level of the whole portfolio and of a single listing.": "Das Design stützt sich auf vier Entscheidungen. Die ersten beiden bringen die fünf Hypothesen auf den Screen, die anderen beiden machen das Portal lesbar, auf der Ebene des gesamten Bestands und eines einzelnen Inserats.",
    "1. Applications: scan, filter, decide": "1. Bewerbungen: überblicken, filtern, entscheiden",
    "Hypotheses 1, 2, 3 and 5 in action.": "Die Hypothesen 1, 2, 3 und 5 in der Praxis.",
    "Open the applications table with the action bar full size": "Bewerbungstabelle mit Aktionsleiste in voller Größe öffnen",
    "The applications table with two rows ticked: filter chips with counts above it, the action bar with 2 selected (mark as seen, request documents, invite to a viewing, add to candidates, decline) and a success message that the selected applications were marked as candidates.": "Die Bewerbungstabelle mit zwei markierten Zeilen: darüber Filter-Chips mit Zahlen, die Aktionsleiste mit 2 ausgewählt (als gesehen markieren, Unterlagen anfordern, zur Besichtigung einladen, zu Kandidaten hinzufügen, ablehnen) und eine Erfolgsmeldung, dass die ausgewählten Bewerbungen als Kandidaten markiert wurden.",
    "Applications & bulk actions": "Bewerbungen & Sammelaktionen",
    "Each row shows a five-dot document score (“3/5”), the ratio of net income to warm rent (“3.4×”) and a column “Status and next step”, so an applicant can be judged without opening the row. Filter chips with live counts (“No reply > 48 h”, “Income ≥ 3× warm rent”) replace a filter builder.": "Jede Zeile zeigt einen Fünf-Punkte-Wert für die Unterlagen („3/5“), das Verhältnis von Nettoeinkommen zu Warmmiete („3,4×“) und eine Spalte „Status und nächster Schritt“, sodass sich ein Bewerber beurteilen lässt, ohne die Zeile zu öffnen. Filter-Chips mit Live-Zahlen („Keine Antwort > 48 h“, „Einkommen ≥ 3× Warmmiete“) ersetzen einen Filter-Baukasten.",
    "Open the applicant side panel full size": "Seitenpanel des Bewerbers in voller Größe öffnen",
    "The applications table with a side panel for one applicant: tabs Overview, Documents 2/5 and History, the tenant's self-disclosure, a hint that the app now shows the status “seen by provider”, a private note and the buttons add to candidates, decline and invite to a viewing.": "Die Bewerbungstabelle mit einem Seitenpanel für einen Bewerber: die Tabs Übersicht, Unterlagen 2/5 und Verlauf, die Selbstauskunft des Mieters, ein Hinweis, dass die App jetzt den Status „vom Anbieter gesehen“ zeigt, eine private Notiz und die Buttons zu Kandidaten hinzufügen, ablehnen und zur Besichtigung einladen.",
    "About applicant": "Zum Bewerber",
    "Ticking rows reveals an action bar: invite to a viewing, add to candidates, decline. Opening an applicant slides in a side panel (Overview, Documents 2/5, History) with the tenant's self-disclosure, a private note and the key actions. The list stays in view and arrows step through applicants. A hint shows what the tenant sees in the app (“seen by provider”), which connects both sides of the ecosystem.": "Markierte Zeilen blenden eine Aktionsleiste ein: zur Besichtigung einladen, zu Kandidaten hinzufügen, ablehnen. Ein Klick auf einen Bewerber schiebt ein Seitenpanel herein (Übersicht, Unterlagen 2/5, Verlauf) mit der Selbstauskunft des Mieters, einer privaten Notiz und den wichtigsten Aktionen. Die Liste bleibt sichtbar, und mit Pfeilen geht es von Bewerber zu Bewerber. Ein Hinweis zeigt, was der Mieter in der App sieht („vom Anbieter gesehen“), und verbindet so beide Seiten des Ökosystems.",
    "Open the decline dialog full size": "Ablehnungsdialog in voller Größe öffnen",
    "The dialog for declining 8 applications at once: four reasons to choose from, a preview of the message tenants see in the app, a notice that 8 candidates will be notified and the action can be undone for a few seconds, and the buttons cancel and decline 8 applications.": "Der Dialog zum gleichzeitigen Ablehnen von 8 Bewerbungen: vier Gründe zur Auswahl, eine Vorschau der Nachricht, die Mieter in der App sehen, ein Hinweis, dass 8 Kandidaten benachrichtigt werden und sich die Aktion einige Sekunden lang rückgängig machen lässt, und die Buttons Abbrechen und 8 Bewerbungen ablehnen.",
    "Decline with a reason": "Ablehnen mit Begründung",
    "Declining a batch is the riskiest bulk action, because every applicant on the list is a real person waiting for an answer. Declining needs a reason, so the confirmation asks for one from four options and previews the exact message tenants will see in the app. The title and the red button repeat the count (“Decline 8 applications”), and a notice says that 8 candidates will be notified and that the action can be undone for a few seconds. That keeps a one-click bulk action fast but not careless, and no tenant is left without an answer.": "Eine ganze Gruppe abzulehnen ist die riskanteste Sammelaktion, denn jeder Bewerber auf der Liste ist ein echter Mensch, der auf eine Antwort wartet. Eine Absage braucht einen Grund, deshalb fragt die Bestätigung nach einem von vier Gründen und zeigt vorab genau die Nachricht, die Mieter in der App sehen. Titel und roter Button wiederholen die Anzahl („8 Bewerbungen ablehnen“), und ein Hinweis sagt, dass 8 Kandidaten benachrichtigt werden und sich die Aktion einige Sekunden lang rückgängig machen lässt. So bleibt eine Sammelaktion mit einem Klick schnell, aber nicht leichtfertig, und kein Mieter bleibt ohne Antwort.",
    "2. Candidates: compare three, decide faster": "2. Kandidaten: drei vergleichen, schneller entscheiden",
    "Hypothesis 4 in action.": "Hypothese 4 in der Praxis.",
    "Open the shortlist and comparison table full size": "Shortlist und Vergleichstabelle in voller Größe öffnen",
    "The Kandidaten page: a shortlist of three candidates above a comparison table with the rows documents, net income, ratio to warm rent, household, pets, desired move-in, occupation, viewing and internal note; best values marked green, deviations red with a warning icon, and buttons to select each candidate as tenant.": "Die Seite Kandidaten: eine Shortlist mit drei Kandidaten über einer Vergleichstabelle mit den Zeilen Unterlagen, Nettoeinkommen, Verhältnis zur Warmmiete, Haushalt, Haustiere, gewünschter Einzug, Beruf, Besichtigung und interne Notiz; die besten Werte grün markiert, Abweichungen rot mit Warnsymbol, und Buttons, um jeden Kandidaten als Mieter auszuwählen.",
    "Shortlist and Comparison": "Shortlist und Vergleich",
    "The shortlist holds three candidates, shown side by side in a comparison table against the landlord’s own requirements (for example at least 3× warm rent, up to three persons). Compared rows: documents, net income, ratio to warm rent, household, pets, desired move-in date and occupation. Best values are green. Deviations are red and come with an icon and a label (“below requirement”), so meaning never depends on colour alone. The shortlist is private: tenants do not see it.": "Die Shortlist umfasst drei Kandidaten, die nebeneinander in einer Vergleichstabelle den eigenen Anforderungen des Vermieters gegenübergestellt werden (zum Beispiel mindestens 3× Warmmiete, bis zu drei Personen). Verglichene Zeilen: Unterlagen, Nettoeinkommen, Verhältnis zur Warmmiete, Haushalt, Haustiere, gewünschtes Einzugsdatum und Beruf. Die besten Werte sind grün. Abweichungen sind rot und haben ein Symbol und ein Label („unter Anforderung“), sodass die Bedeutung nie allein von der Farbe abhängt. Die Shortlist ist privat: Mieter sehen sie nicht.",
    "Open the select tenant confirmation full size": "Bestätigung der Mieterauswahl in voller Größe öffnen",
    "The confirmation dialog for selecting Sophie Fischer as tenant: a summary of her application and what happens next, she receives the approval, 22 other open applications are declined automatically with a reason, and the listing closes with two open viewings cancelled; buttons cancel and select as tenant.": "Der Bestätigungsdialog zur Auswahl von Sophie Fischer als Mieterin: eine Zusammenfassung ihrer Bewerbung und der nächsten Schritte; sie erhält die Zusage, 22 weitere offene Bewerbungen werden automatisch mit Begründung abgelehnt, und das Inserat wird geschlossen, wobei zwei offene Besichtigungen abgesagt werden; die Buttons Abbrechen und als Mieterin auswählen.",
    "Select tenant": "Mieter auswählen",
    "Choosing the tenant opens a confirmation that spells out the consequences before the click: the chosen applicant receives the approval, the other open applications automatically get a rejection with a reason, the listing closes and open viewings are cancelled.": "Die Auswahl des Mieters öffnet eine Bestätigung, die die Folgen schon vor dem Klick benennt: Der gewählte Bewerber erhält die Zusage, die anderen offenen Bewerbungen bekommen automatisch eine Absage mit Begründung, das Inserat wird geschlossen und offene Besichtigungen werden abgesagt.",
    "3. Guidance built into the flow": "3. Orientierung direkt im Ablauf",
    "Plain language and fewer repeated actions.": "Einfache Sprache und weniger wiederholte Aktionen.",
    "Open the AI assistant panel full size": "Panel des KI-Assistenten in voller Größe öffnen",
    "The overview dashboard with the AI assistant panel open on the right: a greeting that says what it knows and that it does not rate or sort candidates, an answer to “What matters most today?” with three tasks and a button to open the applications, an answer about the maximum deposit (three net cold rents, § 551 BGB) marked as no legal advice, two suggested questions and a note that the assistant can be wrong.": "Das Übersichts-Dashboard mit dem Panel des KI-Assistenten rechts: eine Begrüßung, die sagt, was er weiß und dass er Kandidaten nicht bewertet oder sortiert, eine Antwort auf „Was ist heute am wichtigsten?“ mit drei Aufgaben und einem Button zu den Bewerbungen, eine Antwort zur maximalen Kaution (drei Nettokaltmieten, § 551 BGB), gekennzeichnet als keine Rechtsberatung, zwei vorgeschlagene Fragen und ein Hinweis, dass sich der Assistent irren kann.",
    "The AI assistant": "Der KI-Assistent",
    "The AI assistant is a panel the landlord can open anywhere. It knows their listings, applications and appointments, and answers platform questions, such as the maximum deposit, in plain language. It states its limits up front: it gives no legal advice, and it warns that it can be wrong.": "Der KI-Assistent ist ein Panel, das der Vermieter überall öffnen kann. Er kennt dessen Inserate, Bewerbungen und Termine und beantwortet Fragen zur Plattform, etwa zur maximalen Kaution, in einfacher Sprache. Seine Grenzen nennt er gleich zu Beginn: Er gibt keine Rechtsberatung und weist darauf hin, dass er sich irren kann.",
    "Open the review step of the listing wizard full size": "Prüfschritt des Inserats-Assistenten in voller Größe öffnen",
    "Step 6 of 6 of the new listing wizard, review and submit: a preview of the listing as tenants see it in the app, the entered data per step with edit links, and a side panel with AI review notes: ready to submit, no open required fields, two optional suggestions linking to the photos and description steps, a notice that the draft was saved automatically and what happens after submitting.": "Schritt 6 von 6 des Assistenten für ein neues Inserat, Prüfen und Absenden: eine Vorschau des Inserats, wie Mieter es in der App sehen, die eingegebenen Daten pro Schritt mit Links zum Bearbeiten und ein Seitenpanel mit KI-Prüfhinweisen: bereit zum Absenden, keine offenen Pflichtfelder, zwei optionale Vorschläge mit Links zu den Schritten Fotos und Beschreibung, ein Hinweis, dass der Entwurf automatisch gespeichert wurde, und was nach dem Absenden passiert.",
    "Inspection notes": "Prüfhinweise",
    "Creating a listing is a six-step wizard with auto-save, and landlords can reuse data from an existing property. A side panel with the built-in AI assistant (“review notes”) checks the listing as it is written, shows how many required fields are still open and links straight to the right step. Short explanations of terms such as the energy certificate appear exactly where they are needed, which helps listings pass moderation.": "Ein Inserat entsteht in einem sechsstufigen Assistenten mit automatischem Speichern, und Vermieter können Daten aus einem bestehenden Objekt wiederverwenden. Ein Seitenpanel mit dem integrierten KI-Assistenten („Prüfhinweise“) prüft das Inserat schon beim Schreiben, zeigt, wie viele Pflichtfelder noch offen sind, und verlinkt direkt zum richtigen Schritt. Kurze Erklärungen zu Begriffen wie dem Energieausweis erscheinen genau dort, wo sie gebraucht werden, damit Inserate die Moderation problemlos passieren.",
    "Open the help mode animation full size": "Animation des Hilfemodus in voller Größe öffnen",
    "Animation of the overview dashboard: the question-mark icon in the header turns on the help mode, then hovering over the “In review” card, the “Viewings today” card and the AI digest outlines each one and opens a short tooltip that explains it.": "Animation des Übersichts-Dashboards: Das Fragezeichen-Symbol im Header schaltet den Hilfemodus ein; beim Überfahren der Karte „In Prüfung“, der Karte „Besichtigungen heute“ und der KI-Zusammenfassung wird jedes Element umrandet, und ein kurzer Tooltip erklärt es.",
    "Dynamic help": "Dynamische Hilfe",
    "The question-mark icon in the header turns on a help mode for the current screen. While it is on, hovering over an element, such as a KPI card or the AI digest, outlines it and opens a short tooltip: what it shows, where the data comes from and what the button next to it does. “In review”, for example, explains that these are listings currently checked by moderation, with the expected release time. The help sits next to the content it explains, so landlords can get an answer without leaving the page.": "Das Fragezeichen-Symbol im Header schaltet einen Hilfemodus für den aktuellen Screen ein. Solange er aktiv ist, wird ein Element beim Überfahren, etwa eine KPI-Karte oder die KI-Zusammenfassung, umrandet, und ein kurzer Tooltip öffnet sich: was es zeigt, woher die Daten stammen und was der Button daneben bewirkt. „In Prüfung“ erklärt zum Beispiel, dass es sich um Inserate handelt, die gerade von der Moderation geprüft werden, samt voraussichtlicher Freigabezeit. Die Hilfe steht direkt neben dem Inhalt, den sie erklärt, sodass Vermieter eine Antwort bekommen, ohne die Seite zu verlassen.",
    "Validation plan and iteration": "Validierungsplan und Iteration",
    "I did not run usability tests on this prototype, so I report no test findings. What I can show is how I would test it.": "Mit diesem Prototyp habe ich keine Usability-Tests durchgeführt, daher nenne ich keine Testergebnisse. Zeigen kann ich, wie ich ihn testen würde.",
    "What I would test.": "Was ich testen würde.",
    "Each hypothesis becomes a task with a measurable signal:": "Jede Hypothese wird zu einer Aufgabe mit einem messbaren Kriterium:",
    "Test task": "Testaufgabe",
    "Find the complete applications in a list of 20": "Die vollständigen Bewerbungen in einer Liste von 20 finden",
    "Time and errors": "Zeit und Fehler",
    "Decline several applications and request documents from others": "Mehrere Bewerbungen ablehnen und bei anderen Unterlagen anfordern",
    "Time compared with doing it one by one": "Zeit im Vergleich zur Einzelbearbeitung",
    "Find all applicants who meet the income rule": "Alle Bewerber finden, die die Einkommensregel erfüllen",
    "Filter chips used instead of manual scanning": "Filter-Chips statt manuellem Durchsehen genutzt",
    "Pick a tenant from three candidates, then from six": "Einen Mieter aus drei Kandidaten wählen, dann aus sechs",
    "Decision time and confidence": "Entscheidungszeit und Sicherheit",
    "Return to the list after a day and say what to do next": "Nach einem Tag zur Liste zurückkehren und sagen, was als Nächstes zu tun ist",
    "Applications left without a next step": "Bewerbungen ohne nächsten Schritt",
    "Result and conclusions": "Ergebnis und Fazit",
    "What I learned.": "Was ich gelernt habe.",
    "The biggest challenge was keeping one clear, readable interface across many functions, and the design system was my answer to it.": "Die größte Herausforderung war, über viele Funktionen hinweg ein klares, lesbares Interface zu behalten, und das Designsystem war meine Antwort darauf.",
    "A hypothesis becomes useful when it points to a specific interface element, so every claim in this case can be checked on a screen.": "Eine Hypothese wird nützlich, wenn sie auf ein konkretes Interface-Element verweist, deshalb lässt sich jede Aussage dieser Case Study auf einem Screen überprüfen.",
    "A large scope needs ruthless prioritisation: three rounds of cutting screens left a portal focused on the applications workflow.": "Ein großer Umfang braucht konsequente Priorisierung: Nach drei Runden, in denen Screens gestrichen wurden, blieb ein Portal, das sich auf den Bewerbungs-Workflow konzentriert.",
    "Guidance works best where the landlord is already working, not in a separate help area.": "Orientierung wirkt am besten dort, wo der Vermieter ohnehin arbeitet, nicht in einem separaten Hilfebereich.",
    "What I would do next.": "Was ich als Nächstes tun würde.",
    "Test the prototype with real landlords against the five hypotheses, and design the Viewings area in high fidelity.": "Den Prototyp mit echten Vermietern anhand der fünf Hypothesen testen und den Bereich Besichtigungen in High Fidelity gestalten.",
    "Next cases:": "Weitere Case Studies:",
    "Now find out what happens on the tenants’ side, the other side of Raumfinder.": "Erfahren Sie jetzt, was auf der Mieterseite passiert, der anderen Seite von Raumfinder.",
    "Landlords enter the portal from that page.": "Über diese Seite gelangen Vermieter ins Portal.",
    // Raumfinder App case (raumfinder-app.html)
    "Raumfinder App, case study by Mykyta Tsivkunov": "Raumfinder App, Case Study von Mykyta Tsivkunov",
    "A mobile app that takes tenants in Germany from the first search to the signed contract, with one profile for every request and a status that is always visible.": "Eine mobile App, die Mieter in Deutschland von der ersten Suche bis zum unterschriebenen Vertrag begleitet, mit einem Profil für jede Anfrage und einem Status, der immer sichtbar ist.",
    "Mobile app (390 px)": "Mobile App (390 px)",
    "Concept project, DTA Akademie, Module II: App": "Konzeptprojekt, DTA Akademie, Modul II: App",
    "Research, persona, customer journey, user flow, wireframes, UI design, clickable prototype": "Research, Persona, Customer Journey, User Flow, Wireframes, UI-Design, klickbarer Prototyp",
    "Open the five app screens full size": "Die fünf App-Screens in voller Größe öffnen",
    "Five screens of the Raumfinder app in order of use: log in or search without an account, search results with filter chips, a listing with its costs per month, sending a request with one tap, and the status timeline of an accepted request.": "Fünf Screens der Raumfinder-App in der Reihenfolge der Nutzung: einloggen oder ohne Konto suchen, Suchergebnisse mit Filter-Chips, ein Inserat mit den Kosten pro Monat, eine Anfrage mit einem Tipp senden und der Statusverlauf einer angenommenen Anfrage.",
    "Raumfinder App is the tenant side of the Raumfinder ecosystem: search, request, viewing and contract in one place, while Raumfinder Desk serves landlords.": "Die Raumfinder-App ist die Mieterseite des Raumfinder-Ökosystems: Suche, Anfrage, Besichtigung und Vertrag an einem Ort, während Raumfinder Desk für die Vermieter da ist.",
    "People looking for a flat in Germany sort through irrelevant listings, enter the same data again and again and then often hear nothing. The app has to shorten the way to a request and show what happens after it.": "Wer in Deutschland eine Wohnung sucht, sortiert unpassende Inserate aus, gibt immer wieder dieselben Daten ein und hört danach oft nichts mehr. Die App soll den Weg zur Anfrage verkürzen und zeigen, was danach passiert.",
    "I worked on this alone: competitor and review analysis, hypotheses, persona, customer journey, user flow, wireframes, final UI and prototype.": "Ich habe allein daran gearbeitet: Wettbewerbs- und Bewertungsanalyse, Hypothesen, Persona, Customer Journey, User Flow, Wireframes, finales UI und Prototyp.",
    "A clickable MVP prototype that covers the whole way: search, compare, request with one tap, follow the status, book a viewing, store the contract.": "Ein klickbarer MVP-Prototyp für den gesamten Weg: suchen, vergleichen, mit einem Tipp anfragen, den Status verfolgen, eine Besichtigung buchen, den Vertrag ablegen.",
    "Interviews were not possible within the course, so I listened where tenants already talk: reviews of competitor apps in the App Store and on Google Play, and threads on Reddit. I also compared the features, selling points and UX patterns of those apps.": "Interviews waren im Rahmen des Kurses nicht möglich. Deshalb habe ich dort zugehört, wo Mieter bereits sprechen: in Bewertungen von Wettbewerber-Apps im App Store und bei Google Play sowie in Diskussionen auf Reddit. Außerdem habe ich Funktionen, Alleinstellungsmerkmale und UX-Patterns dieser Apps verglichen.",
    "Five complaints that kept coming back": "Fünf Beschwerden, die immer wiederkehrten",
    "Little English": "Wenig Englisch",
    "People new to Germany have to manage in German.": "Wer neu in Deutschland ist, muss auf Deutsch zurechtkommen.",
    "Scams": "Betrug",
    "Fake listings, and reports without a reaction.": "Gefälschte Inserate und Meldungen ohne Reaktion.",
    "Irrelevant results": "Unpassende Treffer",
    "Flat swaps in the list, alerts that ignore the filters.": "Tauschwohnungen in der Liste, Benachrichtigungen ohne Rücksicht auf die Filter.",
    "The same data again": "Immer dieselben Daten",
    "Every request asks for everything from the start.": "Jede Anfrage fragt alles wieder von vorn ab.",
    "Silence": "Funkstille",
    "“Send, pray and hope to be reached back”, as one App Store review puts it.": "„Send, pray and hope to be reached back“, wie es eine Bewertung im App Store formuliert.",
    "Who I designed for": "Für wen ich gestaltet habe",
    "The findings became one persona, and every later step answers to her.": "Aus den Erkenntnissen entstand eine Persona, und jeder weitere Schritt orientiert sich an ihr.",
    "Lucia, a young woman with curly hair, looks at her phone in a café in Munich.": "Lucia, eine junge Frau mit lockigem Haar, schaut in einem Café in München auf ihr Handy.",
    "IT specialist, moved to Munich for work, looking for a flat with her partner. She sends dozens of requests, and the search feels like a second job.": "IT-Spezialistin, für den Job nach München gezogen, sucht mit ihrem Partner eine Wohnung. Sie verschickt Dutzende Anfragen, und die Suche fühlt sich an wie ein zweiter Job.",
    "Her goal: a signed contract within a month, for a flat she can afford and close to work.": "Ihr Ziel: innerhalb eines Monats ein unterschriebener Vertrag, für eine bezahlbare Wohnung in der Nähe der Arbeit.",
    "What she needs.": "Was sie braucht.",
    "Filters she can trust and fast alerts": "Verlässliche Filter und schnelle Benachrichtigungen",
    "The real monthly cost, with terms such as Kaltmiete and Nebenkosten explained": "Die tatsächlichen Kosten pro Monat, mit Erklärungen zu Begriffen wie Kaltmiete und Nebenkosten",
    "One set of documents for every request": "Einmal Unterlagen für jede Anfrage",
    "To know where her request stands": "Zu wissen, wo ihre Anfrage steht",
    "Protection from fake listings": "Schutz vor gefälschten Inseraten",
    "The low point comes after “Send”": "Der Tiefpunkt kommt nach dem Absenden",
    "I mapped her way from the first search to the review. The mood does not break while she searches, it breaks while she waits.": "Ich habe ihren Weg von der ersten Suche bis zur Bewertung abgebildet. Die Stimmung kippt nicht beim Suchen, sondern beim Warten.",
    "Search": "Suchen",
    "Unsure": "Unsicher",
    "Create a profile": "Profil anlegen",
    "Overwhelmed": "Überfordert",
    "Read a listing": "Inserat lesen",
    "Sceptical": "Skeptisch",
    "Save and compare": "Speichern und vergleichen",
    "Calm": "Ruhig",
    "Send a request": "Anfrage senden",
    "Hopeful": "Hoffnungsvoll",
    "Wait 3 to 4 days": "3 bis 4 Tage warten",
    "Ignored": "Ignoriert",
    "Get invited": "Einladung erhalten",
    "Relieved": "Erleichtert",
    "Sign the contract": "Vertrag unterschreiben",
    "Happy": "Glücklich",
    "Before the request.": "Vor der Anfrage.",
    "The profile asks for a lot at once, and listings hide costs. The app splits the profile into steps and breaks the rent down into Kaltmiete, Nebenkosten and Warmmiete.": "Das Profil fragt vieles auf einmal ab, und Inserate verstecken Kosten. Die App teilt das Profil in Schritte auf und schlüsselt die Miete in Kaltmiete, Nebenkosten und Warmmiete auf.",
    "While she waits.": "Während sie wartet.",
    "No answer, no idea whether anyone has read the request. The app shows every stage with date and time: sent, seen by the provider, decided.": "Keine Antwort und keine Ahnung, ob jemand die Anfrage gelesen hat. Die App zeigt jede Station mit Datum und Uhrzeit: gesendet, vom Anbieter gesehen, entschieden.",
    "After the yes.": "Nach der Zusage.",
    "Dates, papers and new tasks pile up. The app offers viewing slots, stores the contract and adds a checklist for the move.": "Termine, Papiere und neue Aufgaben kommen zusammen. Die App bietet Besichtigungstermine an, legt den Vertrag ab und ergänzt eine Checkliste für den Umzug.",
    "What to build first": "Was zuerst gebaut wird",
    "An impact and effort matrix put 18 features in order: how much does it help the tenant, how hard is it to build?": "Eine Matrix aus Nutzen und Aufwand hat 18 Funktionen geordnet: Wie sehr hilft es den Mietern, wie schwer ist es umzusetzen?",
    "High value": "Hoher Nutzen",
    "Easy to build": "Leicht umzusetzen",
    "Flat search": "Wohnungssuche",
    "Browsing listings": "Inserate ansehen",
    "Filters": "Filter",
    "Request status": "Anfragestatus",
    "Alerts for new flats": "Benachrichtigungen zu neuen Wohnungen",
    "Documents": "Unterlagen",
    "Saved flats": "Gespeicherte Wohnungen",
    "Hard to build": "Schwer umzusetzen",
    "Listing page": "Inseratsseite",
    "User account": "Nutzerkonto",
    "Viewing calendar": "Besichtigungskalender",
    "Comparing flats": "Wohnungen vergleichen",
    "Map": "Karte",
    "Lower value": "Geringerer Nutzen",
    "English version": "Englische Version",
    "SCHUFA report": "SCHUFA-Auskunft",
    "Complaints": "Beschwerden",
    "Reviews of flats and owners": "Bewertungen von Wohnungen und Vermietern",
    "Three hypotheses": "Drei Hypothesen",
    "Each one grew out of the reviews and points to one element of the final interface.": "Jede ist aus den Bewertungen entstanden und verweist auf ein Element des finalen Interfaces.",
    "If the app speaks English, it becomes far more usable for the many people in Germany who do not speak German.": "Wenn die App Englisch spricht, wird sie für die vielen Menschen in Deutschland, die kein Deutsch sprechen, deutlich besser nutzbar.",
    "Two options for the app language: Deutsch and English.": "Zwei Optionen für die App-Sprache: Deutsch und English.",
    "The first screen asks for the language": "Der erste Screen fragt nach der Sprache",
    "If identities are verified, both sides feel safer, because fake listings and fake accounts are common on other platforms.": "Wenn Identitäten verifiziert sind, fühlen sich beide Seiten sicherer, denn auf anderen Plattformen sind falsche Inserate und Konten häufig.",
    "The provider's name, Sabine Krüger, with a blue tick for a verified identity.": "Der Name der Anbieterin, Sabine Krüger, mit einem blauen Haken für die verifizierte Identität.",
    "Blue tick beside the provider's name": "Blauer Haken neben dem Namen der Anbieterin",
    "If saved search settings trigger the alerts, tenants see fewer irrelevant listings and find the right flat faster.": "Wenn gespeicherte Sucheinstellungen die Benachrichtigungen auslösen, sehen Mieter weniger unpassende Inserate und finden schneller die richtige Wohnung.",
    "Two entries of the profile: push notifications about new matching listings, and search settings for region, budget and type of rent.": "Zwei Einträge im Profil: Push-Benachrichtigungen zu neuen passenden Angeboten und Sucheinstellungen für Region, Budget und Mietart.",
    "Alerts and search settings in the profile": "Benachrichtigungen und Sucheinstellungen im Profil",
    "Search works without an account. The app asks for a profile only when the tenant sends a request, and then only once.": "Die Suche funktioniert ohne Konto. Ein Profil verlangt die App erst, wenn Mieter eine Anfrage senden, und dann nur einmal.",
    "User flow of the Raumfinder app in three rows: the start with language and account, the search from the results to the request, and the way from the profile through status and viewing to the contract, services and rating.": "User Flow der Raumfinder-App in drei Reihen: der Start mit Sprache und Konto, die Suche von den Treffern bis zur Anfrage und der Weg vom Profil über Status und Besichtigung bis zu Vertrag, Services und Bewertung.",
    "The user flow with the start layer highlighted: first launch, language, account question, log in, sign up and onboarding.": "Der User Flow mit hervorgehobener Startebene: erster Start, Sprache, Frage nach dem Konto, Einloggen, Registrieren und Onboarding.",
    "The user flow with the search layer highlighted: search, results, listing, provider profile, saved flats and the request.": "Der User Flow mit hervorgehobener Suchebene: Suche, Treffer, Inserat, Anbieterprofil, gespeicherte Wohnungen und die Anfrage.",
    "The user flow with the request layer highlighted: profile, quick request, status, viewing, contract, move-in services and rating.": "Der User Flow mit hervorgehobener Anfrageebene: Profil, Schnellanfrage, Status, Besichtigung, Vertrag, Services zum Einzug und Bewertung.",
    "First launch, choice of language, then log in, sign up or “later”. New users see a short onboarding. All three ways lead to the search.": "Erster Start, Sprachwahl, dann einloggen, registrieren oder „später“. Neue Nutzer sehen ein kurzes Onboarding. Alle drei Wege führen zur Suche.",
    "Search and decide": "Suchen und entscheiden",
    "Results come as a list or on a map, or straight from an alert. From the listing the tenant can check the provider, save the flat, compare two or three, or request it.": "Treffer kommen als Liste oder auf der Karte oder direkt aus einer Benachrichtigung. Vom Inserat aus können Mieter den Anbieter prüfen, die Wohnung speichern, zwei oder drei vergleichen oder anfragen.",
    "Request to move-in": "Von der Anfrage bis zum Einzug",
    "With a complete profile, a request takes one tap. After that, every outcome has a next step: a rejection leads back to the search, a yes leads to a viewing slot, the contract and the move.": "Mit vollständigem Profil genügt für die Anfrage ein Tipp. Danach hat jedes Ergebnis einen nächsten Schritt: Eine Absage führt zurück zur Suche, eine Zusage zum Besichtigungstermin, zum Vertrag und zum Umzug.",
    "From wireframe to final UI": "Vom Wireframe zum finalen UI",
    "Order and content came first, in greyscale. Colour, type and photos came second, built from one set of components.": "Zuerst kamen Reihenfolge und Inhalt, in Graustufen. Danach Farbe, Schrift und Fotos, aufgebaut aus einem gemeinsamen Satz von Komponenten.",
    "Open the comparison of wireframes and final screens full size": "Vergleich von Wireframes und finalen Screens in voller Größe öffnen",
    "Three pairs of a grey wireframe and the final screen: the search results, the listing with its costs, and the status timeline of an accepted request.": "Drei Paare aus grauem Wireframe und finalem Screen: die Suchergebnisse, das Inserat mit den Kosten und der Statusverlauf einer angenommenen Anfrage.",
    "Results.": "Treffer.",
    "The active filters moved out of a button and into chips above the list, where everyone can see and change them.": "Die aktiven Filter sind aus einem Button in Chips über der Liste gewandert, wo sie sichtbar und änderbar sind.",
    "Listing.": "Inserat.",
    "The structure held. The final screen sets one number apart from all others: the Warmmiete.": "Die Struktur blieb bestehen. Der finale Screen hebt eine Zahl von allen anderen ab: die Warmmiete.",
    "The timeline moved up. The next step now sits below it, on the only filled button of the screen.": "Der Statusverlauf ist nach oben gerückt. Der nächste Schritt steht jetzt darunter, auf dem einzigen gefüllten Button des Screens.",
    "Three decisions carry the design, one for each question a tenant asks: is this flat right, how do I apply, and what happens now?": "Drei Entscheidungen tragen das Design, eine für jede Frage der Mieter: Passt die Wohnung, wie bewerbe ich mich, und was passiert jetzt?",
    "1. Judge a flat in one look": "1. Eine Wohnung auf einen Blick beurteilen",
    "Hypothesis 2 in action.": "Hypothese 2 in der Praxis.",
    "Open the listing with its costs full size": "Inserat mit den Kosten in voller Größe öffnen",
    "A listing in the app, with its cost card enlarged: Kaltmiete 1.090 €, Nebenkosten 240 €, Warmmiete 1.330 € in orange, and a one-time deposit of 3.270 €.": "Ein Inserat in der App, daneben vergrößert die Kostenkarte: Kaltmiete 1.090 €, Nebenkosten 240 €, Warmmiete 1.330 € in Orange und eine einmalige Kaution von 3.270 €.",
    "Costs without surprises": "Kosten ohne Überraschung",
    "The cost card adds the rent up line by line: Kaltmiete plus Nebenkosten equals Warmmiete. The deposit stands apart as a one-time payment, with a sentence on how it is calculated. The button “Anfragen” stays in reach while scrolling.": "Die Kostenkarte rechnet die Miete Zeile für Zeile vor: Kaltmiete plus Nebenkosten gleich Warmmiete. Die Kaution steht als einmalige Zahlung für sich, mit einem Satz dazu, wie sie berechnet wird. Der Button „Anfragen“ bleibt beim Scrollen erreichbar.",
    "Open the comparison of two flats full size": "Vergleich von zwei Wohnungen in voller Größe öffnen",
    "Two saved flats side by side in a table with rent, size, rooms, price per square metre, move-in date, furniture, pets and deposit; the best value of a row is bold and underlined.": "Zwei gespeicherte Wohnungen nebeneinander in einer Tabelle mit Miete, Wohnfläche, Zimmern, Quadratmeterpreis, Einzugsdatum, Möblierung, Haustieren und Kaution; der beste Wert einer Zeile ist fett und unterstrichen.",
    "Compare two or three": "Zwei oder drei vergleichen",
    "Saved flats line up side by side, so nobody has to jump between listings. The best value in each row is bold and underlined, and a note below the table says so: the meaning does not depend on colour. A request can start right from the table.": "Gespeicherte Wohnungen stehen nebeneinander, niemand muss zwischen Inseraten hin- und herspringen. Der beste Wert jeder Zeile ist fett und unterstrichen, und ein Hinweis unter der Tabelle erklärt das: Die Bedeutung hängt nicht von der Farbe ab. Die Anfrage startet direkt aus der Tabelle.",
    "Open the provider profile full size": "Anbieterprofil in voller Größe öffnen",
    "The profile of the private landlord Sabine Krüger with a blue verification tick, a reply rate of 96 %, a reply time of about 3 hours, 23 reviews and ratings for quick replies, accurate listings and friendly communication.": "Das Profil der Privatvermieterin Sabine Krüger mit blauem Verifizierungshaken, einer Antwortrate von 96 %, einer Antwortzeit von ca. 3 Stunden, 23 Bewertungen und Noten für schnelle Antworten, zutreffende Inserate und freundliche Kommunikation.",
    "Who is behind it": "Wer dahintersteht",
    "A verified identity, the reply rate and the average reply time answer the two worries from the reviews before the request goes out: is this person real, and will I hear back? Ratings are split into three criteria instead of one star value.": "Eine verifizierte Identität, die Antwortrate und die durchschnittliche Antwortzeit beantworten die zwei Sorgen aus den Bewertungen, noch bevor die Anfrage rausgeht: Ist diese Person echt, und bekomme ich eine Antwort? Statt eines Sternewerts gibt es drei einzelne Kriterien.",
    "2. Enter once, send with one tap": "2. Einmal eingeben, mit einem Tipp senden",
    "The answer to “the same data again”.": "Die Antwort auf „Immer dieselben Daten“.",
    "Open the profile and documents full size": "Profil und Unterlagen in voller Größe öffnen",
    "The tenant's profile, marked complete, with personal data, household and income, and the uploaded documents: ID, proof of income, SCHUFA report and proof of no rent debt.": "Das vollständige Mieterprofil mit persönlichen Daten, Haushalt und Einkommen sowie den hochgeladenen Unterlagen: Ausweis, Einkommensnachweise, SCHUFA-Auskunft und Mietschuldenfreiheitsbescheinigung.",
    "One profile": "Ein Profil",
    "Personal data, household, income and documents live in one place. A progress bar shows how complete the profile is, and every document can be removed on its own.": "Persönliche Daten, Haushalt, Einkommen und Unterlagen liegen an einem Ort. Ein Fortschrittsbalken zeigt, wie vollständig das Profil ist, und jedes Dokument lässt sich einzeln entfernen.",
    "Open the quick request settings full size": "Einstellungen der Schnellanfrage in voller Größe öffnen",
    "The settings of the quick request: a switch to turn it on, tick boxes for the documents that go along, and a standard message that can be edited.": "Die Einstellungen der Schnellanfrage: ein Schalter zum Aktivieren, Kontrollkästchen für die Unterlagen, die mitgehen, und eine bearbeitbare Standardnachricht.",
    "Set up once": "Einmal einrichten",
    "The tenant decides once which documents go along and what the message says. Nothing goes out unasked: the quick request has to be switched on first.": "Mieter legen einmal fest, welche Unterlagen mitgehen und was in der Nachricht steht. Nichts wird ungefragt geteilt: Die Schnellanfrage muss erst aktiviert werden.",
    "Open the one-tap request full size": "Anfrage mit einem Tipp in voller Größe öffnen",
    "A sheet over the listing: the flat, what will be sent, the start of the message and the buttons send now, edit the message and cancel.": "Ein Sheet über dem Inserat: die Wohnung, was gesendet wird, der Anfang der Nachricht und die Buttons Jetzt senden, Nachricht bearbeiten und Abbrechen.",
    "Send with one tap": "Mit einem Tipp senden",
    "The sheet repeats the flat and says exactly what will be sent before the tap. The message can still be changed for this one request, so fast does not have to mean generic.": "Das Sheet nennt noch einmal die Wohnung und sagt genau, was gesendet wird, bevor man tippt. Die Nachricht lässt sich für diese eine Anfrage noch ändern: Schnell muss nicht unpersönlich heißen.",
    "3. Always know where you stand": "3. Immer wissen, woran man ist",
    "The answer to the low point of the journey.": "Die Antwort auf den Tiefpunkt der Journey.",
    "Open the list of requests full size": "Liste der Anfragen in voller Größe öffnen",
    "Four requests with their status as a labelled tag: accepted, seen by the provider, declined and contract accepted. A notice at the top says that a viewing slot can be chosen now.": "Vier Anfragen mit ihrem Status als beschriftetem Label: angenommen, vom Anbieter gesehen, abgelehnt und Vertrag angenommen. Ein Hinweis oben sagt, dass jetzt ein Termin gewählt werden kann.",
    "All requests at a glance": "Alle Anfragen im Blick",
    "Every request carries its status in words, not only in colour. If the tenant has to act, a notice at the top of the list says what to do, so an invitation does not get lost among dozens of requests.": "Jede Anfrage trägt ihren Status in Worten, nicht nur als Farbe. Muss man selbst etwas tun, sagt ein Hinweis oben in der Liste, was zu tun ist. So geht eine Einladung nicht zwischen Dutzenden Anfragen unter.",
    "Open the status timeline full size": "Statusverlauf in voller Größe öffnen",
    "The status timeline of one request: sent, seen by the provider and accepted, each with date and time, then viewing, viewing done and contract still to come. Below it the button to choose a viewing slot.": "Der Statusverlauf einer Anfrage: gesendet, vom Anbieter gesehen und angenommen, jeweils mit Datum und Uhrzeit, danach noch offen Besichtigung geplant, Besichtigung abgeschlossen und Vertrag erhalten. Darunter der Button zur Terminwahl.",
    "The status timeline": "Der Statusverlauf",
    "“Seen by the provider” is the message the reviews were missing. The timeline shows what has happened, with date and time, and what is still ahead up to the contract.": "„Vom Anbieter gesehen“ ist die Nachricht, die in den Bewertungen gefehlt hat. Der Verlauf zeigt mit Datum und Uhrzeit, was passiert ist, und was bis zum Vertrag noch kommt.",
    "Open the rejection full size": "Absage in voller Größe öffnen",
    "A rejection with the reason given by the provider, incomplete documents, a hint on what to check, and a similar flat below.": "Eine Absage mit der Begründung des Anbieters, unvollständige Unterlagen, einem Hinweis, was zu prüfen ist, und einer ähnlichen Wohnung darunter.",
    "A no with a reason": "Eine Absage mit Begründung",
    "A rejection says why, what to check before the next request, and shows a similar flat. This is where both products meet: in Raumfinder Desk, landlords cannot decline without choosing a reason.": "Eine Absage nennt den Grund, sagt, was vor der nächsten Anfrage zu prüfen ist, und zeigt eine ähnliche Wohnung. Hier treffen sich beide Produkte: In Raumfinder Desk können Vermieter nicht ablehnen, ohne einen Grund zu wählen.",
    "Work out the monthly cost of a flat, once in German and once in English": "Die monatlichen Kosten einer Wohnung ermitteln, einmal auf Deutsch und einmal auf Englisch",
    "Correct answers and time per language": "Richtige Antworten und Zeit pro Sprache",
    "Choose between two similar flats, one from a verified provider": "Zwischen zwei ähnlichen Wohnungen wählen, eine davon von einem verifizierten Anbieter",
    "Choice, and whether the tick is named as a reason": "Wahl und ob der Haken als Grund genannt wird",
    "Set up a search with alerts and react to the first ones": "Eine Suche mit Benachrichtigungen einrichten und auf die ersten reagieren",
    "Share of alerts that lead to a saved flat or a request": "Anteil der Benachrichtigungen, die zu einer gespeicherten Wohnung oder einer Anfrage führen",
    "Reviews do not replace interviews, but they show clearly where people lose patience.": "Bewertungen ersetzen keine Interviews, aber sie zeigen deutlich, wo Menschen die Geduld verlieren.",
    "For tenants, the hardest part starts after the request, so the status needs as much design work as the search.": "Für Mieter beginnt der schwierigste Teil nach der Anfrage. Deshalb braucht der Status genauso viel Designarbeit wie die Suche.",
    "Talk to people who are looking for a flat right now, then test the prototype with them against the three hypotheses.": "Mit Menschen sprechen, die gerade eine Wohnung suchen, und den Prototyp dann mit ihnen anhand der drei Hypothesen testen.",
    "Now see the other side: how landlords review requests and choose their tenant.": "Sehen Sie jetzt die andere Seite: wie Vermieter Anfragen prüfen und ihre Mieter auswählen.",
    "One page with one goal: turn visitors into app downloads.": "Eine Seite mit einem Ziel: aus Besuchern App-Downloads machen.",
    // end of the App case
    // legal notice (impressum.html)
    "Legal Notice": "Impressum",
    "Legal Notice, Mykyta Tsivkunov": "Impressum, Mykyta Tsivkunov",
    "Information pursuant to § 5 DDG": "Angaben gemäß § 5 DDG",
    // privacy policy (datenschutz.html)
    "Privacy Policy": "Datenschutz",
    "Privacy Policy, Mykyta Tsivkunov": "Datenschutz, Mykyta Tsivkunov",
    "1. Controller": "1. Verantwortlicher",
    "The controller responsible for data processing on this website within the meaning of the General Data Protection Regulation (GDPR) is:": "Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:",
    "Germany": "Deutschland",
    "Email:": "E-Mail:",
    "Phone:": "Telefon:",
    "2. Hosting by GitHub Pages": "2. Hosting durch GitHub Pages",
    "This website is hosted by GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. When you visit the website, GitHub automatically processes data that your browser transmits, in particular your IP address, the date and time of the request, the page requested, the referring page and the browser and operating system used (server log files). This is necessary to deliver the website and to keep it secure and stable.": "Diese Website wird bei GitHub Pages gehostet, einem Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf der Website verarbeitet GitHub automatisch Daten, die Ihr Browser übermittelt, insbesondere Ihre IP-Adresse, Datum und Uhrzeit des Abrufs, die aufgerufene Seite, die zuvor besuchte Seite (Referrer) sowie den verwendeten Browser und das Betriebssystem (Server-Logfiles). Dies ist erforderlich, um die Website auszuliefern und ihre Sicherheit und Stabilität zu gewährleisten.",
    "The legal basis is Art. 6(1)(f) GDPR; my legitimate interest lies in presenting this website reliably and securely. GitHub may process the data in the USA. GitHub, Inc. is certified under the EU-U.S. Data Privacy Framework, on the basis of which the European Commission has recognised an adequate level of data protection (Art. 45 GDPR).": "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse liegt in einer zuverlässigen und sicheren Bereitstellung dieser Website. GitHub kann die Daten in den USA verarbeiten. Die GitHub, Inc. ist nach dem EU-U.S. Data Privacy Framework zertifiziert, auf dessen Grundlage die Europäische Kommission ein angemessenes Datenschutzniveau festgestellt hat (Art. 45 DSGVO).",
    "More information can be found in GitHub's privacy statement:": "Weitere Informationen finden Sie in der Datenschutzerklärung von GitHub:",
    "3. Contacting me": "3. Kontaktaufnahme",
    "If you contact me by email or phone, I process the data you provide (for example your name, email address, phone number and the content of your message) in order to answer your enquiry. The legal basis is Art. 6(1)(b) GDPR if your enquiry is aimed at concluding a contract (for example an employment contract), and otherwise Art. 6(1)(f) GDPR, based on my legitimate interest in answering enquiries. I delete the data as soon as it is no longer needed for this purpose, unless statutory retention obligations apply.": "Wenn Sie mich per E-Mail oder Telefon kontaktieren, verarbeite ich die von Ihnen mitgeteilten Daten (zum Beispiel Name, E-Mail-Adresse, Telefonnummer und den Inhalt Ihrer Nachricht), um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage auf den Abschluss eines Vertrags (zum Beispiel eines Arbeitsvertrags) gerichtet ist, und im Übrigen Art. 6 Abs. 1 lit. f DSGVO auf Grundlage meines berechtigten Interesses an der Beantwortung von Anfragen. Ich lösche die Daten, sobald sie für diesen Zweck nicht mehr erforderlich sind, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.",
    "4. No cookies, analytics or tracking": "4. Keine Cookies, keine Analyse, kein Tracking",
    "This website does not use cookies, analytics tools or tracking technologies and does not embed any third-party content. The fonts are loaded from this website's own server; no connection to Google or any other font provider is made.": "Diese Website verwendet keine Cookies, keine Analyse-Tools und keine Tracking-Technologien und bindet keine Inhalte von Drittanbietern ein. Die Schriftarten werden vom Server dieser Website geladen; eine Verbindung zu Google oder anderen Schriftanbietern wird nicht hergestellt.",
    "5. Settings stored in your browser": "5. In Ihrem Browser gespeicherte Einstellungen",
    "So that the website remembers your choice of language (English or German) and your animation setting, it saves them in your browser's local storage. It also notes in the session storage that the loading screen has already been shown, so that it does not appear again on every page. This information stays on your device, is not transmitted to me or to third parties and contains no personal data. You can delete it at any time in your browser settings. The legal basis is § 25(2) no. 2 of the German Telecommunications Digital Services Data Protection Act (TDDDG), as this storage is strictly necessary to provide the function you have requested.": "Damit die Website Ihre Sprachwahl (Englisch oder Deutsch) und Ihre Einstellung zu Animationen behält, speichert sie diese im lokalen Speicher (Local Storage) Ihres Browsers. Außerdem vermerkt sie im Sitzungsspeicher (Session Storage), dass der Ladebildschirm bereits angezeigt wurde, damit er nicht auf jeder Seite erneut erscheint. Diese Informationen bleiben auf Ihrem Gerät, werden weder an mich noch an Dritte übermittelt und enthalten keine personenbezogenen Daten. Sie können sie jederzeit in den Einstellungen Ihres Browsers löschen. Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG, da diese Speicherung unbedingt erforderlich ist, um die von Ihnen gewünschte Funktion bereitzustellen.",
    "6. Links to other websites": "6. Links zu anderen Websites",
    "This website contains links to my profiles on LinkedIn and Behance. These are plain links: no data is transferred to these services until you click one. From then on, the privacy policy of the respective provider applies.": "Diese Website enthält Links zu meinen Profilen bei LinkedIn und Behance. Es handelt sich um einfache Links: Erst wenn Sie einen davon anklicken, werden Daten an den jeweiligen Dienst übertragen. Ab dann gilt die Datenschutzerklärung des jeweiligen Anbieters.",
    "7. Encryption": "7. Verschlüsselung",
    "For security reasons, this website uses TLS encryption (HTTPS). You can recognise an encrypted connection by the https:// at the start of the address and the lock symbol in your browser.": "Aus Sicherheitsgründen nutzt diese Website eine TLS-Verschlüsselung (HTTPS). Eine verschlüsselte Verbindung erkennen Sie am https:// am Anfang der Adresse und am Schloss-Symbol in Ihrem Browser.",
    "8. Your rights": "8. Ihre Rechte",
    "Under the GDPR you have the right to access your personal data (Art. 15), to rectification (Art. 16), to erasure (Art. 17), to restriction of processing (Art. 18), to data portability (Art. 20) and to object to processing based on Art. 6(1)(f) GDPR (Art. 21). To exercise these rights, simply contact me using the details above.": "Nach der DSGVO haben Sie das Recht auf Auskunft über Ihre personenbezogenen Daten (Art. 15), auf Berichtigung (Art. 16), auf Löschung (Art. 17), auf Einschränkung der Verarbeitung (Art. 18), auf Datenübertragbarkeit (Art. 20) sowie auf Widerspruch gegen eine Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (Art. 21). Um diese Rechte auszuüben, wenden Sie sich einfach über die oben genannten Kontaktdaten an mich.",
    "You also have the right to lodge a complaint with a data protection supervisory authority (Art. 77 GDPR). The authority responsible for me is:": "Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO). Für mich zuständig ist:",
    "Last updated: December 2026": "Stand: Dezember 2026"
  };
  // composed labels: case.js names a closed key-decision picture "Show <title>"
  const PATTERNS = [[/^Show (.+)$/, (m) => '„' + tr(m[1]) + '“ anzeigen']];
  const ATTRS = ['aria-label', 'alt', 'title', 'placeholder'];
  const root = document.documentElement;
  const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };

  let lang = store('mt-lang') === 'de' ? 'de' : 'en';
  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  function tr(s) {
    const k = norm(s);
    if (!k) return s;
    let v = DE[k];
    if (v === undefined) for (const [re, fn] of PATTERNS) { const m = k.match(re); if (m) { v = fn(m); break; } }
    if (v === undefined) return s;
    const lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0];
    return lead + v + trail;
  }

  const textOrig = new Map(), attrOrig = new Map();   // node → English (and the German put there), element → { attr: English }
  const skip = (el) => !el || el.closest('script, style, :not(html)[lang="de"]');
  function doText(n) {
    if (skip(n.parentElement)) return;
    const v = n.nodeValue, t = tr(v);
    if (t !== v) { textOrig.set(n, [v, t]); n.nodeValue = t; }
  }
  function doAttrs(el) {
    if (skip(el)) return;
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (!v) continue;
      const t = tr(v);
      if (t === v) continue;
      const o = attrOrig.get(el) || {}; o[a] = [v, t]; attrOrig.set(el, o);
      el.setAttribute(a, t);
    }
  }
  function walk(node) {
    if (node.nodeType === 3) { doText(node); return; }
    if (node.nodeType !== 1) return;
    doAttrs(node);
    const tw = document.createTreeWalker(node, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) n.nodeType === 3 ? doText(n) : doAttrs(n);
  }

  // a node removed from the page no longer needs its English kept (header menus are rebuilt on every hover, nav.js)
  function forget(node) {
    if (node.isConnected) return;
    if (node.nodeType === 3) { textOrig.delete(node); return; }
    if (node.nodeType !== 1) return;
    attrOrig.delete(node);
    if (!textOrig.size && !attrOrig.size) return;
    const tw = document.createTreeWalker(node, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) n.nodeType === 3 ? textOrig.delete(n) : attrOrig.delete(n);
  }

  let titleEn = null, descEn = null;
  const desc = document.querySelector('meta[name="description"]');
  const mo = new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'childList') { m.removedNodes.forEach(forget); m.addedNodes.forEach(walk); }
      else if (m.type === 'characterData') doText(m.target);
      else if (m.type === 'attributes') doAttrs(m.target);
    }
  });

  function toDe() {
    titleEn = document.title; document.title = tr(titleEn);
    if (desc) { descEn = desc.content; desc.content = tr(descEn); }
    walk(document.body);
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  function toEn() {
    mo.disconnect();
    if (titleEn !== null) document.title = titleEn;
    if (desc && descEn !== null) desc.content = descEn;
    textOrig.forEach(([en, de], n) => { if (n.nodeValue === de) n.nodeValue = en; });
    attrOrig.forEach((o, el) => { for (const a in o) if (el.getAttribute(a) === o[a][1]) el.setAttribute(a, o[a][0]); });
    textOrig.clear(); attrOrig.clear();
  }

  // ----- switches (main page header; on the case page shell, below) -----
  // Case pages, Impressum, Datenschutz, 404 (case.css, .cs-nav): the same cell at the right end of the header, added here so every
  // page built on that shell gets it from its header alone. Widths: header.js, applied by case.js (layoutHeader).
  const csNav = document.querySelector('.cs-nav[data-hdr]');
  if (csNav) {
    csNav.insertAdjacentHTML('beforeend', '<div class="hd-ctl cell glass g-frosted tone rise" style="--d: 360ms">' +
      '<div class="hd-lang" role="group" aria-label="Language"><button type="button" class="hd-btn" data-set-lang="en" lang="en" aria-pressed="true">EN</button>' +
      '<span class="hd-sep" aria-hidden="true">|</span><button type="button" class="hd-btn" data-set-lang="de" lang="de" aria-pressed="false">DE</button></div>' +
      '<button type="button" class="hd-btn hd-motion" role="switch" aria-checked="true" data-motion><span>Animation</span><i class="hd-sw" aria-hidden="true"></i></button>' +
      '</div>');
  }
  const langBtns = Array.from(document.querySelectorAll('[data-set-lang]'));
  const motionBtn = document.querySelector('[data-motion]');
  function paint() {
    langBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
    if (motionBtn) motionBtn.setAttribute('aria-checked', String(!window.mtNoMotion()));
  }

  function setLang(next) {
    if (next === lang) return;
    lang = next; store('mt-lang', lang);
    root.lang = lang;
    if (lang === 'de') toDe(); else toEn();
    paint();
    window.dispatchEvent(new CustomEvent('mt-lang', { detail: lang }));
  }
  langBtns.forEach((b) => b.addEventListener('click', () => setLang(b.dataset.setLang)));
  if (motionBtn) motionBtn.addEventListener('click', () => {
    // the switch shows what is in effect (the system's Reduce Motion included) and flips it; motion-on overrides that setting
    const off = !window.mtNoMotion();
    root.classList.toggle('no-motion', off);
    root.classList.toggle('motion-on', !off);
    store('mt-motion', off ? 'off' : 'on');
    paint();
    window.dispatchEvent(new CustomEvent('mt-motion', { detail: off ? 'off' : 'on' }));
  });

  window.mtI18n = { lang: () => lang, t: (s) => (lang === 'de' ? tr(s) : s) };
  root.lang = lang;
  if (lang === 'de') toDe();
  paint();
  root.classList.remove('i18n-wait');
})();
