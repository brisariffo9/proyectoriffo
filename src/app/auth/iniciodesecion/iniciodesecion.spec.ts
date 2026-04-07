import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Iniciodesecion } from './iniciodesecion';

describe('Iniciodesecion', () => {
  let component: Iniciodesecion;
  let fixture: ComponentFixture<Iniciodesecion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Iniciodesecion],
    }).compileComponents();

    fixture = TestBed.createComponent(Iniciodesecion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
