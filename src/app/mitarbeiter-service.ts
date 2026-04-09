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
        return this.http.get('https://teamgeist-hr-api-d9923c06a4fa.herokuapp.com/api/mitarbeiter?token=123');
    }

    addMitarbeiter(postMitarbeiter: Object) {
        let endPoint = 'https://teamgeist-hr-api-d9923c06a4fa.herokuapp.com/api/mitarbeiter';
        return this.http.post(endPoint, postMitarbeiter, httpOptions);
    }
}
