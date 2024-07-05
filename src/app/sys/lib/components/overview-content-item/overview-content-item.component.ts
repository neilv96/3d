import { Component, Input }     from '@angular/core';
import { UiTagComponent }       from '../ui-tag/ui-tag.component';
import { CardSectionComponent } from '../card-section/card-section.component';
import { CardWrapperComponent } from '../card-wrapper/card-wrapper.component';




export interface OverviewContentItemIntf {
	label: string;
	descr: string;
	body: string;
	tags: string[];
}

@Component({
	           selector   : 'app-overview-content-item',
	           standalone : true,
	           imports    : [
		           CardWrapperComponent,
		           UiTagComponent,
		           CardSectionComponent
	           ],
	           templateUrl: './overview-content-item.component.html',
	           styleUrl   : './overview-content-item.component.scss'
           })
export class OverviewContentItemComponent {

	@Input({required: true}) item!: OverviewContentItemIntf;

}
