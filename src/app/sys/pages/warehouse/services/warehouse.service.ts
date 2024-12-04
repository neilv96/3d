import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WarehouseService {

	// private googleMapsApiBaseUrl = 'https://maps.googleapis.com/maps/api/geocode/json?address=';

	private googleMapsApiBaseUrl = 'https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=';

  constructor(private http: HttpClient) { }

	getCoordinates(address: string): Observable<any> {
		const inputUrlEncoded = encodeURIComponent(address);
		const fields = 'fields=photos,formatted_address,name,rating,opening_hours,geometry';
		const url = `${this.googleMapsApiBaseUrl}${inputUrlEncoded}&inputtype=textquery&${fields}&key=AIzaSyAoiW-qSh77zpycGUar0Se5rmwqJ8TbgWk`;
		return this.http.get(url);
	}


}

