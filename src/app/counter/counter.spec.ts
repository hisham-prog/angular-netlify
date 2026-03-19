import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Counter } from './counter';

describe('Counter', () => {
  let component: Counter;
  let fixture: ComponentFixture<Counter>;

  beforeEach(async () => { //before each test case, this blocks will be executed(setup box, initialization)
    await TestBed.configureTestingModule({
      imports: [Counter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Counter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should increment count', () => { //used as individual test case 
    component.increment();
    expect(component.count).toBe(1);

    expect(component.mydata).toBe('Count is');

  });

   it('should increment count twice', () => { //used as individual test case 
    component.increment();
    component.increment();

    expect(component.count).toBe(2);

  });
  
  it('should increment on button click', () => { //used as individual test case 

    const button=fixture.nativeElement.querySelector('button');

   button.click();
   fixture.detectChanges();
   expect(component.count).toBe(1);

  });
  



});


//except() : verification block

//describe() : test suite, test group