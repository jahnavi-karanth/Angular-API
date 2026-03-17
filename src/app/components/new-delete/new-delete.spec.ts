import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewDelete } from './new-delete';

describe('NewDelete', () => {
  let component: NewDelete;
  let fixture: ComponentFixture<NewDelete>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewDelete]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewDelete);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
