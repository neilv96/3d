import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-stack',
  templateUrl: './menu-stack.component.html',
  styleUrls: [ './menu-stack.component.scss']
})
export class MenuStackComponent {


	stacks: any[] = [
		{
			name: 'Stack1'
		},
		{
			name: 'Stack1'
		},
		{
			name: 'Stack1'
		},
		{
			name: 'Stack1'
		},
		{
			name: 'Stack1'
		}
	]
}
