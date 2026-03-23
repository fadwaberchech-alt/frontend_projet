import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DelateDisponibiliteComponent } from './delate-disponibilite.component';

describe('DelateDisponibiliteComponent', () => {
  let component: DelateDisponibiliteComponent;
  let fixture: ComponentFixture<DelateDisponibiliteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DelateDisponibiliteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DelateDisponibiliteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
