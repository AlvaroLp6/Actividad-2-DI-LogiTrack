import { Component, computed, inject, signal } from '@angular/core';
import {
  IonContent, IonHeader, IonItem, IonItemOption, IonItemOptions, IonItemSliding, IonList,
  IonSearchbar, IonSelect, IonSelectOption, IonTitle, IonToolbar,
  SearchbarCustomEvent, SelectCustomEvent,
} from '@ionic/angular/standalone';
import { PackagePriority } from '../models/package.model';
import { PackageService } from '../services/package.service';
import { PackageCardComponent, StatusChangeEvent } from '../components/package-card/package-card.component';

type PriorityFilter = 'ALL' | PackagePriority;

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
  imports: [
    IonHeader, IonToolbar, IonTitle, IonSelect, IonSelectOption, IonSearchbar, IonContent,
    IonList, IonItemSliding, IonItem, IonItemOptions, IonItemOption, PackageCardComponent,
  ],
})
export class HomePage {
  private readonly packageService = inject(PackageService);

  /** Estado de la vista: Signals tipadas (sin suscripciones manuales -> sin fugas de memoria). */
  readonly searchTerm = signal('');
  readonly priorityFilter = signal<PriorityFilter>('ALL');

  /**
   * Estado derivado: se recalcula solo cuando cambian el término, el filtro o la lista del servicio.
   * El debounce de 300 ms lo aporta [debounce] de ion-searchbar, por lo que no hace falta RxJS.
   */
  readonly filteredPackages = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const priority = this.priorityFilter();
    return this.packageService
      .packages()
      .filter((p) => (priority === 'ALL' || p.priority === priority) && p.trackingCode.toLowerCase().includes(term));
  });

  onSearch(event: SearchbarCustomEvent): void {
    this.searchTerm.set(event.detail.value ?? '');
  }

  onPriorityChange(event: SelectCustomEvent<PriorityFilter>): void {
    this.priorityFilter.set(event.detail.value);
  }

  onStatusChange(event: StatusChangeEvent): void {
    this.packageService.updateStatus(event.id, event.newStatus);
  }
}
