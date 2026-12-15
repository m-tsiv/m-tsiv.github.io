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
    "Motion": "Animation",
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
    "Augsburg, Germany Available from January 2027 Full-time": "Augsburg, Deutschland     Verfügbar ab Januar 2027     Vollzeit",
    "Case Studies": "Case Studies",
    "A selection of recent projects in UX/UI under one ecosystem \"Raumfinder\" - Desk, App and Landing Page.": "Eine Auswahl aktueller UX/UI-Projekte rund um das Raumfinder-Ökosystem: Desk, App und Landingpage.",
    "Web platform": "Webplattform",
    "A platform for landlords to publish listings, handle applications and choose the right tenant in one place. I designed the full flow: creating listings, accepting or declining applications, shortlisting candidates and inviting them to viewings. A daily dashboard shows today's tasks and AI assistant tips, and a statistics section gives an overview of performance for any selected period.": "Eine Plattform, auf der Vermieter an einem Ort Inserate veröffentlichen, Bewerbungen bearbeiten und den passenden Mieter auswählen. Ich habe den gesamten Ablauf gestaltet: Inserate erstellen, Bewerbungen annehmen oder ablehnen, Kandidaten in die engere Wahl nehmen und zu Besichtigungen einladen. Ein tägliches Dashboard zeigt die Aufgaben des Tages und Tipps des KI-Assistenten, und ein Statistikbereich gibt einen Überblick über die Performance für einen beliebigen Zeitraum.",
    "View Case": "Case Study ansehen",
    "Coming Soon": "Demnächst",
    // 404 page (404.html)
    "Page Not Found, Mykyta Tsivkunov": "Seite nicht gefunden, Mykyta Tsivkunov",
    "Page not found": "Seite nicht gefunden",
    "Go back home": "Zur Startseite",
    "Mobile app": "Mobile App",
    "A mobile app for people searching for an apartment, built as the tenant side of the Raumfinder ecosystem. I designed the search with filters, listing details and the viewing request flow, so applying for a flat takes a few taps instead of long email threads. Requests land directly in the landlord platform, which connects both sides of the process.": "Eine mobile App für Wohnungssuchende, die Mieterseite des Raumfinder-Ökosystems. Ich habe die Suche mit Filtern, die Inseratsdetails und den Ablauf der Besichtigungsanfrage gestaltet, sodass eine Bewerbung um eine Wohnung nur ein paar Taps statt langer E-Mail-Verläufe braucht. Anfragen landen direkt in der Vermieterplattform, die so beide Seiten des Prozesses verbindet.",
    "Landing page": "Landingpage",
    "A landing page with one goal: turn visitors into app downloads. I defined the page structure and message hierarchy, and designed the visuals and the call to action so the value of the app is clear within the first screen. It completes the Raumfinder ecosystem as the entry point for new users.": "Eine Landingpage mit einem Ziel: Besucher zu App-Downloads zu bewegen. Ich habe die Seitenstruktur und die Hierarchie der Botschaften festgelegt und die Visuals sowie den Call to Action so gestaltet, dass der Nutzen der App schon auf dem ersten Screen klar wird. Sie vervollständigt das Raumfinder-Ökosystem als Einstiegspunkt für neue Nutzer.",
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
    "LET´S WORK TOGETHER": "LASSEN SIE UNS ZUSAMMEN\u00ADARBEITEN",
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
    "Download CV": "Lebenslauf",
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
    "Raumfinder Desk, the statistics screen: four key figures (rent income in October, let flats, average net rent per square metre, average days to let), a bar chart of rent income over the last 12 months, a funnel from views to letting and the start of a performance table per listing.": "Raumfinder Desk, der Statistik-Screen: vier Kennzahlen (Mieteinnahmen im Oktober, vermietete Wohnungen, durchschnittliche Nettokaltmiete pro Quadratmeter, durchschnittliche Tage bis zur Vermietung), ein Balkendiagramm der Mieteinnahmen der letzten 12 Monate, ein Funnel von den Aufrufen bis zur Vermietung und der Anfang einer Performance-Tabelle pro Inserat.",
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
    "Filter chips with counts: all 12, open 3, no reaction for over 48 hours 4, documents complete 5, income at least three times the warm rent 5.": "Filter-Chips mit Zahlen: alle 12, offen 3, seit über 48 Stunden keine Reaktion 4, Unterlagen vollständig 5, Einkommen mindestens das Dreifache der Warmmiete 5.",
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
  // Case pages, Impressum, Datenschutz, 404 (case.css, .cs-nav): the same switches at the right end of the name cell, added
  // here so every page built on that shell gets them from its header alone. Buttons cannot sit inside the name link, so the
  // link is wrapped in a cell box (.cs-logo-cell) that holds both; case.js (layoutHeader) decides what fits, as script.js
  // does on the main page, and dissolves them once the page scrolls.
  const csLogo = document.querySelector('.cs-nav[data-hdr] > a.cs-logo');
  if (csLogo) {
    const cellBox = document.createElement('div');
    cellBox.className = 'cs-logo-cell';
    csLogo.replaceWith(cellBox);
    cellBox.appendChild(csLogo);
    cellBox.insertAdjacentHTML('beforeend', '<div class="hd-ctl rise" style="--d: 160ms"><div class="hd-ctl-in">' +
      '<div class="hd-lang" role="group" aria-label="Language"><button type="button" class="hd-btn" data-set-lang="en" lang="en" aria-pressed="true">EN</button>' +
      '<span class="hd-sep" aria-hidden="true">|</span><button type="button" class="hd-btn" data-set-lang="de" lang="de" aria-pressed="false">DE</button></div>' +
      '<button type="button" class="hd-btn hd-motion" role="switch" aria-checked="true" data-motion><span>Motion</span><i class="hd-sw" aria-hidden="true"></i></button>' +
      '</div></div>');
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
