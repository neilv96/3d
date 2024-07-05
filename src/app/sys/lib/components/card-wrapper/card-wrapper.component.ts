import { booleanAttribute, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CardToolbarComponent, UiCardToolbarIntf }                          from '../card-toolbar/card-toolbar.component';
import { KeyValuePipe, NgClass }                                            from '@angular/common';
import { CdkDrag, CdkDragHandle }                                           from '@angular/cdk/drag-drop';
import { FormButtonComponent }                                              from '../forms/form-button/form-button.component';
import { InputIconComponent }                                               from '../forms/input-icon/input-icon.component';




@Component({
	           selector   : 'app-card-wrapper',
	           standalone : true,
	           imports: [
		           CardToolbarComponent,
		           NgClass,
		           KeyValuePipe,
		           FormButtonComponent,
		           InputIconComponent,
		           CdkDragHandle,
		           CdkDrag
	           ],
	           templateUrl: './card-wrapper.component.html',
	           styleUrl   : './card-wrapper.component.scss'
           })
export class CardWrapperComponent implements OnInit {

	@Input({required: true}) toolbar!: UiCardToolbarIntf;
	@Input({transform: booleanAttribute}) cardPadding = true;
	@Input({transform: booleanAttribute}) cardTinting = true;
	@Input({transform: booleanAttribute}) cardOverflowHidden = true;
	@Input() cardDrag?: string;

	@Output() toolbarSelected: EventEmitter<string> = new EventEmitter<string>();

	constructor() { }

	ngOnInit(): void {
	}

}
