# 🎲 Student Randomizer

## Σκοπός

Επιλογή μαθητών με Simple/Advanced mode και προαιρετική cloud αποθήκευση τάξεων και ιστορικού σε Firebase. Τεχνολογία: Στατική web εφαρμογή (HTML/CSS/JS). Τρέχον τοπικό αντίγραφο: `GitHub-Documentation/student_randomizer` (έκδοση `7717220`, κατάσταση μητρώου: active). Δεν καλύπτει αυτόματες αλλαγές σε παραγωγή ή εξωτερικές υπηρεσίες χωρίς ρητή έγκριση.

## Γρήγορη εκκίνηση

1. Επιβεβαίωσε ότι βρίσκεσαι στον σωστό φάκελο (`GitHub-Documentation/student_randomizer`).
2. Πρώτη ασφαλής ενέργεια ανάγνωσης: Για γρήγορη κλήρωση χρησιμοποίησε Simple Mode. Για τμήματα και διαχείριση λίστας άνοιξε Advanced Mode. Έλεγξε τους συμμετέχοντες πριν από κάθε επιλογή.
3. Διακοπή: κλείσε το παράθυρο ή την τοπική διεργασία χωρίς αποθήκευση ή αποστολή αλλαγών.

## Χάρτης

- [Οδηγίες για AI](AGENTS.md)
- [Ιστορικό αλλαγών](CHANGELOG.md)
- [Οδηγός χρήσης](docs/human/USER_GUIDE.md)
- [Εγκατάσταση](docs/human/INSTALLATION.md)
- [Διάγνωση](docs/human/TROUBLESHOOTING.md)
- [Ανάκτηση](docs/human/RECOVERY.md)

Εφαρμογή τυχαίας επιλογής μαθητή/ριας για χρήση στην τάξη. Διαθέτει δύο κύριες λειτουργίες: **Simple Mode** για άμεση χρήση χωρίς καμία ρύθμιση και **Advanced Mode** για πλήρη διαχείριση τάξης με αποθήκευση, στατιστικά και cloud sync.

---

## Πίνακας Περιεχομένων

