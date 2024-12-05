import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { GoogleMap }                                       from '@angular/google-maps';
import RenderingType = google.maps.RenderingType;




@Component({
  selector: 'app-map',
  standalone: true,
	           imports: [
		           GoogleMap
	           ],
  templateUrl: './map.component.html',
  styleUrl: './map.component.scss'
})
export class MapComponent implements AfterViewInit {

	@ViewChild('mapContainer') mapContainer!: ElementRef;



	options: google.maps.MapOptions = {
		center: {lat: -35.283129, lng: 149.130887},
		zoom: 20,


		// @ts-ignore
		renderingType: "VECTOR",
		// @ts-ignore
		mapTypeId: "hybrid"
	};

	constructor() {


	}

	ngAfterViewInit(): void {

	}
}
