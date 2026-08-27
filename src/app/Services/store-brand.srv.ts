import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { from, Observable, switchMap } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { ResponseRequestModel } from '../Model/ResponseRequest.model';
import { StoreBrandModel } from '../Model/StoreBrand.model';
import { getToken } from '../core/http/auth';

@Injectable({
  providedIn: 'root',
})
export class StoreBrandSrv {
  private readonly _http = inject(HttpClient);
  private readonly _url = `${environment.apiUrl}storebrand`;
  private readonly _urlTest = `${environment.apiUrl}storebrand/test01`;

  private authHeaders(token: string | null) {
    return { 'Content-Type': 'application/json', authorization: `Bearer ${token}` };
  }

  public getList(
    page: number = 1,
    pageSize: number = environment.pageSize,
    cancelToken$?: Observable<void>
  ): Observable<ResponseRequestModel<StoreBrandModel[]>> {
    const params = new HttpParams()
      .set('pageNumber', page)
      .set('pageSize', pageSize);

    // Acquire a fresh, valid token right before the request instead of
    // reading a possibly-stale signal.
    const request$ = from(getToken()).pipe(
      switchMap((token) =>
        this._http.get<ResponseRequestModel<StoreBrandModel[]>>(this._url, {
          headers: this.authHeaders(token),
          params,
        })
      )
    );

    return cancelToken$ ? request$.pipe(takeUntil(cancelToken$)) : request$;
  }

  public getTestList(): Observable<StoreBrandModel[]> {
    return from(getToken()).pipe(
      switchMap((token) =>
        this._http.get<StoreBrandModel[]>(this._urlTest, { headers: this.authHeaders(token) })
      )
    );
  }
}
