import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrajetDetailPage } from './trajet-detail.page';

describe('TrajetDetailPage', () => {
  let component: TrajetDetailPage;
  let fixture: ComponentFixture<TrajetDetailPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TrajetDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
