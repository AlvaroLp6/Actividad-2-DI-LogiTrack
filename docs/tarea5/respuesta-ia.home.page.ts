// RESPUESTA ORIGINAL DE LA IA (sin modificar). NO forma parte de la compilación.
import { Component, OnInit } from '@angular/core';
import { Subject, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { PackageService } from '../services/package.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  packages: any[] = [];
  filteredPackages: any[] = [];
  searchSubject = new Subject<string>();

  constructor(private packageService: PackageService) {}

  ngOnInit() {
    this.packages = this.packageService.getPackages();
    this.filteredPackages = this.packages;

    this.searchSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((term) =>
          of(this.packages.filter((p) => p.trackingCode.toLowerCase().includes(term.toLowerCase())))
        )
      )
      .subscribe((result) => {
        this.filteredPackages = result;
      });
  }

  onSearch(event: any) {
    this.searchSubject.next(event.target.value);
  }
}
