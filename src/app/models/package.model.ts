/** Prioridad logística del paquete. */
export type PackagePriority = 'CRITICAL' | 'STANDARD' | 'LOW';

/** Estado dentro del flujo de inspección. */
export type PackageStatus = 'IN_TRANSIT' | 'INSPECTED' | 'REJECTED';

/** Paquete recibido en la cinta transportadora del almacén. */
export interface WarehousePackage {
  /** Identificador UUID v4. */
  id: string;
  /** Código de seguimiento con formato LTK-XXXX-ES. */
  trackingCode: string;
  destinationHub: string;
  weightKg: number;
  priority: PackagePriority;
  status: PackageStatus;
  timestamp: Date;
}
