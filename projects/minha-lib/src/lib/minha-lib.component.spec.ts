import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MinhaLibComponent } from './minha-lib.component';

describe('MinhaLibComponent', () => {
  let component: MinhaLibComponent;
  let fixture: ComponentFixture<MinhaLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MinhaLibComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MinhaLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
