# BigMap – McDonald's Deutschland Tracker

BigMap ist eine interaktive React-Anwendung, die alle **McDonald's Standorte in Deutschland** visualisiert.  
Ziel ist es, Besuche zu dokumentieren, Fortschritte zu tracken und spielerisch ganz Deutschland zu „erobern“.

---

## 🚀 Features

- **Kartenansicht** mit allen McDonald's-Filialen in Deutschland  
- **Standort-Details**: Öffnungszeiten, Adresse, weitere Infos  
- **Besuchs-Tracker**: Markiere besuchte Restaurants als „erledigt“  
- **Regionale Färbung**: Bereiche auf der Karte färben sich **grün**, wenn der nächste McDonald's besucht wurde  
- **Account-System** mit vorgefertigten Accounts zur Anmeldung  
- **Fortschrittsanzeige**: Überblick, wie viele Restaurants bereits besucht wurden  

---

## 📚 Inhaltsverzeichnis

- [Features](#-features)  
- [Technologien](#-technologien)  
- [Installation](#-installation)  
- [Nutzung](#-nutzung)  
- [Struktur](#-struktur)  
- [Hinweis](#-hinweis)

---

## 🛠️ Technologien

- **React** (Frontend-Framework)  
- **Leaflet.js** (Kartenbibliothek)  
- **GeoJSON** (Datenbasis der Standorte)  
- **CSS/Styled Components** (UI-Design)  

---

## ⚙️ Installation

1. Repository klonen:

```bash
git clone https://github.com/<username>/BigMap.git
cd BigMap
```

2. Abhängigkeiten installieren:

```bash
npm install
```

3. Entwicklungsserver starten:

```bash
npm start
```

4. Anwendung öffnen unter:  
[http://localhost:3000](http://localhost:3000)

---

## 📖 Nutzung

1. Mit einem der vordefinierten Accounts anmelden.  
2. Karte erkunden und auf einen McDonald's klicken.  
3. Standort als „besucht“ markieren.  
4. Fortschrittsanzeige beobachten – und sehen, wie sich die Karte dynamisch einfärbt.  

---

## 📂 Struktur

```
root
├─ public/          # Statische Dateien
├─ src/
│  ├─ components/   # React-Komponenten (Karte, Tracker, Account)
│  ├─ data/         # GeoJSON-Daten mit Standorten
│  ├─ pages/        # Hauptseiten (Login, Map, Dashboard)
│  ├─ services/     # Account-Logik, State-Management
│  ├─ App.js        # Haupteinstieg
│  └─ index.js      # Render-Entry
└─ package.json
```

---

## ⚠️ Hinweis

- Das Account-System basiert aktuell auf **statischen Accounts** (kein produktives Auth-System).  
- Die Standortdaten beziehen sich ausschließlich auf **Deutschland**.  
- Dieses Projekt ist ein **privates Hobbyprojekt** und steht nicht in Verbindung mit McDonald's.
