import { Injectable, signal } from '@angular/core';
import { PackageStatus, WarehousePackage } from '../models/package.model';

const INITIAL_PACKAGES: readonly WarehousePackage[] = [
  {
    id: '3f1c2b7e-8a41-4c0d-9b1e-0a7d5e2f1a01',
    trackingCode: 'LTK-4821-ES',
    destinationHub: 'Madrid - Coslada',
    weightKg: 12.4,
    priority: 'CRITICAL',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-30T07:42:00'),
  },
  {
    id: '9a6d4e10-2c55-4f8b-a3d7-1b8c0e9f2a02',
    trackingCode: 'LTK-1093-ES',
    destinationHub: 'Barcelona - Zona Franca',
    weightKg: 3.2,
    priority: 'STANDARD',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-30T07:45:00'),
  },
  {
    id: 'c07b8f21-5d3a-4e92-8f6c-2d9a1b7e3a03',
    trackingCode: 'LTK-7710-ES',
    destinationHub: 'Valencia - Silla',
    weightKg: 28.9,
    priority: 'LOW',
    status: 'INSPECTED',
    timestamp: new Date('2026-11-30T07:51:00'),
  },
  {
    id: '5e2a9c44-7b18-4d05-b2e3-3c0f8a6d4a04',
    trackingCode: 'LTK-3365-ES',
    destinationHub: 'Sevilla - La Rinconada',
    weightKg: 7.6,
    priority: 'CRITICAL',
    status: 'REJECTED',
    timestamp: new Date('2026-11-30T08:03:00'),
  },
  {
    id: 'b8d1f3a6-9c27-4a5e-8d14-4e1b9c7f5a05',
    trackingCode: 'LTK-5528-ES',
    destinationHub: 'Bilbao - Zamudio',
    weightKg: 15.0,
    priority: 'STANDARD',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-30T08:10:00'),
  },
  {
    id: '1d7e5b92-3f6a-4b81-9a0c-5f2c0d8a6a06',
    trackingCode: 'LTK-9042-ES',
    destinationHub: 'Zaragoza - PLAZA',
    weightKg: 1.8,
    priority: 'LOW',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-30T08:14:00'),
  },
  {
    id: 'e4a3c8d7-1b09-4c36-a7f5-6a3d1e9b7a07',
    trackingCode: 'LTK-2287-ES',
    destinationHub: 'Málaga - Guadalhorce',
    weightKg: 19.3,
    priority: 'CRITICAL',
    status: 'INSPECTED',
    timestamp: new Date('2026-11-30T08:21:00'),
  },
  {
    id: '7c9f2e15-6d84-4f3a-b5c8-7b4e2f0c8a08',
    trackingCode: 'LTK-6614-ES',
    destinationHub: 'Madrid - Getafe',
    weightKg: 5.5,
    priority: 'STANDARD',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-30T08:30:00'),
  },
];

/**
 * Servicio de datos mockeados. El estado vive en una Signal privada y se expone
 * como solo lectura; cada cambio crea un array nuevo (inmutabilidad).
 */
@Injectable({ providedIn: 'root' })
export class PackageService {
  private readonly state = signal<readonly WarehousePackage[]>(INITIAL_PACKAGES);

  readonly packages = this.state.asReadonly();

  updateStatus(id: string, newStatus: PackageStatus): void {
    this.state.update((list) =>
      list.map((pkg) => (pkg.id === id ? { ...pkg, status: newStatus } : pkg)),
    );
  }
}
