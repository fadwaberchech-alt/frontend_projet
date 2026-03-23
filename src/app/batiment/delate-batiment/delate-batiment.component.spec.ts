import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DelateBatimentComponent } from './delate-batiment.component';

describe('DelateBatimentComponent', () => {
  let component: DelateBatimentComponent;
  let fixture: ComponentFixture<DelateBatimentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DelateBatimentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DelateBatimentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
