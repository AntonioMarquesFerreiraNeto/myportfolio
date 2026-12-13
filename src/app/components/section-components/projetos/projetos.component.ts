import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatExpansionModule } from '@angular/material/expansion';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { fadeInOnEnterAnimation } from 'angular-animations';
@Component({
  selector: 'app-projetos',
  standalone: true,
  imports: [MatExpansionModule, NgbCarouselModule, CommonModule, FormsModule],
  templateUrl: './projetos.component.html',
  styleUrl: './projetos.component.css',
  animations: [
    fadeInOnEnterAnimation()
  ]
})
export class ProjetosComponent {
  previewImages: string[] = [];
  previewTitle = '';
  previewIndex = 0;
  zoomed = false;

  openPreview(dialog: HTMLDialogElement, images: string[], title: string, index: number) {
    this.previewImages = images;
    this.previewTitle = title;
    this.previewIndex = index;
    this.zoomed = false;
    dialog.showModal();
  }

  changeImage(step: number) {
    const count = this.previewImages.length;
    if (count < 2) return;
    this.zoomed = false;
    this.previewIndex = (this.previewIndex + step + count) % count;
  }

  panelOpenState = false;
  imagensBus = [
    'assets/buses-control-v2/buses-print-0.jpeg',
    'assets/buses-control-v2/buses-print-1.jpeg',
    'assets/buses-control-v2/buses-print-2.jpeg',
    'assets/buses-control-v2/buses-print-4.jpeg',
    'assets/buses-control-v2/buses-print-5.jpeg',
    'assets/buses-control-v2/buses-print-6.jpeg',
    'assets/buses-control-v2/buses-print-7.jpeg',
    'assets/buses-control-v2/buses-print-8.jpeg',
    'assets/buses-control-v2/buses-print-9.jpeg',
    'assets/buses-control-v2/buses-print-10.jpeg',
    'assets/buses-control-v2/buses-print-11.jpeg',
    'assets/buses-control-v2/buses-print-12.jpeg',
    'assets/buses-control-v2/buses-print-13.jpeg',
  ];

  imagensGambi = [
    'assets/listcardgamb/img00-gamb.png',
    'assets/listcardgamb/img01-gamb.png',
    'assets/listcardgamb/img03-gamb.png',
    'assets/listcardgamb/img04-gamb.png',
    'assets/listcardgamb/img05-gamb.png',
    'assets/listcardgamb/img07-gamb.png'
  ];
  imagensMedical = [
    'assets/listcardmedical/img02-medical.png',
    'assets/listcardmedical/img01-medical.png'
  ];
  imagensSugar = [
    'assets/listcardsugar/img01-sugar.png'
  ]
}
