import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateDisponibiliteComponent } from './update-disponibilite.component';

describe('UpdateDisponibiliteComponent', () => {
  let component: UpdateDisponibiliteComponent;
  let fixture: ComponentFixture<UpdateDisponibiliteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UpdateDisponibiliteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UpdateDisponibiliteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
