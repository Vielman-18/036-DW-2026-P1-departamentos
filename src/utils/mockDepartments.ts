// src/utils/mockDepartments.ts
import type { Department } from '../types';

export const mockDepartments: Department[] = [
  {
    id: 1,
    nombre: "Tecnología",
    encargado: "Roberto Silva",
    cantidadEmpleados: 12,
    presupuesto: 250000,
    ubicacion: "Piso 3, Edificio A",
    estado: "active",
  },
  {
    id: 2,
    nombre: "Recursos Humanos",
    encargado: "Carlos Martínez",
    cantidadEmpleados: 5,
    presupuesto: 90000,
    ubicacion: "Piso 1, Edificio A",
    estado: "active",
  },
  {
    id: 3,
    nombre: "Finanzas",
    encargado: "María López",
    cantidadEmpleados: 8,
    presupuesto: 150000,
    ubicacion: "Piso 2, Edificio A",
    estado: "active",
  },
  {
    id: 4,
    nombre: "Operaciones",
    encargado: "Lucía Ramírez",
    cantidadEmpleados: 15,
    presupuesto: 180000,
    ubicacion: "Piso 1, Edificio B",
    estado: "inactive",
  },
  {
    id: 5,
    nombre: "Ventas",
    encargado: "Diego Herrera",
    cantidadEmpleados: 10,
    presupuesto: 120000,
    ubicacion: "Piso 2, Edificio B",
    estado: "active",
  },
];