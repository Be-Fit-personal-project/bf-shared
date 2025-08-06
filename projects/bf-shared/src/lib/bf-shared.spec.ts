import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BfShared } from './bf-shared';

describe('BfShared', () => {
  let component: BfShared;
  let fixture: ComponentFixture<BfShared>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BfShared]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BfShared);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
