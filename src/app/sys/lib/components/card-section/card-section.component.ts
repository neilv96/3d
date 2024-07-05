import { Component, Input } from '@angular/core';




@Component({
	           selector   : 'app-card-section',
	           standalone : true,
	           imports    : [],
	           templateUrl: './card-section.component.html',
	           styleUrl   : './card-section.component.scss'
           })
export class CardSectionComponent {
	@Input() cardTitle?: string;
	@Input() cardDescr?: string;
}
