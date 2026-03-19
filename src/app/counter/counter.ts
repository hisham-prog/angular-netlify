import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {

  count=0;
  mydata="";
  increment(){
    this.count++;

    this.mydata="Count is";
  }

}
