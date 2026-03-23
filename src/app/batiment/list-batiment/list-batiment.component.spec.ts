import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListBatimentComponent } from './list-batiment.component';

describe('ListBatimentComponent', () => {
  let component: ListBatimentComponent;
  let fixture: ComponentFixture<ListBatimentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListBatimentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListBatimentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
