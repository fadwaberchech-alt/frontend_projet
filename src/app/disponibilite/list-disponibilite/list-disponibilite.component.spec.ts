import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListDisponibiliteComponent } from './list-disponibilite.component';

describe('ListDisponibiliteComponent', () => {
  let component: ListDisponibiliteComponent;
  let fixture: ComponentFixture<ListDisponibiliteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListDisponibiliteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListDisponibiliteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
