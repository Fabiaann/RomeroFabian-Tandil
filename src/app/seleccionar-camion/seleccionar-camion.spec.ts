import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeleccionarCamion } from './seleccionar-camion';

describe('SeleccionarCamion', () => {
  let component: SeleccionarCamion;
  let fixture: ComponentFixture<SeleccionarCamion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeleccionarCamion],
    }).compileComponents();

    fixture = TestBed.createComponent(SeleccionarCamion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
