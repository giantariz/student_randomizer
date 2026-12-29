# Εξαρτήσεις

## Είσοδοι και έξοδοι

- **Τεχνική στοίβα:** Στατική web εφαρμογή (HTML/CSS/JS).
- **Εξαρτήσεις (Second Brain):** `depends_on`: [systems/netlify/tyxaia, systems/cloud/firebase-student-randomizer, Firebase SDK CDN].
- **Καταναλωτές / έξοδοι:** `feeds`: [Firestore classes και sessionHistory ανά χρήστη, browser session/cache, GoatCounter landing analytics].
- **Αρχεία αναφοράς:** [Αρχιτεκτονική](ARCHITECTURE.md).

## Επιπτώσεις

- **Επίπτωση αλλαγών:** αλλαγές στα βασικά αρχεία (index.html, simple.html, advanced.html, js/animation.js) μπορούν να επηρεάσουν άμεσα τη ροή χρήστη ή εξωτερικές συνδέσεις.
- **Ασφαλής έλεγχος:** Αν λείπει όνομα έλεγξε ενεργό τμήμα και αποκλεισμούς. Μη φορτώσεις πραγματική λίστα τάξης για δοκιμή. Επιβεβαίωσε κάθε αλλαγή πρώτα σε συνθετικά δεδομένα χωρίς πραγματική εγγραφή.
