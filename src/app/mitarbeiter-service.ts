import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";

const httpOptions = {
    headers: new HttpHeaders({
        'Content-Type': 'application/json'
    })
};

@Injectable({ providedIn: 'root' })
export class MitarbeiterService {

    constructor(private http: HttpClient) {}

    getMitarbeiter() {
        return this.http.get('http://localhost:3000/api/mitarbeiter?token=123');
    }

    addMitarbeiter(postMitarbeiter: Object) {
        let endPoint = 'http://localhost:3000/api/mitarbeiter';
        return this.http.post(endPoint, postMitarbeiter, httpOptions);
    }
}
