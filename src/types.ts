/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Booking {
  id: string;
  nombre: string;
  email: string;
  fecha: string;
  hora: 'mañana' | 'tarde' | 'a confirmar';
  createdAt: string;
}

export type SectorIndustrial = 'energia' | 'cemento' | 'mineria' | 'logistica' | 'petroquimica';

export interface DiagnosticoIndustria {
  sector: SectorIndustrial;
  empleados: string;
  capturaDatos: 'papel' | 'excel' | 'parcial' | 'automatizado';
  infraestructura: {
    scada: boolean;
    erp: boolean;
    camp_api: boolean;
  };
}

export interface MetodologiaEje {
  id: string;
  titulo: string;
  icono: string;
  descripcion: string;
  clave: string;
  recomendacion: string;
}
