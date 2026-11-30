import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { IonBadge, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { checkmarkCircleOutline, closeCircleOutline } from 'ionicons/icons';
import { PackageStatus, WarehousePackage } from '../../models/package.model';

export interface StatusChangeEvent {
  id: string;
  newStatus: PackageStatus;
}

@Component({
  selector: 'app-package-card',
  imports: [DatePipe, DecimalPipe, IonBadge, IonButton, IonIcon],
  templateUrl: './package-card.component.html',
  styleUrl: './package-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PackageCardComponent {
  @Input({ required: true }) pkg!: WarehousePackage;
  @Output() statusChange = new EventEmitter<StatusChangeEvent>();

  readonly statusLabels: Record<PackageStatus, string> = {
    IN_TRANSIT: 'En tránsito',
    INSPECTED: 'Inspeccionado',
    REJECTED: 'Rechazado',
  };

  constructor() {
    addIcons({ checkmarkCircleOutline, closeCircleOutline });
  }

  mark(newStatus: PackageStatus): void {
    this.statusChange.emit({ id: this.pkg.id, newStatus });
  }
}
