import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MitarbeiterService } from '../mitarbeiter-service';

@Component({
  selector: 'app-mitarbeiteradd',
  imports: [FormsModule],
  templateUrl: './mitarbeiteradd.html',
  styleUrl: './mitarbeiteradd.css',
})
export class Mitarbeiteradd implements OnInit {

  constructor(private mitarbeiterService: MitarbeiterService) {}

  ngOnInit() {}

  mitarbeitername = '';
  abteilung = '';
  position = '';

  sendToBFF(): void {
    alert('Mitarbeiter ' + this.mitarbeitername + ' wird hinzugefügt.');
    let mitarbeiter = {
      token: 'token1764581920317651208547',
      mitarbeiter: {
        'Name': this.mitarbeitername,
        'Abteilung': this.abteilung,
        'Position': this.position
      }
    };
    this.mitarbeiterService.addMitarbeiter(mitarbeiter).subscribe(data => {
      console.log(data);
    });
  }
}
