import { Component, Input, OnChanges, SimpleChanges }            from '@angular/core';
import { OverviewContentItemComponent, OverviewContentItemIntf } from '../overview-content-item/overview-content-item.component';
import { faker }                                                 from '@faker-js/faker';
import { UiTagComponent }                                        from '../ui-tag/ui-tag.component';
import { CardSectionComponent }                                  from '../card-section/card-section.component';



export interface NotificationIntf {
	title: string;
	description: string;
	category: string;
	color: string;
}

@Component({
	           selector   : 'app-overview-content-sect',
	           standalone : true,
	           imports: [
		           UiTagComponent,
		           OverviewContentItemComponent,
		           CardSectionComponent,
		           UiTagComponent
	           ],
	           templateUrl: './overview-content-sect.component.html',
	           styleUrl   : './overview-content-sect.component.scss'
           })
export class OverviewContentSectComponent implements OnChanges {

	@Input() data: NotificationIntf[] = [];


	constructor() {
		this.contentItems = this.data.map(d => {
			return {
				label: d.title,
				descr: d.description,
				body: faker.lorem.sentences(3),
				tags: Array(4).fill(null).map(_ => faker.lorem.word())
			}
		})
	}

	ngOnChanges(changes: SimpleChanges) {
		if (this.data) {
			this.contentItems = this.data.map(d => {
				return {
					label: d.title,
					descr: d.description,
					body: faker.lorem.sentences(3),
					tags: Array(4).fill(null).map(_ => faker.lorem.word())
				}
			})
		}

  }

	contentItemActive!: OverviewContentItemIntf;
	contentItems: OverviewContentItemIntf[] = [];
	// 		Array(8).fill(null).map(_ => {
	// 	return {
	// 		label: faker.lorem.lines(1),
	// 		descr: faker.lorem.lines(1),
	// 		body : faker.lorem.sentences(3),
	// 		tags : Array(4).fill(null).map(_ => faker.lorem.word())
	// 	};
	// });

}
