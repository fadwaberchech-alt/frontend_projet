import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DelateHistoriqueComponent } from './delate-historique.component';

describe('DelateHistoriqueComponent', () => {
  let component: DelateHistoriqueComponent;
  let fixture: ComponentFixture<DelateHistoriqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DelateHistoriqueComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DelateHistoriqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
