import { booleanAttribute, Component, Input } from '@angular/core';
import { NgClass }                            from '@angular/common';
import { TwColorUnionType }                   from '../../../utils/ui-theme.service';




@Component({
	           selector   : 'app-input-icon',
	           standalone : true,
	           imports    : [
		           NgClass
	           ],
	           templateUrl: './input-icon.component.html',
	           styleUrl   : './input-icon.component.scss'
           })
export class InputIconComponent {

	@Input({required: true, transform: (v: string) => `fa-${v}`}) icon!: string;
	@Input() color?: TwColorUnionType;
	@Input() name?: string;
	@Input({transform: booleanAttribute}) visToolbarIcon = false;

}
