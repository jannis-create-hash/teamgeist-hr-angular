import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";

const BASE_URL = 'https://teamgeist-hr-api-d9923c06a4fa.herokuapp.com';

@Injectable({ providedIn: 'root' })
export class MitarbeiterService {

    constructor(private http: HttpClient) {}

    private getHeaders() {
        const token = localStorage.getItem('token');
        return new HttpHeaders({
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
        });
    }

    getMitarbeiter() {
        return this.http.get(BASE_URL + '/api/mitarbeiter', { headers: this.getHeaders() });
    }

    addMitarbeiter(mitarbeiter: Object) {
        return this.http.post(
            BASE_URL + '/api/mitarbeiter',
            { mitarbeiter },
            { headers: this.getHeaders() }
        );
    }

    editMitarbeiter(id: number, mitarbeiter: Object) {
        return this.http.put(
            BASE_URL + '/api/mitarbeiter/' + id,
            { mitarbeiter },
            { headers: this.getHeaders() }
        );
    }

    deleteMitarbeiter(id: number) {
        return this.http.delete(
            BASE_URL + '/api/mitarbeiter/' + id,
            { headers: this.getHeaders() }
        );
    }
}
