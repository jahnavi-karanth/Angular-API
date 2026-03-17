import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { productsAPIResponse } from './productDataType';

@Injectable({
  providedIn: 'root',
})
export class Products {
  apiurl="https://dummyjson.com/products"
  constructor(private http:HttpClient){}
  getproducts(){
    return this.http.get<productsAPIResponse>(this.apiurl)
  }
}
