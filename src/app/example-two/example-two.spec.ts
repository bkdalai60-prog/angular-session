import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExampleTwo } from './example-two';

describe('ExampleTwo', () => {
  let component: ExampleTwo;
  let fixture: ComponentFixture<ExampleTwo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExampleTwo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExampleTwo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