- [Λειτουργίες](#λειτουργίες)
- [Αυθεντικοποίηση](#αυθεντικοποίηση)
- [Επιλογέας (Picker)](#επιλογέας-picker)
- [Δεδομένα & Αποθήκευση](#δεδομένα--αποθήκευση)
- [Εξαγωγή / Εισαγωγή](#εξαγωγή--εισαγωγή)
- [Τεχνολογίες](#τεχνολογίες)
- [Δομή αρχείων](#δομή-αρχείων)
- [Εκκίνηση](#εκκίνηση)
- [Firebase](#firebase)
- [Analytics](#analytics)

---

## Λειτουργίες

### Simple Mode (`simple.html`)

Γρήγορη χρήση χωρίς οποιαδήποτε ρύθμιση ή σύνδεση.

- **Ρύθμιση**: Ορίζεις πόσους/ες μαθητές/ριες έχεις (1–200) και πατάς «▶ ΕΝΑΡΞΗ»
- **Ονομασία**: Οι μαθητές/ριες εμφανίζονται ως «Μαθητής/ρια 1», «Μαθητής/ρια 2», κ.ο.κ.
- **Αλλαγή πλήθους**: Κουμπί «🔢 Αλλαγή πλήθους» επιστρέφει στην οθόνη ρύθμισης χωρίς να χάνει τις επιλογές
- **Κατάσταση καρτών**:
  - 🟢 Στο pool — δεν έχει κληθεί
  - 🟠 Κλήθηκε αυτόν τον γύρο
  - ⚫ Απών/ούσα — εξαιρείται αυτόματα
- **Ιστορικό session**: Αριθμημένη λίστα κλήσεων με ώρα (ΩΩ:ΛΛ:ΔΔ)
- **Μετρητής**: Badge «X / Y επιλέχθηκαν» ενημερώνεται σε πραγματικό χρόνο
- **Χωρίς σύνδεση, χωρίς αποθήκευση** — όλα τα δεδομένα χάνονται όταν κλείσει το tab

---

### Advanced Mode (`advanced.html`)

Πλήρης διαχείριση τάξης με ονόματα, στατιστικά και cloud sync.

#### Διαχείριση Τμημάτων
- Δημιουργία, μετονομασία και διαγραφή τμημάτων
- Εναλλαγή τμήματος από το sidebar (αποθηκεύει αυτόματα το ιστορικό του τρέχοντος session πριν αλλάξει)
- Κάθε τμήμα αποθηκεύει ξεχωριστά ονόματα μαθητών/ριών, ιστορικό κλήσεων και session

#### Διαχείριση Μαθητών/ριών
- **Προσθήκη ένα-ένα**: Πεδίο κειμένου + κουμπί «+ Προσθήκη» (ή Enter)
- **Paste Λίστα** (`📋 Paste Λίστα`): Επικόλληση ολόκληρης λίστας ονομάτων (ένα όνομα ανά γραμμή). Αν υπάρχουν ήδη μαθητές/ριες, εμφανίζεται dialog με επιλογές **Merge** (προσθήκη) ή **Replace** (αντικατάσταση)
- **Γρήγορη Δημιουργία** (`⚡ Γρήγορη Δημιουργία`): Δημιουργεί numbered λίστα (Μαθητής/ρια 1, 2, 3...) χωρίς ονόματα — ίδιο με Simple Mode αλλά μέσα στο Advanced. Δίνει επιλογή αποθήκευσης ή προσωρινής χρήσης (για συνδεδεμένους χρήστες)
- **Διαγραφή μαθητή/ριας**: Long-press ή κουμπί διαγραφής στην κάρτα

#### Στατιστικά ανά Μαθητή/ρια
Κάθε μαθητής/ρια παρακολουθεί:
- `totalCalls`: Συνολικές κλήσεις από την αρχή
- `callsThisWeek`: Κλήσεις τρέχουσας εβδομάδας (επαναφέρονται αυτόματα μετά από 7 μέρες)
- `callsThisMonth`: Κλήσεις τρέχοντος μήνα (επαναφέρονται μετά από 30 μέρες)
- `lastCalledAt`: Timestamp τελευταίας κλήσης

#### Ρυθμίσεις (Sidebar)
- **Μοναδικές επιλογές ανά γύρο** (Unique Mode): Κάθε μαθητής/ρια επιλέγεται ακριβώς μία φορά πριν επαναληφθεί ο γύρος. Αποθηκεύεται στο localStorage.
- **⚖️ Fair Mode**: Μαθητές/ριες με λιγότερες κλήσεις αυτή την εβδομάδα έχουν μεγαλύτερη πιθανότητα επιλογής (weighted random). Αποθηκεύεται στο localStorage.

#### Γύροι (Rounds)
Όταν ο Unique Mode είναι ενεργός και κληθούν **όλοι/ες** οι παρόντες/παρούσες:
- Εμφανίζεται modal «🏁 Γύρος X ολοκληρώθηκε!»
- Επιλογές: «Αργότερα» (επιστρέφει στο κανονικό UI) ή «🎲 Επιλογή τώρα» (ξεκινά τον επόμενο γύρο αμέσως)
- Ο αριθμός γύρου (`roundNumber`) παρακολουθείται και αποθηκεύεται στο ιστορικό session

#### Ιστορικό Sessions
- Ο δεξιός πίνακας δείχνει τις κλήσεις **σήμερα** σε πραγματικό χρόνο
- Κάθε session αποθηκεύεται αυτόματα (με έως 100 τελευταία sessions) όταν αλλάζει τμήμα ή γίνεται Reset
- Κάθε καταχώρηση περιλαμβάνει: ημερομηνία, τμήμα, λίστα κλήθηκαν, λίστα απόντων, mode, picker type, αριθμό γύρων, διάρκεια session

#### Δημιουργία Ομάδων
- Κουμπί «👥 Δημιουργία ομάδων» (μόνο για παρόντες/παρούσες μαθητές/ριες)
- Δύο τρόποι: **ανά μέγεθος ομάδας** ή **ανά αριθμό ομάδων**
- Εμφανίζει overlay με τυχαία ανακατεμένες ομάδες

#### Μεταφορά Δεδομένων (Guest → Λογαριασμός)
Αν χρησιμοποίησες ως επισκέπτης και μετά συνδεθείς, εμφανίζεται dialog προσφοράς μεταφοράς των in-memory τάξεων στον λογαριασμό σου (Firestore).

---

### Κοινά Χαρακτηριστικά (και στα δύο modes)

| Χαρακτηριστικό | Περιγραφή |
|----------------|-----------|
| **Neon / Kino picker** | Δύο στυλ κλήρωσης — βλ. [ενότητα Picker](#επιλογέας-picker) |
| **Unique Mode** | Κάθε μαθητής/ρια κλείνεται μία φορά πριν επαναληφθεί ο γύρος |
| **Σήμανση Απόντων** | Κλικ σε κάρτα → γίνεται ⚫ και αποκλείεται από κλήρωση |
| **Αναίρεση (Undo)** | Αναιρεί **την τελευταία κλήση** και επιστρέφει τον/την μαθητή/ρια στο pool |
| **Reset Session** | Επαναφορά γύρου — ζητά επιβεβαίωση πριν εκτελεστεί |
| **Θέμα** | Εναλλαγή σκοτεινού / ανοιχτού — αποθηκεύεται (localStorage) |
| **Ήχοι & Mute** | Ήχοι ανά picker mode · κουμπί 🔊/🔇 για σίγαση · αποθηκεύεται |
| **Μετρητής** | Badge «X / Y επιλέχθηκαν» ορατό σε κάθε στιγμή |

---

## Αυθεντικοποίηση

Το Advanced Mode υποστηρίζει τρεις καταστάσεις:

### 👤 Επισκέπτης (Guest)
- Κανένα login απαιτείται
- Τα δεδομένα αποθηκεύονται **μόνο στη μνήμη** (χάνονται με reload ή κλείσιμο tab)
- Δεν γράφεται τίποτα στο localStorage ή Firestore
- Κουμπί «Σύνδεση» στο banner ανοίγει την οθόνη login ανά πάσα στιγμή

### 🔐 Συνδεδεμένος Χρήστης (Authenticated)
Τρεις τρόποι σύνδεσης:
1. **Google** (Google OAuth popup)
2. **Email & Κωδικός — Σύνδεση** (υπάρχων λογαριασμός)
3. **Email & Κωδικός — Εγγραφή** (νέος λογαριασμός, κωδικός ≥ 6 χαρακτήρες)

Τα δεδομένα συγχρονίζονται αυτόματα με Firestore σε κάθε αλλαγή (add/edit/delete τμήματος ή μαθητή/ριας, αποθήκευση session).

### ↪️ Μεταφορά Guest → Λογαριασμός
Αν δημιουργηθούν τάξεις ως επισκέπτης και ο χρήστης στη συνέχεια συνδεθεί, εμφανίζεται dialog με επιλογή μεταφοράς (push to Firestore).

---

## Επιλογέας (Picker)

Η επιλογή αποθηκεύεται στο localStorage και ισχύει για την επόμενη φορά που ανοίξει η εφαρμογή.

### ⚡ Neon Pulse
- Κινούμενο κείμενο που αλλάζει με επιτάχυνση και μετά επιβραδύνει σταδιακά
- Τυχαίος αριθμός βημάτων (18–28) με τυχαία συνολική διάρκεια (3.3–7 δευτ.)
- Ηχητικό εφέ: ηλεκτρονικό «blip» σε κάθε αλλαγή, ascending chord στον νικητή
- Ο νικητής εμφανίζεται με glow animation

### 🎰 Kino
- Πλέγμα καρτών — μία-μία ανάβουν με τυχαία σειρά
- Αλγόριθμος αντι-επανάληψης: δεν ανάβει η ίδια κάρτα δύο φορές στη σειρά
- Auto-fit: μακριά ονόματα συρρικνώνονται αυτόματα (min 14px) για να χωρούν στην κάρτα
- Τυχαίος αριθμός βημάτων (14–21) με τυχαία διάρκεια (3.7–8 δευτ.)
- Ηχητικό εφέ: μηχανικό «click» σε κάθε highlight, lottery fanfare στον νικητή
- Δείχνει όλους τους μαθητές/ριες (με τα status τους) στο overlay

### Fair Mode & Picker
Όταν το Fair Mode είναι ενεργό, ο νικητής επιλέγεται **πριν** ξεκινήσει η κινούμενη κλήρωση (weighted random με βάση `callsThisWeek`). Η κλήρωση ακολουθεί κανονικά αλλά σταματά στο pre-selected αποτέλεσμα.

### Ήχοι (Web Audio API)
Δεν χρησιμοποιείται κανένα εξωτερικό αρχείο ήχου — όλοι οι ήχοι παράγονται on-the-fly με `AudioContext`:
- **Neon tick**: oscillator τύπου `square`, 700→950 Hz, 40ms
- **Neon win**: 4 `sine` oscillators σε arpeggio (A4, C#5, E5, A5)
- **Kino tick**: oscillator τύπου `triangle`, 180–320 Hz (τυχαίο), 80ms
- **Kino win**: 4 `triangle` oscillators σε C5-E5-G5-C6 fanfare

---

## Δεδομένα & Αποθήκευση

### LocalStorage Keys

| Key | Περιεχόμενο |
|-----|-------------|
| `sr_data` | Κύρια δεδομένα εφαρμογής (τάξεις, μαθητές, ιστορικό sessions) — μόνο για authenticated |
| `sr_session` | Τρέχον session (pool, called, absent, history, roundNumber) — επαναφέρεται σε reload |
| `sr_theme` | `'light'` ή `'dark'` |
| `sr-unique-mode` | `'true'` ή `'false'` |
| `sr-fair-mode` | `'true'` ή `'false'` |
| `sr-picker-type` | `'neon'` ή `'kino'` |
| `sr-muted` | `'true'` ή `'false'` |

> **Σημείωση**: Στο guest mode τα `sr_data` και `sr_session` δεν γράφονται — τα δεδομένα ζουν αποκλειστικά στη μνήμη.

### Firestore Structure (για authenticated χρήστες)

```
users/
  {uid}/
    classes/
      {classId}          ← document
        name: string
        students: [{ id, name, totalCalls, position }]
        updatedAt: Timestamp
    sessionHistory/
      {historyId}        ← document
        className: string
        classId: string
        calledStudents: string[]
        calls: [{ studentId, name, pickedAt, roundNumber, wasUndo }]
        absentStudents: [{ studentId, name }]
        mode: 'unique' | 'repeat'
        pickerType: 'neon' | 'kino'
        totalRounds: number
        startedAt: Timestamp
        endedAt: Timestamp
        durationSec: number
        sessionDate: string
        createdAt: Timestamp
```

---

## Εξαγωγή / Εισαγωγή

### JSON Export/Import
- **Export**: Κατεβάζει `randomizer_data.json` με όλα τα τμήματα και το ιστορικό sessions
- **Import**: Ανοίγει dialog με δύο επιλογές:
  - **Merge**: Προσθέτει τα νέα τμήματα χωρίς να διαγράψει τα υπάρχοντα (έλεγχος με `id`)
  - **Replace**: Αντικαθιστά **όλα** τα δεδομένα — μη αναστρέψιμο

### CSV Export
Εξάγει `session_history.csv` με τρεις στήλες:

| Ημερομηνία | Τμήμα | Μαθητές/ριες που κλήθηκαν |
|------------|-------|---------------------------|
| 26/5/2026  | Β2    | Παπαδόπουλος; Γεωργίου    |

Περιλαμβάνει και το τρέχον (μη αποθηκευμένο) session. Ο separator μέσα στη λίστα μαθητών/ριών είναι `;`.

---

## Τεχνολογίες

| Στρώμα | Τεχνολογία |
|--------|------------|
| Frontend | Vanilla HTML / CSS / ES Modules (χωρίς framework) |
| Auth | Firebase Authentication (Google OAuth, Email/Password) |
| Database | Cloud Firestore |
| Ήχος | Web Audio API (χωρίς εξωτερικά αρχεία) |
| Analytics | GoatCounter (ανώνυμο, χωρίς cookies) |
| Hosting | Static (χωρίς backend) |

---

## Δομή αρχείων

```
student_randomizer/
├── index.html            # Landing page (επιλογή Simple / Advanced)
├── simple.html           # Simple Mode
├── advanced.html         # Advanced Mode
│
├── css/
│   ├── variables.css     # CSS custom properties (χρώματα, spacing, shadows)
│   ├── base.css          # Reset, body, typography
│   ├── components.css    # Κοινά components (btn, input, toast, modal, cards)
│   ├── landing.css       # Landing page layout & cards
│   ├── layout.css        # Advanced Mode layout (sidebar + main)
│   ├── mode.css          # Expert mode toggle styles
│   ├── overlays.css      # Picker overlays & groups overlay
│   ├── picker.css        # Picker thumbnail (sidebar/column preview)
│   ├── simple.css        # Simple Mode–specific styles
│   └── auth.css          # Auth screen styles
│
└── js/
    ├── firebase.js        # Firebase SDK init (app, auth, db)
    ├── auth.js            # Auth state machine + Google/Email sign-in/sign-out
    ├── authScreen.js      # Auth UI overlay (Guest / Google / Email+Password)
    ├── state.js           # Shared mutable state (appData, session, flags, utils)
    ├── data.js            # localStorage read/write + session init/restore
    ├── syncFirestore.js   # Firestore CRUD (classes & session history)
    ├── picker.js          # Neon & Kino overlays + spinner logic + audio calls
    ├── animation.js       # CSS animation helpers
    ├── render.js          # DOM rendering (student grid, history, stats, buttons)
    ├── students.js        # Student CRUD + Paste List + Quick Class creation
    ├── classes.js         # Class CRUD (new, rename, delete, switch)
    ├── groups.js          # Random group generator + overlay
    ├── history.js         # Session history log viewer + delete
    ├── session.js         # Pick logic, Undo, Reset, Fair Mode weighting, round tracking
    ├── exportImport.js    # JSON & CSV export/import
    ├── modal.js           # Generic modal + confirmDialog helper
    ├── toast.js           # Toast notification system
    ├── sound.js           # Web Audio ήχοι (Neon/Kino tick & win) + mute toggle
    ├── theme.js           # Dark/light theme + localStorage
    ├── mode.js            # Expert mode (no-op, advanced.html is always expert)
    ├── main.js            # Advanced Mode entry point + auth event handling
    ├── simple-main.js     # Simple Mode entry point (self-contained)
    └── landing.js         # Landing page entry point (μόνο theme toggle)
```

---

## Εκκίνηση

Η εφαρμογή είναι **pure-static** και τρέχει απευθείας στον browser. Επειδή χρησιμοποιεί ES Modules, χρειάζεται HTTP server (το `file://` πρωτόκολλο δεν αρκεί).

```bash
# Με Python
python3 -m http.server 8080

# Με Node.js (npx)
npx serve .
```

Άνοιξε `http://localhost:8080` στον browser.

> **Σημείωση**: Το Firebase Auth χρησιμοποιεί popup για Google sign-in — τα popups πρέπει να επιτρέπονται στον browser.

---

## Firebase

Το Advanced Mode χρησιμοποιεί Firebase. Για να φτιάξεις το δικό σου project:

1. Δημιούργησε project στο [Firebase Console](https://console.firebase.google.com/)
2. Ενεργοποίησε **Authentication → Sign-in method**:
   - Google
   - Email/Password
3. Ενεργοποίησε **Firestore Database** (Production mode)
4. Πρόσθεσε Firestore Rules για να επιτρέπεται ανάγνωση/εγγραφή μόνο στον ιδιοκτήτη:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

5. Αντέγραψε τα config keys στο `js/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey:            '<FIREBASE_API_KEY>',
  authDomain:        '...',
  projectId:         '...',
  storageBucket:     '...',
  messagingSenderId: '...',
  appId:             '...',
};
```

---

## Analytics

Η εφαρμογή χρησιμοποιεί [GoatCounter](https://www.goatcounter.com/) για ανώνυμη καταγραφή page views. Δεν χρησιμοποιεί cookies και δεν παρακολουθεί προσωπικά δεδομένα. Για να χρησιμοποιήσεις δικό σου GoatCounter instance, αντικατάστησε το `data-goatcounter` URL στα HTML αρχεία ή αφαίρεσε εντελώς το `<script>` tag.
