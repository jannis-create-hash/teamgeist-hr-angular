import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MitarbeiterService } from '../mitarbeiter-service';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  alleMitarbeiter: any[] = [];
  gefilterteMitarbeiter: any[] = [];
  suchbegriff = '';
  sortSpalte = 'id';
  sortAufsteigend = true;

  addVorname = '';
  addNachname = '';
  addAbteilung = '';

  editId = 0;
  editVorname = '';
  editNachname = '';
  editAbteilung = '';

  deleteId = 0;

  @ViewChild('popupAdd') popupAdd!: ElementRef<HTMLDialogElement>;
  @ViewChild('popupEdit') popupEdit!: ElementRef<HTMLDialogElement>;
  @ViewChild('popupDelete') popupDelete!: ElementRef<HTMLDialogElement>;

  constructor(private mitarbeiterService: MitarbeiterService, private router: Router) {}

  ngOnInit() {
    this.loadMitarbeiter();
  }

  loadMitarbeiter() {
    this.mitarbeiterService.getMitarbeiter().subscribe({
      next: (data: any) => {
        this.alleMitarbeiter = data.mitarbeiter;
        this.filterTabelle();
      },
      error: () => console.log('Fehler beim Laden der Mitarbeiter')
    });
  }

  filterTabelle() {
    const suche = this.suchbegriff.toLowerCase();
    this.gefilterteMitarbeiter = this.alleMitarbeiter.filter(m =>
      (m.vorname ?? '').toLowerCase().includes(suche) ||
      (m.nachname ?? '').toLowerCase().includes(suche) ||
      (m.abteilung ?? '').toLowerCase().includes(suche)
    );
    if (this.gefilterteMitarbeiter.length > 0) {
      this.gefilterteMitarbeiter.sort((a, b) => {
        const x = String(a[this.sortSpalte] ?? '').toLowerCase();
        const y = String(b[this.sortSpalte] ?? '').toLowerCase();
        if (x < y) return this.sortAufsteigend ? -1 : 1;
        if (x > y) return this.sortAufsteigend ? 1 : -1;
        return 0;
      });
    }
  }

  sortieren(spalte: string) {
    if (this.sortSpalte === spalte) {
      this.sortAufsteigend = !this.sortAufsteigend;
    } else {
      this.sortSpalte = spalte;
      this.sortAufsteigend = true;
    }
    this.gefilterteMitarbeiter.sort((a, b) => {
      const x = String(a[spalte]).toLowerCase();
      const y = String(b[spalte]).toLowerCase();
      if (x < y) return this.sortAufsteigend ? -1 : 1;
      if (x > y) return this.sortAufsteigend ? 1 : -1;
      return 0;
    });
  }

  openAddDialog() { this.popupAdd.nativeElement.showModal(); }
  closeAddDialog() { this.popupAdd.nativeElement.close(); }
  closeEditDialog() { this.popupEdit.nativeElement.close(); }
  closeDeleteDialog() { this.popupDelete.nativeElement.close(); }

  addMitarbeiter() {
    this.mitarbeiterService.addMitarbeiter({
      vorname: this.addVorname,
      nachname: this.addNachname,
      abteilung: this.addAbteilung
    }).subscribe({
      next: () => {
        this.closeAddDialog();
        this.addVorname = '';
        this.addNachname = '';
        this.addAbteilung = '';
        this.loadMitarbeiter();
      },
      error: () => alert('Fehler beim Hinzufügen')
    });
  }

  openEdit(m: any) {
    this.editId = m.id;
    this.editVorname = m.vorname;
    this.editNachname = m.nachname;
    this.editAbteilung = m.abteilung;
    this.popupEdit.nativeElement.showModal();
  }

  editMitarbeiter() {
    this.mitarbeiterService.editMitarbeiter(this.editId, {
      vorname: this.editVorname,
      nachname: this.editNachname,
      abteilung: this.editAbteilung
    }).subscribe({
      next: () => {
        this.closeEditDialog();
        this.loadMitarbeiter();
      },
      error: () => alert('Fehler beim Bearbeiten')
    });
  }

  openDelete(id: number) {
    this.deleteId = id;
    this.popupDelete.nativeElement.showModal();
  }

  confirmDelete() {
    this.mitarbeiterService.deleteMitarbeiter(this.deleteId).subscribe({
      next: () => {
        this.closeDeleteDialog();
        this.loadMitarbeiter();
      },
      error: () => alert('Fehler beim Löschen')
    });
  }

  handleLogoff() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/']);
  }
}
