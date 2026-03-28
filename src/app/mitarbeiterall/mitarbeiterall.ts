import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { MitarbeiterService } from '../mitarbeiter-service';

@Component({
  selector: 'app-mitarbeiterall',
  imports: [NgFor],
  templateUrl: './mitarbeiterall.html',
  styleUrl: './mitarbeiterall.css',
})
export class Mitarbeiterall implements OnInit {

  public mitarbeiter: any;

  constructor(private mitarbeiterService: MitarbeiterService) {}

  ngOnInit() {
    this.mitarbeiterService.getMitarbeiter().subscribe(
      data => {
        this.mitarbeiter = data;
        console.log(this.mitarbeiter);
      },
      error => console.log(error),
      () => console.log('Done')
    );
  }
}
