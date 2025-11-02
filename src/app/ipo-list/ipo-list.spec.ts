import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IpoList } from './ipo-list';

describe('IpoList', () => {
  let component: IpoList;
  let fixture: ComponentFixture<IpoList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IpoList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IpoList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
