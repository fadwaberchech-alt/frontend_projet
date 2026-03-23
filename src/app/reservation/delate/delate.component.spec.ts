import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DelateComponent } from './delate.component';

describe('DelateComponent', () => {
  let component: DelateComponent;
  let fixture: ComponentFixture<DelateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DelateComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DelateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
